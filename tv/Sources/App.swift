import SwiftUI

@main struct WardTVApp: App { @StateObject private var g = Engine(); var body: some Scene { WindowGroup { Root().environmentObject(g) } } }

extension Color {
    init(hex: String) { let v = UInt64(hex.dropFirst(), radix: 16) ?? 0x1f4bd8; self.init(red: Double(v >> 16 & 255) / 255, green: Double(v >> 8 & 255) / 255, blue: Double(v & 255) / 255) }
    static let ink = Color(hex: "#14204a"), sky = Color(hex: "#1f4bd8"), mute = Color(hex: "#5d6684"), soft = Color(hex: "#edf1ff"), good = Color(hex: "#15803d"), bad = Color(hex: "#c81e3a")
}
struct Art: View {
    let name: String
    var body: some View {
        if let u = Bundle.main.url(forResource: name, withExtension: "webp", subdirectory: "icons"), let i = UIImage(contentsOfFile: u.path) { Image(uiImage: i).resizable().scaledToFit() }
    }
}

struct Root: View {
    @EnvironmentObject var g: Engine
    var body: some View {
        ZStack {
            LinearGradient(colors: [Color(hex: "#2456e6"), Color(hex: "#122f9c")], startPoint: .top, endPoint: .bottom).ignoresSafeArea()
            if let s = g.screen {
                if s.phase == "splash" { Splash(s: s) } else {
                    VStack(spacing: 24) {
                        if s.hud, let m = s.m { Hud(s: s, m: m) }
                        Page(s: s).id(g.turn)
                    }.disabled(s.overlay == "dealo")
                }
            }
            if !g.trouble.isEmpty { VStack { Spacer(); Text(g.trouble).font(.caption).foregroundStyle(.white).padding().background(Color.bad) } }
        }
        .environment(\.colorScheme, .light)
    }
}
struct Splash: View {
    @EnvironmentObject var g: Engine; let s: Screen
    var body: some View {
        VStack(spacing: 30) {
            Art(name: "app-icon-lg").frame(height: 400).clipShape(RoundedRectangle(cornerRadius: 60))
            Text("Ward to the White House").font(.system(size: 84, weight: .black)).foregroundStyle(.white)
            Text("From city council to the Oval Office").font(.system(size: 34)).foregroundStyle(.white.opacity(0.85))
            HStack(spacing: 40) { ForEach(s.right.filter { $0.t == "btn" && !$0.key.isEmpty }, id: \.id) { b in Choice(b: { var x = b; x.big = true; return x }(), you: .bad).frame(width: 560) } }
            HStack(spacing: 16) { Art(name: "orcritters-logo-v3").frame(height: 64); Text("Powered by The Oregon Critter & Travel Co.").font(.system(size: 26)).foregroundStyle(.white.opacity(0.85)) }
        }
    }
}
struct Hud: View {
    let s: Screen; let m: Meters
    func cell(_ n: String, _ v: Double?, _ c: Color, money: Bool = false) -> some View {
        let x = v ?? 0
        return VStack(alignment: .leading, spacing: 4) {
            Text(n).font(.system(size: 21)).foregroundStyle(Color.mute)
            Text(money ? (x >= 1_000_000 ? String(format: "$%.1fM", x / 1_000_000) : x >= 10_000 ? "$\(Int(x / 1000))k" : "$\(Int(x))") : n == "Volunteers" ? "\(Int(x))" : "\(Int(x.rounded()))%").font(.system(size: 31, weight: .heavy)).foregroundStyle(Color.ink)
            if !money && n != "Volunteers" { Bar(pct: x, color: c).frame(height: 8) }
        }.frame(maxWidth: .infinity, alignment: .leading)
    }
    var body: some View {
        VStack(spacing: 0) {
            HStack(spacing: 22) {
                cell("Democrats", m.D, Color(hex: "#1f4bd8")); cell("Republicans", m.R, Color(hex: "#d81f3a")); cell("Independents", m.I, Color(hex: "#7c3aed")); cell("Energy", m.en, .good)
                cell("Credibility", m.cred, .sky); cell("Family", m.fam, .sky); cell("Press", m.press, .sky); cell("Integrity", m.integ, .good); cell("Name rec", m.rec, .sky); cell("Volunteers", m.vol, .sky); cell("Funds", m.funds, .sky, money: true)
            }.padding(.horizontal, 30).padding(.vertical, 16)
            if !s.ticker.isEmpty {
                HStack(spacing: 18) { Text("NEWS").font(.system(size: 22, weight: .black)).padding(.horizontal, 14).padding(.vertical, 5).background(Color.bad); Text(s.ticker).font(.system(size: 23, weight: .medium)).lineLimit(1); Spacer() }.foregroundStyle(.white).background(Color(hex: "#0b1130"))
            }
        }.background(.white).clipShape(RoundedRectangle(cornerRadius: 26))
    }
}
struct Bar: View { let pct: Double; let color: Color; var body: some View { GeometryReader { r in ZStack(alignment: .leading) { Capsule().fill(Color(hex: "#d9dff2")); Capsule().fill(color).frame(width: r.size.width * min(1, max(0, pct / 100))) } } } }

struct Page: View {
    @EnvironmentObject var g: Engine; let s: Screen
    @FocusState private var focus: Int?
    /// On long pages the main button stays on screen under the list.
    var pinned: [Block] { s.right.count > 8 ? s.right.filter { $0.t == "btn" && $0.big } : [] }
    /// Runs of buttons become grids; headings and notes sit between them.
    var groups: [(Int, [Block])] {
        var o: [(Int, [Block])] = []
        let pins = Set(pinned.map(\.id)); for b in s.right where !(b.t == "btn" && pins.contains(b.id)) { if b.t == "btn", let l = o.last, l.1[0].t == "btn", l.1[0].big == b.big { o[o.count - 1].1.append(b) } else { o.append((o.count, [b])) } }
        return o
    }
    var body: some View {
        let you = Color(hex: s.you), them = Color(hex: s.them), solo = s.right.isEmpty
        HStack(alignment: .top, spacing: 36) {
            VStack(spacing: 20) {
                ViewThatFits(in: .vertical) { Left(s: s, you: you, them: them); ScrollView { Left(s: s, you: you, them: them).focusable() } }
            }
            .padding(34).frame(maxWidth: solo ? 1200 : .infinity, maxHeight: .infinity, alignment: .top).background(.white).clipShape(RoundedRectangle(cornerRadius: 34))
            if !solo {
                VStack(spacing: 14) {
                ScrollView {
                    VStack(alignment: .leading, spacing: 18) {
                        ForEach(groups, id: \.0) { _, bs in
                            if bs[0].t == "btn" {
                                let two = bs.count > 5 || (bs.count > 4 && bs.allSatisfy { $0.img != nil }) || (bs.count > 1 && bs.allSatisfy { $0.sub.isEmpty && $0.s.count < 22 && $0.chips.isEmpty })
                                LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 18), count: two ? 2 : 1), spacing: 18) {
                                    ForEach(bs, id: \.id) { b in Choice(b: b, you: you).focused($focus, equals: b.id) }
                                }
                            } else if bs[0].t == "slide" { Slide(b: bs[0], you: you) } else if bs[0].t == "step" { Stepper2(b: bs[0]) } else if bs[0].t == "text" { NameField(b: bs[0]) } else {
                                Text(bs[0].s).font(.system(size: bs[0].t == "h" ? 32 : 26, weight: bs[0].t == "h" ? .heavy : .regular)).foregroundStyle(.white).padding(.top, bs[0].t == "h" ? 10 : 0)
                            }
                        }
                    }.padding(.horizontal, 22).padding(.vertical, 26)
                }.focusSection()
                if !pinned.isEmpty { HStack(spacing: 18) { ForEach(pinned, id: \.id) { b in Choice(b: b, you: you).focused($focus, equals: b.id) } }.padding(.horizontal, 22).focusSection() }
                }.frame(maxWidth: .infinity)
            }
        }
        .onAppear { focus = s.right.first { $0.t == "btn" && !$0.off }?.id }
        .onExitCommand(perform: s.overlay == "gwo" ? { g.closeWord() } : nil)
    }
}

struct Left: View {
    @EnvironmentObject var g: Engine; let s: Screen; let you: Color; let them: Color
    var body: some View {
        VStack(alignment: .leading, spacing: 18) {
            ForEach(Array(s.left.enumerated()), id: \.offset) { _, b in block(b) }
            if !s.words.isEmpty {
                HStack(spacing: 20) { Text("What’s this?").font(.system(size: 25)).foregroundStyle(Color.mute); ForEach(s.words, id: \.id) { w in Button(w.s) { g.tap(w.id) }.buttonStyle(Pill()) } }.focusSection()
            }
        }.frame(maxWidth: .infinity, alignment: .leading)
    }
    @ViewBuilder func block(_ b: Block) -> some View {
        switch b.t {
        case "h": Text(b.s).font(.system(size: b.n <= 2 ? 48 : 32, weight: .black)).foregroundStyle(Color.ink).fixedSize(horizontal: false, vertical: true)
        case "p": Text(b.s).font(.system(size: b.mute ? 26 : 31, weight: b.b ? .bold : .regular)).foregroundStyle(b.mute ? Color.mute : Color.ink).fixedSize(horizontal: false, vertical: true)
        case "tag": Text(b.s).font(.system(size: 24, weight: .heavy)).foregroundStyle(.white).padding(.horizontal, 18).padding(.vertical, 6).background(Color.bad).clipShape(Capsule())
        case "img": if let n = b.img ?? (b.s.isEmpty ? nil : b.s) { Art(name: n).frame(height: s.left.count > 7 || s.left.filter { $0.t == "img" }.count > 1 ? 140 : 230).frame(maxWidth: .infinity).padding(10).background(Color.soft).clipShape(RoundedRectangle(cornerRadius: 24)) }
        case "mgr": HStack(alignment: .top, spacing: 18) { if let n = b.img { Art(name: n).frame(width: 84, height: 84).background(Color.soft).clipShape(Circle()) }; VStack(alignment: .leading, spacing: 4) { Text(b.s).font(.system(size: 26, weight: .bold)); Text(b.sub).font(.system(size: 25)).lineLimit(4) }.foregroundStyle(Color.ink) }
        case "bar": HStack(spacing: 18) { Text(b.s).lineLimit(1).frame(width: 220, alignment: .leading); Bar(pct: b.pct, color: b.c == "you" ? you : them).frame(height: 30); Text(b.val).frame(width: 110, alignment: .trailing) }.font(.system(size: 28, weight: .bold)).foregroundStyle(Color.ink)
        case "prec": HStack(spacing: 8) { ForEach(Array(b.marks.enumerated()), id: \.offset) { _, m in RoundedRectangle(cornerRadius: 8).fill(m > 0 ? you : m < 0 ? them : Color(hex: "#d9dff2")).frame(height: 44) } }
        case "ev": GeometryReader { r in ZStack { HStack(spacing: 0) { you.frame(width: r.size.width * b.you / 100); Color(hex: "#d9dff2"); them.frame(width: r.size.width * b.them / 100) }; Rectangle().fill(Color.ink).frame(width: 5) } }.frame(height: 54).clipShape(Capsule())
        case "pair": HStack { Text(b.l).font(.system(size: 52, weight: .black)); Spacer(); Text(b.s).font(.system(size: 27)).foregroundStyle(Color.mute); Spacer(); Text(b.r).font(.system(size: 52, weight: .black)) }.foregroundStyle(Color.ink)
        case "chips": Chips(chips: b.chips)
        case "stats": LazyVGrid(columns: [GridItem(.flexible(), spacing: 26), GridItem(.flexible())], spacing: 14) { ForEach(Array(b.cells.enumerated()), id: \.offset) { _, c in VStack(spacing: 5) { HStack { Text(c.s ?? "").lineLimit(1); Spacer(); Text(c.val ?? "").fontWeight(.heavy); if let d = c.d, !d.isEmpty { Text(d).fontWeight(.heavy).foregroundStyle(d.hasPrefix("+") ? Color.good : Color.bad) } }.font(.system(size: 26)); if let p = c.pct, p >= 0 { Bar(pct: p, color: p < 30 ? .bad : p < 50 ? .orange : .good).frame(height: 9) } } } }.foregroundStyle(Color.ink)
        case "tiles": LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 14), count: b.kind == "car" ? 1 : b.cells.count > 4 ? 4 : max(1, b.cells.count)), spacing: 14) { ForEach(Array(b.cells.enumerated()), id: \.offset) { _, c in VStack(spacing: 3) { if let n = c.img { Art(name: n).frame(height: 84) }; Text(c.s ?? "").font(.system(size: 24, weight: .bold)); Text(c.sub ?? "").font(.system(size: 21)).foregroundStyle((c.c ?? 0) == 0 ? Color.mute : .white) }.multilineTextAlignment(.center).foregroundStyle((c.c ?? 0) == 0 ? Color.ink : .white).frame(maxWidth: .infinity).padding(10).background((c.c ?? 0) > 0 ? you : (c.c ?? 0) < 0 ? them : Color.soft).clipShape(RoundedRectangle(cornerRadius: 18)) } }
        case "step": Stepper2(b: b, ink: .ink)
        case "btn": Choice(b: b, you: you)
        case "paper": Paper(b: b)
        default: EmptyView()
        }
    }
}
struct Paper: View {
    let b: Block
    var body: some View {
        VStack(spacing: 16) {
            Text("THE STATESMAN").font(.system(size: 26, weight: .semibold, design: .serif)).tracking(8); Rectangle().frame(height: 3)
            Text(b.s).font(.system(size: 56, weight: .black, design: .serif)).multilineTextAlignment(.center).fixedSize(horizontal: false, vertical: true)
            if let n = b.img { Art(name: n).frame(height: 260).frame(maxWidth: .infinity).background(Color(hex: "#e9e2cf")) }
            ForEach(b.lines, id: \.self) { Text($0).font(.system(size: 28, design: .serif)).frame(maxWidth: .infinity, alignment: .leading).fixedSize(horizontal: false, vertical: true) }
        }.foregroundStyle(Color(hex: "#1d1a14")).padding(30).background(Color(hex: "#fbf6e9"))
    }
}
struct Chips: View {
    let chips: [Chip]
    var body: some View { HStack(spacing: 8) { ForEach(chips, id: \.self) { c in Text(c.s).font(.system(size: 20, weight: .bold)).lineLimit(1).fixedSize().foregroundStyle(c.c > 0 ? Color.good : c.c < 0 ? Color.bad : Color.mute).padding(.horizontal, 11).padding(.vertical, 3).background(c.c > 0 ? Color(hex: "#dcfce7") : c.c < 0 ? Color(hex: "#ffe1e6") : .white).clipShape(Capsule()) } } }
}
struct Choice: View {
    @EnvironmentObject var g: Engine; let b: Block; let you: Color
    var body: some View {
        Button { g.tap(b.id) } label: {
            HStack(spacing: 18) {
                if let n = b.img { Art(name: n).frame(width: 72, height: 72) }
                VStack(alignment: b.big ? .center : .leading, spacing: 6) {
                    Text(b.s).font(.system(size: 30, weight: .bold)).fixedSize(horizontal: false, vertical: true)
                    if !b.sub.isEmpty { Text(b.sub).font(.system(size: 23)).opacity(0.75).fixedSize(horizontal: false, vertical: true) }
                    if !b.chips.isEmpty { ViewThatFits(in: .horizontal) { Chips(chips: b.chips); VStack(alignment: .leading, spacing: 5) { ForEach(0..<(b.chips.count + 2) / 3, id: \.self) { i in Chips(chips: Array(b.chips[(i * 3)..<min(b.chips.count, i * 3 + 3)])) } } } }
                }.multilineTextAlignment(b.big ? .center : .leading).frame(maxWidth: .infinity, alignment: b.big ? .center : .leading)
                if b.on { Image(systemName: "checkmark.circle.fill").font(.system(size: 34)).foregroundStyle(Color.good) }
            }.padding(.horizontal, 24).padding(.vertical, 17)
        }.buttonStyle(Tile(fill: b.big ? .bad : .white, text: b.big ? .white : .ink, on: b.on)).disabled(b.off).opacity(b.off ? 0.45 : 1)
    }
}
struct Tile: ButtonStyle {
    @Environment(\.isFocused) private var f; let fill: Color; let text: Color; let on: Bool
    func makeBody(configuration c: Configuration) -> some View {
        c.label.foregroundStyle(text).background(fill).clipShape(RoundedRectangle(cornerRadius: 22))
            .overlay(RoundedRectangle(cornerRadius: 22).strokeBorder(f ? Color(hex: "#ffd84a") : on ? Color.good : .clear, lineWidth: f ? 8 : 4))
            .scaleEffect(c.isPressed ? 0.98 : f ? 1.035 : 1).shadow(color: .black.opacity(f ? 0.4 : 0.12), radius: f ? 22 : 5, y: f ? 12 : 3).animation(.easeOut(duration: 0.15), value: f)
    }
}
struct Pill: ButtonStyle {
    @Environment(\.isFocused) private var f
    func makeBody(configuration c: Configuration) -> some View { c.label.font(.system(size: 25, weight: .bold)).foregroundStyle(f ? .white : Color.sky).padding(.horizontal, 20).padding(.vertical, 8).background(f ? Color.sky : Color.soft).clipShape(Capsule()).scaleEffect(f ? 1.08 : 1) }
}
struct Slide: View {
    @EnvironmentObject var g: Engine; let b: Block; let you: Color
    var body: some View {
        HStack(spacing: 20) {
            Button("−") { g.set(b.id, "\(Int(max(b.lo, b.v - 1)))") }.buttonStyle(Pill()); Bar(pct: (b.v - b.lo) / max(1, b.hi - b.lo) * 100, color: Color(hex: "#ffd84a")).frame(height: 18); Button("+") { g.set(b.id, "\(Int(min(b.hi, b.v + 1)))") }.buttonStyle(Pill())
            Text("\(Int(b.v))").font(.system(size: 34, weight: .black)).foregroundStyle(.white).frame(width: 60)
        }.focusSection()
    }
}
struct Stepper2: View {
    @EnvironmentObject var g: Engine; let b: Block; var ink = Color.white
    var body: some View {
        HStack(spacing: 18) {
            Text(b.s).font(.system(size: 26, weight: .semibold)).foregroundStyle(ink).frame(maxWidth: .infinity, alignment: .leading).fixedSize(horizontal: false, vertical: true)
            Button("−") { g.tap(Int(b.lo)) }.buttonStyle(Pill()).disabled(b.off); Text(b.val).font(.system(size: 34, weight: .black)).foregroundStyle(ink).frame(width: 60); Button("+") { g.tap(Int(b.hi)) }.buttonStyle(Pill()).disabled(b.on)
        }.focusSection()
    }
}
struct NameField: View {
    @EnvironmentObject var g: Engine; let b: Block; @State private var t = ""
    var body: some View { TextField(b.sub.isEmpty ? "Name" : b.sub, text: $t).environment(\.colorScheme, .dark).onAppear { t = b.s }.onChange(of: t) { _, v in g.set(b.id, v) } }
}
