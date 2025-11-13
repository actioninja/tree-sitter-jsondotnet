// swift-tools-version:5.3

import Foundation
import PackageDescription

var sources = ["src/parser.c"]
if FileManager.default.fileExists(atPath: "src/scanner.c") {
    sources.append("src/scanner.c")
}

let package = Package(
    name: "TreeSitterJsondotnet",
    products: [
        .library(name: "TreeSitterJsondotnet", targets: ["TreeSitterJsondotnet"]),
    ],
    dependencies: [
        .package(name: "SwiftTreeSitter", url: "https://github.com/tree-sitter/swift-tree-sitter", from: "0.9.0"),
    ],
    targets: [
        .target(
            name: "TreeSitterJsondotnet",
            dependencies: [],
            path: ".",
            sources: sources,
            resources: [
                .copy("queries")
            ],
            publicHeadersPath: "bindings/swift",
            cSettings: [.headerSearchPath("src")]
        ),
        .testTarget(
            name: "TreeSitterJsondotnetTests",
            dependencies: [
                "SwiftTreeSitter",
                "TreeSitterJsondotnet",
            ],
            path: "bindings/swift/TreeSitterJsondotnetTests"
        )
    ],
    cLanguageStandard: .c11
)
