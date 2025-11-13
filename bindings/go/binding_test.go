package tree_sitter_jsondotnet_test

import (
	"testing"

	tree_sitter "github.com/tree-sitter/go-tree-sitter"
	tree_sitter_jsondotnet "github.com/actioninja/tree-sitter-jsondotnet/bindings/go"
)

func TestCanLoadGrammar(t *testing.T) {
	language := tree_sitter.NewLanguage(tree_sitter_jsondotnet.Language())
	if language == nil {
		t.Errorf("Error loading Newtonsoft Json.NET grammar")
	}
}
