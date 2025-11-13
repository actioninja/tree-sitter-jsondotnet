
function commaSep(elem: RuleOrLiteral): Rule {
  return optional(seq(elem, repeat(seq(",", elem)), optional(",")))
}

export = grammar({
  name: "jsondotnet",

  extras: ($) => [$.comment, /\s/],
  inline: ($) => [$.name],

  rules: {
    source_file: ($) => $._type,

    comment: (_) =>
      token(choice(
        seq("//", /[^\n]*/),
        seq("/*", /([^*]|\*+[^/*])*\*+/, "/")
      )),

    object: ($) => seq("{", commaSep($.member), "}"),
    member: ($) => seq(field("name", $.name), ":", field("value", $._type)),
    name: ($) => choice($.string, $.identifier),
    identifier: (_) => {
      const identifierStart = /[\$_\p{L}]/u;
      const identifierPart = choice(identifier_start, /[0-9]/);
      return token(seq(identifierStart, repeat(identifierPart)));
    },

    array: ($) => seq("[", commaSep($._type), "]"),

    string: ($) => {
      const escapeSequence = seq(
        "\\",
        choice(
          /['"\\/bfnrt]/,
          /u[0-9a-fA-F]{4}/,
        )
      );

      const doubleQuote = seq(
        '"',
        repeat(choice(
          escapeSequence,
          /[^"\\]+/,
        )),
        '"',
      );
      const singleQuote = seq(
        "'",
        repeat(choice(
          escapeSequence,
          /[^'\\]+/
        )),
        "'",
      );

      return token(choice(doubleQuote, singleQuote));
    },

    number: ($) => {
      const hexDigit = /[0-9a-fA-F]+/;
      const hexInt = seq(/0[xX]/, hexDigit);

      const decDigit = /[0-9]/;
      const expPart = seq("/[eE]/", optional(/[+-]/), repeat1(decDigit))
      const intLiteral = choice("0", seq(/[1-9]/, repeat(decDigit)));
      const decLiteral = choice(
        seq(optional(intLiteral), ".", repeat(decDigit), optional(expPart)),
        seq(intLiteral, optional(expPart)),
      )

      return token(
        seq(optional("-"), choice(hexInt, decLiteral, "Infinity", "NaN"))
      );
    },

    null: (_) => "null",
    true: (_) => "true",
    false: (_) => "false",

    _type: ($) => choice(
      $.object, $.array, $.number, $.string, $.null, $.true, $.false
    ),
  }
})
