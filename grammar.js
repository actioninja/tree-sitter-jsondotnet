"use strict";
function commaSep(elem) {
    return optional(seq(elem, repeat(seq(",", elem)), optional(",")));
}
module.exports = grammar({
    name: "jsondotnet",
    extras: ($) => [$.comment, /\s/],
    inline: ($) => [$.name],
    rules: {
        source_file: ($) => $._type,
        comment: (_) => token(choice(seq("//", /[^\n]*/), seq("/*", /([^*]|\*+[^/*])*\*+/, "/"))),
        object: ($) => seq("{", commaSep($.member), "}"),
        member: ($) => seq(field("name", $.name), ":", field("value", $._type)),
        name: ($) => choice($.string, $.identifier),
        identifier: (_) => {
            const identifier_start = /[\$_\p{L}]/u;
            const identifier_part = choice(identifier_start, /[0-9]/);
            return token(seq(identifier_start, repeat(identifier_part)));
        },
        array: ($) => seq("[", commaSep($._type), "]"),
        string: ($) => {
            const escapeSequence = seq("\\", choice(/['"\\/bfnrt]/, /u[0-9a-fA-F]{4}/));
            const doubleQuote = seq('"', repeat(choice(escapeSequence, /[^"\\]+/)), '"');
            const singleQuote = seq("'", repeat(choice(escapeSequence, /[^'\\]+/)), "'");
            return token(choice(doubleQuote, singleQuote));
        },
        number: ($) => {
            const hex_digit = /[0-9a-fA-F]+/;
            const hex_int = seq(/0[xX]/, hex_digit);
            const dec_digit = /[0-9]/;
            const exp_part = seq("/[eE]/", optional(/[+-]/), repeat1(dec_digit));
            const int_literal = choice("0", seq(/[1-9]/, repeat(dec_digit)));
            const dec_literal = choice(seq(optional(int_literal), ".", repeat(dec_digit), optional(exp_part)), seq(int_literal, optional(exp_part)));
            return token(seq(optional("-"), choice(hex_int, dec_literal, "Infinity", "NaN")));
        },
        null: (_) => "null",
        true: (_) => "true",
        false: (_) => "false",
        _type: ($) => choice($.object, $.array, $.number, $.string, $.null, $.true, $.false),
    }
});
