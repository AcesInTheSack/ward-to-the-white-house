import Foundation
import JavaScriptCore
import AVFoundation
import UIKit

struct Chip: Codable, Hashable { var s: String; var c: Int }
struct Cell: Codable, Hashable { var img: String?; var s: String?; var sub: String?; var val: String?; var d: String?; var c: Int?; var pct: Double? }
/// One piece of a screen. `cells` is numbers for the precinct strip and objects everywhere else, so it decodes by hand.
struct Block: Decodable {
    var t = "", s = "", sub = "", note = "", key = "", kind = "", c = "", val = "", l = "", r = ""
    var id = -1, n = 2, img: String?, pct = 0.0, you = 0.0, them = 0.0, v = 0.0, lo = 1.0, hi = 10.0
    var on = false, off = false, big = false, sec = false, rec = false, mute = false, grp = false, b = false
    var chips: [Chip] = [], cells: [Cell] = [], marks: [Int] = [], lines: [String] = []
    enum K: String, CodingKey { case t, s, sub, note, key, kind, c, val, l, r, b, id, n, img, pct, you, them, v, lo, hi, on, off, big, sec, rec, mute, grp, chips, cells, lines }
    init(from d: Decoder) throws {
        let k = try d.container(keyedBy: K.self)
        func str(_ x: K) -> String { (try? k.decode(String.self, forKey: x)) ?? "" }
        func num(_ x: K, _ z: Double) -> Double { (try? k.decode(Double.self, forKey: x)) ?? z }
        func yes(_ x: K) -> Bool { (try? k.decode(Bool.self, forKey: x)) ?? false }
        t = str(.t); s = str(.s); sub = str(.sub); note = str(.note); key = str(.key); kind = str(.kind); c = str(.c); val = str(.val); l = str(.l); r = str(.r)
        id = Int(num(.id, -1)); n = Int(num(.n, 2)); img = try? k.decode(String.self, forKey: .img)
        pct = num(.pct, 0); you = num(.you, 0); them = num(.them, 0); v = num(.v, 0); lo = num(.lo, 1); hi = num(.hi, 10)
        on = yes(.on); off = yes(.off); big = yes(.big); sec = yes(.sec); rec = yes(.rec); mute = yes(.mute); grp = yes(.grp); b = yes(.b)
        chips = (try? k.decode([Chip].self, forKey: .chips)) ?? []; lines = (try? k.decode([String].self, forKey: .lines)) ?? []
        cells = (try? k.decode([Cell].self, forKey: .cells)) ?? []; marks = (try? k.decode([Int].self, forKey: .cells)) ?? []
    }
}
struct Word: Decodable { var id: Int; var s: String }
struct Meters: Decodable { var D, R, I, en, cred, fam, press, integ, funds, rec, vol: Double? }
struct Screen: Decodable {
    var phase: String; var name: String?; var week: Int?; var weeks: Int?; var music: String?; var m: Meters?; var party: String?
    var hud: Bool; var ticker: String; var you: String; var them: String; var overlay: String
    var left: [Block]; var right: [Block]; var words: [Word]
}

@MainActor final class Engine: ObservableObject {
    @Published var screen: Screen?
    @Published var turn = 0            // goes up when the page really changes, so focus can move to the top
    @Published var trouble = ""
    private let js = JSContext()!
    private var quiet = Date.distantPast
    private var last = "", lastKey = ""
    private var player: AVAudioPlayer?, track = ""

    init() {
        js.exceptionHandler = { [weak self] _, e in
            let m = e?.toString() ?? "unknown"; print("GAME ERROR:", m, e?.objectForKeyedSubscript("stack")?.toString() ?? "")
            DispatchQueue.main.async { self?.trouble = m }
        }
        let timer: @convention(block) (Int, Double) -> Void = { [weak self] id, ms in
            DispatchQueue.main.asyncAfter(deadline: .now() + ms / 1000) { self?.fire(id) }
        }
        let store: @convention(block) (String, JSValue) -> Void = { k, v in
            if v.isNull || v.isUndefined { UserDefaults.standard.removeObject(forKey: k) } else { UserDefaults.standard.set(v.toString(), forKey: k) }
        }
        let log: @convention(block) (JSValue) -> Void = { print("JS:", $0.toString() ?? "") }
        js.setObject(timer, forKeyedSubscript: "__timer" as NSString)
        js.setObject(store, forKeyedSubscript: "__store" as NSString)
        js.setObject(UIAccessibility.isReduceMotionEnabled, forKeyedSubscript: "__reduceMotion" as NSString)
        js.evaluateScript("globalThis.console={log(){},warn(){},error(){}}")
        js.objectForKeyedSubscript("console")?.setObject(log, forKeyedSubscript: "error" as NSString)
        run("shim")
        for k in ["wtwh-save", "wtwh-snd", "wtwh-mus"] { if let v = UserDefaults.standard.string(forKey: k) { js.objectForKeyedSubscript("__load")?.call(withArguments: [k, v]) } }
        run("game")
        let args = ProcessInfo.processInfo.arguments
        if let i = args.firstIndex(of: "-demo"), i + 1 < args.count { run("demo"); js.objectForKeyedSubscript("tvDemo")?.call(withArguments: [args[i + 1]]) }
        refresh()
    }
    private func run(_ n: String) {
        guard let u = Bundle.main.url(forResource: n, withExtension: "js", subdirectory: "Engine"), let s = try? String(contentsOf: u, encoding: .utf8) else { trouble = "Missing \(n).js"; return }
        js.evaluateScript(s, withSourceURL: u)
    }
    private func fire(_ id: Int) { if js.objectForKeyedSubscript("__fire")?.call(withArguments: [id])?.toBool() == true { refresh() } }
    private func refresh() {
        guard let t = js.objectForKeyedSubscript("tvScreen")?.call(withArguments: [])?.toString(), t != last else { return }
        last = t
        do {
            let s = try JSONDecoder().decode(Screen.self, from: Data(t.utf8))
            let key = s.phase + s.overlay + "\(s.week ?? 0)" + (s.left.first { $0.t == "h" }?.s ?? "")
            screen = s; if key != lastKey { lastKey = key; turn += 1 }
            play(s.music ?? "")
        } catch { trouble = "\(error)"; print("DECODE ERROR:", error) }
    }
    func tap(_ id: Int) {
        guard Date() > quiet else { return }
        quiet = Date().addingTimeInterval(0.35)      // lets a card finish moving before the next press counts
        js.objectForKeyedSubscript("tvTap")?.call(withArguments: [id]); refresh()
    }
    func set(_ id: Int, _ v: String) { js.objectForKeyedSubscript("tvSet")?.call(withArguments: [id, v]); refresh() }
    func closeWord() { js.objectForKeyedSubscript("tvCloseWord")?.call(withArguments: []); refresh() }

    private func play(_ n: String) {
        guard n != track else { return }; track = n; player?.setVolume(0, fadeDuration: 0.6)
        guard !n.isEmpty, let file = js.evaluateScript("__tvScope(\"MUS['\(n)']\")"), file.isString, let u = Bundle.main.url(forResource: (file.toString() as NSString).lastPathComponent, withExtension: nil, subdirectory: "music") else { return }
        try? AVAudioSession.sharedInstance().setCategory(.ambient)
        player = try? AVAudioPlayer(contentsOf: u); player?.numberOfLoops = -1; player?.volume = 0; player?.play(); player?.setVolume(0.35, fadeDuration: 1)
    }
}
