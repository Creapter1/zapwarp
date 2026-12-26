/*! Regular Expressions - by six-6 (vi) x CCW - LGPL-2.1
 *  From Gandi IDE's community extensions: https://github.com/Gandi-IDE/custom-extension/tree/708f0a7/extensions/six-6/regexp.js
 *  Put together into one file for ZapWarp; its own code is not changed.
 *  License text: LICENSE-LGPL-2.1.txt (next to this file) */
(() => {
  // ../gandi-ide/custom-extension/extensions/six-6/regexp.js
  var RegExpVI = class {
    constructor(runtime) {
      this.regexp = new RegExp("", "g");
      this.text = "";
      this.result = null;
      this.runtime = runtime;
      this._formatMessage = runtime.getFormatMessage({
        "zh-cn": {
          "RegExpVI.name": "\u6B63\u5219\u8868\u8FBE\u5F0Fvi",
          "RegExpVI.info.1": "\u521B\u5EFA\u5339\u914D\u6A21\u5F0F",
          "RegExpVI.info.2": "\u67E5\u627E\u6587\u672C",
          "RegExpVI.regexp.digit": "\u6570\u5B57",
          "RegExpVI.regexp.chars": "\u6570\u5B57\u5B57\u6BCD\u4E0B\u5212\u7EBF",
          "RegExpVI.regexp.white": "\u7A7A\u767D\u5B57\u7B26",
          "RegExpVI.regexp.nondigit": "\u975E\u6570\u5B57",
          "RegExpVI.regexp.notchars": "\u975E\u6570\u5B57\u5B57\u6BCD\u4E0B\u5212\u7EBF",
          "RegExpVI.regexp.notwhite": "\u975E\u7A7A\u767D\u5B57\u7B26",
          "RegExpVI.regexp.number": "\u6570",
          "RegExpVI.regexp.integer": "\u6574\u6570",
          "RegExpVI.regexp.positivenumber": "\u975E\u8D1F\u6570",
          "RegExpVI.regexp.positiveinteger": "\u975E\u8D1F\u6574\u6570",
          "RegExpVI.regexp.scientific": "\u79D1\u5B66\u8BB0\u6570\u6CD5",
          "RegExpVI.regexp.any": "\u4EFB\u610F\u5B57\u7B26",
          "RegExpVI.regexp.word": "\u82F1\u6587\u5355\u8BCD",
          "RegExpVI.regexp.upper": "\u5927\u5199\u5B57\u6BCD",
          "RegExpVI.regexp.lower": "\u5C0F\u5199\u5B57\u6BCD",
          "RegExpVI.regexp.chinese": "\u6C49\u5B57",
          "RegExpVI.range": "[INCLUDE] [TEXT] \u4E2D\u7684\u5B57\u7B26 [RANGE]",
          "RegExpVI.range.include": "\u5728",
          "RegExpVI.range.exclude": "\u4E0D\u5728",
          "RegExpVI.range.range": "(\u542F\u7528\u8303\u56F4)",
          "RegExpVI.range.norange": "(\u7981\u7528\u8303\u56F4)",
          "RegExpVI.text": "\u6587\u5B57 [TEXT]",
          "RegExpVI.quantifier": "[COUNT] [REGEXP]",
          "RegExpVI.quantifier.anyornone": "\u53EF\u9009\u7684\u4EFB\u610F\u4E2A",
          "RegExpVI.quantifier.anyornonelazy": "\u53EF\u9009\u7684\u4EFB\u610F\u4E2A (\u5C3D\u91CF\u5C11)",
          "RegExpVI.quantifier.optional": "\u53EF\u9009\u7684",
          "RegExpVI.quantifier.optionallazy": "\u53EF\u9009\u7684 (\u5C3D\u91CF\u65E0)",
          "RegExpVI.quantifier.any": "\u4EFB\u610F\u4E2A",
          "RegExpVI.quantifier.anylazy": "\u4EFB\u610F\u4E2A (\u5C3D\u91CF\u5C11)",
          "RegExpVI.countn": "[MODE] [N] \u4E2A [REGEXP]",
          "RegExpVI.countn.equal": "\u6070\u597D",
          "RegExpVI.countn.greater": "\u81F3\u5C11",
          "RegExpVI.countn.greaterlazy": "\u81F3\u5C11 (\u5C3D\u91CF\u5C11)",
          "RegExpVI.countrange": "[MODE] [X] \u5230 [Y] \u4E2A [REGEXP]",
          "RegExpVI.countrange.greedy": "(\u5C3D\u91CF\u591A)",
          "RegExpVI.countrange.lazy": "(\u5C3D\u91CF\u5C11)",
          "RegExpVI.group": "\u6355\u83B7\u7EC4: ([REGEXP])",
          "RegExpVI.groupreference": "\u7B2C [N] \u7EC4\u7684\u5185\u5BB9",
          "RegExpVI.concat": "[REGEXP1] \u548C [REGEXP2]",
          "RegExpVI.concatwithseparator": "[REGEXP1] \u548C [TEXT] \u548C [REGEXP2]",
          "RegExpVI.or": "[REGEXP1] \u6216\u8005 [REGEXP2]",
          "RegExpVI.findtext": "\u5728 [TEXT] \u91CC\u67E5\u627E [REGEXP]",
          "RegExpVI.findnext": "\u7EE7\u7EED\u67E5\u627E",
          "RegExpVI.isfound": "\u627E\u5230\u4E86?",
          "RegExpVI.foundtext": "\u627E\u5230\u7684\u6587\u672C",
          "RegExpVI.foundtextbegin": "\u627E\u5230\u7684\u6587\u672C\u5F00\u59CB\u4F4D\u7F6E",
          "RegExpVI.foundtextend": "\u627E\u5230\u7684\u6587\u672C\u7ED3\u675F\u4F4D\u7F6E",
          "RegExpVI.foundtextgroups": "\u627E\u5230\u7684\u7B2C [N] \u4E2A\u6355\u83B7\u7EC4\u7684\u5185\u5BB9",
          "RegExpVI.findall": "\u5728 [TEXT] \u91CC\u67E5\u627E\u6240\u6709 [REGEXP] \u5E76\u4FDD\u5B58\u5230\u5217\u8868 [LISTID]",
          "RegExpVI.split": "\u5728 [TEXT] \u91CC\u4EE5 [REGEXP] \u5206\u5272\u5E76\u4FDD\u5B58\u5230\u5217\u8868 [LISTID]",
          "RegExpVI.replace": "\u5C06 [TEXT] \u91CC\u7684\u6240\u6709 [REGEXP] \u66FF\u6362\u4E3A [DEST] [GROUP]",
          "RegExpVI.replace.group": "(\u4F7F\u7528\u5F15\u7528\u8BB0\u53F7)",
          "RegExpVI.replace.nogroup": "(\u4E0D\u4F7F\u7528\u5F15\u7528\u8BB0\u53F7)"
        },
        en: {
          "RegExpVI.name": "Regular expression vi",
          "RegExpVI.info.1": "Creating pattern",
          "RegExpVI.info.2": "Finding texts",
          "RegExpVI.regexp.digit": "digit",
          "RegExpVI.regexp.chars": "[a-zA-Z_]",
          "RegExpVI.regexp.white": "whitespace character",
          "RegExpVI.regexp.nondigit": "non-digit",
          "RegExpVI.regexp.notchars": "not [a-zA-Z_]",
          "RegExpVI.regexp.notwhite": "non-whitespace character",
          "RegExpVI.regexp.number": "number",
          "RegExpVI.regexp.integer": "integer",
          "RegExpVI.regexp.positivenumber": "non-negative number",
          "RegExpVI.regexp.positiveinteger": "non-negative integer",
          "RegExpVI.regexp.scientific": "scientific notation",
          "RegExpVI.regexp.any": "any character",
          "RegExpVI.regexp.word": "word",
          "RegExpVI.regexp.upper": "capital letter",
          "RegExpVI.regexp.lower": "lowercase letter",
          "RegExpVI.regexp.chinese": "Chinese character",
          "RegExpVI.range": "chars [INCLUDE] [RANGE] [TEXT]",
          "RegExpVI.range.include": "in",
          "RegExpVI.range.exclude": "not in",
          "RegExpVI.range.range": "(range enabled)",
          "RegExpVI.range.norange": "(range disabled)",
          "RegExpVI.text": "text [TEXT]",
          "RegExpVI.quantifier": "[COUNT] [REGEXP]",
          "RegExpVI.quantifier.anyornone": "any numbers or none of (greedy)",
          "RegExpVI.quantifier.anyornonelazy": "any numbers or none of (lazy)",
          "RegExpVI.quantifier.optional": "optional (greedy)",
          "RegExpVI.quantifier.optionallazy": "optional (lazy)",
          "RegExpVI.quantifier.any": "any numbers of (greedy)",
          "RegExpVI.quantifier.anylazy": "any numbers of (lazy)",
          "RegExpVI.countn": "[MODE] [N] [REGEXP]",
          "RegExpVI.countn.equal": "exactly",
          "RegExpVI.countn.greater": "at least (greedy)",
          "RegExpVI.countn.greaterlazy": "at least (lazy)",
          "RegExpVI.countrange": "[MODE] [X] to [Y] [REGEXP]",
          "RegExpVI.countrange.greedy": "(greedy)",
          "RegExpVI.countrange.lazy": "(lazy)",
          "RegExpVI.group": "group [REGEXP]",
          "RegExpVI.groupreference": "group [N]",
          "RegExpVI.concat": "[REGEXP1] and [REGEXP2]",
          "RegExpVI.concatwithseparator": "[REGEXP1] and [TEXT] and [REGEXP2]",
          "RegExpVI.or": "[REGEXP1] or [REGEXP2]",
          "RegExpVI.findtext": "find [REGEXP] in [TEXT]",
          "RegExpVI.findnext": "find next",
          "RegExpVI.isfound": "found?",
          "RegExpVI.foundtext": "found text",
          "RegExpVI.foundtextbegin": "begin index",
          "RegExpVI.foundtextend": "end index",
          "RegExpVI.foundtextgroups": "founded content of group [N]",
          "RegExpVI.findall": "find all [REGEXP] in [TEXT] and save to list [LISTID]",
          "RegExpVI.split": "split [TEXT] by [REGEXP] and save to list [LISTID]",
          "RegExpVI.replace": "replace all [REGEXP] in [TEXT] with [DEST] [GROUP]",
          "RegExpVI.replace.group": "(refs enabled)",
          "RegExpVI.replace.nogroup": "(refs disabled)"
        }
      });
    }
    /**
     * 翻译
     * @param {string} id
     * @returns {string}
     */
    formatMessage(id) {
      return this._formatMessage({
        id,
        default: id,
        description: id
      });
    }
    getInfo() {
      return {
        id: "RegExpVI",
        // 拓展id
        name: this.formatMessage("RegExpVI.name"),
        // 拓展名
        // docsURI: "https://www.baidu.com",
        color1: "#3333FF",
        color2: "#0000CC",
        blocks: [
          "---" + this.formatMessage("RegExpVI.info.1"),
          {
            opcode: "str",
            blockType: "reporter",
            text: this.formatMessage("RegExpVI.text"),
            arguments: {
              TEXT: {
                type: "string",
                defaultValue: ","
              }
            }
          },
          {
            opcode: "range",
            blockType: "reporter",
            text: this.formatMessage("RegExpVI.range"),
            arguments: {
              INCLUDE: {
                type: "string",
                menu: "CharsetInclude",
                defaultValue: "-"
              },
              RANGE: {
                type: "string",
                menu: "CharsetRange",
                defaultValue: "true"
              },
              TEXT: {
                type: "string",
                defaultValue: "a-zA-Z"
              }
            }
          },
          {
            opcode: "quantifier",
            blockType: "reporter",
            text: this.formatMessage("RegExpVI.quantifier"),
            arguments: {
              COUNT: {
                type: "string",
                menu: "CountPicker",
                defaultValue: "+"
              },
              REGEXP: {
                type: "string",
                menu: "RegExpPicker",
                defaultValue: "\\d"
              }
            }
          },
          {
            opcode: "countn",
            blockType: "reporter",
            text: this.formatMessage("RegExpVI.countn"),
            arguments: {
              N: {
                type: "number",
                defaultValue: 2
              },
              MODE: {
                type: "string",
                menu: "CountnumPicker",
                defaultValue: "}"
              },
              REGEXP: {
                type: "string",
                menu: "RegExpPicker",
                defaultValue: "\\d"
              }
            }
          },
          {
            opcode: "countrange",
            blockType: "reporter",
            text: this.formatMessage("RegExpVI.countrange"),
            arguments: {
              X: {
                type: "number",
                defaultValue: 2
              },
              Y: {
                type: "number",
                defaultValue: 3
              },
              MODE: {
                type: "string",
                menu: "CountrangePicker",
                defaultValue: "}"
              },
              REGEXP: {
                type: "string",
                menu: "RegExpPicker",
                defaultValue: "\\d"
              }
            }
          },
          {
            opcode: "or",
            blockType: "reporter",
            text: this.formatMessage("RegExpVI.or"),
            arguments: {
              REGEXP1: {
                type: "string",
                menu: "RegExpPicker",
                defaultValue: "-?[0-9]+"
              },
              REGEXP2: {
                type: "string",
                menu: "RegExpPicker",
                defaultValue: "[a-zA-Z']+"
              }
            }
          },
          {
            opcode: "concat",
            blockType: "reporter",
            text: this.formatMessage("RegExpVI.concat"),
            arguments: {
              REGEXP1: {
                type: "string",
                menu: "RegExpPicker",
                defaultValue: "[A-Z]"
              },
              REGEXP2: {
                type: "string",
                menu: "RegExpPicker",
                defaultValue: "\\d"
              }
            }
          },
          {
            opcode: "concatwithseparator",
            blockType: "reporter",
            text: this.formatMessage("RegExpVI.concatwithseparator"),
            arguments: {
              REGEXP1: {
                type: "string",
                menu: "RegExpPicker",
                defaultValue: "\\d"
              },
              TEXT: {
                type: "string",
                defaultValue: ","
              },
              REGEXP2: {
                type: "string",
                menu: "RegExpPicker",
                defaultValue: "[A-Z]"
              }
            }
          },
          {
            opcode: "group",
            blockType: "reporter",
            text: this.formatMessage("RegExpVI.group"),
            arguments: {
              REGEXP: {
                type: "string",
                menu: "RegExpPicker",
                defaultValue: "[a-zA-Z']+"
              }
            }
          },
          {
            opcode: "groupreference",
            blockType: "reporter",
            text: this.formatMessage("RegExpVI.groupreference"),
            arguments: {
              N: {
                type: "number",
                defaultValue: 1
              }
            }
          },
          "---" + this.formatMessage("RegExpVI.info.2"),
          {
            opcode: "findtext",
            blockType: "command",
            text: this.formatMessage("RegExpVI.findtext"),
            arguments: {
              REGEXP: {
                type: "string",
                menu: "RegExpPicker",
                defaultValue: "-?[0-9]+(?:\\.[0-9]*)?"
              },
              TEXT: {
                type: "string",
                defaultValue: "I have 23 apples."
              }
            }
          },
          {
            opcode: "findnext",
            blockType: "command",
            text: this.formatMessage("RegExpVI.findnext"),
            arguments: {}
          },
          {
            opcode: "isfound",
            blockType: "Boolean",
            text: this.formatMessage("RegExpVI.isfound"),
            arguments: {}
          },
          {
            opcode: "foundtext",
            blockType: "reporter",
            text: this.formatMessage("RegExpVI.foundtext"),
            arguments: {}
          },
          {
            opcode: "foundtextbegin",
            blockType: "reporter",
            text: this.formatMessage("RegExpVI.foundtextbegin"),
            arguments: {}
          },
          {
            opcode: "foundtextend",
            blockType: "reporter",
            text: this.formatMessage("RegExpVI.foundtextend"),
            arguments: {}
          },
          {
            opcode: "foundtextgroups",
            blockType: "reporter",
            text: this.formatMessage("RegExpVI.foundtextgroups"),
            arguments: {
              N: {
                type: "number",
                defaultValue: 1
              }
            }
          },
          {
            opcode: "findall",
            blockType: "command",
            text: this.formatMessage("RegExpVI.findall"),
            arguments: {
              REGEXP: {
                type: "string",
                menu: "RegExpPicker",
                defaultValue: "-?[0-9]+(?:\\.[0-9]*)?"
              },
              TEXT: {
                type: "string",
                defaultValue: "I have 23 45."
              },
              LISTID: {
                type: "string",
                menu: "List"
              }
            }
          },
          {
            opcode: "split",
            blockType: "command",
            text: this.formatMessage("RegExpVI.split"),
            arguments: {
              REGEXP: {
                type: "string",
                menu: "RegExpPicker",
                defaultValue: "-?[0-9]+(?:\\.[0-9]*)?"
              },
              TEXT: {
                type: "string",
                defaultValue: "I have 23 apples."
              },
              LISTID: {
                type: "string",
                menu: "List"
              }
            }
          },
          {
            opcode: "replace",
            blockType: "reporter",
            text: this.formatMessage("RegExpVI.replace"),
            arguments: {
              REGEXP: {
                type: "string",
                menu: "RegExpPicker",
                defaultValue: "-?[0-9]+(?:\\.[0-9]*)?"
              },
              TEXT: {
                type: "string",
                defaultValue: "I have 23 apples."
              },
              DEST: {
                type: "string",
                defaultValue: "45"
              },
              GROUP: {
                type: "string",
                menu: "ReplaceGroup",
                defaultValue: "false"
              }
            }
          }
        ],
        menus: {
          RegExpPicker: {
            items: [{
              text: this.formatMessage("RegExpVI.regexp.digit"),
              value: "\\d"
            }, {
              text: this.formatMessage("RegExpVI.regexp.chars"),
              value: "\\w"
            }, {
              text: this.formatMessage("RegExpVI.regexp.white"),
              value: "\\s"
            }, {
              text: this.formatMessage("RegExpVI.regexp.nondigit"),
              value: "\\D"
            }, {
              text: this.formatMessage("RegExpVI.regexp.notchars"),
              value: "\\W"
            }, {
              text: this.formatMessage("RegExpVI.regexp.notwhite"),
              value: "\\S"
            }, {
              text: this.formatMessage("RegExpVI.regexp.number"),
              value: "-?[0-9]+(?:\\.[0-9]*)?"
            }, {
              text: this.formatMessage("RegExpVI.regexp.integer"),
              value: "-?[0-9]+"
            }, {
              text: this.formatMessage("RegExpVI.regexp.positivenumber"),
              value: "[0-9]+(?:\\.[0-9]*)?"
            }, {
              text: this.formatMessage("RegExpVI.regexp.positiveinteger"),
              value: "[0-9]+"
            }, {
              text: this.formatMessage("RegExpVI.regexp.scientific"),
              value: "-?[0-9]+(?:\\.[0-9]*)?(?:[eE]-?[0-9]+)"
            }, {
              text: this.formatMessage("RegExpVI.regexp.any"),
              value: "."
            }, {
              text: this.formatMessage("RegExpVI.regexp.word"),
              value: "[a-zA-Z']+"
            }, {
              text: this.formatMessage("RegExpVI.regexp.upper"),
              value: "[A-Z]"
            }, {
              text: this.formatMessage("RegExpVI.regexp.lower"),
              value: "[a-z]"
            }, {
              text: this.formatMessage("RegExpVI.regexp.chinese"),
              value: "[\u4E00-\u9FA5]"
            }],
            acceptReporters: true
          },
          CountPicker: {
            items: [{
              text: this.formatMessage("RegExpVI.quantifier.anyornone"),
              value: "*"
            }, {
              text: this.formatMessage("RegExpVI.quantifier.any"),
              value: "+"
            }, {
              text: this.formatMessage("RegExpVI.quantifier.optional"),
              value: "?"
            }, {
              text: this.formatMessage("RegExpVI.quantifier.anyornonelazy"),
              value: "*?"
            }, {
              text: this.formatMessage("RegExpVI.quantifier.anylazy"),
              value: "+?"
            }, {
              text: this.formatMessage("RegExpVI.quantifier.optionallazy"),
              value: "??"
            }]
          },
          CountnumPicker: {
            items: [{
              text: this.formatMessage("RegExpVI.countn.equal"),
              value: "}"
            }, {
              text: this.formatMessage("RegExpVI.countn.greater"),
              value: ",}"
            }, {
              text: this.formatMessage("RegExpVI.countn.greaterlazy"),
              value: ",}?"
            }]
          },
          CountrangePicker: {
            items: [{
              text: this.formatMessage("RegExpVI.countrange.lazy"),
              value: "}?"
            }, {
              text: this.formatMessage("RegExpVI.countrange.greedy"),
              value: "}"
            }]
          },
          CharsetInclude: {
            items: [{
              text: this.formatMessage("RegExpVI.range.include"),
              value: "-"
            }, {
              text: this.formatMessage("RegExpVI.range.exclude"),
              value: "-^"
            }]
          },
          CharsetRange: {
            items: [{
              text: this.formatMessage("RegExpVI.range.range"),
              value: "true"
            }, {
              text: this.formatMessage("RegExpVI.range.norange"),
              value: "false"
            }]
          },
          ReplaceGroup: {
            items: [{
              text: this.formatMessage("RegExpVI.replace.group"),
              value: "true"
            }, {
              text: this.formatMessage("RegExpVI.replace.nogroup"),
              value: "false"
            }]
          },
          List: {
            items: "_getListOfList"
          }
        }
      };
    }
    /**
     * 正则表达式范围
     * @param {object} args
     * @param {SCarg} args.TEXT 要匹配的字符
     * @param {SCarg} args.INCLUDE 包含(-)还是排除(-^)
     * @param {SCarg} args.RANGE 是否使用 A-B 表示范围
     * @returns {string}
     */
    range(args) {
      const re = /[\\\]^]/g;
      let text = String(args.TEXT);
      if (args.RANGE === "true") {
        text = text.replace(/.-./g, (x) => {
          const a = x.codePointAt(0);
          const b = x.codePointAt(2);
          const ac = x[0];
          const bc = x[2];
          if (a === void 0 || b === void 0 || ac === void 0 || bc === void 0) {
            throw new Error("\u4E0D\u53EF\u80FD\u53D1\u751F\u6B64\u60C5\u51B5");
          }
          if (a < b) return x;
          else if (a === b) return ac;
          else return bc + "-" + ac;
        });
      } else {
        if (text.includes("-")) {
          text = "-" + text.replace(/-/g, "");
        }
      }
      return "[" + String(args.INCLUDE).slice(1) + String(text).replace(re, "\\$&") + "]";
    }
    /**
     * 匹配文本
     * @param {object} args
     * @param {SCarg} args.TEXT 要匹配的字符
     * @returns {string}
     */
    str(args) {
      const re = /[\\[\].*?+(){}^$|]/g;
      return String(args.TEXT).replace(re, "\\$&");
    }
    /**
     * 用分隔符连接两个正则表达式
     * @param {object} args
     * @param {SCarg} args.REGEXP1
     * @param {SCarg} args.TEXT 分隔符
     * @param {SCarg} args.REGEXP2
     * @returns {string}
     */
    concatwithseparator(args) {
      return "(?:" + String(args.REGEXP1) + ")(?:" + this.str(args) + ")(?:" + String(args.REGEXP2) + ")";
    }
    /**
     * 直接连接两个正则表达式
     * @param {object} args
     * @param {SCarg} args.REGEXP1
     * @param {SCarg} args.REGEXP2
     * @returns {string}
     */
    concat(args) {
      return "(?:" + String(args.REGEXP1) + ")(?:" + String(args.REGEXP2) + ")";
    }
    /**
     * 或者
     * @param {object} args
     * @param {SCarg} args.REGEXP1
     * @param {SCarg} args.REGEXP2
     * @returns {string}
     */
    or(args) {
      return "(?:" + String(args.REGEXP1) + ")|(?:" + String(args.REGEXP2) + ")";
    }
    /**
     * 数量词
     * @param {object} args
     * @param {SCarg} args.REGEXP
     * @param {SCarg} args.COUNT (* ? *? ?? + +?)
     * @returns {string}
     */
    quantifier(args) {
      return "(?:" + String(args.REGEXP) + ")" + String(args.COUNT);
    }
    /**
     * 数量(1)
     * @param {object} args
     * @param {SCarg} args.REGEXP
     * @param {SCarg} args.MODE (} }?)
     * @param {SCarg} args.N 数量
     * @returns {string}
     */
    countn(args) {
      let n = Math.floor(Number(args.N));
      if (n < 0) n = 0;
      return "(?:" + String(args.REGEXP) + "){" + n + String(args.MODE);
    }
    /**
     * 数量(2)
     * @param {object} args
     * @param {SCarg} args.REGEXP
     * @param {SCarg} args.MODE (} }?)
     * @param {SCarg} args.X 数量
     * @param {SCarg} args.Y 数量
     * @returns {string}
     */
    countrange(args) {
      let x = Math.floor(Number(args.X));
      let y = Math.floor(Number(args.Y));
      if (x < 0) x = 0;
      if (y < 0) y = 0;
      if (x > y) {
        const t = x;
        x = y;
        y = t;
      }
      return "(?:" + String(args.REGEXP) + "){" + (x === y ? x : x + "," + y) + String(args.MODE);
    }
    /**
     * 新的捕获组
     * @param {object} args
     * @param {SCarg} args.REGEXP
     * @returns {string}
     */
    group(args) {
      return "(" + String(args.REGEXP) + ")";
    }
    /**
     * 捕获组引用
     * @param {object} args
     * @param {SCarg} args.N
     * @returns {string}
     */
    groupreference(args) {
      const N = Math.floor(Number(args.N));
      return N > 0 ? "\\" + N : "";
    }
    /**
     * 查找文本
     * @param {object} args
     * @param {SCarg} args.REGEXP 表达式
     * @param {SCarg} args.TEXT 文本
     * @returns {void}
     */
    findtext(args) {
      try {
        this.regexp = new RegExp(String(args.REGEXP), "g");
      } catch (e) {
        this.regexp = new RegExp("", "g");
        this.text = "";
        this.result = null;
        return;
      }
      this.text = String(args.TEXT);
      this.result = this.regexp.exec(this.text);
    }
    /**
     * 查找下一个
     * @returns {void}
     */
    findnext() {
      if (this.result !== null) {
        if (this.result[0] !== void 0 && this.result[0].length === 0)
          this.regexp.lastIndex++;
        this.result = this.regexp.exec(this.text);
      }
    }
    /**
     * 找到了？
     * @returns {boolean}
     */
    isfound() {
      return this.result !== null;
    }
    /**
     * 找到的文本
     * @returns {string}
     */
    foundtext() {
      return this.result === null ? "" : this.result[0] === void 0 ? "" : this.result[0];
    }
    /**
     * 找到的文本的开始位置
     * @returns {number}
     */
    foundtextbegin() {
      return this.regexp.lastIndex - this.foundtext().length + 1;
    }
    /**
     * 找到的文本的结束位置
     * @returns {number}
     */
    foundtextend() {
      return this.regexp.lastIndex;
    }
    /**
     * 找到的捕获组
     * @param {object} args
     * @param {SCarg} args.N
     * @returns {string}
     */
    foundtextgroups(args) {
      if (this.result === null) return "";
      const N = Math.floor(Number(args.N));
      const result = this.result[N];
      return result === void 0 ? "" : result;
    }
    /**
     * 找到全部并填进列表
     * @param {object} args
     * @param {SCarg} args.REGEXP
     * @param {SCarg} args.TEXT
     * @param {SCarg} args.LISTID
     * @param {Util} util
     * @returns {void}
     */
    findall(args, util) {
      let regexp;
      const result = [];
      try {
        regexp = new RegExp(String(args.REGEXP), "g");
      } catch (e) {
        return;
      }
      const text = String(args.TEXT);
      let res;
      while (res = regexp.exec(text), res !== null) {
        result.push(res[0]);
      }
      const vari = util.target.lookupVariableById(args.LISTID);
      if (vari !== null)
        vari.value = result;
    }
    /**
     * 按照正则表达式分割
     * @param {object} args
     * @param {SCarg} args.REGEXP
     * @param {SCarg} args.TEXT
     * @param {SCarg} args.LISTID
     * @param {Util} util
     * @returns {void}
     */
    split(args, util) {
      let regexp;
      let result = [];
      try {
        regexp = new RegExp(String(args.REGEXP), "g");
      } catch (e) {
        return;
      }
      const text = String(args.TEXT);
      result = text.split(regexp);
      const vari = util.target.lookupVariableById(args.LISTID);
      if (vari !== null)
        vari.value = result;
    }
    /**
     * 按照正则表达式替换
     * @param {object} args
     * @param {SCarg} args.TEXT
     * @param {SCarg} args.REGEXP 替换前
     * @param {SCarg} args.DEST 替换后
     * @param {SCarg} args.GROUP 是否使用替换标记
     * @returns {string}
     */
    replace(args) {
      let regexp;
      try {
        regexp = new RegExp(String(args.REGEXP), "g");
      } catch (e) {
        return "";
      }
      const text = String(args.TEXT);
      let dest = String(args.DEST);
      if (String(args.GROUP) === "false") {
        dest = dest.replace(/\$/g, "$$$$");
      }
      return text.replace(regexp, dest);
    }
    /**
     * 获取‘列表的列表’
     * @returns {{text: string, value: string}[]}
     */
    _getListOfList() {
      if (this.runtime === void 0) {
        return [];
      }
      const list = [];
      let varis = this.runtime._stageTarget.variables;
      Object.keys(varis).forEach((i) => {
        const v = varis[i];
        if (v.type === "list") {
          list.push({
            text: v.name,
            value: v.id
          });
        }
      });
      if (this.runtime._editingTarget !== null && !this.runtime._editingTarget.isStage) {
        varis = this.runtime._editingTarget.variables;
        Object.keys(varis).forEach((i) => {
          const v = varis[i];
          if (v.type === "list") {
            list.push({
              text: v.name,
              value: v.id
            });
          }
        });
      }
      if (list.length === 0) {
        list.push({
          text: "?",
          value: "?"
        });
      }
      list.sort(function(a, b) {
        return a.text < b.text ? -1 : a.text > b.text ? 1 : 0;
      });
      return list;
    }
  };
  window.tempExt = {
    Extension: RegExpVI,
    info: {
      name: "RegExpVI.name",
      description: "RegExpVI.descp",
      extensionId: "RegExpVI",
      featured: true,
      disabled: false,
      collaborator: "vi"
    },
    l10n: {
      "zh-cn": {
        "RegExpVI.name": "\u6B63\u5219\u8868\u8FBE\u5F0Fvi",
        "RegExpVI.descp": "\u7528\u79EF\u6728\u521B\u5EFA\u6B63\u5219\u8868\u8FBE\u5F0F\u5E76\u5339\u914D\u6587\u672C\u3002"
      },
      en: {
        "RegExpVI.name": "Regular expression vi",
        "RegExpVI.descp": "Create RegExp and find texts."
      }
    }
  };
})();
