/*! Archive Code - by Arkos @ CCW - LGPL-2.1
 *  From Gandi IDE's community extensions: https://github.com/Gandi-IDE/custom-extension/tree/708f0a7/extensions/Arkos/Archivecode.js
 *  Put together into one file for ZapWarp; its own code is not changed.
 *  License text: LICENSE-LGPL-2.1.txt (next to this file) */
(() => {
  // ../gandi-ide/custom-extension/utils/color.js
  var Color = class _Color {
    /**
     * @typedef {object} RGBObject - An object representing a color in RGB format.
     * @property {number} r - the red component, in the range [0, 255].
     * @property {number} g - the green component, in the range [0, 255].
     * @property {number} b - the blue component, in the range [0, 255].
     */
    /**
     * @typedef {object} HSVObject - An object representing a color in HSV format.
     * @property {number} h - hue, in the range [0-359).
     * @property {number} s - saturation, in the range [0,1].
     * @property {number} v - value, in the range [0,1].
     */
    /** @type {RGBObject} */
    static get RGB_BLACK() {
      return { r: 0, g: 0, b: 0 };
    }
    /** @type {RGBObject} */
    static get RGB_WHITE() {
      return { r: 255, g: 255, b: 255 };
    }
    /**
     * Convert a Scratch decimal color to a hex string, #RRGGBB.
     * @param {number} decimal RGB color as a decimal.
     * @return {string} RGB color as #RRGGBB hex string.
     */
    static decimalToHex(decimal) {
      if (decimal < 0) {
        decimal += 16777215 + 1;
      }
      let hex = Number(decimal).toString(16);
      hex = `#${"000000".substr(0, 6 - hex.length)}${hex}`;
      return hex;
    }
    /**
     * Convert a Scratch decimal color to an RGB color object.
     * @param {number} decimal RGB color as decimal.
     * @return {RGBObject} rgb - {r: red [0,255], g: green [0,255], b: blue [0,255]}.
     */
    static decimalToRgb(decimal) {
      const a = decimal >> 24 & 255;
      const r = decimal >> 16 & 255;
      const g = decimal >> 8 & 255;
      const b = decimal & 255;
      return { r, g, b, a: a > 0 ? a : 255 };
    }
    /**
     * Convert a hex color (e.g., F00, #03F, #0033FF) to an RGB color object.
     * CC-BY-SA Tim Down:
     * https://stackoverflow.com/questions/5623838/rgb-to-hex-and-hex-to-rgb
     * @param {!string} hex Hex representation of the color.
     * @return {RGBObject} null on failure, or rgb: {r: red [0,255], g: green [0,255], b: blue [0,255]}.
     */
    static hexToRgb(hex) {
      const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
      hex = hex.replace(shorthandRegex, (m, r, g, b) => r + r + g + g + b + b);
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
      } : null;
    }
    /**
     * Convert an RGB color object to a hex color.
     * @param {RGBObject} rgb - {r: red [0,255], g: green [0,255], b: blue [0,255]}.
     * @return {!string} Hex representation of the color.
     */
    static rgbToHex(rgb) {
      return _Color.decimalToHex(_Color.rgbToDecimal(rgb));
    }
    /**
     * Convert an RGB color object to a Scratch decimal color.
     * @param {RGBObject} rgb - {r: red [0,255], g: green [0,255], b: blue [0,255]}.
     * @return {!number} Number representing the color.
     */
    static rgbToDecimal(rgb) {
      return (rgb.r << 16) + (rgb.g << 8) + rgb.b;
    }
    /**
    * Convert a hex color (e.g., F00, #03F, #0033FF) to a decimal color number.
    * @param {!string} hex Hex representation of the color.
    * @return {!number} Number representing the color.
    */
    static hexToDecimal(hex) {
      return _Color.rgbToDecimal(_Color.hexToRgb(hex));
    }
    /**
     * Convert an HSV color to RGB format.
     * @param {HSVObject} hsv - {h: hue [0,360), s: saturation [0,1], v: value [0,1]}
     * @return {RGBObject} rgb - {r: red [0,255], g: green [0,255], b: blue [0,255]}.
     */
    static hsvToRgb(hsv) {
      let h = hsv.h % 360;
      if (h < 0) h += 360;
      const s = Math.max(0, Math.min(hsv.s, 1));
      const v = Math.max(0, Math.min(hsv.v, 1));
      const i = Math.floor(h / 60);
      const f = h / 60 - i;
      const p = v * (1 - s);
      const q = v * (1 - s * f);
      const t = v * (1 - s * (1 - f));
      let r;
      let g;
      let b;
      switch (i) {
        default:
        case 0:
          r = v;
          g = t;
          b = p;
          break;
        case 1:
          r = q;
          g = v;
          b = p;
          break;
        case 2:
          r = p;
          g = v;
          b = t;
          break;
        case 3:
          r = p;
          g = q;
          b = v;
          break;
        case 4:
          r = t;
          g = p;
          b = v;
          break;
        case 5:
          r = v;
          g = p;
          b = q;
          break;
      }
      return {
        r: Math.floor(r * 255),
        g: Math.floor(g * 255),
        b: Math.floor(b * 255)
      };
    }
    /**
     * Convert an RGB color to HSV format.
     * @param {RGBObject} rgb - {r: red [0,255], g: green [0,255], b: blue [0,255]}.
     * @return {HSVObject} hsv - {h: hue [0,360), s: saturation [0,1], v: value [0,1]}
     */
    static rgbToHsv(rgb) {
      const r = rgb.r / 255;
      const g = rgb.g / 255;
      const b = rgb.b / 255;
      const x = Math.min(Math.min(r, g), b);
      const v = Math.max(Math.max(r, g), b);
      let h = 0;
      let s = 0;
      if (x !== v) {
        const f = r === x ? g - b : g === x ? b - r : r - g;
        const i = r === x ? 3 : g === x ? 5 : 1;
        h = (i - f / (v - x)) * 60 % 360;
        s = (v - x) / v;
      }
      return { h, s, v };
    }
    /**
     * Linear interpolation between rgb0 and rgb1.
     * @param {RGBObject} rgb0 - the color corresponding to fraction1 <= 0.
     * @param {RGBObject} rgb1 - the color corresponding to fraction1 >= 1.
     * @param {number} fraction1 - the interpolation parameter. If this is 0.5, for example, mix the two colors equally.
     * @return {RGBObject} the interpolated color.
     */
    static mixRgb(rgb0, rgb1, fraction1) {
      if (fraction1 <= 0) return rgb0;
      if (fraction1 >= 1) return rgb1;
      const fraction0 = 1 - fraction1;
      return {
        r: fraction0 * rgb0.r + fraction1 * rgb1.r,
        g: fraction0 * rgb0.g + fraction1 * rgb1.g,
        b: fraction0 * rgb0.b + fraction1 * rgb1.b
      };
    }
  };
  var color_default = Color;

  // ../gandi-ide/custom-extension/utils/cast.js
  var Cast = class _Cast {
    /**
     * Scratch cast to number.
     * Treats NaN as 0.
     * In Scratch 2.0, this is captured by `interp.numArg.`
     * @param {*} value Value to cast to number.
     * @return {number} The Scratch-casted number value.
     */
    static toNumber(value) {
      if (typeof value === "number") {
        if (Number.isNaN(value)) {
          return 0;
        }
        return value;
      }
      const n = Number(value);
      if (Number.isNaN(n)) {
        return 0;
      }
      return n;
    }
    /**
     * Scratch cast to boolean.
     * In Scratch 2.0, this is captured by `interp.boolArg.`
     * Treats some string values differently from JavaScript.
     * @param {*} value Value to cast to boolean.
     * @return {boolean} The Scratch-casted boolean value.
     */
    static toBoolean(value) {
      if (typeof value === "boolean") {
        return value;
      }
      if (typeof value === "string") {
        if (value === "" || value === "0" || value.toLowerCase() === "false") {
          return false;
        }
        return true;
      }
      return Boolean(value);
    }
    /**
     * Scratch cast to string.
     * @param {*} value Value to cast to string.
     * @return {string} The Scratch-casted string value.
     */
    static toString(value) {
      return String(value);
    }
    /**
     * Cast any Scratch argument to an RGB color array to be used for the renderer.
     * @param {*} value Value to convert to RGB color array.
     * @return {Array.<number>} [r,g,b], values between 0-255.
     */
    static toRgbColorList(value) {
      const color = _Cast.toRgbColorObject(value);
      return [color.r, color.g, color.b];
    }
    /**
     * Cast any Scratch argument to an RGB color object to be used for the renderer.
     * @param {*} value Value to convert to RGB color object.
     * @return {RGBOject} [r,g,b], values between 0-255.
     */
    static toRgbColorObject(value) {
      let color;
      if (typeof value === "string" && value.substring(0, 1) === "#") {
        color = color_default.hexToRgb(value);
        if (!color) color = { r: 0, g: 0, b: 0, a: 255 };
      } else {
        color = color_default.decimalToRgb(_Cast.toNumber(value));
      }
      return color;
    }
    /**
     * Determine if a Scratch argument is a white space string (or null / empty).
     * @param {*} val value to check.
     * @return {boolean} True if the argument is all white spaces or null / empty.
     */
    static isWhiteSpace(val) {
      return val === null || typeof val === "string" && val.trim().length === 0;
    }
    /**
     * Compare two values, using Scratch cast, case-insensitive string compare, etc.
     * In Scratch 2.0, this is captured by `interp.compare.`
     * @param {*} v1 First value to compare.
     * @param {*} v2 Second value to compare.
     * @returns {number} Negative number if v1 < v2; 0 if equal; positive otherwise.
     */
    static compare(v1, v2) {
      let n1 = Number(v1);
      let n2 = Number(v2);
      if (n1 === 0 && _Cast.isWhiteSpace(v1)) {
        n1 = NaN;
      } else if (n2 === 0 && _Cast.isWhiteSpace(v2)) {
        n2 = NaN;
      }
      if (isNaN(n1) || isNaN(n2)) {
        const s1 = String(v1).toLowerCase();
        const s2 = String(v2).toLowerCase();
        if (s1 < s2) {
          return -1;
        } else if (s1 > s2) {
          return 1;
        }
        return 0;
      }
      if (n1 === Infinity && n2 === Infinity || n1 === -Infinity && n2 === -Infinity) {
        return 0;
      }
      return n1 - n2;
    }
    /**
     * Determine if a Scratch argument number represents a round integer.
     * @param {*} val Value to check.
     * @return {boolean} True if number looks like an integer.
     */
    static isInt(val) {
      if (typeof val === "number") {
        if (isNaN(val)) {
          return true;
        }
        return val === parseInt(val, 10);
      } else if (typeof val === "boolean") {
        return true;
      } else if (typeof val === "string") {
        return val.indexOf(".") < 0;
      }
      return false;
    }
    static get LIST_INVALID() {
      return "INVALID";
    }
    static get LIST_ALL() {
      return "ALL";
    }
    /**
     * Compute a 1-based index into a list, based on a Scratch argument.
     * Two special cases may be returned:
     * LIST_ALL: if the block is referring to all of the items in the list.
     * LIST_INVALID: if the index was invalid in any way.
     * @param {*} index Scratch arg, including 1-based numbers or special cases.
     * @param {number} length Length of the list.
     * @param {boolean} acceptAll Whether it should accept "all" or not.
     * @return {(number|string)} 1-based index for list, LIST_ALL, or LIST_INVALID.
     */
    static toListIndex(index, length, acceptAll) {
      if (typeof index !== "number") {
        if (index === "all") {
          return acceptAll ? _Cast.LIST_ALL : _Cast.LIST_INVALID;
        }
        if (index === "last") {
          if (length > 0) {
            return length;
          }
          return _Cast.LIST_INVALID;
        } else if (index === "random" || index === "any") {
          if (length > 0) {
            return 1 + Math.floor(Math.random() * length);
          }
          return _Cast.LIST_INVALID;
        }
      }
      index = Math.floor(_Cast.toNumber(index));
      if (index < 1 || index > length) {
        return _Cast.LIST_INVALID;
      }
      return index;
    }
  };
  var cast_default = Cast;

  // ../gandi-ide/custom-extension/extensions/Arkos/Archivecode.js
  var LZString = _LZString();
  var Archive_code = class {
    constructor(runtime) {
      this.runtime = runtime;
      this.convertedSuccessfully = false;
      this.content = {
        "1": {
          \u91D1\u5E01: 200,
          \u80CC\u5305: ["\u6728\u5934", 233]
        },
        "2": {
          Arkos: { score: 95 },
          yk1boy: { score: 100 }
        }
      };
      this._formatMessage = runtime.getFormatMessage({
        "zh-cn": {
          "ArchiveCodeExt.extensionName": "\u5B58\u6863\u7801",
          "ArchiveCodeExt.info1": "\u{1F3FA} \u5BB9\u5668\u64CD\u4F5C",
          "ArchiveCodeExt.info2": "\u{1F527} JSON\u5904\u7406",
          "ArchiveCodeExt.info3": "\u{1F4A1} \u9644\u52A0\u79EF\u6728",
          "ArchiveCodeExt.clearContainer": "\u6E05\u7A7A\u5BB9\u5668[con]",
          "ArchiveCodeExt.addContentToContainer": "\u5C06\u5185\u5BB9[value]\u547D\u540D\u4E3A[name]\u52A0\u5165\u5BB9\u5668[con](\u5DF2\u6709\u5219\u8986\u76D6)",
          "ArchiveCodeExt.addVariableToContainer": "\u5C06\u53D8\u91CF[var]\u5185\u5BB9\u547D\u540D\u4E3A[name]\u52A0\u5165\u5BB9\u5668[con](\u5DF2\u6709\u5219\u8986\u76D6)",
          "ArchiveCodeExt.addListToContainer": "\u5C06\u5217\u8868[list]\u5185\u5BB9\u547D\u540D\u4E3A[name]\u52A0\u5165\u5BB9\u5668[con](\u5DF2\u6709\u5219\u8986\u76D6)",
          //'ArchiveCodeExt.stop': '序列化结束',
          "ArchiveCodeExt.containerToJSON": "\u5BB9\u5668[con]\u5185\u5BB9\u5BF9\u5E94\u5B57\u7B26\u4E32",
          "ArchiveCodeExt.parseJSONToContainer": "\u8BFB\u53D6\u5B57\u7B26\u4E32\u5230\u5BB9\u5668[con]\uFF1A[code]",
          "ArchiveCodeExt.getContent": "\u5BB9\u5668[con]\u4E2D\u540D\u79F0\u4E3A[key]\u7684\u5185\u5BB9",
          //'ArchiveCodeExt.showContent2json':'读取结果',
          "ArchiveCodeExt.saveContentToVar": "\u5C06\u5BB9\u5668[con]\u4E2D\u540D\u79F0\u4E3A[key]\u7684\u5185\u5BB9\u4FDD\u5B58\u5230\u53D8\u91CF[var]",
          "ArchiveCodeExt.saveContentToList": "\u5C06\u5BB9\u5668[con]\u4E2D\u540D\u79F0\u4E3A[key]\u7684\u5185\u5BB9\u4FDD\u5B58\u5230\u5217\u8868[list]",
          "ArchiveCodeExt.ifConvertedSuccessfully": "\u8BFB\u53D6\u6210\u529F\uFF1F",
          "ArchiveCodeExt.getAmount": "\u5BB9\u5668[con]\u4E2D\u5185\u5BB9\u7684\u603B\u6570",
          "ArchiveCodeExt.ifExist": "\u5BB9\u5668[con]\u662F\u5426\u5B58\u5728\u540D\u4E3A[key]\u7684\u5185\u5BB9",
          "ArchiveCodeExt.getContentByNumber": "\u83B7\u53D6\u5BB9\u5668[con]\u4E2D\u7B2C[index]\u4E2A\u5185\u5BB9\u7684[type]",
          "ArchiveCodeExt.encrypt": "\u4EE5[method]\u52A0\u5BC6[str],\u5BC6\u5319[key]",
          "ArchiveCodeExt.decrypt": "\u4EE5[method]\u89E3\u5BC6[str],\u5BC6\u5319[key]",
          "ArchiveCodeExt.writeClipboard": "\u590D\u5236[str]\u5230\u526A\u8D34\u677F",
          "ArchiveCodeExt.getLengthOfList": "\u5BB9\u5668[con]\u4E2D\u540D\u79F0\u4E3A[key]\u7684\u5217\u8868\u7684\u957F\u5EA6",
          "ArchiveCodeExt.getContentOfList": "\u5BB9\u5668[con]\u4E2D\u540D\u79F0\u4E3A[key]\u7684\u5217\u8868\u7684\u7B2C[n]\u9879",
          "ArchiveCodeExt.getUnicode": "\u5B57\u7B26[c]\u7684Unicode",
          "ArchiveCodeExt.getCharByUnicode": "Unicode[code]\u5BF9\u5E94\u5B57\u7B26",
          "ArchiveCodeExt.methodMenu.1": "Arkos\u52A0\u5BC6\u6CD5",
          "ArchiveCodeExt.methodMenu.2": "\u5206\u88C2\u52A0\u5BC6\u6CD5",
          "ArchiveCodeExt.methodMenu.3": "LZString\u538B\u7F29",
          "ArchiveCodeExt.infoMenu.1": "\u540D\u79F0",
          "ArchiveCodeExt.infoMenu.2": "\u5185\u5BB9",
          "ArchiveCodeExt.infoMenu.3": "\u7C7B\u578B",
          "ArchiveCodeExt.infoMenu.4": "\u5217\u8868\u957F\u5EA6",
          "ArchiveCodeExt.delete": "\u5220\u9664\u5BB9\u5668[con]\u4E2D\u540D\u4E3A[key]\u7684\u5185\u5BB9",
          "ArchiveCodeExt.getContentInContainer": "\u83B7\u5F97\u5BB9\u5668[container]\u4E2D\u540D\u4E3A[key]\u7684\u5185\u5BB9"
        },
        en: {
          "ArchiveCodeExt.extensionName": "Archive Code",
          "ArchiveCodeExt.clearContainer": "empty container[con]",
          "ArchiveCodeExt.addContentToContainer": "add content[value] to container[con], name as[name]",
          "ArchiveCodeExt.addVariableToContainer": "add variable[var] to container[con], name as[name]",
          "ArchiveCodeExt.addListToContainer": "add list[list] to container[con], name as[name]",
          //'ArchiveCodeExt.stop': 'end serialization',
          "ArchiveCodeExt.containerToJSON": "container[con] in string form",
          "ArchiveCodeExt.parseJSONToContainer": "parse string[code] to container[con]",
          "ArchiveCodeExt.getContent": "content of[key]",
          "ArchiveCodeExt.saveContentToVar": "save[key]in container[con]to variable[var]",
          "ArchiveCodeExt.saveContentToList": "save[key]in container[con]to list[list]",
          "ArchiveCodeExt.ifConvertedSuccessfully": "parse successfullly?",
          "ArchiveCodeExt.getAmount": "the amount of contents in container[con]",
          "ArchiveCodeExt.ifExist": "container[con] contains[key]?",
          "ArchiveCodeExt.getContentByNumber": "get [type]of #[index]content in container[con]",
          "ArchiveCodeExt.encrypt": "use[method]to encrypt[str]with key[key]",
          "ArchiveCodeExt.decrypt": "use[method]to decrypt[str]with key[key]",
          "ArchiveCodeExt.writeClipboard": "copy[str]to clipboard",
          "ArchiveCodeExt.getContentOfList": "#[n] of list[key]in container[con]",
          "ArchiveCodeExt.getLengthOfList": "length of list[key]in container[con]",
          "ArchiveCodeExt.getUnicode": "get Unicode of[c]",
          "ArchiveCodeExt.getCharByUnicode": " character of Unicode[code]",
          "ArchiveCodeExt.methodMenu.1": "Arkos cipher",
          "ArchiveCodeExt.methodMenu.2": "mitotic encryption",
          "ArchiveCodeExt.methodMenu.3": "LZString",
          "ArchiveCodeExt.infoMenu.1": "name",
          "ArchiveCodeExt.infoMenu.2": "value",
          "ArchiveCodeExt.infoMenu.3": "type",
          "ArchiveCodeExt.infoMenu.4": "lenth of list",
          "ArchiveCodeExt.delete": "delete content[key] in container[con]",
          "ArchiveCodeExt.getContentIncontainer": "get [key] in [container]"
        }
      });
    }
    formatMessage(id) {
      return this._formatMessage({
        id,
        default: id,
        description: id
      });
    }
    getInfo() {
      return {
        id: "Archivecode",
        //  Archivecode
        name: this.formatMessage("ArchiveCodeExt.extensionName"),
        color1: "#2FBC95",
        // menuIconURI: cover,
        // blockIconURI: icon,
        blocks: [
          "---" + this.formatMessage("ArchiveCodeExt.info1"),
          //🏺容器操作
          {
            //清空容器
            opcode: "init",
            //为了兼容旧版，opcode用原来的
            func: "clearContainer",
            blockType: "command",
            text: this.formatMessage("ArchiveCodeExt.clearContainer"),
            arguments: {
              con: {
                type: "string",
                defaultValue: "1",
                menu: "containerMenu"
              }
            }
          },
          {
            //将内容加入容器 名称xx 值xx
            opcode: "serialization",
            //'addContentToContainer',
            func: "addContentToContainer",
            blockType: "command",
            text: this.formatMessage("ArchiveCodeExt.addContentToContainer"),
            arguments: {
              con: {
                type: "string",
                defaultValue: "1",
                menu: "containerMenu"
              },
              name: {
                type: "string",
                defaultValue: "\u7528\u6237id"
              },
              value: {
                type: "string",
                defaultValue: "114514"
              }
            }
          },
          {
            //将变量加入序列
            opcode: "serializationForVariable",
            //'addVariableToContainer',
            func: "addVariableToContainer",
            blockType: "command",
            text: this.formatMessage("ArchiveCodeExt.addVariableToContainer"),
            arguments: {
              con: {
                type: "string",
                defaultValue: "1",
                menu: "containerMenu"
              },
              name: {
                type: "string",
                defaultValue: "\u91D1\u5E01"
              },
              var: {
                type: "string",
                menu: "varMenu"
              }
            }
          },
          {
            //将列表加入序列
            opcode: "serializationForList",
            func: "addListToContainer",
            blockType: "command",
            text: this.formatMessage("ArchiveCodeExt.addListToContainer"),
            arguments: {
              con: {
                type: "string",
                defaultValue: "1",
                menu: "containerMenu"
              },
              name: {
                type: "string",
                defaultValue: "\u80CC\u5305"
              },
              list: {
                type: "string",
                menu: "listMenu"
              }
            }
          },
          // {
          //   //序列化结束
          //   opcode: 'stop',
          //   blockType: 'command',
          //   text: this.formatMessage('ArchiveCodeExt.stop'),
          // },
          {
            //返回序列化结果
            opcode: "result",
            func: "containerToJSON",
            blockType: "reporter",
            text: this.formatMessage("ArchiveCodeExt.containerToJSON"),
            arguments: {
              con: {
                type: "string",
                defaultValue: "1",
                menu: "containerMenu"
              }
            }
          },
          {
            //反序列化
            opcode: "deserialization",
            func: "parseJSONToContainer",
            blockType: "command",
            text: this.formatMessage("ArchiveCodeExt.parseJSONToContainer"),
            arguments: {
              con: {
                type: "string",
                defaultValue: "1",
                menu: "containerMenu"
              },
              code: {
                type: "string",
                defaultValue: `{"\u91D1\u5E01":200,"\u80CC\u5305":["\u6728\u5934","\u9762\u5305"]}`
              }
            }
          },
          {
            //反序列化是否成功
            opcode: "deserializable",
            func: "ifConvertedSuccessfully",
            blockType: "Boolean",
            text: this.formatMessage("ArchiveCodeExt.ifConvertedSuccessfully")
          },
          {
            //返回容器中数据数量
            opcode: "getAmount",
            blockType: "reporter",
            text: this.formatMessage("ArchiveCodeExt.getAmount"),
            arguments: {
              con: {
                type: "string",
                defaultValue: "1",
                menu: "containerMenu"
              }
            }
          },
          {
            //获取第n(从1开始)个内容，的(1名称2内容3类型4列表长度)
            opcode: "getContentByNumber",
            blockType: "reporter",
            text: this.formatMessage("ArchiveCodeExt.getContentByNumber"),
            arguments: {
              con: {
                type: "string",
                defaultValue: "1",
                menu: "containerMenu"
              },
              index: {
                type: "number",
                //menu: 'varMenu2',
                defaultValue: "1"
              },
              type: {
                type: "number",
                menu: "infoMenu"
              }
            }
          },
          // {
          //   //返回反序列化结果
          //   opcode: 'showContent2json',
          //   blockType: 'reporter',
          //   text: this.formatMessage('ArchiveCodeExt.showContent2json'),
          // },
          {
            //返回名称为..的内容
            opcode: "ifExist",
            blockType: "Boolean",
            text: this.formatMessage("ArchiveCodeExt.ifExist"),
            arguments: {
              con: {
                type: "string",
                defaultValue: "1",
                menu: "containerMenu"
              },
              key: {
                type: "string",
                //menu: 'varMenu2',
                defaultValue: "\u91D1\u5E01"
              }
            }
          },
          {
            //返回名称为..的内容
            opcode: "getContent",
            blockType: "reporter",
            text: this.formatMessage("ArchiveCodeExt.getContent"),
            arguments: {
              con: {
                type: "string",
                defaultValue: "1",
                menu: "containerMenu"
              },
              key: {
                type: "string",
                //menu: 'varMenu2',
                defaultValue: "\u91D1\u5E01"
              }
            }
          },
          {
            //返回名称为..的列表的第n项
            opcode: "getLengthOfList",
            blockType: "reporter",
            text: this.formatMessage("ArchiveCodeExt.getLengthOfList"),
            arguments: {
              con: {
                type: "string",
                defaultValue: "1",
                menu: "containerMenu"
              },
              key: {
                type: "string",
                //menu: 'varMenu2',
                defaultValue: "\u80CC\u5305"
              }
            }
          },
          {
            //返回名称为..的列表的第n项
            opcode: "getContentOfList",
            blockType: "reporter",
            text: this.formatMessage("ArchiveCodeExt.getContentOfList"),
            arguments: {
              con: {
                type: "string",
                defaultValue: "1",
                menu: "containerMenu"
              },
              key: {
                type: "string",
                //menu: 'varMenu2',
                defaultValue: "\u80CC\u5305"
              },
              n: {
                type: "number",
                //menu: 'varMenu2',
                defaultValue: "1"
              }
            }
          },
          {
            //将内容保存到变量
            opcode: "saveContentToVar",
            blockType: "command",
            text: this.formatMessage("ArchiveCodeExt.saveContentToVar"),
            arguments: {
              con: {
                type: "string",
                defaultValue: "1",
                menu: "containerMenu"
              },
              key: {
                type: "string",
                //menu: 'varMenu2',
                defaultValue: "\u91D1\u5E01"
              },
              var: {
                type: "string",
                menu: "varMenu"
              }
            }
          },
          {
            //将内容保存到列表
            opcode: "saveContentToList",
            blockType: "command",
            text: this.formatMessage("ArchiveCodeExt.saveContentToList"),
            arguments: {
              con: {
                type: "string",
                defaultValue: "1",
                menu: "containerMenu"
              },
              key: {
                type: "string",
                //menu: 'listMenu2',
                defaultValue: "\u80CC\u5305"
              },
              list: {
                type: "string",
                menu: "listMenu"
              }
            }
          },
          {
            //删除内容
            opcode: "delete",
            blockType: "command",
            text: this.formatMessage("ArchiveCodeExt.delete"),
            arguments: {
              con: {
                type: "string",
                defaultValue: "1",
                menu: "containerMenu"
              },
              key: {
                type: "string",
                defaultValue: "\u91D1\u5E01"
              }
            }
          },
          "---" + this.formatMessage("ArchiveCodeExt.info2"),
          //🔧 JSON处理
          {
            //直接获得container容器中的key内容
            opcode: "getContentInContainer",
            blockType: "reporter",
            text: this.formatMessage("ArchiveCodeExt.getContentInContainer"),
            arguments: {
              container: {
                type: "string",
                defaultValue: '{"\u91D1\u5E01":100,"\u7ECF\u9A8C\u503C":50}'
              },
              key: {
                type: "string",
                defaultValue: "\u91D1\u5E01"
              }
            }
          },
          "---" + this.formatMessage("ArchiveCodeExt.info3"),
          //💡 附加积木
          {
            //加密
            opcode: "encrypt",
            blockType: "reporter",
            text: this.formatMessage("ArchiveCodeExt.encrypt"),
            arguments: {
              str: {
                type: "string",
                defaultValue: "\u6211\u597D\u5E05114514"
              },
              key: {
                type: "string",
                defaultValue: "Arkos"
              },
              method: {
                type: "string",
                menu: "methodMenu"
              }
            }
          },
          {
            //解密
            opcode: "decrypt",
            blockType: "reporter",
            text: this.formatMessage("ArchiveCodeExt.decrypt"),
            arguments: {
              str: {
                type: "string",
                defaultValue: "\u6427\u5B8A\u6011\u023C\u023B\u024B\u0249\u024C\u0248"
              },
              key: {
                type: "string",
                defaultValue: "Arkos"
              },
              method: {
                type: "string",
                menu: "methodMenu"
              }
            }
          },
          {
            //复制到剪切板
            opcode: "writeClipboard",
            blockType: "command",
            text: this.formatMessage("ArchiveCodeExt.writeClipboard"),
            arguments: {
              str: {
                type: "string",
                defaultValue: "\u8981\u590D\u5236\u7684\u4E1C\u897F"
              }
            }
          },
          {
            //获取字符unicode
            opcode: "getUnicode",
            blockType: "reporter",
            text: this.formatMessage("ArchiveCodeExt.getUnicode"),
            arguments: {
              c: {
                type: "string",
                defaultValue: "A"
              }
            }
          },
          {
            //由unicode得到字符
            opcode: "getCharByUnicode",
            blockType: "reporter",
            text: this.formatMessage("ArchiveCodeExt.getCharByUnicode"),
            arguments: {
              code: {
                type: "string",
                defaultValue: "65"
              }
            }
          }
        ],
        menus: {
          containerMenu: {
            items: "findAllContainer",
            acceptReporters: true
          },
          varMenu: {
            items: "findAllVar"
          },
          listMenu: {
            items: "findAllList"
          },
          varMenu2: {
            //解析后得到的列表
            items: "findAllVarContents"
          },
          listMenu2: {
            items: "findAllListsContents"
          },
          methodMenu: [
            {
              text: this.formatMessage("ArchiveCodeExt.methodMenu.1"),
              value: "1"
            },
            // {
            //   text: this.formatMessage('ArchiveCodeExt.methodMenu.2'),
            //   value: '2'
            // },
            {
              text: this.formatMessage("ArchiveCodeExt.methodMenu.3"),
              value: "3"
            }
          ],
          infoMenu: [
            {
              text: this.formatMessage("ArchiveCodeExt.infoMenu.1"),
              value: "1"
            },
            {
              text: this.formatMessage("ArchiveCodeExt.infoMenu.2"),
              value: "2"
            },
            {
              text: this.formatMessage("ArchiveCodeExt.infoMenu.3"),
              value: "3"
            },
            {
              text: this.formatMessage("ArchiveCodeExt.infoMenu.4"),
              value: "4"
            }
          ]
        }
      };
    }
    findAllContainer() {
      const list = [];
      let temp = this.content;
      Object.keys(temp).forEach((obj) => {
        list.push(obj);
      });
      if (list.length === 0) {
        list.push({
          text: "-",
          value: "empty"
        });
      }
      return list;
    }
    _createContainerIfNotExist(con) {
      if (!(con in this.content))
        this.content[con] = {};
    }
    clearContainer(args) {
      this._createContainerIfNotExist(args.con);
      this.content[args.con] = {};
    }
    containerToJSON(args) {
      if (!(args.con in this.content)) return "";
      return JSON.stringify(this.content[args.con]);
    }
    addContentToContainer(args) {
      if (!(args.con in this.content)) return;
      this.content[args.con][args.name] = args.value;
    }
    addVariableToContainer(args, util) {
      if (!(args.con in this.content)) return;
      if (args.var !== "empty") {
        const variable = util.target.lookupVariableById(args.var);
        this.content[args.con][args.name] = variable.value;
      }
    }
    addListToContainer(args, util) {
      if (!(args.con in this.content)) return;
      if (args.list !== "empty") {
        const list = util.target.lookupVariableById(args.list);
        this.content[args.con][args.name] = list.value;
      }
    }
    //直接获得{container}中的key内容
    getContentInContainer(args) {
      let content;
      try {
        content = JSON.parse(cast_default.toString(args.container));
        if (typeof content === "object" && !Array.isArray(content) && content !== null) {
          return this._anythingToNumberString(content[args.key]);
        } else {
          return "";
        }
      } catch (e) {
        return "";
      }
    }
    parseJSONToContainer(args) {
      this._createContainerIfNotExist(args.con);
      let content;
      this.convertedSuccessfully = false;
      try {
        content = JSON.parse(cast_default.toString(args.code));
        if (typeof content === "object" && !Array.isArray(content) && content !== null) {
          this.content[args.con] = content;
          this.convertedSuccessfully = true;
        }
      } catch (e) {
      }
    }
    ifConvertedSuccessfully() {
      return this.convertedSuccessfully;
    }
    ifExist(args) {
      if (!(args.con in this.content)) return false;
      return cast_default.toString(args.key) in this.content[args.con];
    }
    getAmount(args) {
      if (!(args.con in this.content)) return "";
      return Object.keys(this.content[args.con]).length;
    }
    getContentByNumber(args) {
      if (!(args.con in this.content)) return "";
      let key = Object.keys(this.content[args.con])[args.index - 1];
      if (key === void 0) return "";
      let value = this.content[args.con][key];
      switch (args.type) {
        case "1":
          return key;
        case "2":
          return this._anythingToNumberString(value);
        case "3":
          switch (typeof value) {
            case "object":
              return Array.isArray(value) ? "\u5217\u8868" : "\u5BB9\u5668";
            case "string":
            case "number":
            case "boolean":
              return "\u53D8\u91CF";
            default:
              return "";
          }
        case "4":
          return Array.isArray(value) ? value.length : "";
        default:
          return "";
      }
    }
    getContent(args) {
      if (!(args.con in this.content)) return "";
      return this._anythingToNumberString(this.content[args.con][args.key]);
    }
    getUnicode(args) {
      return cast_default.toString(args.c).charCodeAt(0);
    }
    getCharByUnicode(args) {
      return String.fromCharCode(cast_default.toNumber(args.code));
    }
    getContentOfList(args) {
      if (!(args.con in this.content)) return "";
      let t = this.content[args.con][args.key];
      if (Array.isArray(t)) {
        let i = cast_default.toNumber(args.n) - 1;
        if (i < 0 || i >= t.length) {
          return "";
        }
        return t[i];
      } else {
        return "";
      }
    }
    getLengthOfList(args, util) {
      if (!(args.con in this.content)) return "";
      let t = this.content[args.con][args.key];
      return Array.isArray(t) ? t.length : "";
    }
    _anythingToNumberString(value) {
      switch (typeof value) {
        case "string":
        case "number":
          break;
        case "object":
          if (Array.isArray(value)) {
            value = JSON.stringify(value);
          } else {
            value = JSON.stringify(value);
          }
          break;
        default:
          value = "";
      }
      return value;
    }
    saveContentToVar(args, util) {
      if (!(args.con in this.content)) return;
      if (args.var !== "empty") {
        const variable = util.target.lookupVariableById(args.var);
        let value = this._anythingToNumberString(this.content[args.con][args.key]);
        variable.value = value;
      }
    }
    saveContentToList(args, util) {
      if (!(args.con in this.content)) return;
      if (args.list !== "empty") {
        const list = util.target.lookupVariableById(args.list);
        if (!(args.key in this.content[args.con])) {
          list.value = [];
          return;
        }
        let value = this.content[args.con][args.key];
        if (!Array.isArray(value)) {
          value = [value];
        }
        value.forEach((v, i) => {
          value[i] = this._anythingToNumberString(v);
        });
        list.value = value;
      }
    }
    delete(args) {
      if (!(args.con in this.content)) return;
      delete this.content[args.con][args.key];
    }
    //将密匙转换为一个值
    keyVar(k) {
      k = cast_default.toString(k);
      let t = 13;
      for (let i = 0; i < k.length; i++) {
        t += k.charCodeAt(i);
        t %= 65536;
      }
      return t;
    }
    //加密
    encrypt(args) {
      args.key = cast_default.toString(args.key);
      args.str = cast_default.toString(args.str);
      switch (args.method) {
        case "1":
          return this.ArkosEncrypt(args);
        case "2":
          return this.encrypt2(args);
        case "3":
          return LZString.scompress(args.str, args.key);
        default:
          return "";
      }
    }
    //解密
    decrypt(args) {
      args.key = cast_default.toString(args.key);
      args.str = cast_default.toString(args.str);
      switch (args.method) {
        case "1":
          return this.ArkosDecrypt(args);
        case "2":
          return this.decrypt2(args);
        case "3":
          return LZString.sdecompress(args.str, args.key);
        default:
          return "";
      }
    }
    //发现 Unicode 为 0  10  13  55296~57343(2047个字符) 的字符无法被正常复制，故排除掉这些字符。
    getCode(c) {
      c = cast_default.toString(c).charCodeAt(0);
      if (c === 0) return NaN;
      else if (c < 10) return c - 1;
      else if (c < 13) return c - 2;
      else if (c < 55296) return c - 3;
      else if (c > 55296) return c - 2050;
      else return NaN;
    }
    //Arkos加密法
    ArkosEncrypt(args) {
      args.key = this.keyVar(args.key);
      args.str = cast_default.toString(args.str);
      let b = "";
      for (let i = 0; i < args.str.length; i++) {
        b += this.enChar1(args.str[i], args.key + i);
      }
      return b;
    }
    //Arkos解密
    ArkosDecrypt(args) {
      args.key = this.keyVar(args.key);
      args.str = cast_default.toString(args.str);
      let b = "";
      for (let i = 0; i < args.str.length; i++) {
        b += this.deChar1(args.str[i], args.key + i);
      }
      return b;
    }
    enChar1(c, p) {
      let t = (c.charCodeAt(0) + p) % 54533;
      t += 9 - 2 * (t % 10);
      return String.fromCharCode(t);
    }
    deChar1(c, p) {
      let t = c.charCodeAt(0);
      t += 9 - 2 * (t % 10);
      t = (t - p + 54533) % 54533;
      return String.fromCharCode(t);
    }
    //分裂加密法
    encrypt2(args) {
      args.key = this.keyVar(args.key);
      args.str = String(args.str);
      let b = "";
      for (let i = 0; i < args.str.length; i++) {
        b += this.enChar2(args.str[i], args.key + i);
      }
      return b;
    }
    //分裂解密
    decrypt2(args) {
      args.key = this.keyVar(args.key);
      args.str = String(args.str);
      let b = "";
      for (let i = 0; i < args.str.length; i += 2) {
        b += this.deChar2(args.str[i], i + 2 > args.str.length ? "\0" : args.str[i + 1], args.key + i / 2);
      }
      return b;
    }
    enChar2(c, p) {
      let t = (c.charCodeAt(0) + p) % 65536;
      t = t - t % 10 + (9 - t % 10);
      let c1 = String.fromCharCode(t >> 8);
      let c2 = String.fromCharCode(t % 256);
      return c1 + c2;
    }
    deChar2(c1, c2, p) {
      let t = c1.charCodeAt(0) * 256 + c2.charCodeAt(0);
      t %= 65536;
      t = t - t % 10 + (9 - t % 10);
      t = (t - p + 65536) % 65536;
      return String.fromCharCode(t);
    }
    writeClipboard(args) {
      if ("navigator" in window && "clipboard" in navigator && "writeText" in navigator.clipboard) {
        navigator.clipboard.writeText(cast_default.toString(args.str)).catch((x) => writeClipboard2(args));
      } else {
        writeClipboard2(args);
      }
    }
    writeClipboard2(args) {
      prompt("\u65E0\u6CD5\u8BBF\u95EE\u526A\u8D34\u677F\uFF0C\u8BF7\u9009\u62E9\u5728\u4E0B\u65B9\u6587\u5B57\u70B9\u51FB\u53F3\u952E\u6216\u6309 Ctrl+C \u590D\u5236\u3002", cast_default.toString(args.str));
    }
    compare(propName) {
      return (a, b) => {
        a = a[propName];
        b = b[propName];
        if (a > b) return 1;
        else if (a < b) return -1;
        else return 0;
      };
    }
    findAllVar() {
      const list = [];
      let temp;
      try {
        temp = this.runtime._stageTarget.variables;
        Object.keys(temp).forEach((obj) => {
          if (temp[obj].type === "") {
            list.push({
              text: temp[obj].name,
              value: temp[obj].id
            });
          }
        });
        if (!this.runtime._editingTarget.isStage) {
          temp = this.runtime._editingTarget.variables;
          Object.keys(temp).forEach((obj) => {
            if (temp[obj].type === "") {
              list.push({
                text: "[\u79C1\u6709\u53D8\u91CF]" + temp[obj].name,
                value: temp[obj].id
              });
            }
          });
        }
      } catch (e) {
      }
      if (list.length === 0) {
        list.push({
          text: `-`,
          value: "empty"
        });
      }
      list.sort(this.compare("text"));
      return list;
    }
    findAllList() {
      const list = [];
      let temp;
      try {
        temp = this.runtime._stageTarget.variables;
        Object.keys(temp).forEach((obj) => {
          if (temp[obj].type === "list") {
            list.push({
              text: temp[obj].name,
              value: temp[obj].id
            });
          }
        });
        if (!this.runtime._editingTarget.isStage) {
          temp = this.runtime._editingTarget.variables;
          Object.keys(temp).forEach((obj) => {
            if (temp[obj].type === "list") {
              list.push({
                text: "[\u79C1\u6709\u5217\u8868]" + temp[obj].name,
                value: temp[obj].id
              });
            }
          });
        }
      } catch (e) {
      }
      if (list.length === 0) {
        list.push({
          text: `-`,
          value: "empty"
        });
      }
      list.sort(this.compare("text"));
      return list;
    }
    findAllVarContents() {
      const list = [];
      let temp = this.content;
      Object.keys(temp).forEach((obj) => {
        if (typeof temp[obj] !== "object") {
          list.push({
            text: obj,
            value: obj
          });
        }
      });
      if (list.length === 0) {
        list.push({
          text: "-",
          value: "empty"
        });
      }
      list.sort(this.compare("text"));
      return list;
    }
    findAllListsContents() {
      const list = [];
      let temp = this.content;
      Object.keys(temp).forEach((obj) => {
        if (typeof temp[obj] === "object") {
          list.push({
            text: obj,
            value: obj
          });
        }
      });
      if (list.length === 0) {
        list.push({
          text: "-",
          value: "empty"
        });
      }
      list.sort(this.compare("text"));
      return list;
    }
  };
  function _LZString() {
    var f = String.fromCharCode;
    var LZString2 = {
      scompress: function(uncompressed, key) {
        if (key.length !== 0)
          key = this.scompress(key, "");
        return this._compress(uncompressed, 14, function(x, i) {
          if (key.length !== 0)
            x ^= key.charCodeAt(i % key.length) * (i + 1) & (1 << 14) - 1;
          return f(x + 19968);
        });
      },
      _compress: function(uncompressed, bitsPerChar, getCharFromInt) {
        if (uncompressed == null) return "";
        var i, value, context_dictionary = {}, context_dictionaryToCreate = {}, context_c = "", context_wc = "", context_w = "", context_enlargeIn = 2, context_dictSize = 3, context_numBits = 2, context_data = [], context_data_val = 0, context_data_position = 0, ii;
        for (ii = 0; ii < uncompressed.length; ii += 1) {
          context_c = uncompressed.charAt(ii);
          if (!Object.prototype.hasOwnProperty.call(context_dictionary, context_c)) {
            context_dictionary[context_c] = context_dictSize++;
            context_dictionaryToCreate[context_c] = true;
          }
          context_wc = context_w + context_c;
          if (Object.prototype.hasOwnProperty.call(context_dictionary, context_wc)) {
            context_w = context_wc;
          } else {
            if (Object.prototype.hasOwnProperty.call(context_dictionaryToCreate, context_w)) {
              if (context_w.charCodeAt(0) < 256) {
                for (i = 0; i < context_numBits; i++) {
                  context_data_val = context_data_val << 1;
                  if (context_data_position == bitsPerChar - 1) {
                    context_data_position = 0;
                    context_data.push(getCharFromInt(context_data_val, context_data.length));
                    context_data_val = 0;
                  } else {
                    context_data_position++;
                  }
                }
                value = context_w.charCodeAt(0);
                for (i = 0; i < 8; i++) {
                  context_data_val = context_data_val << 1 | value & 1;
                  if (context_data_position == bitsPerChar - 1) {
                    context_data_position = 0;
                    context_data.push(getCharFromInt(context_data_val, context_data.length));
                    context_data_val = 0;
                  } else {
                    context_data_position++;
                  }
                  value = value >> 1;
                }
              } else {
                value = 1;
                for (i = 0; i < context_numBits; i++) {
                  context_data_val = context_data_val << 1 | value;
                  if (context_data_position == bitsPerChar - 1) {
                    context_data_position = 0;
                    context_data.push(getCharFromInt(context_data_val, context_data.length));
                    context_data_val = 0;
                  } else {
                    context_data_position++;
                  }
                  value = 0;
                }
                value = context_w.charCodeAt(0);
                for (i = 0; i < 16; i++) {
                  context_data_val = context_data_val << 1 | value & 1;
                  if (context_data_position == bitsPerChar - 1) {
                    context_data_position = 0;
                    context_data.push(getCharFromInt(context_data_val, context_data.length));
                    context_data_val = 0;
                  } else {
                    context_data_position++;
                  }
                  value = value >> 1;
                }
              }
              context_enlargeIn--;
              if (context_enlargeIn == 0) {
                context_enlargeIn = Math.pow(2, context_numBits);
                context_numBits++;
              }
              delete context_dictionaryToCreate[context_w];
            } else {
              value = context_dictionary[context_w];
              for (i = 0; i < context_numBits; i++) {
                context_data_val = context_data_val << 1 | value & 1;
                if (context_data_position == bitsPerChar - 1) {
                  context_data_position = 0;
                  context_data.push(getCharFromInt(context_data_val, context_data.length));
                  context_data_val = 0;
                } else {
                  context_data_position++;
                }
                value = value >> 1;
              }
            }
            context_enlargeIn--;
            if (context_enlargeIn == 0) {
              context_enlargeIn = Math.pow(2, context_numBits);
              context_numBits++;
            }
            context_dictionary[context_wc] = context_dictSize++;
            context_w = String(context_c);
          }
        }
        if (context_w !== "") {
          if (Object.prototype.hasOwnProperty.call(context_dictionaryToCreate, context_w)) {
            if (context_w.charCodeAt(0) < 256) {
              for (i = 0; i < context_numBits; i++) {
                context_data_val = context_data_val << 1;
                if (context_data_position == bitsPerChar - 1) {
                  context_data_position = 0;
                  context_data.push(getCharFromInt(context_data_val, context_data.length));
                  context_data_val = 0;
                } else {
                  context_data_position++;
                }
              }
              value = context_w.charCodeAt(0);
              for (i = 0; i < 8; i++) {
                context_data_val = context_data_val << 1 | value & 1;
                if (context_data_position == bitsPerChar - 1) {
                  context_data_position = 0;
                  context_data.push(getCharFromInt(context_data_val, context_data.length));
                  context_data_val = 0;
                } else {
                  context_data_position++;
                }
                value = value >> 1;
              }
            } else {
              value = 1;
              for (i = 0; i < context_numBits; i++) {
                context_data_val = context_data_val << 1 | value;
                if (context_data_position == bitsPerChar - 1) {
                  context_data_position = 0;
                  context_data.push(getCharFromInt(context_data_val, context_data.length));
                  context_data_val = 0;
                } else {
                  context_data_position++;
                }
                value = 0;
              }
              value = context_w.charCodeAt(0);
              for (i = 0; i < 16; i++) {
                context_data_val = context_data_val << 1 | value & 1;
                if (context_data_position == bitsPerChar - 1) {
                  context_data_position = 0;
                  context_data.push(getCharFromInt(context_data_val, context_data.length));
                  context_data_val = 0;
                } else {
                  context_data_position++;
                }
                value = value >> 1;
              }
            }
            context_enlargeIn--;
            if (context_enlargeIn == 0) {
              context_enlargeIn = Math.pow(2, context_numBits);
              context_numBits++;
            }
            delete context_dictionaryToCreate[context_w];
          } else {
            value = context_dictionary[context_w];
            for (i = 0; i < context_numBits; i++) {
              context_data_val = context_data_val << 1 | value & 1;
              if (context_data_position == bitsPerChar - 1) {
                context_data_position = 0;
                context_data.push(getCharFromInt(context_data_val, context_data.length));
                context_data_val = 0;
              } else {
                context_data_position++;
              }
              value = value >> 1;
            }
          }
          context_enlargeIn--;
          if (context_enlargeIn == 0) {
            context_enlargeIn = Math.pow(2, context_numBits);
            context_numBits++;
          }
        }
        value = 2;
        for (i = 0; i < context_numBits; i++) {
          context_data_val = context_data_val << 1 | value & 1;
          if (context_data_position == bitsPerChar - 1) {
            context_data_position = 0;
            context_data.push(getCharFromInt(context_data_val, context_data.length));
            context_data_val = 0;
          } else {
            context_data_position++;
          }
          value = value >> 1;
        }
        while (true) {
          context_data_val = context_data_val << 1;
          if (context_data_position == bitsPerChar - 1) {
            context_data.push(getCharFromInt(context_data_val, context_data.length));
            break;
          } else context_data_position++;
        }
        return context_data.join("");
      },
      sdecompress: function(compressed, key) {
        if (key.length !== 0)
          key = this.scompress(key, "");
        return this._decompress(compressed.length, 1 << 14 - 1, function(i) {
          let x = compressed.charCodeAt(i) - 19968;
          if (key.length !== 0)
            x ^= key.charCodeAt(i % key.length) * (i + 1) & (1 << 14) - 1;
          return x;
        });
      },
      _decompress: function(length, resetValue, getNextValue) {
        var dictionary = [], next, enlargeIn = 4, dictSize = 4, numBits = 3, entry = "", result = [], i, w, bits, resb, maxpower, power, c, data = {
          val: getNextValue(0),
          position: resetValue,
          index: 1
        };
        for (i = 0; i < 3; i += 1) {
          dictionary[i] = i;
        }
        bits = 0;
        maxpower = Math.pow(2, 2);
        power = 1;
        while (power != maxpower) {
          resb = data.val & data.position;
          data.position >>= 1;
          if (data.position == 0) {
            data.position = resetValue;
            data.val = getNextValue(data.index++);
          }
          bits |= (resb > 0 ? 1 : 0) * power;
          power <<= 1;
        }
        switch (next = bits) {
          case 0:
            bits = 0;
            maxpower = Math.pow(2, 8);
            power = 1;
            while (power != maxpower) {
              resb = data.val & data.position;
              data.position >>= 1;
              if (data.position == 0) {
                data.position = resetValue;
                data.val = getNextValue(data.index++);
              }
              bits |= (resb > 0 ? 1 : 0) * power;
              power <<= 1;
            }
            c = f(bits);
            break;
          case 1:
            bits = 0;
            maxpower = Math.pow(2, 16);
            power = 1;
            while (power != maxpower) {
              resb = data.val & data.position;
              data.position >>= 1;
              if (data.position == 0) {
                data.position = resetValue;
                data.val = getNextValue(data.index++);
              }
              bits |= (resb > 0 ? 1 : 0) * power;
              power <<= 1;
            }
            c = f(bits);
            break;
          case 2:
            return "";
        }
        dictionary[3] = c;
        w = c;
        result.push(c);
        while (true) {
          if (data.index > length) {
            return "";
          }
          bits = 0;
          maxpower = Math.pow(2, numBits);
          power = 1;
          while (power != maxpower) {
            resb = data.val & data.position;
            data.position >>= 1;
            if (data.position == 0) {
              data.position = resetValue;
              data.val = getNextValue(data.index++);
            }
            bits |= (resb > 0 ? 1 : 0) * power;
            power <<= 1;
          }
          switch (c = bits) {
            case 0:
              bits = 0;
              maxpower = Math.pow(2, 8);
              power = 1;
              while (power != maxpower) {
                resb = data.val & data.position;
                data.position >>= 1;
                if (data.position == 0) {
                  data.position = resetValue;
                  data.val = getNextValue(data.index++);
                }
                bits |= (resb > 0 ? 1 : 0) * power;
                power <<= 1;
              }
              dictionary[dictSize++] = f(bits);
              c = dictSize - 1;
              enlargeIn--;
              break;
            case 1:
              bits = 0;
              maxpower = Math.pow(2, 16);
              power = 1;
              while (power != maxpower) {
                resb = data.val & data.position;
                data.position >>= 1;
                if (data.position == 0) {
                  data.position = resetValue;
                  data.val = getNextValue(data.index++);
                }
                bits |= (resb > 0 ? 1 : 0) * power;
                power <<= 1;
              }
              dictionary[dictSize++] = f(bits);
              c = dictSize - 1;
              enlargeIn--;
              break;
            case 2:
              return result.join("");
          }
          if (enlargeIn == 0) {
            enlargeIn = Math.pow(2, numBits);
            numBits++;
          }
          if (dictionary[c]) {
            entry = dictionary[c];
          } else {
            if (c === dictSize) {
              entry = w + w.charAt(0);
            } else {
              return "";
            }
          }
          result.push(entry);
          dictionary[dictSize++] = w + entry.charAt(0);
          enlargeIn--;
          w = entry;
          if (enlargeIn == 0) {
            enlargeIn = Math.pow(2, numBits);
            numBits++;
          }
        }
      }
    };
    return LZString2;
  }
  window.tempExt = {
    Extension: Archive_code,
    info: {
      name: "hcn.extensionName",
      description: "hcn.description",
      extensionId: "Archivecode",
      // iconURL: icon,
      // insetIconURL: cover,
      featured: true,
      disabled: false,
      collaborator: "only for hcn test"
    },
    l10n: {
      "zh-cn": {
        "hcn.extensionName": "hcn \u7684\u6D4B\u8BD5",
        "hcn.description": "hcn \u7684\u6D4B\u8BD5"
      },
      en: {
        "hcn.extensionName": "hcn test",
        "hcn.description": "hcn test"
      }
    }
  };
})();
