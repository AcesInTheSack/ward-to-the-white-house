import XCTest

/// Plays the game with nothing but the Apple TV remote.
final class RemoteTests: XCTestCase {
    func testRemotePlays() throws {
        let app = XCUIApplication(); app.launch(); sleep(4); let r = XCUIRemote.shared
        XCTAssertTrue(app.staticTexts["Ward to the White House"].waitForExistence(timeout: 20))
        r.press(.select); sleep(2)
        XCTAssertTrue(app.staticTexts["Build your candidate"].waitForExistence(timeout: 10), "Start game did not open")
        var g = SystemRandomNumberGenerator(), seen = Set<String>(), noFocus = 0
        for i in 0..<220 {
            switch Int.random(in: 0..<10, using: &g) { case 0...3: r.press(.down); case 4: r.press(.right); case 5: r.press(.left); case 6: r.press(.up); default: r.press(.select) }
            usleep(250_000)
            if i % 10 == 0 {
                XCTAssertEqual(app.state, .runningForeground, "App quit at step \(i)")
                let f = app.buttons.matching(NSPredicate(format: "hasFocus == true")).firstMatch
                if f.exists { seen.insert(f.label) } else { noFocus += 1 }
                if app.keyboards.count > 0 { r.press(.menu) }
            }
        }
        print("REMOTE focused items seen:", seen.count, "checks without a focused button:", noFocus, "of 22"); print("REMOTE samples:", seen.prefix(8).joined(separator: " / "))
        XCTAssertGreaterThan(seen.count, 4)
    }
}
