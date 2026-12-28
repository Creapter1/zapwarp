/*! Arkos' Extensions - by Arkos @ CCW - LGPL-2.1
 *  From Gandi IDE's community extensions: https://github.com/Gandi-IDE/custom-extension/tree/708f0a7/extensions/Arkos/arkosExtension.js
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
      const x2 = Math.min(Math.min(r, g), b);
      const v = Math.max(Math.max(r, g), b);
      let h = 0;
      let s = 0;
      if (x2 !== v) {
        const f = r === x2 ? g - b : g === x2 ? b - r : r - g;
        const i = r === x2 ? 3 : g === x2 ? 5 : 1;
        h = (i - f / (v - x2)) * 60 % 360;
        s = (v - x2) / v;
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

  // ../gandi-ide/custom-extension/extensions/Arkos/arkosExtension.js
  var ArkosExtensions = class {
    constructor(runtime) {
      this.runtime = runtime;
      this.tempData = {};
      this.lastKeyPressed = {};
      this.sortedTable = {
        list1: {
          order: "desc",
          list: []
        },
        list2: {
          order: "desc",
          list: []
        }
      };
      this._formatMessage = runtime.getFormatMessage({
        "zh-cn": {
          "ArkosExt.extensionName": "Arkos\u306E\u62D3\u5C55",
          "ArkosExt.info1": "\u{1F6B6} \u5750\u6807\u548C\u65B9\u5411",
          "ArkosExt.info2": "\u{1F520} \u5B57\u7B26\u4E32\u5904\u7406",
          "ArkosExt.info3": "\u{1F6E0} \u5B9E\u7528\u79EF\u6728",
          "ArkosExt.info3.5": "\u2699\uFE0F JSON\u5DE5\u5177",
          "ArkosExt.info4": "\u{1F4C4} \u4FE1\u606F\u83B7\u53D6",
          "ArkosExt.info5": "\u{1F4CA} \u6392\u5E8F\u8868",
          "ArkosExt.info6": "\u{1F5C2}\uFE0F \u4E34\u65F6\u6570\u636E",
          "ArkosExt.info7": "\u4E34\u65F6\u53D8\u91CF",
          "ArkosExt.info8": "\u4E34\u65F6\u5217\u8868",
          "ArkosExt.info9": "\u4E34\u65F6\u5BB9\u5668",
          "ArkosExt.stringEquality": "(\u533A\u5206\u5927\u5C0F\u5199)[ONE]=[TWO]",
          "ArkosExt.directionFromAtoB": "\u70B9x1:[X1]y1:[Y1]\u671D\u5411\u70B9x2:[X2]y2:[Y2]\u7684\u65B9\u5411",
          "ArkosExt.differenceBetweenDirections": "\u7531\u65B9\u54111[a]\u5230\u65B9\u54112[b]\u7684\u89D2\u5EA6\u5DEE",
          "ArkosExt.distance": "\u70B9x1:[X1]y1:[Y1]\u5230\u70B9x2:[X2]y2:[Y2]\u7684\u8DDD\u79BB",
          "ArkosExt.searchString": "\u5728[str]\u4E2D\u67E5\u627E[substr]\u7684\u4F4D\u7F6E(\u4ECE\u4F4D\u7F6E[pos]\u5F00\u59CB\u627E)",
          "ArkosExt.insertString": "\u5728[str]\u7684\u7B2C[pos]\u4E2A\u5B57\u7B26\u524D\u63D2\u5165[substr]",
          "ArkosExt.replaceString": "\u5C06[str]\u4E2D\u7684\u7B2C[start]\u4E2A\u5230\u7B2C[end]\u4E2A\u5B57\u7B26,\u66FF\u6362\u4E3A[substr]",
          "ArkosExt.turnDegreesToDir": "\u671D\u65B9\u5411[dir]\u65CB\u8F6C[degree]\u5EA6",
          "ArkosExt.getEffect": "\u83B7\u53D6\u7279\u6548[EFFECT]\u7684\u503C",
          "ArkosExt.color": "\u989C\u8272",
          "ArkosExt.fisheye": "\u9C7C\u773C",
          "ArkosExt.whirl": "\u65CB\u6DA1",
          "ArkosExt.pixelate": "\u50CF\u7D20\u5316",
          "ArkosExt.mosaic": "\u9A6C\u8D5B\u514B",
          "ArkosExt.brightness": "\u4EAE\u5EA6",
          "ArkosExt.ghost": "\u865A\u50CF",
          "ArkosExt.isHiding": "\u89D2\u8272\u9690\u85CF\uFF1F",
          "ArkosExt.getRotationStyle": "\u5F53\u524D\u65CB\u8F6C\u65B9\u5F0F",
          "ArkosExt.getWidthOrHeight": "\u83B7\u53D6\u5F53\u524D\u9020\u578B\u7684[t]",
          "ArkosExt.setSize": "\u5F3A\u884C\u5C06\u5927\u5C0F\u8BBE\u4E3A[size]\uFF08\u65E0\u89C6\u9650\u5236\uFF09",
          "ArkosExt.width": "\u5BBD",
          "ArkosExt.height": "\u9AD8",
          "ArkosExt.true": "\u6210\u7ACB",
          "ArkosExt.false": "\u4E0D\u6210\u7ACB",
          "ArkosExt.probability": "\u6982\u7387[p]",
          "ArkosExt.getKeyDown": "\u6309\u4E0B[key],\u4E14\u4E0A\u6B21\u68C0\u6D4B\u672A\u6309\u4E0B",
          "ArkosExt.dataChanged": "\u5F53\u503C[c]\u53D1\u751F\u53D8\u5316",
          "ArkosExt.isNum": "\u662F\u6570\u5B57",
          "ArkosExt.isInt": "\u662F\u6574\u6570",
          "ArkosExt.sgn": "[c]\u7684\u7B26\u53F7",
          "ArkosExt.defaultValue": "[c],\u9ED8\u8BA4\u503C=[d]",
          "ArkosExt.reporterToBoolean": "[t][type]",
          "ArkosExt.max": "\u6700\u5927\u503C",
          "ArkosExt.min": "\u6700\u5C0F\u503C",
          "ArkosExt.diff": "\u5DEE",
          "ArkosExt.sumOfSqu": "\u5E73\u65B9\u548C",
          "ArkosExt.sqrtSumOfSqu": "\u5E73\u65B9\u548C\u5F00\u6839\u53F7",
          "ArkosExt.contain": "[list]\u5305\u542B[c]?(\u4EE5[ch]\u5206\u9694)",
          "ArkosExt.lenOfJSONList": "\u5217\u8868JSON[list]\u7684\u957F\u5EA6",
          "ArkosExt.JSONListContains": "\u5217\u8868JSON[list]\u5305\u542B[c]?",
          "ArkosExt.editJSONList": "\u5217\u8868JSON[list]\u5C06[c][type]",
          "ArkosExt.JSONm1": "\u52A0\u5230\u672B\u5C3E",
          "ArkosExt.JSONm2": "\u4ECE\u4E2D\u5220\u9664",
          "ArkosExt.setXY": "\u5F3A\u884C\u79FB\u5230x:[x]y:[y]\uFF08\u65E0\u89C6\u8FB9\u754C\uFF09",
          "ArkosExt.getBoundaryCoord": "\u83B7\u53D6\u89D2\u8272\u7684[t]",
          "ArkosExt.top": "\u4E0A\u8FB9\u7F18y",
          "ArkosExt.bottom": "\u4E0B\u8FB9\u7F18y",
          "ArkosExt.left": "\u5DE6\u8FB9\u7F18x",
          "ArkosExt.right": "\u53F3\u8FB9\u7F18x",
          "ArkosExt.isOutOfSight": "\u89D2\u8272\u79FB\u5230\u821E\u53F0\u533A\u5916\uFF1F",
          "ArkosExt.cloneCount": "\u5F53\u524D\u514B\u9686\u4F53\u6570\u91CF",
          "ArkosExt.and": "\u4E14",
          "ArkosExt.or": "\u6216",
          "ArkosExt.clearSortedTable": "\u{1F4CA}\u6E05\u7A7A\u6392\u5E8F\u8868[list]",
          "ArkosExt.setTypeOfSortedTable": "\u{1F4CA}\u5C06\u6392\u5E8F\u8868[list]\u7684\u6392\u5E8F\u65B9\u5F0F\u8BBE\u4E3A[type]",
          "ArkosExt.addToSortedTable": "\u{1F4CA}\u5C06\u5185\u5BB9(\u91CD\u540D\u7684\u5219\u8986\u76D6)[name],\u6392\u5E8F\u503C[value]\u52A0\u5165\u6392\u5E8F\u8868[list],\u9644\u52A0\u4FE1\u606F[extra]",
          "ArkosExt.getFromSortedTableByNo": "\u{1F4CA}\u83B7\u53D6\u6392\u5E8F\u8868[list]\u4E2D\u7B2C[n]\u9879\u7684[t]",
          "ArkosExt.getFromSortedTableByName": "\u{1F4CA}\u83B7\u53D6[name]\u5728\u6392\u5E8F\u8868[list]\u4E2D\u7684[t]",
          "ArkosExt.lengthOfSortedTable": "\u{1F4CA}\u6392\u5E8F\u8868[list]\u4E2D\u5185\u5BB9\u6570",
          "ArkosExt.deleteNameOfSortedTable": "\u{1F4CA}\u5220\u9664\u6392\u5E8F\u8868[list]\u4E2D\u540D\u4E3A[name]\u7684\u9879",
          "ArkosExt.asc": "\u5347\u5E8F",
          "ArkosExt.desc": "\u964D\u5E8F",
          "ArkosExt.name": "\u540D\u79F0",
          "ArkosExt.rank": "\u8868\u4E2D\u4F4D\u7F6E",
          "ArkosExt.rankValue": "\u6392\u5E8F\u503C",
          "ArkosExt.extra": "\u9644\u52A0\u4FE1\u606F",
          "ArkosExt.colorToHex": "\u989C\u8272[COLOR]\u7684\u4EE3\u7801",
          "ArkosExt.deleteAllTempData": "\u{1F5C2}\uFE0F\u6E05\u7A7A\u6240\u6709\u4E34\u65F6\u6570\u636E",
          "ArkosExt.getCountOfTempData": "\u{1F5C2}\uFE0F\u4E34\u65F6\u6570\u636E\u91CF",
          "ArkosExt.delTempData": "\u{1F5C2}\uFE0F\u5220\u9664\u540D\u4E3A[data]\u7684\u4E34\u65F6\u6570\u636E",
          "ArkosExt.ifTempDataExist": "\u{1F5C2}\uFE0F\u5B58\u5728\u540D\u4E3A[data]\u7684\u4E34\u65F6\u6570\u636E\uFF1F",
          "ArkosExt.setTempVar": "\u{1F5C2}\uFE0F\u5C06\u4E34\u65F6\u53D8\u91CF[var]\u8BBE\u4E3A[t]",
          "ArkosExt.addTempVar": "\u{1F5C2}\uFE0F\u5C06\u4E34\u65F6\u53D8\u91CF[var]\u589E\u52A0[t]",
          "ArkosExt.getTempVar": "\u{1F5C2}\uFE0F\u4E34\u65F6\u6570\u636E[var]",
          "ArkosExt.clearTempList": "\u{1F5C2}\uFE0F\u521B\u5EFA\u6216\u6E05\u7A7A\u4E34\u65F6\u5217\u8868[list]",
          "ArkosExt.initTempList": "\u{1F5C2}\uFE0F\u4E34\u65F6\u5217\u8868[list]\u5185\u5BB9\u8BBE\u4E3A[t]",
          "ArkosExt.addTempList": "\u{1F5C2}\uFE0F\u5411\u4E34\u65F6\u5217\u8868[list]\u52A0\u5165[t]",
          "ArkosExt.opTempList": "\u{1F5C2}\uFE0F\u5C06\u4E34\u65F6\u5217\u8868[list]\u7B2C[n]\u9879[op][t]",
          "ArkosExt.ListOp1": "\u524D\u63D2\u5165",
          "ArkosExt.ListOp2": "\u66FF\u6362\u4E3A",
          "ArkosExt.ListOp3": "\u589E\u52A0",
          "ArkosExt.delItemOfTempList": "\u{1F5C2}\uFE0F\u5220\u9664\u4E34\u65F6\u5217\u8868[list]\u7B2C[n]\u9879",
          "ArkosExt.getItemOfTempList": "\u{1F5C2}\uFE0F\u4E34\u65F6\u5217\u8868[list]\u7B2C[n]\u9879",
          "ArkosExt.lengthOfTempList": "\u{1F5C2}\uFE0F\u4E34\u65F6\u5217\u8868[list]\u957F\u5EA6",
          "ArkosExt.ifListItemExist": "\u{1F5C2}\uFE0F\u4E34\u65F6\u5217\u8868[list]\u5305\u542B[c]\uFF1F",
          "ArkosExt.getListItemIdx": "\u{1F5C2}\uFE0F\u4E34\u65F6\u5217\u8868[list]\u4E2D\u7B2C\u4E00\u4E2A[c]\u7684\u7F16\u53F7",
          "ArkosExt.clearTempCon": "\u{1F5C2}\uFE0F\u521B\u5EFA\u6216\u6E05\u7A7A\u4E34\u65F6\u5BB9\u5668[con]",
          "ArkosExt.initTempCon": "\u{1F5C2}\uFE0F\u4E34\u65F6\u5BB9\u5668[con]\u5185\u5BB9\u8BBE\u4E3A[t]",
          "ArkosExt.opTempCon": "\u{1F5C2}\uFE0F\u4E34\u65F6\u5BB9\u5668[con]\u4E2D\u7684[c][op][t]",
          "ArkosExt.conOp1": "\u8BBE\u4E3A",
          "ArkosExt.conOp2": "\u589E\u52A0",
          "ArkosExt.delItemOfTempCon": "\u{1F5C2}\uFE0F\u5220\u9664\u4E34\u65F6\u5BB9\u5668[con]\u4E2D\u540D\u4E3A[c]\u7684\u5185\u5BB9",
          "ArkosExt.getItemOfTempConByName": "\u{1F5C2}\uFE0F\u4E34\u65F6\u5BB9\u5668[con]\u4E2D\u7684[c]",
          "ArkosExt.getItemOfTempConByNo": "\u{1F5C2}\uFE0F\u4E34\u65F6\u5BB9\u5668[con]\u7B2C[n]\u9879\u7684[t]",
          "ArkosExt.conInfo1": "\u540D\u79F0",
          "ArkosExt.conInfo2": "\u5185\u5BB9",
          "ArkosExt.lengthOfTempCon": "\u{1F5C2}\uFE0F\u4E34\u65F6\u5BB9\u5668[con]\u4E2D\u5185\u5BB9\u6570",
          "ArkosExt.ifConItemExist": "\u{1F5C2}\uFE0F\u4E34\u65F6\u5BB9\u5668[con]\u5305\u542B[c]\uFF1F",
          "30Ext.info": "\u2728 \u4EE5\u4E0B\u6269\u5C55\u7531_30\u63D0\u4F9B",
          "30Ext.info.1": "\u{1F52E} \u5B9A\u5411\u7F29\u653E\u64CD\u4F5C",
          "30Ext.block.mirrorSprite": "(\u274C\u5E9F\u5F03\uFF0C\u8BF7\u4F7F\u7528\u65B0\u79EF\u6728)[mirrorMethod]\u5F53\u524D\u89D2\u8272",
          "30Ext.block.clearMirror": "(\u274C\u5E9F\u5F03\uFF0C\u8BF7\u4F7F\u7528\u65B0\u79EF\u6728)\u6E05\u9664\u89D2\u8272\u955C\u50CF\u53D8\u6362",
          "30Ext.block.scaleSpriteX": "\u5C06\u89D2\u8272\u6C34\u5E73\u7F29\u653E\u6BD4\u4F8B\u8BBE\u4E3A[input](\u500D)",
          "30Ext.block.scaleSpriteY": "\u5C06\u89D2\u8272\u5782\u76F4\u7F29\u653E\u6BD4\u4F8B\u8BBE\u4E3A[input](\u500D)",
          "30Ext.info.2": "\u56FE\u5C42\u64CD\u4F5C",
          "30Ext.block.getLayer": "\u89D2\u8272\u5F53\u524D\u56FE\u5C42\u5E8F\u6570",
          "30Ext.block.setLayer": "\u5C06\u89D2\u8272\u79FB\u5230\u7B2C[input]\u56FE\u5C42",
          "30Ext.block.getScale": "\u5F53\u524D\u89D2\u8272\u7684[input]\u7F29\u653E(\u500D)",
          "30Ext.block.hor": "\u6C34\u5E73",
          "30Ext.block.ver": "\u5782\u76F4"
        },
        en: {
          "ArkosExt.extensionName": "Arkos' Extensions",
          "ArkosExt.stringEquality": "(case sensitive)[ONE]=[TWO]",
          "ArkosExt.directionFromAtoB": "direction from x1:[X1]y1:[Y1]to x2:[X2]y2:[Y2]",
          "ArkosExt.differenceBetweenDirections": "direction[b] minus direction[a]",
          "ArkosExt.distance": "distance between x1:[X1]y1:[Y1]and x2:[X2]y2:[Y2]",
          "ArkosExt.searchString": "position of[substr]in[str],start from[pos]",
          "ArkosExt.insertString": "insert[substr]at[pos]of[str]",
          "ArkosExt.replaceString": "replace from[start]to[end]of[str],with[substr]",
          "ArkosExt.turnDegreesToDir": "turn[degree] degrees toward direction[dir]",
          "ArkosExt.getEffect": "effect[EFFECT]",
          "ArkosExt.color": "color",
          "ArkosExt.fisheye": "fisheye",
          "ArkosExt.whirl": "whirl",
          "ArkosExt.pixelate": "pixelate",
          "ArkosExt.mosaic": "mosaic",
          "ArkosExt.brightness": "brightness",
          "ArkosExt.ghost": "ghost",
          "ArkosExt.isHiding": "is hiding?",
          "ArkosExt.getRotationStyle": "rotation style",
          "ArkosExt.getWidthOrHeight": "get [t] of the current costume",
          "ArkosExt.setSize": "force the size to [size] % (regardless of limitation) ",
          "ArkosExt.width": "width",
          "ArkosExt.height": "height",
          "ArkosExt.defaultValue": "[c],default=[d]",
          "ArkosExt.max": "max",
          "ArkosExt.min": "min",
          "ArkosExt.diff": "difference between",
          "ArkosExt.sumOfSqu": "square sum",
          "ArkosExt.sqrtSumOfSqu": "sqrt square sum",
          "ArkosExt.contain": "[list]contains[c](separated by[ch])",
          "ArkosExt.lenOfJSONList": "length of JSON[list]",
          "ArkosExt.JSONListContains": "list JSON[list]contains key[c]?",
          "ArkosExt.editJSONList": "[c][type]list JSON[list]",
          "ArkosExt.JSONm1": "add to",
          "ArkosExt.JSONm2": "delete from",
          "ArkosExt.true": "is",
          "ArkosExt.false": "not",
          "ArkosExt.reporterToBoolean": "[type][t]",
          "ArkosExt.probability": "probability[p]",
          "ArkosExt.getKeyDown": "key[key]pressed, and not pressed last time",
          "ArkosExt.dataChanged": "value[c]changed",
          "ArkosExt.isNum": "is a number",
          "ArkosExt.isInt": "is an integer",
          "ArkosExt.sgn": "sign of[c]",
          "ArkosExt.setXY": "force to x:[x]y:[y] (regardless of the boundary)",
          "ArkosExt.getBoundaryCoord": "get [t] of the sprite",
          "ArkosExt.top": "top y",
          "ArkosExt.bottom": "bottom y",
          "ArkosExt.left": "left x",
          "ArkosExt.right": "right x",
          "ArkosExt.isOutOfSight": "is out of stage?",
          "ArkosExt.cloneCount": "the number of clones",
          "ArkosExt.and": "and",
          "ArkosExt.or": "or",
          "ArkosExt.clearSortedTable": "\u{1F4CA}empty sorted table[list]",
          "ArkosExt.setTypeOfSortedTable": "\u{1F4CA}set sort order of[list]to[type]",
          "ArkosExt.addToSortedTable": "\u{1F4CA}add (overwrite if existed)[name]to table[list] with sort index value[value],extra data[extra] and sort",
          "ArkosExt.getFromSortedTableByNo": "\u{1F4CA}get[t]of #[n] from [list]",
          "ArkosExt.getFromSortedTableByName": "\u{1F4CA}get[t]of [name] from [list]",
          "ArkosExt.lengthOfSortedTable": "\u{1F4CA}length of sorted table[list]",
          "ArkosExt.deleteNameOfSortedTable": "\u{1F4CA}delete [name] in[list]",
          "ArkosExt.asc": "ascending order",
          "ArkosExt.desc": "descending order",
          "ArkosExt.name": "name",
          "ArkosExt.rank": "rank",
          "ArkosExt.rankValue": "rankValue",
          "ArkosExt.extra": "extra",
          "ArkosExt.colorToHex": "get code of color[COLOR]",
          "ArkosExt.info1": "\u{1F6B6} Coordinate and Direction",
          "ArkosExt.info2": "\u{1F520} String Processing",
          "ArkosExt.info3": "\u{1F6E0} Utilities",
          "ArkosExt.info3.5": "\u2699\uFE0F JSON utils",
          "ArkosExt.info4": "\u{1F4C4} Information",
          "ArkosExt.info5": "\u{1F4CA} Sorted Table",
          "ArkosExt.info6": "\u{1F5C2}\uFE0F Temporary Data",
          "ArkosExt.info7": "temp var",
          "ArkosExt.info8": "temp list",
          "ArkosExt.info9": "temp container",
          "ArkosExt.deleteAllTempData": "\u{1F5C2}\uFE0Fclear all temporary data",
          "ArkosExt.getCountOfTempData": "\u{1F5C2}\uFE0Fcount of temporary data",
          "ArkosExt.delTempData": "\u{1F5C2}\uFE0Fdelete temporary data[data]",
          "ArkosExt.ifTempDataExist": "\u{1F5C2}\uFE0Ftemporary data[data]exists",
          "ArkosExt.setTempVar": "\u{1F5C2}\uFE0Fset temp var[var] to [t]",
          "ArkosExt.addTempVar": "\u{1F5C2}\uFE0Fchange temp var[var] by [t]",
          "ArkosExt.getTempVar": "\u{1F5C2}\uFE0Ftemp data[var]",
          "ArkosExt.clearTempList": "\u{1F5C2}\uFE0Fcreate or clear temp list[list]",
          "ArkosExt.initTempList": "\u{1F5C2}\uFE0Fset temp list[list]to[t]",
          "ArkosExt.addTempList": "\u{1F5C2}\uFE0Fadd[t] to temp list[list]",
          "ArkosExt.opTempList": "\u{1F5C2}\uFE0F[op][t]at [n] of temp list[list]",
          "ArkosExt.ListOp1": "insert",
          "ArkosExt.ListOp2": "replace with",
          "ArkosExt.ListOp3": "change by",
          "ArkosExt.delItemOfTempList": "\u{1F5C2}\uFE0Fdelete [n]of temp list[list]",
          "ArkosExt.getItemOfTempList": "\u{1F5C2}\uFE0Fitem[n]of temp list[list]",
          "ArkosExt.lengthOfTempList": "\u{1F5C2}\uFE0Flength of temp list[list]",
          "ArkosExt.ifListItemExist": "\u{1F5C2}\uFE0Ftemp list[list]contains[c]?",
          "ArkosExt.getListItemIdx": "\u{1F5C2}\uFE0Fitem # of[c]in temp list[list]",
          "ArkosExt.clearTempCon": "\u{1F5C2}\uFE0Fcreate or clear temp container[con]",
          "ArkosExt.initTempCon": "\u{1F5C2}\uFE0Fset temp container[con]to[t]",
          "ArkosExt.opTempCon": "\u{1F5C2}\uFE0F[c]in temp container[con][op][t]",
          "ArkosExt.conOp1": "set to",
          "ArkosExt.conOp2": "change by",
          "ArkosExt.delItemOfTempCon": "\u{1F5C2}\uFE0Fdelete[c]in temp container[con]",
          "ArkosExt.getItemOfTempConByName": "\u{1F5C2}\uFE0F[c]in temp container[con]",
          "ArkosExt.getItemOfTempConByNo": "\u{1F5C2}\uFE0F[t] of #[n] in temp container[con]",
          "ArkosExt.conInfo1": "name",
          "ArkosExt.conInfo2": "content",
          "ArkosExt.lengthOfTempCon": "\u{1F5C2}\uFE0Fcount of contents in temp container[con]",
          "ArkosExt.ifConItemExist": "\u{1F5C2}\uFE0Ftemp container[con]contains[c]?",
          "30Ext.info": "\u2728 Contributed by _30",
          "30Ext.info.1": "\u{1F52E} Directional scale",
          "30Ext.block.mirrorSprite": "(\u274Cabandoned, use new block instead)[mirrorMethod] current sprite",
          "30Ext.block.clearMirror": "(\u274Cabandoned, use new block instead)Clear the mirror transform",
          "30Ext.block.scaleSpriteX": "Set the horizontal scaling of the sprite to [input] (Times)",
          "30Ext.block.scaleSpriteY": "Set the vertical scaling of the sprite to [input] (Times)",
          "30Ext.info.2": "Layer Manage",
          "30Ext.block.getLayer": "Current layer of the sprite",
          "30Ext.block.setLayer": "Move the sprite to layer [input]",
          "30Ext.block.getScale": "[input]scaling of the sprite (Times)",
          "30Ext.block.hor": "horizontal",
          "30Ext.block.ver": "vertical"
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
        id: "hcnTest",
        // 拓展id
        name: this.formatMessage("ArkosExt.extensionName"),
        color1: "#FF8383",
        // menuIconURI: icon,
        // blockIconURI: icon,
        blocks: [
          "---" + this.formatMessage("ArkosExt.info1"),
          //🏃 坐标&角度   
          // 计算点A到点B的方向
          {
            opcode: "getDirFromAToB",
            blockType: "reporter",
            text: this.formatMessage("ArkosExt.directionFromAtoB"),
            arguments: {
              X1: {
                type: "number",
                defaultValue: 0
              },
              Y1: {
                type: "number",
                defaultValue: 0
              },
              X2: {
                type: "number",
                defaultValue: 0
              },
              Y2: {
                type: "number",
                defaultValue: 0
              }
            }
          },
          // 计算角b-角a的角度差
          {
            opcode: "differenceBetweenDirections",
            blockType: "reporter",
            text: this.formatMessage("ArkosExt.differenceBetweenDirections"),
            arguments: {
              a: {
                type: "number",
                defaultValue: 0
              },
              b: {
                type: "number",
                defaultValue: 0
              }
            }
          },
          // 两点距离
          {
            opcode: "disFromAToB",
            blockType: "reporter",
            text: this.formatMessage("ArkosExt.distance"),
            arguments: {
              X1: {
                type: "number",
                defaultValue: 0
              },
              Y1: {
                type: "number",
                defaultValue: 0
              },
              X2: {
                type: "number",
                defaultValue: 0
              },
              Y2: {
                type: "number",
                defaultValue: 0
              }
            }
          },
          //朝..方向旋转..角度
          {
            opcode: "turnDegreesToDir",
            blockType: "command",
            text: this.formatMessage("ArkosExt.turnDegreesToDir"),
            arguments: {
              degree: {
                type: "number",
                defaultValue: 45
              },
              dir: {
                type: "angle",
                defaultValue: 10
              }
            },
            filter: ["sprite"]
          },
          "---" + this.formatMessage("ArkosExt.info2"),
          //🔠字符串处理 
          // 查找子字符串，从pos开始
          {
            opcode: "indexof",
            blockType: "reporter",
            text: this.formatMessage("ArkosExt.searchString"),
            arguments: {
              str: {
                type: "string",
                defaultValue: "banana"
              },
              substr: {
                type: "string",
                defaultValue: "na"
              },
              pos: {
                type: "number",
                defaultValue: 1
              }
            }
          },
          // 在字符串中插入子字符串
          {
            opcode: "insertStr",
            blockType: "reporter",
            text: this.formatMessage("ArkosExt.insertString"),
            arguments: {
              str: {
                type: "string",
                defaultValue: "ac"
              },
              substr: {
                type: "string",
                defaultValue: "b"
              },
              pos: {
                type: "number",
                defaultValue: 2
              }
            }
          },
          // 替换字符串中的从..到..的字符串
          {
            opcode: "replaceStr",
            blockType: "reporter",
            text: this.formatMessage("ArkosExt.replaceString"),
            arguments: {
              str: {
                type: "string",
                defaultValue: "ABCDEF"
              },
              substr: {
                type: "string",
                defaultValue: "XX"
              },
              start: {
                type: "number",
                defaultValue: 3
              },
              end: {
                type: "number",
                defaultValue: 4
              }
            }
          },
          "---" + this.formatMessage("ArkosExt.info3"),
          //🔧实用积木
          // 判断相等（区分大小写）
          {
            opcode: "strictlyEquals",
            blockType: "Boolean",
            text: this.formatMessage("ArkosExt.stringEquality"),
            arguments: {
              ONE: {
                type: "string",
                defaultValue: "A"
              },
              TWO: {
                type: "string",
                defaultValue: "a"
              }
            }
          },
          //（隐藏）返回值转bool积木
          {
            opcode: "reporterToBoolean",
            blockType: "Boolean",
            text: "[t]",
            hideFromPalette: true,
            arguments: {
              t: {
                type: "string",
                defaultValue: "1"
              }
            }
          },
          //返回值转bool积木2
          {
            opcode: "reporterToBoolean2",
            blockType: "Boolean",
            text: this.formatMessage("ArkosExt.reporterToBoolean"),
            arguments: {
              t: {
                type: "string",
                defaultValue: "1"
              },
              type: {
                type: "string",
                menu: "TorF2"
              }
            }
          },
          //概率
          {
            opcode: "probability",
            blockType: "Boolean",
            text: this.formatMessage("ArkosExt.probability"),
            arguments: {
              p: {
                type: "number",
                defaultValue: "0.5"
              }
            }
          },
          //（有bug暂时隐藏）按下x键且上次没按
          // {
          // 	opcode: 'getKeyDown',
          // 	blockType: 'Boolean',
          // 	text: this.formatMessage('ArkosExt.getKeyDown'),
          // 	arguments: {
          // 		key: {
          // 			type: 'string',
          // 			defaultValue: 'a',
          // 		}
          // 	},
          // },
          //（暂时不知如何实现）检测值变化
          // {
          // 	opcode: 'dataChanged',
          // 	blockType: 'Boolean',
          // 	text: this.formatMessage('ArkosExt.dataChanged'),
          // 	arguments: {
          // 		c: {
          // 			type: 'string',
          // 			defaultValue: '变量',
          // 		}
          // 	},
          // },
          //判断是否是数字
          {
            opcode: "isNum",
            blockType: "Boolean",
            text: "[type][c]",
            arguments: {
              c: {
                type: "number",
                defaultValue: "0.2"
              },
              type: {
                type: "string",
                menu: "isNumMenu"
              }
            }
          },
          //符号
          {
            opcode: "sgn",
            blockType: "reporter",
            text: this.formatMessage("ArkosExt.sgn"),
            arguments: {
              c: {
                type: "number",
                defaultValue: "-5"
              }
            }
          },
          //默认值
          {
            opcode: "defaultValue",
            blockType: "reporter",
            text: this.formatMessage("ArkosExt.defaultValue"),
            arguments: {
              c: {
                type: "string",
                defaultValue: ""
              },
              d: {
                type: "string",
                defaultValue: "10"
              }
            }
          },
          //max min 差..
          {
            opcode: "binaryCal",
            blockType: "reporter",
            text: "[cal][a][b]",
            arguments: {
              cal: {
                type: "string",
                menu: "biCalMenu"
              },
              a: {
                type: "string",
                defaultValue: "1"
              },
              b: {
                type: "string",
                defaultValue: "99"
              }
            }
          },
          //xx,xx,xx包含xx？
          {
            opcode: "contain",
            blockType: "Boolean",
            text: this.formatMessage("ArkosExt.contain"),
            arguments: {
              list: {
                type: "string",
                defaultValue: "\u82F9\u679C,\u9999\u8549,\u6A58\u5B50,\u83E0\u841D"
              },
              ch: {
                type: "string",
                defaultValue: ","
              },
              c: {
                type: "string",
                defaultValue: "\u82F9\u679C"
              }
            }
          },
          //形如 a≤b≤c
          {
            opcode: "compareTwoSides",
            blockType: "Boolean",
            text: "[a][op1][b][op2][c]",
            arguments: {
              a: {
                type: "string",
                defaultValue: "1"
              },
              b: {
                type: "string",
                defaultValue: "x"
              },
              c: {
                type: "string",
                defaultValue: "3"
              },
              op1: {
                type: "string",
                menu: "opMenu1"
              },
              op2: {
                type: "string",
                menu: "opMenu1"
              }
            }
          },
          //形如：a≤b且/或>c op1,op2 logic  compareTwoSidesPlus
          {
            opcode: "compareTwoSidesPlus",
            blockType: "Boolean",
            text: "[a][op1][b][logic][op2][c]",
            arguments: {
              a: {
                type: "string",
                defaultValue: "x"
              },
              b: {
                type: "string",
                defaultValue: "1"
              },
              c: {
                type: "string",
                defaultValue: "3"
              },
              op1: {
                type: "string",
                menu: "opMenu2",
                defaultValue: "<"
              },
              op2: {
                type: "string",
                menu: "opMenu2",
                defaultValue: ">"
              },
              logic: {
                type: "string",
                menu: "logicMenu",
                defaultValue: "or"
                //
              }
            }
          },
          //获取颜色HEX
          {
            opcode: "colorToHex",
            blockType: "reporter",
            text: this.formatMessage("ArkosExt.colorToHex"),
            arguments: {
              COLOR: {
                type: "color"
                //defaultValue: '1',
              }
            }
          },
          //强行设置大小
          {
            opcode: "setSize",
            blockType: "command",
            text: this.formatMessage("ArkosExt.setSize"),
            arguments: {
              size: {
                type: "number",
                defaultValue: 9999
              }
            },
            filter: ["sprite"]
          },
          //强行移到xy
          {
            opcode: "setXY",
            blockType: "command",
            text: this.formatMessage("ArkosExt.setXY"),
            arguments: {
              x: {
                type: "number",
                defaultValue: 1e5
              },
              y: {
                type: "number",
                defaultValue: 1e5
              }
            },
            filter: ["sprite"]
          },
          "---" + this.formatMessage("ArkosExt.info3.5"),
          //🔧JSON积木
          //JSON列表长度
          {
            opcode: "lenOfJSONList",
            blockType: "reporter",
            text: this.formatMessage("ArkosExt.lenOfJSONList"),
            arguments: {
              list: {
                type: "string",
                defaultValue: '[1,2,"apple"]'
              }
            }
          },
          //JSON列表包含XX
          {
            opcode: "JSONListContains",
            blockType: "Boolean",
            text: this.formatMessage("ArkosExt.JSONListContains"),
            arguments: {
              list: {
                type: "string",
                defaultValue: '[1,2,"apple"]'
              },
              c: {
                type: "string",
                defaultValue: "apple"
              }
            }
          },
          //JSON列表加入/删除
          {
            opcode: "editJSONList",
            blockType: "reporter",
            text: this.formatMessage("ArkosExt.editJSONList"),
            arguments: {
              list: {
                type: "string",
                defaultValue: '[1,2,"apple"]'
              },
              c: {
                type: "string",
                defaultValue: "apple"
              },
              type: {
                type: "string",
                menu: "JSONm"
              }
            }
          },
          "---" + this.formatMessage("ArkosExt.info4"),
          //📄数据获取 
          //获取特效值
          {
            opcode: "getEffect",
            blockType: "reporter",
            text: this.formatMessage("ArkosExt.getEffect"),
            arguments: {
              EFFECT: {
                type: "string",
                menu: "effectMenu"
              }
            }
          },
          //是否隐藏
          {
            opcode: "isHiding",
            blockType: "Boolean",
            text: this.formatMessage("ArkosExt.isHiding"),
            filter: ["sprite"]
          },
          //获取旋转方式
          {
            opcode: "getRotationStyle",
            blockType: "reporter",
            text: this.formatMessage("ArkosExt.getRotationStyle"),
            filter: ["sprite"]
          },
          //获取造型0宽1高
          {
            opcode: "getWidthOrHeight",
            blockType: "reporter",
            text: this.formatMessage("ArkosExt.getWidthOrHeight"),
            arguments: {
              t: {
                type: "string",
                menu: "WOrH"
              }
            }
          },
          //获取角色边缘xy
          {
            opcode: "getBoundaryCoord",
            blockType: "reporter",
            text: this.formatMessage("ArkosExt.getBoundaryCoord"),
            arguments: {
              t: {
                type: "string",
                menu: "boundaryMenu"
              }
            },
            filter: ["sprite"]
          },
          //是否跑到舞台外
          {
            opcode: "isOutOfSight",
            blockType: "Boolean",
            text: this.formatMessage("ArkosExt.isOutOfSight"),
            filter: ["sprite"]
          },
          //克隆体数量
          {
            opcode: "cloneCount",
            blockType: "reporter",
            text: this.formatMessage("ArkosExt.cloneCount")
          },
          "---" + this.formatMessage("ArkosExt.info5"),
          //📊排序表 
          //📊清空排序表
          {
            opcode: "clearSortedTable",
            blockType: "command",
            text: this.formatMessage("ArkosExt.clearSortedTable"),
            arguments: {
              list: {
                type: "string",
                menu: "sortedTableMenu"
              }
            }
          },
          {
            //📊排序表排序方式
            opcode: "setTypeOfSortedTable",
            blockType: "command",
            text: this.formatMessage("ArkosExt.setTypeOfSortedTable"),
            arguments: {
              list: {
                type: "string",
                menu: "sortedTableMenu"
              },
              type: {
                type: "string",
                menu: "sortOrder"
              }
            }
          },
          {
            //📊将XX加入排序表
            opcode: "addToSortedTable",
            blockType: "command",
            text: this.formatMessage("ArkosExt.addToSortedTable"),
            arguments: {
              list: {
                type: "string",
                menu: "sortedTableMenu"
              },
              name: {
                type: "string",
                defaultValue: "\u5C0F\u660E"
              },
              value: {
                type: "number",
                defaultValue: "95"
              },
              extra: {
                type: "string",
                defaultValue: "20212490"
              }
            }
          },
          {
            //📊获取排序表第n项
            opcode: "getFromSortedTableByNo",
            blockType: "reporter",
            text: this.formatMessage("ArkosExt.getFromSortedTableByNo"),
            arguments: {
              list: {
                type: "string",
                menu: "sortedTableMenu"
              },
              n: {
                type: "number",
                defaultValue: 1
              },
              t: {
                type: "string",
                defaultValue: "1",
                menu: "tableItemPropertyMenu"
              }
            }
          },
          {
            //📊获取排序表特定名字内容
            opcode: "getFromSortedTableByName",
            blockType: "reporter",
            text: this.formatMessage("ArkosExt.getFromSortedTableByName"),
            arguments: {
              list: {
                type: "string",
                menu: "sortedTableMenu"
              },
              name: {
                type: "string",
                defaultValue: "\u5C0F\u660E"
              },
              t: {
                type: "string",
                defaultValue: "2",
                menu: "tableItemPropertyMenu"
              }
            }
          },
          {
            //📊获取排序表长度
            opcode: "lengthOfSortedTable",
            blockType: "reporter",
            text: this.formatMessage("ArkosExt.lengthOfSortedTable"),
            arguments: {
              list: {
                type: "string",
                menu: "sortedTableMenu"
              }
            }
          },
          {
            //📊删除表中内容
            opcode: "deleteNameOfSortedTable",
            blockType: "command",
            text: this.formatMessage("ArkosExt.deleteNameOfSortedTable"),
            arguments: {
              list: {
                type: "string",
                menu: "sortedTableMenu"
              },
              name: {
                type: "string",
                defaultValue: "\u5C0F\u660E"
              }
            }
          },
          "---" + this.formatMessage("ArkosExt.info6"),
          //🗂️ 临时数据
          //清空所有临时数据
          {
            opcode: "deleteAllTempData",
            blockType: "command",
            text: this.formatMessage("ArkosExt.deleteAllTempData")
          },
          //临时数据量
          {
            opcode: "getCountOfTempData",
            blockType: "reporter",
            text: this.formatMessage("ArkosExt.getCountOfTempData")
          },
          //删除临时数据
          {
            opcode: "delTempData",
            blockType: "command",
            text: this.formatMessage("ArkosExt.delTempData"),
            arguments: {
              data: {
                type: "string",
                defaultValue: "i"
              }
            }
          },
          //判断数据存在
          {
            opcode: "ifTempDataExist",
            blockType: "Boolean",
            text: this.formatMessage("ArkosExt.ifTempDataExist"),
            arguments: {
              data: {
                type: "string",
                defaultValue: "i"
              }
            }
          },
          "---" + this.formatMessage("ArkosExt.info7"),
          //临时变量
          //设置临时数据
          {
            opcode: "setTempVar",
            blockType: "command",
            text: this.formatMessage("ArkosExt.setTempVar"),
            arguments: {
              var: {
                type: "string",
                defaultValue: "i"
              },
              t: {
                type: "string",
                defaultValue: "0"
              }
            }
          },
          //增加临时数据
          {
            opcode: "addTempVar",
            blockType: "command",
            text: this.formatMessage("ArkosExt.addTempVar"),
            arguments: {
              var: {
                type: "string",
                defaultValue: "i"
              },
              t: {
                type: "number",
                defaultValue: 1
              }
            }
          },
          //获取临时数据
          {
            opcode: "getTempVar",
            blockType: "reporter",
            text: this.formatMessage("ArkosExt.getTempVar"),
            arguments: {
              var: {
                type: "string",
                defaultValue: "i"
              }
            }
          },
          "---" + this.formatMessage("ArkosExt.info8"),
          //临时列表
          //创建或清空临时列表
          {
            opcode: "clearTempList",
            blockType: "command",
            text: this.formatMessage("ArkosExt.clearTempList"),
            arguments: {
              list: {
                type: "string",
                defaultValue: "list"
              }
            }
          },
          //设置临时列表
          {
            opcode: "initTempList",
            blockType: "command",
            text: this.formatMessage("ArkosExt.initTempList"),
            arguments: {
              list: {
                type: "string",
                defaultValue: "list"
              },
              t: {
                type: "string",
                defaultValue: '[1,2,"apple"]'
              }
            }
          },
          //向临时列表加入
          {
            opcode: "addTempList",
            blockType: "command",
            text: this.formatMessage("ArkosExt.addTempList"),
            arguments: {
              list: {
                type: "string",
                defaultValue: "list"
              },
              t: {
                type: "string",
                defaultValue: "thing"
              }
            }
          },
          //操作临时列表
          {
            opcode: "opTempList",
            blockType: "command",
            text: this.formatMessage("ArkosExt.opTempList"),
            arguments: {
              list: {
                type: "string",
                defaultValue: "list"
              },
              op: {
                type: "string",
                menu: "ListOpMenu"
              },
              n: {
                type: "number",
                defaultValue: 1
              },
              t: {
                type: "string",
                defaultValue: "thing"
              }
            }
          },
          //删除临时列表XX项
          {
            opcode: "delItemOfTempList",
            blockType: "command",
            text: this.formatMessage("ArkosExt.delItemOfTempList"),
            arguments: {
              list: {
                type: "string",
                defaultValue: "list"
              },
              n: {
                type: "number",
                defaultValue: 1
              }
            }
          },
          //获取临时列表XX项
          {
            opcode: "getItemOfTempList",
            blockType: "reporter",
            text: this.formatMessage("ArkosExt.getItemOfTempList"),
            arguments: {
              list: {
                type: "string",
                defaultValue: "list"
              },
              n: {
                type: "number",
                defaultValue: 1
              }
            }
          },
          //临时列表长度
          {
            opcode: "lengthOfTempList",
            blockType: "reporter",
            text: this.formatMessage("ArkosExt.lengthOfTempList"),
            arguments: {
              list: {
                type: "string",
                defaultValue: "list"
              }
            }
          },
          //临时列表包含xx?
          {
            opcode: "ifListItemExist",
            blockType: "Boolean",
            text: this.formatMessage("ArkosExt.ifListItemExist"),
            arguments: {
              list: {
                type: "string",
                defaultValue: "list"
              },
              c: {
                type: "string",
                defaultValue: "thing"
              }
            }
          },
          //获取列表第一个xx的索引
          {
            opcode: "getListItemIdx",
            blockType: "reporter",
            text: this.formatMessage("ArkosExt.getListItemIdx"),
            arguments: {
              list: {
                type: "string",
                defaultValue: "list"
              },
              c: {
                type: "string",
                defaultValue: "thing"
              }
            }
          },
          "---" + this.formatMessage("ArkosExt.info9"),
          //临时容器
          //创建或清空临时容器
          {
            opcode: "clearTempCon",
            blockType: "command",
            text: this.formatMessage("ArkosExt.clearTempCon"),
            arguments: {
              con: {
                type: "string",
                defaultValue: "con1"
              }
            }
          },
          //设置临时容器
          {
            opcode: "initTempCon",
            blockType: "command",
            text: this.formatMessage("ArkosExt.initTempCon"),
            arguments: {
              con: {
                type: "string",
                defaultValue: "con1"
              },
              t: {
                type: "string",
                defaultValue: '{"coins":200,"backpack":["wood","bread"]}'
              }
            }
          },
          //操作临时容器
          {
            opcode: "opTempCon",
            blockType: "command",
            text: this.formatMessage("ArkosExt.opTempCon"),
            arguments: {
              con: {
                type: "string",
                defaultValue: "con1"
              },
              op: {
                type: "string",
                menu: "conOpMenu"
              },
              c: {
                type: "string",
                defaultValue: "coins"
              },
              t: {
                type: "string",
                defaultValue: "520"
              }
            }
          },
          //删除临时容器名为xx的内容
          {
            opcode: "delItemOfTempCon",
            blockType: "command",
            text: this.formatMessage("ArkosExt.delItemOfTempCon"),
            arguments: {
              con: {
                type: "string",
                defaultValue: "con1"
              },
              c: {
                type: "string",
                defaultValue: "coins"
              }
            }
          },
          //获取临时容器名为XX的内容
          {
            opcode: "getItemOfTempConByName",
            blockType: "reporter",
            text: this.formatMessage("ArkosExt.getItemOfTempConByName"),
            arguments: {
              con: {
                type: "string",
                defaultValue: "con1"
              },
              c: {
                type: "string",
                defaultValue: "coins"
              }
            }
          },
          //获取临时容器第n项的xx
          {
            opcode: "getItemOfTempConByNo",
            blockType: "reporter",
            text: this.formatMessage("ArkosExt.getItemOfTempConByNo"),
            arguments: {
              con: {
                type: "string",
                defaultValue: "con1"
              },
              n: {
                type: "number",
                defaultValue: 1
              },
              t: {
                type: "string",
                menu: "conInfoMenu",
                defaultValue: "2"
              }
            }
          },
          //临时容器长度
          {
            opcode: "lengthOfTempCon",
            blockType: "reporter",
            text: this.formatMessage("ArkosExt.lengthOfTempCon"),
            arguments: {
              con: {
                type: "string",
                defaultValue: "con1"
              }
            }
          },
          //ifConItemExist
          {
            opcode: "ifConItemExist",
            blockType: "Boolean",
            text: this.formatMessage("ArkosExt.ifConItemExist"),
            arguments: {
              con: {
                type: "string",
                defaultValue: "con1"
              },
              c: {
                type: "string",
                defaultValue: "coins"
              }
            }
          },
          //
          "---" + this.formatMessage("30Ext.info"),
          //感谢30提供的扩展
          "---" + this.formatMessage("30Ext.info.1"),
          //定向缩放
          {
            opcode: "mirrorSprite",
            blockType: "command",
            text: this.formatMessage("30Ext.block.mirrorSprite"),
            hideFromPalette: true,
            arguments: {
              mirrorMethod: {
                type: "string",
                defaultValue: ""
              }
            }
          },
          // 清除镜像
          {
            opcode: "clearMirror",
            blockType: "command",
            hideFromPalette: true,
            text: this.formatMessage("30Ext.block.clearMirror")
          },
          //获取缩放 
          {
            opcode: "getScale",
            blockType: "reporter",
            text: this.formatMessage("30Ext.block.getScale"),
            arguments: {
              input: {
                type: "string",
                menu: "HVMenu"
              }
            },
            filter: ["sprite"]
          },
          // x向缩放
          {
            opcode: "scaleSpriteX",
            blockType: "command",
            text: this.formatMessage("30Ext.block.scaleSpriteX"),
            arguments: {
              input: {
                type: "number",
                defaultValue: "1"
              }
            },
            filter: ["sprite"]
          },
          // y向缩放
          {
            opcode: "scaleSpriteY",
            blockType: "command",
            text: this.formatMessage("30Ext.block.scaleSpriteY"),
            arguments: {
              input: {
                type: "number",
                defaultValue: "1"
              }
            },
            filter: ["sprite"]
          },
          "---" + this.formatMessage("30Ext.info.2"),
          //图层管理
          //获取图层
          {
            opcode: "getLayer",
            blockType: "reporter",
            text: this.formatMessage("30Ext.block.getLayer")
          },
          //设置图层
          {
            opcode: "setLayer",
            blockType: "command",
            text: this.formatMessage("30Ext.block.setLayer"),
            arguments: {
              input: {
                type: "number",
                defaultValue: "1"
              }
            },
            filter: ["sprite"]
          }
        ],
        menus: {
          isNumMenu: [
            {
              text: this.formatMessage("ArkosExt.isNum"),
              value: "1"
            },
            {
              text: this.formatMessage("ArkosExt.isInt"),
              value: "2"
            }
          ],
          biCalMenu: [
            {
              text: this.formatMessage("ArkosExt.max"),
              value: "1"
            },
            {
              text: this.formatMessage("ArkosExt.min"),
              value: "2"
            },
            {
              text: this.formatMessage("ArkosExt.diff"),
              value: "3"
            },
            {
              text: this.formatMessage("ArkosExt.sumOfSqu"),
              value: "4"
            },
            {
              text: this.formatMessage("ArkosExt.sqrtSumOfSqu"),
              value: "5"
            }
          ],
          TorF: [
            {
              text: "true",
              value: "1"
            },
            {
              text: "false",
              value: "2"
            }
          ],
          TorF2: [
            {
              text: this.formatMessage("ArkosExt.true"),
              value: "1"
            },
            {
              text: this.formatMessage("ArkosExt.false"),
              value: "0"
            }
          ],
          JSONm: [
            {
              text: this.formatMessage("ArkosExt.JSONm1"),
              //加入
              value: "1"
            },
            {
              text: this.formatMessage("ArkosExt.JSONm2"),
              //删除
              value: "2"
            }
          ],
          HVMenu: [
            {
              text: this.formatMessage("30Ext.block.hor"),
              //水平
              value: "h"
            },
            {
              text: this.formatMessage("30Ext.block.ver"),
              //垂直
              value: "v"
            }
          ],
          conInfoMenu: [
            {
              text: this.formatMessage("ArkosExt.conInfo1"),
              //名称
              value: "1"
            },
            {
              text: this.formatMessage("ArkosExt.conInfo2"),
              //内容
              value: "2"
            }
          ],
          conOpMenu: [
            {
              text: this.formatMessage("ArkosExt.conOp1"),
              //设为
              value: "1"
            },
            {
              text: this.formatMessage("ArkosExt.conOp2"),
              //增加
              value: "2"
            }
          ],
          ListOpMenu: [
            {
              text: this.formatMessage("ArkosExt.ListOp1"),
              //插入
              value: "1"
            },
            {
              text: this.formatMessage("ArkosExt.ListOp2"),
              //替换
              value: "2"
            },
            {
              text: this.formatMessage("ArkosExt.ListOp3"),
              //增加
              value: "3"
            }
          ],
          tableItemPropertyMenu: [
            {
              text: this.formatMessage("ArkosExt.name"),
              value: "1"
            },
            {
              text: this.formatMessage("ArkosExt.rank"),
              value: "2"
            },
            {
              text: this.formatMessage("ArkosExt.rankValue"),
              value: "3"
            },
            {
              text: this.formatMessage("ArkosExt.extra"),
              value: "4"
            }
          ],
          sortOrder: [
            {
              text: this.formatMessage("ArkosExt.asc"),
              value: "asc"
              //升序
            },
            {
              text: this.formatMessage("ArkosExt.desc"),
              value: "desc"
              //降序
            }
          ],
          sortedTableMenu: {
            items: "findAllSortedTable",
            acceptReporters: true
          },
          //判断符菜单
          opMenu1: ["<", "\u2264", "=", "\u2260"],
          opMenu2: ["<", ">", "\u2264", "\u2265", "=", "\u2260"],
          //logicMenu
          logicMenu: [
            {
              text: this.formatMessage("ArkosExt.or"),
              value: "or"
            },
            {
              text: this.formatMessage("ArkosExt.and"),
              value: "and"
            }
          ],
          //角色上下左右边缘
          boundaryMenu: [
            {
              text: this.formatMessage("ArkosExt.top"),
              value: "1"
            },
            {
              text: this.formatMessage("ArkosExt.bottom"),
              value: "2"
            },
            {
              text: this.formatMessage("ArkosExt.left"),
              value: "3"
            },
            {
              text: this.formatMessage("ArkosExt.right"),
              value: "4"
            }
          ],
          //0宽1高 菜单
          WOrH: [
            {
              text: this.formatMessage("ArkosExt.width"),
              value: "0"
            },
            {
              text: this.formatMessage("ArkosExt.height"),
              value: "1"
            }
          ],
          //特效菜单
          effectMenu: [
            {
              text: this.formatMessage("ArkosExt.color"),
              value: "color"
            },
            {
              text: this.formatMessage("ArkosExt.fisheye"),
              value: "fisheye"
            },
            {
              text: this.formatMessage("ArkosExt.whirl"),
              value: "whirl"
            },
            {
              text: this.formatMessage("ArkosExt.pixelate"),
              value: "pixelate"
            },
            {
              text: this.formatMessage("ArkosExt.mosaic"),
              value: "mosaic"
            },
            {
              text: this.formatMessage("ArkosExt.brightness"),
              value: "brightness"
            },
            {
              text: this.formatMessage("ArkosExt.ghost"),
              value: "ghost"
            }
          ],
          //30Ext
          spritesMenu: {
            items: "getSpritesMenu"
          }
        }
      };
    }
    strictlyEquals(args) {
      return cast_default.toString(args.ONE) === cast_default.toString(args.TWO);
    }
    getDirFromAToB(args) {
      const X1 = cast_default.toNumber(args.X1);
      const X2 = cast_default.toNumber(args.X2);
      const Y1 = cast_default.toNumber(args.Y1);
      const Y2 = cast_default.toNumber(args.Y2);
      let a = Math.atan((X2 - X1) / (Y2 - Y1)) / Math.PI * 180 + (Y1 > Y2 ? 180 : 0);
      if (a > 180) a -= 360;
      return a;
    }
    differenceBetweenDirections(args) {
      const a = cast_default.toNumber(args.a);
      const b = cast_default.toNumber(args.b);
      let dif = b - a;
      dif -= Math.round(dif / 360) * 360;
      if (dif === -180) dif = 180;
      return dif;
    }
    disFromAToB(args) {
      const X1 = cast_default.toNumber(args.X1);
      const X2 = cast_default.toNumber(args.X2);
      const Y1 = cast_default.toNumber(args.Y1);
      const Y2 = cast_default.toNumber(args.Y2);
      return Math.sqrt((X1 - X2) * (X1 - X2) + (Y1 - Y2) * (Y1 - Y2));
    }
    indexof(args) {
      const str = cast_default.toString(args.str);
      const substr = cast_default.toString(args.substr);
      const a = str.indexOf(substr, cast_default.toNumber(args.pos) - 1);
      if (a === -1) {
        return 0;
      }
      return a + 1;
    }
    insertStr(args) {
      const str = cast_default.toString(args.str);
      const substr = cast_default.toString(args.substr);
      let pos = cast_default.toNumber(args.pos) - 1;
      if (pos < 0) {
        pos = 0;
      }
      return str.slice(0, pos) + substr + str.slice(pos);
    }
    replaceStr(args) {
      const str = cast_default.toString(args.str);
      const substr = cast_default.toString(args.substr);
      let start = cast_default.toNumber(args.start);
      let end = cast_default.toNumber(args.end);
      if (start > end) {
        const t = end;
        end = start;
        start = t;
      }
      if (start < 1) start = 1;
      return str.slice(0, start - 1) + substr + str.slice(end);
    }
    turnDegreesToDir(args, util) {
      const degree = cast_default.toNumber(args.degree);
      const dir = cast_default.toNumber(args.dir);
      const dif = this.differenceBetweenDirections({
        a: util.target.direction,
        b: dir
      });
      if (Math.abs(dif) < degree)
        util.target.setDirection(dir);
      else if (dif < 0)
        util.target.setDirection(util.target.direction - degree);
      else
        util.target.setDirection(util.target.direction + degree);
    }
    //获取特效的数值
    getEffect(args, util) {
      let effect = cast_default.toString(args.EFFECT).toLowerCase();
      if (!util.target.effects.hasOwnProperty(effect)) return 0;
      return util.target.effects[effect];
    }
    //角色是否可见
    isHiding(args, util) {
      return !util.target.visible;
    }
    //获取当前角色的旋转方式
    getRotationStyle(args, util) {
      return util.target.rotationStyle;
    }
    //获取当前造型的长/宽
    getWidthOrHeight(args, util) {
      const costumeSize = util.target.renderer.getCurrentSkinSize(util.target.drawableID);
      return costumeSize[args.t];
    }
    //强行设置大小(逝一逝)
    setSize(args, util) {
      if (util.target.isStage) {
        return;
      }
      if (util.target.renderer) {
        args.size = this._clamp(cast_default.toNumber(args.size), 0.1, 1e8);
        util.target.size = args.size;
        const {
          direction,
          scale
        } = util.target._getRenderedDirectionAndScale();
        util.target.renderer.updateDrawableDirectionScale(util.target.drawableID, direction, scale);
        if (util.target.visible) {
          util.target.emit("EVENT_TARGET_VISUAL_CHANGE", util.target);
          util.target.runtime.requestRedraw();
        }
      }
      util.target.runtime.requestTargetsUpdate(util.target);
    }
    _clamp(n, min, max) {
      return Math.min(Math.max(n, min), max);
    }
    //强行设置XY(逝一逝)
    setXY(args, util) {
      if (util.target.isStage) return;
      args.x = this._clamp(cast_default.toNumber(args.x), -1e8, 1e8);
      args.y = this._clamp(cast_default.toNumber(args.y), -1e8, 1e8);
      const oldX = util.target.x;
      const oldY = util.target.y;
      util.target.x = args.x;
      util.target.y = args.y;
      if (util.target.renderer) {
        util.target.renderer.updateDrawablePosition(util.target.drawableID, [args.x, args.y]);
        if (util.target.visible) {
          util.target.emit("EVENT_TARGET_VISUAL_CHANGE", util.target);
          util.target.runtime.requestRedraw();
        }
      } else {
        util.target.x = x;
        util.target.y = y;
      }
      util.target.emit("TARGET_MOVED", util.target, oldX, oldY, false);
      util.target.runtime.requestTargetsUpdate(util.target);
    }
    //获取角色边缘的坐标
    getBoundaryCoord(args, util) {
      const bounds = util.target.runtime.renderer.getBounds(util.target.drawableID);
      switch (args.t) {
        case "1":
          return bounds.top;
        case "2":
          return bounds.bottom;
        case "3":
          return bounds.left;
        case "4":
          return bounds.right;
        default:
          return "";
      }
    }
    //是否在舞台外
    isOutOfSight(args, util) {
      if (util.target.renderer) {
        const stageWidth = util.target.runtime.stageWidth;
        const stageHeight = util.target.runtime.stageHeight;
        console.log("stageWidth", stageWidth);
        console.log("stageHeight", stageHeight);
        const bounds = util.target.runtime.renderer.getBounds(util.target.drawableID);
        if (bounds.right < -stageWidth / 2 || bounds.left > stageWidth / 2 || bounds.bottom > stageHeight / 2 || bounds.top < -stageHeight / 2) {
          return true;
        }
      }
      return false;
    }
    cloneCount() {
      return this.runtime._cloneCounter;
    }
    //（废弃）形如：<() >
    reporterToBoolean(args) {
      const t = cast_default.toString(args.t).toLowerCase();
      if (t === "false" || t === "0" || t === "undefined" || t === "null" || t === "") return false;
      return args.t ? true : false;
    }
    //形如：<()成立/不成立 >
    reporterToBoolean2(args) {
      const t = cast_default.toString(args.t).toLowerCase();
      let b;
      if (t === "false" || t === "0" || t === "undefined" || t === "null" || t === "") b = false;
      else b = args.t ? true : false;
      return args.type === "1" ? b : !b;
    }
    trueOrFalse(args) {
      return args.type === "1" ? true : false;
    }
    compare(a, b, op) {
      switch (op) {
        case "<":
          return cast_default.compare(a, b) < 0;
        case ">":
          return cast_default.compare(a, b) > 0;
        case "=":
          return cast_default.compare(a, b) === 0;
        case "\u2264":
          return cast_default.compare(a, b) <= 0;
        case "\u2265":
          return cast_default.compare(a, b) >= 0;
        case "\u2260":
          return cast_default.compare(a, b) !== 0;
        default:
          return false;
      }
    }
    binaryCal(args) {
      let a = cast_default.toNumber(args.a);
      let b = cast_default.toNumber(args.b);
      switch (args.cal) {
        case "1":
          return cast_default.compare(args.a, args.b) > 0 ? args.a : args.b;
        //max
        case "2":
          return cast_default.compare(args.a, args.b) > 0 ? args.b : args.a;
        //min
        case "3":
          return Math.abs(a - b);
        //差
        case "4":
          return a * a + b * b;
        //平方和
        default:
          return Math.sqrt(a * a + b * b);
      }
    }
    defaultValue(args) {
      return args.c === "" ? args.d : args.c;
    }
    isNum(args) {
      if (args.type === "1") {
        return !isNaN(args.c);
      }
      if (args.type === "2") {
        if (isNaN(args.c)) return false;
        return cast_default.isInt(args.c);
      }
      return false;
    }
    //取符号。负数为-1,0和正数为1
    sgn(args) {
      let c = cast_default.toNumber(args.c);
      return c < 0 ? -1 : 1;
    }
    //概率
    probability(args) {
      let p = cast_default.toNumber(args.p);
      if (p === 1) return true;
      if (p === 0) return false;
      return Math.random() < p ? true : false;
    }
    //积木暂时隐藏，不上线
    getKeyDown(args, util) {
      let flag = false;
      let pressed = util.ioQuery("keyboard", "getKeyIsDown", [args.key]);
      if (!this.lastKeyPressed[args.key] && pressed) flag = true;
      this.lastKeyPressed[args.key] = pressed;
      return flag;
    }
    //暂时不知如何实现
    dataChanged(args, util) {
      console.log(util.target.blocks);
      return false;
    }
    //xxx,xx,xx 包含xx？
    contain(args) {
      let list = cast_default.toString(args.list).split(cast_default.toString(args.ch));
      return this._ifListItemExist(list, cast_default.toString(args.c));
    }
    lenOfJSONList(args) {
      try {
        let list = JSON.parse(cast_default.toString(args.list));
        if (typeof list === "object" && list !== null) {
          return Object.keys(list).length;
        }
        return 0;
      } catch (e) {
        return 0;
      }
    }
    JSONListContains(args) {
      try {
        let list = JSON.parse(cast_default.toString(args.list));
        if (Array.isArray(list)) {
          return this._ifListItemExist(list, cast_default.toString(args.c));
        }
        return false;
      } catch (e) {
        return false;
      }
    }
    //加入/从JSON列表删除
    editJSONList(args) {
      try {
        let list = JSON.parse(cast_default.toString(args.list));
        if (Array.isArray(list)) {
          const item = this._anythingToNumberString(args.c);
          if (args.type === "1") {
            list.push(item);
          }
          if (args.type === "2") {
            const idx = this._getListItemIdx(list, item) - 1;
            if (idx >= 0) list.splice(idx, 1);
          }
          return JSON.stringify(list);
        }
        return "";
      } catch (e) {
        return "";
      }
    }
    //形如：a≤b≤c op1,op2
    compareTwoSides(args) {
      return this.compare(args.a, args.b, args.op1) && this.compare(args.b, args.c, args.op2);
    }
    //形如：a≤b且/或>c op1,op2 logic 
    compareTwoSidesPlus(args) {
      switch (args.logic) {
        case "or":
          return this.compare(args.a, args.b, args.op1) || this.compare(args.a, args.c, args.op2);
        case "and":
          return this.compare(args.a, args.b, args.op1) && this.compare(args.a, args.c, args.op2);
        default:
          return false;
      }
    }
    //数组排序规则
    sortRule(propName, order) {
      return (a, b) => {
        a = a[propName];
        b = b[propName];
        if (a > b) return order === "asc" ? 1 : -1;
        else if (a < b) return order === "asc" ? -1 : 1;
        else return 0;
      };
    }
    //查找所有排序表
    findAllSortedTable() {
      const list = [];
      let temp = this.sortedTable;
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
    createTableIfNotExist(list) {
      if (!(list in this.sortedTable))
        this.sortedTable[list] = {
          order: "desc",
          list: []
        };
    }
    sortTable(list) {
      this.sortedTable[list].list.sort(this.sortRule("rankValue", this.sortedTable[list].order));
    }
    //📊清空排序表
    clearSortedTable(args) {
      this.createTableIfNotExist(args.list);
      this.sortedTable[args.list].list = [];
    }
    //📊设置排序方式
    setTypeOfSortedTable(args) {
      this.createTableIfNotExist(args.list);
      this.sortedTable[args.list].order = args.type;
      this.sortTable(args.list);
    }
    //查找在列表中的插入位置（已有则覆盖）
    _findPlaceAndInsert(list, order, item) {
      for (let i = 0; i < list.length; i++) {
        if (list[i].name === item.name) {
          list.splice(i, 1);
          break;
        }
      }
      for (let i = 0; i < list.length; i++) {
        if (list[i].rankValue > item.rankValue && order === "asc" || list[i].rankValue < item.rankValue && order === "desc") {
          list.splice(i, 0, item);
          return;
        }
      }
      list.push(item);
    }
    //📊将内容加入表
    addToSortedTable(args) {
      this.createTableIfNotExist(args.list);
      this._findPlaceAndInsert(
        this.sortedTable[args.list].list,
        this.sortedTable[args.list].order,
        {
          name: args.name,
          rankValue: cast_default.toNumber(args.value),
          extra: args.extra
        }
      );
    }
    _getTInItem(item, t, rank) {
      if (item === void 0) return "";
      switch (t) {
        case "1":
          return item.name;
        case "2":
          return rank;
        case "3":
          return item.rankValue;
        case "4":
          return item.extra;
        default:
          return "";
      }
    }
    //📊获取第n项
    getFromSortedTableByNo(args) {
      if (!(args.list in this.sortedTable)) return "";
      let list = this.sortedTable[args.list].list;
      return this._getTInItem(list[args.n - 1], args.t, cast_default.toNumber(args.n));
    }
    _getItemIdxByName(list, name) {
      for (let i = 0; i < list.length; i++) {
        if (list[i].name === name) {
          return i;
        }
      }
      return -1;
    }
    //📊获取名为XX的项
    getFromSortedTableByName(args) {
      if (!(args.list in this.sortedTable)) return "";
      let list = this.sortedTable[args.list].list;
      let n = this._getItemIdxByName(list, args.name);
      if (n === -1) return "";
      return this._getTInItem(list[n], args.t, n + 1);
    }
    //📊获取排序表长度
    lengthOfSortedTable(args) {
      if (!(args.list in this.sortedTable)) return 0;
      return this.sortedTable[args.list].list.length;
    }
    //📊删除排序表名为XX的内容
    deleteNameOfSortedTable(args) {
      if (!(args.list in this.sortedTable)) return;
      let list = this.sortedTable[args.list].list;
      let n = this._getItemIdxByName(list, args.name);
      if (n === -1) return;
      list.splice(n, 1);
    }
    //获取颜色HEX码
    colorToHex(args, util) {
      let c = cast_default.toRgbColorList(args.COLOR);
      return color_default.rgbToHex({
        r: c[0],
        g: c[1],
        b: c[2]
      });
    }
    //🗂️ 临时变量积木
    //来自 -6 ：任意内容转字符或数字
    _anythingToNumberString(value) {
      switch (typeof value) {
        case "string":
        case "number":
          break;
        case "object":
          value = JSON.stringify(value);
          break;
        default:
          value = "";
      }
      return value;
    }
    deleteAllTempData(args) {
      this.tempData = {};
    }
    getCountOfTempData(args) {
      return Object.keys(this.tempData).length;
    }
    delTempData(args) {
      delete this.tempData[cast_default.toString(args.data)];
    }
    ifTempDataExist(args) {
      return this.tempData.hasOwnProperty(cast_default.toString(args.data));
    }
    setTempVar(args) {
      this.tempData[cast_default.toString(args.var)] = args.t;
    }
    addTempVar(args) {
      this.tempData[cast_default.toString(args.var)] = cast_default.toNumber(this.tempData[cast_default.toString(args.var)]) + cast_default.toNumber(args.t);
    }
    getTempVar(args) {
      let temp = this.tempData[cast_default.toString(args.var)];
      if (typeof temp === "object") return JSON.stringify(temp);
      return cast_default.toString(temp);
    }
    //创建或清空
    clearTempList(args) {
      this.tempData[cast_default.toString(args.list)] = [];
    }
    initTempList(args) {
      try {
        let content = JSON.parse(cast_default.toString(args.t));
        if (Array.isArray(content)) {
          this.tempData[cast_default.toString(args.list)] = content;
        }
      } catch (e) {
      }
    }
    addTempList(args) {
      let list = this.tempData[cast_default.toString(args.list)];
      if (!Array.isArray(list)) return;
      list.push(cast_default.toString(args.t));
    }
    opTempList(args) {
      let list = this.tempData[cast_default.toString(args.list)];
      if (!Array.isArray(list)) return;
      let n = cast_default.toNumber(args.n);
      if (n < 1 || n > list.length + 1) return;
      n -= 1;
      switch (args.op) {
        case "1":
          list.splice(n, 0, args.t);
          return;
        case "2":
          list[n] = args.t;
          return;
        case "3":
          list[n] = cast_default.toNumber(list[n]) + cast_default.toNumber(args.t);
          return;
        default:
          return;
      }
    }
    delItemOfTempList(args) {
      let list = this.tempData[cast_default.toString(args.list)];
      if (!Array.isArray(list)) return;
      let n = cast_default.toNumber(args.n);
      if (n < 1 || n > list.length) return;
      n -= 1;
      list.splice(n, 1);
    }
    getItemOfTempList(args) {
      let list = this.tempData[cast_default.toString(args.list)];
      if (!Array.isArray(list)) return "";
      let n = cast_default.toNumber(args.n);
      if (n < 1 || n > list.length) return "";
      n -= 1;
      return cast_default.toString(list[n]);
    }
    lengthOfTempList(args) {
      let list = this.tempData[cast_default.toString(args.list)];
      if (!Array.isArray(list)) return 0;
      return list.length;
    }
    //检查list是否包含item
    _ifListItemExist(list, item) {
      if (list.indexOf(item) >= 0) {
        return true;
      }
      for (let i = 0; i < list.length; i++) {
        if (cast_default.compare(list[i], item) === 0) {
          return true;
        }
      }
      return false;
    }
    ifListItemExist(args) {
      let list = this.tempData[cast_default.toString(args.list)];
      if (!Array.isArray(list)) return false;
      const item = cast_default.toString(args.c);
      return this._ifListItemExist(list, item);
    }
    //获取list中item索引
    _getListItemIdx(list, item) {
      for (let i = 0; i < list.length; i++) {
        if (cast_default.compare(list[i], item) === 0) {
          return i + 1;
        }
      }
      return 0;
    }
    getListItemIdx(args) {
      let list = this.tempData[cast_default.toString(args.list)];
      if (!Array.isArray(list)) return 0;
      const item = cast_default.toString(args.c);
      return this._getListItemIdx(list, item);
    }
    //容器
    clearTempCon(args) {
      this.tempData[cast_default.toString(args.con)] = {};
    }
    initTempCon(args) {
      try {
        let content = JSON.parse(cast_default.toString(args.t));
        if (typeof content === "object" && content !== null) {
          this.tempData[cast_default.toString(args.con)] = content;
        }
      } catch (e) {
      }
    }
    opTempCon(args) {
      let con = this.tempData[cast_default.toString(args.con)];
      if (!(typeof con === "object" && !Array.isArray(con) && con !== null)) return;
      let c = cast_default.toString(args.c);
      switch (args.op) {
        case "1":
          con[c] = args.t;
          return;
        case "2":
          if (!(c in con)) return;
          con[c] = cast_default.toNumber(con[c]) + cast_default.toNumber(args.t);
          return;
        default:
          return;
      }
    }
    delItemOfTempCon(args) {
      let con = this.tempData[cast_default.toString(args.con)];
      if (!(typeof con === "object" && !Array.isArray(con) && con !== null)) return;
      delete con[cast_default.toString(args.c)];
    }
    getItemOfTempConByName(args) {
      let con = this.tempData[cast_default.toString(args.con)];
      if (!(typeof con === "object" && !Array.isArray(con) && con !== null)) return "";
      return cast_default.toString(con[cast_default.toString(args.c)]);
    }
    getItemOfTempConByNo(args) {
      let con = this.tempData[cast_default.toString(args.con)];
      if (!(typeof con === "object" && !Array.isArray(con) && con !== null)) return "";
      let key = Object.keys(con)[cast_default.toNumber(args.n) - 1];
      if (key === void 0) return "";
      switch (args.t) {
        case "1":
          return key;
        case "2":
          return this._anythingToNumberString(con[key]);
        default:
          return;
      }
    }
    lengthOfTempCon(args) {
      let con = this.tempData[cast_default.toString(args.con)];
      if (!(typeof con === "object" && con !== null)) return 0;
      return Object.keys(con).length;
    }
    ifConItemExist(args) {
      let con = this.tempData[cast_default.toString(args.con)];
      if (!(typeof con === "object" && con !== null)) return false;
      return con.hasOwnProperty(cast_default.toString(args.c));
    }
    //
    //30Ext
    //
    //菜单
    //动态菜单: 角色菜单
    getSpritesMenu() {
      var sprites = [];
      for (const targetId in this.runtime.targets) {
        if (!this.runtime.targets.hasOwnProperty(targetId)) continue;
        if (!this.runtime.targets[targetId].isOriginal) continue;
        if (this.runtime.targets[targetId] === this.runtime._editingTarget) continue;
        let name = this.runtime.targets[targetId].sprite.name;
        sprites.push(name);
      }
      return sprites;
    }
    //
    //角色造型操作
    //
    clearMirror() {
      console.warn("\u955C\u50CF\u79EF\u6728\u5DF2\u4E0B\u7EBF\uFF0C\u8BF7\u4F7F\u7528\u65B0\u79EF\u6728\nMirror block is offline, please use new blocks.");
    }
    mirrorSprite() {
      console.warn("\u955C\u50CF\u79EF\u6728\u5DF2\u4E0B\u7EBF\uFF0C\u8BF7\u4F7F\u7528\u65B0\u79EF\u6728\nMirror block is offline, please use new blocks.");
    }
    getScale(args, util) {
      let drawable = this.runtime.renderer._allDrawables[util.target.drawableID];
      if (!drawable.ext30_scale) return 1;
      else if (args.input === "v") return drawable.ext30_scale[1];
      else return drawable.ext30_scale[0];
    }
    scaleSprite(index, value, util) {
      let target = util.target;
      let drawable = this.runtime.renderer._allDrawables[target.drawableID];
      if (!drawable.ext30_scale) {
        drawable.ext30_scale = [1, 1];
        drawable.ext30_rawScale = drawable.scale;
        let old_fun = drawable.__proto__.updateScale;
        Object.defineProperty(
          drawable,
          "updateScale",
          { value: function(scale) {
            this.ext30_rawSize = scale[0];
            scale[0] = this.ext30_rawSize * this.ext30_scale[0];
            scale[1] = this.ext30_rawSize * this.ext30_scale[1];
            return old_fun.call(this, scale);
          } }
        );
      }
      drawable.ext30_scale[index] = value;
      drawable.updateScale([target.size, target.size]);
    }
    scaleSpriteX(args, util) {
      this.scaleSprite(0, args.input, util);
    }
    scaleSpriteY(args, util) {
      this.scaleSprite(1, args.input, util);
    }
    //
    //图层操作
    //
    getLayer(args, util) {
      return util.target.getLayerOrder();
    }
    setLayer(args, util) {
      util.target.renderer.setDrawableOrder(util.target.drawableID, args.input, "sprite");
    }
  };
  window.tempExt = {
    Extension: ArkosExtensions,
    info: {
      name: "hcn.extensionName",
      description: "hcn.description",
      extensionId: "hcnTest",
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
