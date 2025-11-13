import XCTest
import SwiftTreeSitter
import TreeSitterJsondotnet

final class TreeSitterJsondotnetTests: XCTestCase {
    func testCanLoadGrammar() throws {
        let parser = Parser()
        let language = Language(language: tree_sitter_jsondotnet())
        XCTAssertNoThrow(try parser.setLanguage(language),
                         "Error loading Newtonsoft Json.NET grammar")
    }
}
