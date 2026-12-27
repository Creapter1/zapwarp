/*! WitCat's File Helper - by 白猫 @ CCW - LGPL-2.1
 *  From Gandi IDE's community extensions: https://github.com/Gandi-IDE/custom-extension/tree/708f0a7/extensions/wit_cat/File_Helper
 *  Put together into one file for ZapWarp; its own code is not changed.
 *  License text: LICENSE-LGPL-2.1.txt (next to this file) */
(() => {
  var __defProp = Object.defineProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

  // ../gandi-ide/custom-extension/extensions/wit_cat/File_Helper/base64.js
  var version = "3.7.5";
  var VERSION = version;
  var _hasatob = typeof atob === "function";
  var _hasbtoa = typeof btoa === "function";
  var _hasBuffer = typeof Buffer === "function";
  var _TD = typeof TextDecoder === "function" ? new TextDecoder() : void 0;
  var _TE = typeof TextEncoder === "function" ? new TextEncoder() : void 0;
  var b64ch = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
  var b64chs = Array.prototype.slice.call(b64ch);
  var b64tab = ((a) => {
    let tab = {};
    a.forEach((c, i) => tab[c] = i);
    return tab;
  })(b64chs);
  var b64re = /^(?:[A-Za-z\d+\/]{4})*?(?:[A-Za-z\d+\/]{2}(?:==)?|[A-Za-z\d+\/]{3}=?)?$/;
  var _fromCC = String.fromCharCode.bind(String);
  var _U8Afrom = typeof Uint8Array.from === "function" ? Uint8Array.from.bind(Uint8Array) : (it) => new Uint8Array(Array.prototype.slice.call(it, 0));
  var _mkUriSafe = (src) => src.replace(/=/g, "").replace(/[+\/]/g, (m0) => m0 == "+" ? "-" : "_");
  var _tidyB64 = (s) => s.replace(/[^A-Za-z0-9\+\/]/g, "");
  var btoaPolyfill = (bin) => {
    let u32, c0, c1, c2, asc = "";
    const pad = bin.length % 3;
    for (let i = 0; i < bin.length; ) {
      if ((c0 = bin.charCodeAt(i++)) > 255 || (c1 = bin.charCodeAt(i++)) > 255 || (c2 = bin.charCodeAt(i++)) > 255)
        throw new TypeError("invalid character found");
      u32 = c0 << 16 | c1 << 8 | c2;
      asc += b64chs[u32 >> 18 & 63] + b64chs[u32 >> 12 & 63] + b64chs[u32 >> 6 & 63] + b64chs[u32 & 63];
    }
    return pad ? asc.slice(0, pad - 3) + "===".substring(pad) : asc;
  };
  var _btoa = _hasbtoa ? (bin) => btoa(bin) : _hasBuffer ? (bin) => Buffer.from(bin, "binary").toString("base64") : btoaPolyfill;
  var _fromUint8Array = _hasBuffer ? (u8a) => Buffer.from(u8a).toString("base64") : (u8a) => {
    const maxargs = 4096;
    let strs = [];
    for (let i = 0, l = u8a.length; i < l; i += maxargs) {
      strs.push(_fromCC.apply(null, u8a.subarray(i, i + maxargs)));
    }
    return _btoa(strs.join(""));
  };
  var fromUint8Array = (u8a, urlsafe = false) => urlsafe ? _mkUriSafe(_fromUint8Array(u8a)) : _fromUint8Array(u8a);
  var cb_utob = (c) => {
    if (c.length < 2) {
      var cc = c.charCodeAt(0);
      return cc < 128 ? c : cc < 2048 ? _fromCC(192 | cc >>> 6) + _fromCC(128 | cc & 63) : _fromCC(224 | cc >>> 12 & 15) + _fromCC(128 | cc >>> 6 & 63) + _fromCC(128 | cc & 63);
    } else {
      var cc = 65536 + (c.charCodeAt(0) - 55296) * 1024 + (c.charCodeAt(1) - 56320);
      return _fromCC(240 | cc >>> 18 & 7) + _fromCC(128 | cc >>> 12 & 63) + _fromCC(128 | cc >>> 6 & 63) + _fromCC(128 | cc & 63);
    }
  };
  var re_utob = /[\uD800-\uDBFF][\uDC00-\uDFFFF]|[^\x00-\x7F]/g;
  var utob = (u) => u.replace(re_utob, cb_utob);
  var _encode = _hasBuffer ? (s) => Buffer.from(s, "utf8").toString("base64") : _TE ? (s) => _fromUint8Array(_TE.encode(s)) : (s) => _btoa(utob(s));
  var encode = (src, urlsafe = false) => urlsafe ? _mkUriSafe(_encode(src)) : _encode(src);
  var encodeURI = (src) => encode(src, true);
  var re_btou = /[\xC0-\xDF][\x80-\xBF]|[\xE0-\xEF][\x80-\xBF]{2}|[\xF0-\xF7][\x80-\xBF]{3}/g;
  var cb_btou = (cccc) => {
    switch (cccc.length) {
      case 4:
        var cp = (7 & cccc.charCodeAt(0)) << 18 | (63 & cccc.charCodeAt(1)) << 12 | (63 & cccc.charCodeAt(2)) << 6 | 63 & cccc.charCodeAt(3), offset = cp - 65536;
        return _fromCC((offset >>> 10) + 55296) + _fromCC((offset & 1023) + 56320);
      case 3:
        return _fromCC(
          (15 & cccc.charCodeAt(0)) << 12 | (63 & cccc.charCodeAt(1)) << 6 | 63 & cccc.charCodeAt(2)
        );
      default:
        return _fromCC((31 & cccc.charCodeAt(0)) << 6 | 63 & cccc.charCodeAt(1));
    }
  };
  var btou = (b) => b.replace(re_btou, cb_btou);
  var atobPolyfill = (asc) => {
    asc = asc.replace(/\s+/g, "");
    if (!b64re.test(asc)) throw new TypeError("malformed base64.");
    asc += "==".slice(2 - (asc.length & 3));
    let u24, bin = "", r1, r2;
    for (let i = 0; i < asc.length; ) {
      u24 = b64tab[asc.charAt(i++)] << 18 | b64tab[asc.charAt(i++)] << 12 | (r1 = b64tab[asc.charAt(i++)]) << 6 | (r2 = b64tab[asc.charAt(i++)]);
      bin += r1 === 64 ? _fromCC(u24 >> 16 & 255) : r2 === 64 ? _fromCC(u24 >> 16 & 255, u24 >> 8 & 255) : _fromCC(u24 >> 16 & 255, u24 >> 8 & 255, u24 & 255);
    }
    return bin;
  };
  var _atob = _hasatob ? (asc) => atob(_tidyB64(asc)) : _hasBuffer ? (asc) => Buffer.from(asc, "base64").toString("binary") : atobPolyfill;
  var _toUint8Array = _hasBuffer ? (a) => _U8Afrom(Buffer.from(a, "base64")) : (a) => _U8Afrom(
    _atob(a).split("").map((c) => c.charCodeAt(0))
  );
  var toUint8Array = (a) => _toUint8Array(_unURI(a));
  var _decode = _hasBuffer ? (a) => Buffer.from(a, "base64").toString("utf8") : _TD ? (a) => _TD.decode(_toUint8Array(a)) : (a) => btou(_atob(a));
  var _unURI = (a) => _tidyB64(a.replace(/[-_]/g, (m0) => m0 == "-" ? "+" : "/"));
  var decode = (src) => _decode(_unURI(src));
  var isValid = (src) => {
    if (typeof src !== "string") return false;
    const s = src.replace(/\s+/g, "").replace(/={0,2}$/, "");
    return !/[^\s0-9a-zA-Z\+/]/.test(s) || !/[^\s0-9a-zA-Z\-_]/.test(s);
  };
  var _noEnum = (v) => {
    return {
      value: v,
      enumerable: false,
      writable: true,
      configurable: true
    };
  };
  var extendString = function() {
    const _add = (name, body) => Object.defineProperty(String.prototype, name, _noEnum(body));
    _add("fromBase64", function() {
      return decode(this);
    });
    _add("toBase64", function(urlsafe) {
      return encode(this, urlsafe);
    });
    _add("toBase64URI", function() {
      return encode(this, true);
    });
    _add("toBase64URL", function() {
      return encode(this, true);
    });
    _add("toUint8Array", function() {
      return toUint8Array(this);
    });
  };
  var extendUint8Array = function() {
    const _add = (name, body) => Object.defineProperty(Uint8Array.prototype, name, _noEnum(body));
    _add("toBase64", function(urlsafe) {
      return fromUint8Array(this, urlsafe);
    });
    _add("toBase64URI", function() {
      return fromUint8Array(this, true);
    });
    _add("toBase64URL", function() {
      return fromUint8Array(this, true);
    });
  };
  var extendBuiltins = () => {
    extendString();
    extendUint8Array();
  };
  var gBase64 = {
    version,
    VERSION,
    atob: _atob,
    atobPolyfill,
    btoa: _btoa,
    btoaPolyfill,
    fromBase64: decode,
    toBase64: encode,
    encode,
    encodeURI,
    encodeURL: encodeURI,
    utob,
    btou,
    decode,
    isValid,
    fromUint8Array,
    toUint8Array,
    extendString,
    extendUint8Array,
    extendBuiltins
  };

  // ../gandi-ide/custom-extension/extensions/wit_cat/File_Helper/File_Helper.js
  var witcat_file_helper_picture = "data:image/png;base64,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";
  var witcat_file_helper_icon = "data:image/png;base64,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";
  var witcat_file_helper_extensionId = "WitCatFileHelper";
  var WitCatFileHelper = class {
    constructor(runtime) {
      __publicField(this, "typeConversion", async ({ blob: rawBlob, dataType, dataTypes }) => {
        let blob;
        const content = String(rawBlob);
        try {
          if (dataType === "blob") {
            if (!content.startsWith("blob:")) {
              return "Invalid Blob URL";
            }
            const response = await fetch(content);
            blob = await response.blob();
          } else if (dataType === "dataurl") {
            const [header, base64] = content.split(",");
            const mimeType = header.match(/:(.*?);/)[1];
            const byteCharacters = atob(base64);
            const byteNumbers = new Uint8Array(byteCharacters.length);
            for (let i = 0; i < byteCharacters.length; i++) {
              byteNumbers[i] = byteCharacters.charCodeAt(i);
            }
            blob = new Blob([byteNumbers], { type: mimeType });
          }
        } catch (error) {
          return `Failed to convert input data: ${error}`;
        }
        if (blob) {
          try {
            if (dataTypes === "blob") {
              return URL.createObjectURL(blob);
            }
            if (dataTypes === "dataurl") {
              return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onloadend = () => resolve(reader.result);
                reader.onerror = () => reject(new Error("Failed to convert Blob to Data URL"));
                reader.readAsDataURL(blob);
              });
            }
          } catch (error) {
            return `Failed to convert to target data type: ${error}`;
          }
        }
        return "";
      });
      this.filelist = [];
      this.filecontent = [];
      this.downloadcnt = 0;
      setInterval(() => {
        if (this.downloadcnt > 0) {
          this.downloadcnt--;
        }
      }, 1e3);
      this.runtime = runtime;
      this._formatMessage = runtime.getFormatMessage({
        "zh-cn": {
          "WitCatFileHelper.name": "\u767D\u732B\u7684\u6587\u4EF6\u52A9\u624B",
          "WitCatFileHelper.filehelper": "\u6587\u4EF6\u5904\u7406",
          "WitCatFileHelper.inputmanagement": "\u952E\u503C\u5BF9",
          "WitCatFileHelper.imageprocess": "\u56FE\u7247",
          "WitCatFileHelper.Multiplelinestext": "\u591A\u884C\u6587\u672C",
          "WitCatFileHelper.typeConversion": "\u7C7B\u578B\u8F6C\u6362",
          "WitCatFileHelper.lastfile": "\u7528[type]\u8BFB\u53D6\u4E0A\u6B21\u6253\u5F00\u7B2C[num]\u4E2A\u6587\u4EF6\u7684\u5185\u5BB9",
          "WitCatFileHelper.downloads": "\u5C06\u5185\u5BB9[text]\u6309[s]\u5206\u5272\u540E\u547D\u540D\u4E3A[name]\u5E76\u4E0B\u8F7D\u591A\u884C\u6587\u672C",
          "WitCatFileHelper.download": "\u5C06\u5185\u5BB9[text]\u547D\u540D\u4E3A[name]\u5E76\u4E0B\u8F7D",
          "WitCatFileHelper.downloadblob": "\u5C06blob[text]\u547D\u540D\u4E3A[name]\u5E76\u4E0B\u8F7D",
          "WitCatFileHelper.save": "\u8BBE\u7F6E\u952E[name]\u7684\u503C\u4E3A[text]",
          "WitCatFileHelper.upload": "\u83B7\u53D6\u952E[name]\u7684\u503C",
          "WitCatFileHelper.delete": "\u5220\u9664\u952E[name]",
          "WitCatFileHelper.segmentation": "\u5C06[text]\u6309[s]\u5206\u5272\u4E3A[thing]",
          "WitCatFileHelper.encrypt": "base64\u7F16\u7801[text]",
          "WitCatFileHelper.decrypt": "base64\u89E3\u7801[text]",
          "WitCatFileHelper.openfile": "\u6253\u5F00\u6587\u4EF6",
          "WitCatFileHelper.showvar": "\u8BBE\u7F6E\u5176\u4ED6\u4F5C\u54C1[show]\u952E[name]\u7684\u503C",
          "WitCatFileHelper.saveother": "\u8BBE\u7F6E\u4F5C\u54C1ID[id]\u7684\u952E[name]\u7684\u503C\u4E3A[text]",
          "WitCatFileHelper.uploadother": "\u83B7\u53D6\u4F5C\u54C1[id]\u7684\u952E[name]\u7684\u503C",
          "WitCatFileHelper.other": "\u4F5C\u54C1[id]\u7684\u952E[name]\u7684\u72B6\u6001",
          "WitCatFileHelper.showon": "\u53EA\u8BFB",
          "WitCatFileHelper.showoff": "\u79C1\u6709",
          "WitCatFileHelper.showall": "\u516C\u5F00",
          "WitCatFileHelper.deleteMultiplelinestext": "\u5220\u9664[text]\u7684\u7B2C[num]\u884C",
          "WitCatFileHelper.addMultiplelinestext": "\u5C06[text]\u63D2\u5165\u5230[texts]\u7684\u7B2C[num]\u884C\u4E4B\u524D",
          "WitCatFileHelper.whatMultiplelinestext": "[text]\u7684\u7B2C[num]\u884C",
          "WitCatFileHelper.numMultiplelinestext": "[text]\u7684\u884C\u6570",
          "WitCatFileHelper.thing.1": "\u6570\u7EC4",
          "WitCatFileHelper.thing.2": "\u591A\u884C\u6587\u672C",
          "WitCatFileHelper.number": "\u7B2C[num]\u4E2A\u952E\u503C\u5BF9\u7684[type]",
          "WitCatFileHelper.numbers": "\u952E\u503C\u5BF9\u6570\u91CF",
          "WitCatFileHelper.number.1": "\u952E",
          "WitCatFileHelper.number.2": "\u503C",
          "WitCatFileHelper.turnMultiplelinestext": "\u5C06\u591A\u884C\u6587\u672C[text]\u8F6C\u5316\u4E3A\u6570\u7EC4",
          "WitCatFileHelper.turnsMultiplelinestext": "\u5C06\u6570\u7EC4[text]\u8F6C\u5316\u4E3A\u591A\u884C\u6587\u672C",
          "WitCatFileHelper.downloadnum": "\u53EF\u4E0B\u8F7D\u6587\u4EF6\u6570\u91CF",
          "WitCatFileHelper.downloadask": "\u4F5C\u54C1\u4F01\u56FE\u4E0B\u8F7D\u7591\u4F3C\u4F1A\u5A01\u80C1\u7535\u8111\u7684\u6587\u4EF6\uFF0C\u662F\u5426\u7EE7\u7EED\uFF1F\n\u5185\u5BB9\u5982\u4E0B\uFF1A",
          "WitCatFileHelper.openfiless": "\u6253\u5F00[name]\u7684[nums]\u5E76\u8BFB\u53D6\u4E3A[type]",
          "WitCatFileHelper.openfiless.1": "\u5355\u6587\u4EF6",
          "WitCatFileHelper.openfiless.2": "\u591A\u6587\u4EF6",
          "WitCatFileHelper.openfile.1": "UTF-8(\u6587\u672C)",
          "WitCatFileHelper.openfile.2": "blob(zip)",
          "WitCatFileHelper.file": "\u4E0A\u6B21\u6253\u5F00\u7B2C[num]\u4E2A\u6587\u4EF6\u7684[type]",
          "WitCatFileHelper.file.1": "\u6587\u4EF6\u540D",
          "WitCatFileHelper.file.2": "\u6587\u4EF6\u540E\u7F00",
          "WitCatFileHelper.file.3": "\u6587\u4EF6\u5927\u5C0F(KB)",
          "WitCatFileHelper.file.4": "\u6587\u4EF6\u5185\u5BB9",
          "WitCatFileHelper.file.5": "\u6587\u4EF6\u5927\u5C0F(\u5B57\u8282\u6570)",
          "WitCatFileHelper.file.6": "\u6587\u4EF6\u5927\u5C0F(\u81EA\u52A8\u5355\u4F4D)",
          "WitCatFileHelper.docs": "\u{1F4D6}\u62D3\u5C55\u6559\u7A0B",
          "WitCatFileHelper.arrayjoin": "\u7528[s]\u4F5C\u4E3A\u5206\u9694\u7B26\u5408\u5E76\u6570\u7EC4[text]",
          "WitCatFileHelper.asks": "\u6587\u4EF6\u5927\u5C0F\u592A\u5927\uFF0C\u53EF\u80FD\u5BFC\u81F4\u6D4F\u89C8\u5668\u5D29\u6E83\uFF0C\u786E\u5B9A\u7EE7\u7EED\uFF1F",
          "WitCatFileHelper.blobtobase": "\u5C06 [dataType] [blob] \u8F6C\u4E3A [dataTypes]",
          "WitCatFileHelper.dataType.1": "blob",
          "WitCatFileHelper.dataType.2": "dataurl"
        },
        en: {
          "WitCatFileHelper.name": "WitCat\u2019s File Helper",
          "WitCatFileHelper.filehelper": "File",
          "WitCatFileHelper.inputmanagement": "Key-value pair",
          "WitCatFileHelper.imageprocess": "Image",
          "WitCatFileHelper.Multiplelinestext": "Multi-line text",
          "WitCatFileHelper.typeConversion": "Type cast",
          "WitCatFileHelper.lastfile": "Use [type] to read the contents of the [num] file that was last opened",
          "WitCatFileHelper.downloads": "Download split text [text] by [s] named [name]",
          "WitCatFileHelper.download": "Download text [text] named [name]",
          "WitCatFileHelper.save": "Set value of key [name] to [text]",
          "WitCatFileHelper.upload": "value of key [name]",
          "WitCatFileHelper.delete": "Delete key [name]",
          "WitCatFileHelper.segmentation": "Split [text] by [s] to [thing]",
          "WitCatFileHelper.encrypt": "base64 encode[text]",
          "WitCatFileHelper.decrypt": "base64 decode[text]",
          "WitCatFileHelper.openfile": "load file",
          "WitCatFileHelper.showvar": "Other project [show] value of key [name]",
          "WitCatFileHelper.saveother": "Set value of key [name] of project [id] to [text]",
          "WitCatFileHelper.uploadother": "value of key [name] of project [id]",
          "WitCatFileHelper.other": "get permission of value [name] of project [id]",
          // Is value [name] of project [id] readable?
          // Is value [name] of project [id] modifiable?
          "WitCatFileHelper.showon": "can read",
          "WitCatFileHelper.showoff": "can't read",
          "WitCatFileHelper.showall": "can read and modify",
          "WitCatFileHelper.deleteMultiplelinestext": "delete the [num] line of [text]",
          "WitCatFileHelper.addMultiplelinestext": "insert [text] before line [num] of [texts]",
          "WitCatFileHelper.whatMultiplelinestext": "line [num] of [text]",
          "WitCatFileHelper.numMultiplelinestext": "number of lines in [text]",
          "WitCatFileHelper.thing.1": "array",
          "WitCatFileHelper.thing.2": "multi-line text",
          "WitCatFileHelper.number": "[type] of key [num]",
          "WitCatFileHelper.numbers": "key count",
          "WitCatFileHelper.number.1": "key",
          "WitCatFileHelper.number.2": "value",
          "WitCatFileHelper.turnMultiplelinestext": "convert multi-line [text] to array",
          "WitCatFileHelper.turnsMultiplelinestext": "convert array[text] to multi-line text",
          "WitCatFileHelper.downloadnum": "number of downloadable files",
          "WitCatFileHelper.downloadask": "The project attempts to download a suspicious file, continue? \n File content: ",
          "WitCatFileHelper.openfiless": "load[name]`s[nums]file read as[type]",
          "WitCatFileHelper.openfiless.1": "Single",
          "WitCatFileHelper.openfiless.2": "multi",
          "WitCatFileHelper.openfile.1": "UTF-8(text)",
          "WitCatFileHelper.openfile.2": "blob(zip)",
          "WitCatFileHelper.file": "[type] of [num] file opened",
          "WitCatFileHelper.file.1": "name",
          "WitCatFileHelper.file.2": "extension",
          "WitCatFileHelper.file.3": "size(KB)",
          "WitCatFileHelper.file.4": "content",
          "WitCatFileHelper.file.5": "size(bytes)",
          "WitCatFileHelper.file.6": "size(auto-unit)",
          "WitCatFileHelper.docs": "\u{1F4D6} Tutorial",
          "WitCatFileHelper.arrayjoin": "join array [text], seperating by [s]",
          "WitCatFileHelper.asks": "The file size is too large and may cause the browser to crash, are you sure to continue?",
          "WitCatFileHelper.blobtobase": "Convert [dataType] [blob] to [dataTypes]",
          "WitCatFileHelper.dataType.1": "blob",
          "WitCatFileHelper.dataType.2": "dataurl"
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
        id: witcat_file_helper_extensionId,
        // 拓展id
        name: this.formatMessage("WitCatFileHelper.name"),
        // 拓展名
        blockIconURI: witcat_file_helper_icon,
        menuIconURI: witcat_file_helper_icon,
        color1: "#60D6F4",
        color2: "#55a7f7",
        blocks: [
          {
            blockType: "button",
            text: this.formatMessage("WitCatFileHelper.docs"),
            onClick: this.docs
          },
          `---${this.formatMessage("WitCatFileHelper.filehelper")}`,
          {
            opcode: "downloads",
            blockType: "command",
            text: this.formatMessage("WitCatFileHelper.downloads"),
            arguments: {
              text: {
                type: "string",
                defaultValue: "awa!!!|awa!!!"
              },
              name: {
                type: "string",
                defaultValue: "wit_cat.txt"
              },
              s: {
                type: "string",
                defaultValue: "|"
              }
            }
          },
          {
            opcode: "download",
            blockType: "command",
            text: this.formatMessage("WitCatFileHelper.download"),
            arguments: {
              text: {
                type: "string",
                defaultValue: "awa!!!"
              },
              name: {
                type: "string",
                defaultValue: "wit_cat.txt"
              }
            }
          },
          {
            opcode: "downloadblob",
            blockType: "command",
            text: this.formatMessage("WitCatFileHelper.downloadblob"),
            arguments: {
              text: {
                type: "string",
                defaultValue: "blob"
              },
              name: {
                type: "string",
                defaultValue: "wit_cat.zip"
              }
            }
          },
          {
            opcode: "downloadnum",
            blockType: "reporter",
            text: this.formatMessage("WitCatFileHelper.downloadnum"),
            arguments: {}
          },
          {
            opcode: "openfile",
            blockType: "reporter",
            text: this.formatMessage("WitCatFileHelper.openfile"),
            disableMonitor: true,
            arguments: {}
          },
          {
            opcode: "openfiless",
            blockType: "reporter",
            text: this.formatMessage("WitCatFileHelper.openfiless"),
            disableMonitor: true,
            arguments: {
              name: {
                type: "string",
                defaultValue: ".txt,.cpp"
              },
              nums: {
                type: "string",
                menu: "openfiless"
              },
              type: {
                type: "string",
                menu: "openfile"
              }
            }
          },
          {
            opcode: "file",
            blockType: "reporter",
            text: this.formatMessage("WitCatFileHelper.file"),
            disableMonitor: true,
            arguments: {
              num: {
                type: "number",
                defaultValue: "1"
              },
              type: {
                type: "string",
                menu: "file"
              }
            }
          },
          {
            opcode: "lastfile",
            blockType: "reporter",
            text: this.formatMessage("WitCatFileHelper.lastfile"),
            disableMonitor: true,
            arguments: {
              num: {
                type: "number",
                defaultValue: "1"
              },
              type: {
                type: "string",
                menu: "openfile"
              }
            }
          },
          // 键值对（已下线）
          {
            opcode: "upload",
            blockType: "reporter",
            text: this.formatMessage("WitCatFileHelper.upload"),
            hideFromPalette: true,
            arguments: {
              name: {
                type: "string",
                defaultValue: "i"
              }
            }
          },
          {
            opcode: "save",
            blockType: "command",
            text: this.formatMessage("WitCatFileHelper.save"),
            hideFromPalette: true,
            arguments: {
              text: {
                type: "string",
                defaultValue: "0"
              },
              name: {
                type: "string",
                defaultValue: "i"
              }
            }
          },
          {
            opcode: "delete",
            blockType: "command",
            text: this.formatMessage("WitCatFileHelper.delete"),
            hideFromPalette: true,
            arguments: {
              name: {
                type: "string",
                defaultValue: "i"
              }
            }
          },
          {
            opcode: "showvar",
            blockType: "command",
            text: this.formatMessage("WitCatFileHelper.showvar"),
            hideFromPalette: true,
            arguments: {
              name: {
                type: "string",
                defaultValue: "i"
              },
              show: {
                type: "string",
                menu: "setvariable"
              }
            }
          },
          {
            opcode: "number",
            blockType: "reporter",
            text: this.formatMessage("WitCatFileHelper.number"),
            hideFromPalette: true,
            arguments: {
              num: {
                type: "number",
                defaultValue: "1"
              },
              type: {
                type: "string",
                menu: "type"
              }
            }
          },
          {
            opcode: "numbers",
            blockType: "reporter",
            text: this.formatMessage("WitCatFileHelper.numbers"),
            hideFromPalette: true,
            arguments: {}
          },
          {
            opcode: "saveother",
            blockType: "command",
            text: this.formatMessage("WitCatFileHelper.saveother"),
            hideFromPalette: true,
            arguments: {
              id: {
                type: "string",
                defaultValue: "6373950041d21d2d2cd0da9b"
              },
              name: {
                type: "string",
                defaultValue: "i"
              },
              text: {
                type: "string",
                defaultValue: "wit_cat!"
              }
            }
          },
          {
            opcode: "uploadother",
            blockType: "reporter",
            text: this.formatMessage("WitCatFileHelper.uploadother"),
            hideFromPalette: true,
            arguments: {
              id: {
                type: "string",
                defaultValue: "6373950041d21d2d2cd0da9b"
              },
              name: {
                type: "string",
                defaultValue: "i"
              }
            }
          },
          {
            opcode: "other",
            blockType: "reporter",
            text: this.formatMessage("WitCatFileHelper.other"),
            hideFromPalette: true,
            arguments: {
              id: {
                type: "string",
                defaultValue: "6373950041d21d2d2cd0da9b"
              },
              name: {
                type: "string",
                defaultValue: "i"
              }
            }
          },
          "---Base64",
          {
            opcode: "encrypt",
            blockType: "reporter",
            text: this.formatMessage("WitCatFileHelper.encrypt"),
            arguments: {
              text: {
                type: "string",
                defaultValue: "i love china"
              }
            }
          },
          {
            opcode: "decrypt",
            blockType: "reporter",
            text: this.formatMessage("WitCatFileHelper.decrypt"),
            arguments: {
              text: {
                type: "string",
                defaultValue: "aSBsb3ZlIGNoaW5h"
              }
            }
          },
          `---${this.formatMessage("WitCatFileHelper.Multiplelinestext")}`,
          {
            opcode: "arrayjoin",
            blockType: "reporter",
            text: this.formatMessage("WitCatFileHelper.arrayjoin"),
            arguments: {
              text: {
                type: "string",
                defaultValue: '["wow","!!!"]'
              },
              s: {
                type: "string",
                defaultValue: "/"
              }
            }
          },
          {
            opcode: "segmentation",
            blockType: "reporter",
            text: this.formatMessage("WitCatFileHelper.segmentation"),
            arguments: {
              text: {
                type: "string",
                defaultValue: "wow/!!!"
              },
              s: {
                type: "string",
                defaultValue: "/"
              },
              thing: {
                type: "string",
                menu: "thing"
              }
            }
          },
          {
            opcode: "deleteMultiplelinestext",
            blockType: "reporter",
            text: this.formatMessage("WitCatFileHelper.deleteMultiplelinestext"),
            arguments: {
              text: {
                type: "string",
                defaultValue: "wit_cat!!!\nwit_cat!!!"
              },
              num: {
                type: "number",
                defaultValue: "1"
              }
            }
          },
          {
            opcode: "addMultiplelinestext",
            blockType: "reporter",
            text: this.formatMessage("WitCatFileHelper.addMultiplelinestext"),
            arguments: {
              text: {
                type: "string",
                defaultValue: "wit_cat!!!"
              },
              texts: {
                type: "string",
                defaultValue: "wit_cat!!!\nwit_cat!!!"
              },
              num: {
                type: "string",
                defaultValue: "last"
              }
            }
          },
          {
            opcode: "whatMultiplelinestext",
            blockType: "reporter",
            text: this.formatMessage("WitCatFileHelper.whatMultiplelinestext"),
            arguments: {
              text: {
                type: "string",
                defaultValue: "wit_cat!!!"
              },
              num: {
                type: "string",
                defaultValue: "1"
              }
            }
          },
          {
            opcode: "numMultiplelinestext",
            blockType: "reporter",
            text: this.formatMessage("WitCatFileHelper.numMultiplelinestext"),
            arguments: {
              text: {
                type: "string",
                defaultValue: "wit_cat!!!\nwit_cat!!!"
              }
            }
          },
          {
            opcode: "turnMultiplelinestext",
            blockType: "reporter",
            text: this.formatMessage("WitCatFileHelper.turnMultiplelinestext"),
            arguments: {
              text: {
                type: "string",
                defaultValue: "wit_cat!!!\nwit_cat!!!"
              }
            }
          },
          {
            opcode: "turnsMultiplelinestext",
            blockType: "reporter",
            text: this.formatMessage("WitCatFileHelper.turnsMultiplelinestext"),
            arguments: {
              text: {
                type: "string",
                defaultValue: '["wit_cat!!!","wit_cat!!!"]'
              }
            }
          },
          `---${this.formatMessage("WitCatFileHelper.typeConversion")}`,
          {
            opcode: "typeConversion",
            blockType: "reporter",
            text: this.formatMessage("WitCatFileHelper.blobtobase"),
            arguments: {
              blob: {
                type: "string",
                defaultValue: "blob"
              },
              dataType: {
                type: "string",
                menu: "dataType"
              },
              dataTypes: {
                type: "string",
                menu: "dataType"
              }
            }
          }
        ],
        menus: {
          setvariable: [
            {
              text: this.formatMessage("WitCatFileHelper.showall"),
              value: "#witcat"
            },
            {
              text: this.formatMessage("WitCatFileHelper.showon"),
              value: "$witcat"
            },
            {
              text: this.formatMessage("WitCatFileHelper.showoff"),
              value: "@witcat"
            }
          ],
          thing: [
            {
              text: this.formatMessage("WitCatFileHelper.thing.1"),
              value: "true"
            },
            {
              text: this.formatMessage("WitCatFileHelper.thing.2"),
              value: "false"
            }
          ],
          type: [
            {
              text: this.formatMessage("WitCatFileHelper.number.1"),
              value: "name"
            },
            {
              text: this.formatMessage("WitCatFileHelper.number.2"),
              value: "content"
            }
          ],
          file: [
            {
              text: this.formatMessage("WitCatFileHelper.file.1"),
              value: "name"
            },
            {
              text: this.formatMessage("WitCatFileHelper.file.2"),
              value: "suffix"
            },
            {
              text: this.formatMessage("WitCatFileHelper.file.3"),
              value: "size"
            },
            {
              text: this.formatMessage("WitCatFileHelper.file.5"),
              value: "sizeB"
            },
            {
              text: this.formatMessage("WitCatFileHelper.file.6"),
              value: "sizeH"
            },
            {
              text: this.formatMessage("WitCatFileHelper.file.4"),
              value: "content"
            }
          ],
          openfile: [
            {
              text: this.formatMessage("WitCatFileHelper.openfile.1"),
              value: "utf-8"
            },
            {
              text: this.formatMessage("WitCatFileHelper.openfile.2"),
              value: "zip"
            }
          ],
          openfiless: [
            {
              text: this.formatMessage("WitCatFileHelper.openfiless.1"),
              value: "Single"
            },
            {
              text: this.formatMessage("WitCatFileHelper.openfiless.2"),
              value: "multiple"
            }
          ],
          dataType: [
            {
              text: this.formatMessage("WitCatFileHelper.dataType.1"),
              value: "blob"
            },
            {
              text: this.formatMessage("WitCatFileHelper.dataType.2"),
              value: "dataurl"
            }
          ]
        }
      };
    }
    /**
     * 打开教程
     * @returns {void}
     */
    docs() {
      const a = document.createElement("a");
      a.href = "https://www.ccw.site/post/d6d96e80-3f58-4a19-b7e6-c567d3a6a583";
      a.rel = "noopener noreferrer";
      a.target = "_blank";
      a.click();
    }
    /** 判断是否允许下载文件
     * @param {()=>void} callback 可以下载则调用
     */
    _downloadable(callback) {
      if (this.downloadcnt < 3) {
        this.downloadcnt += 1;
        callback();
      } else {
        console.warn("\u4E0B\u8F7D\u592A\u9891\u7E41\uFF01\nToo many downloads!");
      }
    }
    /**
     * 下载方法
     * @param {string} text 下载的文本
     * @param {string} name 下载后文件名
     * @param {string} mode 下载的类型
     * @return {void}
     */
    _downloadText(text, name, mode) {
      let url = text;
      if (mode === "text") {
        const blob = new Blob([text]);
        url = URL.createObjectURL(blob);
      }
      let SuffixName = "";
      if (name.includes(".")) {
        SuffixName = name.substring(name.lastIndexOf(".") + 1);
      }
      const maliext = ["bat", "cmd", "vbs", "ps1", "sh"];
      if (maliext.includes(SuffixName.toLowerCase())) {
        const ask = this.formatMessage("WitCatFileHelper.downloadask");
        let showtext = text;
        const max_length = 1e3;
        const short_length = 20;
        if (showtext.length > max_length) {
          showtext = `${showtext.slice(0, max_length - short_length)}(... \u7701\u7565 ${showtext.length - max_length + short_length} \u5B57\u7B26)`;
        }
        const a2 = confirm(`${ask}

${showtext}`);
        if (!a2) {
          return;
        }
      }
      const a = document.createElement("a");
      a.href = url;
      a.download = name;
      a.target = "_blank";
      a.click();
    }
    /**
     * 下载多行文件
     * @param {Object} args
     * @param {SCarg} args.text 文本
     * @param {SCarg} args.name 文件名
     * @param {SCarg} args.s 分隔符
     * @returns {void}
     */
    downloads(args) {
      this._downloadable(() => {
        let h = String(args.text);
        const s = String(args.s);
        if (s !== "") {
          h = h.split(s).join("\n");
        }
        this._downloadText(h, String(args.name), "text");
      });
    }
    /**
     * 下载文本文件
     * @param {object} args
     * @param {SCarg} args.text 文本
     * @param {SCarg} args.name 文件名
     * @returns {void}
     */
    download(args) {
      this._downloadable(() => {
        const content = String(args.text);
        this._downloadText(content, String(args.name), "text");
      });
    }
    /**
     * 下载blob文件
     * @param {object} args
     * @param {SCarg} args.text 文本
     * @param {SCarg} args.name 文件名
     * @returns {void}
     */
    downloadblob(args) {
      this._downloadable(() => {
        const content = String(args.text);
        this._downloadText(content, String(args.name), "blob");
      });
    }
    /**
     * 读取本地变量
     * @deprecated
     */
    upload() {
      console.warn("\u6587\u4EF6\u52A9\u624B\uFF1A\u8BFB\u53D6\u672C\u5730\u53D8\u91CF\u79EF\u6728\u5DF2\u4E0B\u7EBF\nFile Helper: read key value pair block has been offline");
    }
    /**
     * 保存本地变量
     * @deprecated
     */
    save() {
      console.warn("\u6587\u4EF6\u52A9\u624B\uFF1A\u4FDD\u5B58\u672C\u5730\u53D8\u91CF\u79EF\u6728\u5DF2\u4E0B\u7EBF\nFile Helper: save key value pair block has been offline");
    }
    /**
     * 删除本地变量
     * @deprecated
     */
    delete() {
      console.warn("\u6587\u4EF6\u52A9\u624B\uFF1A\u5220\u9664\u672C\u5730\u53D8\u91CF\u79EF\u6728\u5DF2\u4E0B\u7EBF\nFile Helper: delete key value pair block has been offline");
    }
    /**
     * 字符串分割
     * @param {object} args
     * @param {SCarg} args.text 文本
     * @param {SCarg} args.s 分隔符
     * @param {SCarg|"true"|"false"} args.thing 分割为数组？
     * @returns {string} 分割结果
     */
    segmentation(args) {
      const text = String(args.text);
      const s = String(args.s);
      const array = text.split(s);
      let r = "";
      if (args.thing === "true") {
        r = JSON.stringify(array);
      } else {
        r = array.join("\n");
      }
      return r;
    }
    /**
     * base64编码
     * @param {object} args
     * @param {SCarg} args.text 要编码的文本
     * @returns {string} 编码结果
     */
    encrypt(args) {
      try {
        return gBase64.encode(String(args.text));
      } catch {
        return "";
      }
    }
    /**
     * base64解码
     * @param {object} args
     * @param {SCarg} args.text 要解码的文本
     * @returns {string} 解码结果
     */
    decrypt(args) {
      try {
        return gBase64.decode(String(args.text));
      } catch {
        return "";
      }
    }
    /**
     * 打开文件选择框
     * @param {string} accept 接受的文件扩展名
     * @param {boolean} multiple 接受多个文件
     * @return {Promise<File[]>} [异步地]返回选择后的文件列表input.files转换成的数组(可能没有文件)
     */
    _inputfileclick(accept, multiple) {
      return new Promise((resolve, reject) => {
        const input = document.createElement("input");
        input.type = "file";
        input.accept = accept;
        input.style.display = "none";
        input.multiple = multiple;
        input.click();
        input.addEventListener(
          "change",
          () => {
            if (input.files === null) {
              reject(new Error("\u4E0D\u5E94\u8BE5\u770B\u5230\u8FD9\u4E2A"));
            } else {
              resolve(Array.from(input.files));
            }
          },
          { once: true }
        );
        window.addEventListener(
          "focus",
          () => {
            setTimeout(() => {
              if (input.files === null) {
                reject(new Error("\u4E0D\u5E94\u8BE5\u770B\u5230\u8FD9\u4E2A"));
              } else {
                resolve(Array.from(input.files));
              }
            }, 1e3);
          },
          { once: true }
        );
      });
    }
    /**
     * 读取文件
     * @param {File|Blob} file File 或者 Blob
     * @param {"arraybuffer"|"dataurl"|"text"} mode 读取模式
     * @return {Promise<string|ArrayBuffer|null>} [异步地]返回读取后的内容
     */
    _readerasync(file, mode) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          resolve(reader.result);
        };
        reader.onerror = (e) => {
          reject(e);
        };
        switch (mode) {
          case "arraybuffer":
            reader.readAsArrayBuffer(file);
            break;
          case "dataurl":
            reader.readAsDataURL(file);
            break;
          case "text":
            reader.readAsText(file);
            break;
          case "blob":
            resolve(URL.createObjectURL(file));
            break;
          default:
            reject(new Error("mode \u9519\u8BEF: \u5E94\u8BE5\u662F arraybuffer, dataurl \u6216\u8005 text"));
        }
      });
    }
    /**
     * 提前加载所有已经打开的文件，注意是 async 的
     */
    async _preloadcontent() {
      this.filecontent = [];
      this.filelist.map(async (file) => {
        this.filecontent.push(String(await this._readerasync(file, "text")));
      });
    }
    /**
     * 打开文件
     * @returns {Promise<string>} 文件内容
     */
    async openfile() {
      const filelist = await this._inputfileclick("", false);
      if (filelist.some((file2) => file2.size > 50 * 1024 * 1024)) {
        const usercheck = confirm(this.formatMessage("WitCatFileHelper.asks"));
        if (!usercheck) {
          console.error("\u6587\u4EF6\u8FC7\u5927\nfile is too lage.");
          return "";
        }
      }
      this.filelist = filelist;
      this._preloadcontent();
      const file = this.filelist[0];
      if (file === void 0) {
        return "";
      }
      return String(await this._readerasync(file, "text"));
    }
    /**
     * 打开任意文件
     * @param {object} args
     * @param {SCarg} args.name 文件类型
     * @param {SCarg|"Single"|"multiple"} args.nums 单选/多选
     * @param {SCarg|"base64"|"utf-8"} args.type 返回值类型
     * @returns {Promise<string>} 文件内容
     */
    async openfiless(args) {
      try {
        const accepttype = String(args.name);
        const multiple = args.nums === "multiple";
        const filelist = await this._inputfileclick(accepttype, multiple);
        if (filelist.some((file2) => file2.size > 50 * 1024 * 1024)) {
          const usercheck = confirm(this.formatMessage("WitCatFileHelper.asks"));
          if (!usercheck) {
            console.error("\u6587\u4EF6\u8FC7\u5927\nfile is too lage.");
            return "";
          }
        }
        this.filelist = filelist;
        this._preloadcontent();
        if (this.filelist.length === 0) {
          console.warn("File_Helper.js: \u6CA1\u6709\u9009\u62E9\u6587\u4EF6");
          return "";
        }
        const file = this.filelist[0];
        let mode = "text";
        switch (args.type) {
          case "base64":
            mode = "dataurl";
            break;
          case "utf-8":
            mode = "text";
            break;
          case "zip":
            mode = "blob";
            break;
          default:
            break;
        }
        return String(await this._readerasync(file, mode));
      } catch (e) {
        console.error("witcat open any file error:", e);
        return "";
      }
    }
    /**
     * 打开文件的信息
     * @param {object} args
     * @param {SCarg|"name"|"suffix"|"size"|"content"} args.type
     * @param {SCarg} args.num
     * @returns {string}
     */
    file(args) {
      try {
        const file = this.filelist[Number(args.num) - 1];
        switch (args.type) {
          case "name":
            return file.name;
          case "suffix":
            if (file.name.includes(".")) {
              return file.name.substring(file.name.lastIndexOf(".") + 1);
            }
            return "";
          case "size":
            return `${file.size / 1024}KB`;
          case "sizeH":
            return HumanSize(file.size);
          case "sizeB":
            return file.size;
          case "content":
            return this.filecontent[Number(args.num) - 1];
          default:
            return "";
        }
      } catch {
        return "";
      }
    }
    async lastfile(args) {
      try {
        const file = this.filelist[Number(args.num) - 1];
        let mode = "text";
        switch (args.type) {
          case "base64":
            mode = "dataurl";
            break;
          case "utf-8":
            mode = "text";
            break;
          case "zip":
            mode = "blob";
            break;
          default:
            break;
        }
        return String(await this._readerasync(file, mode));
      } catch {
        return "";
      }
    }
    /**
     * 设置状态
     * @deprecated
     */
    showvar() {
      console.warn("\u6587\u4EF6\u52A9\u624B\uFF1A\u5224\u65AD\u952E\u503C\u5BF9\u79EF\u6728\u5DF2\u4E0B\u7EBF\nFile Helper: Determine the key value pair block has been offline");
    }
    /**
     * 修改别人的键
     * @deprecated
     */
    saveother() {
      console.warn("\u6587\u4EF6\u52A9\u624B\uFF1A\u5224\u65AD\u952E\u503C\u5BF9\u79EF\u6728\u5DF2\u4E0B\u7EBF\nFile Helper: Determine the key value pair block has been offline");
    }
    /**
     * 获取别人的键
     * @deprecated
     */
    uploadother() {
      console.warn("\u6587\u4EF6\u52A9\u624B\uFF1A\u5224\u65AD\u952E\u503C\u5BF9\u79EF\u6728\u5DF2\u4E0B\u7EBF\nFile Helper: Determine the key value pair block has been offline");
    }
    /**
     * 获取键状态
     * @deprecated
     */
    other() {
      console.warn("\u6587\u4EF6\u52A9\u624B\uFF1A\u5224\u65AD\u952E\u503C\u5BF9\u79EF\u6728\u5DF2\u4E0B\u7EBF\nFile Helper: Determine the key value pair block has been offline");
    }
    /**
     * 删除多行文本行
     * @param {object} args
     * @param {SCarg} args.text 多行文本
     * @param {SCarg} args.num 删除的文本行数(1开始)
     * @returns {string} 结果
     */
    deleteMultiplelinestext(args) {
      const texts = multipleText(String(args.text));
      let num = 0;
      switch (args.num) {
        case "first":
          num = 1;
          break;
        case "last":
          num = texts.length;
          break;
        default:
          num = Number(args.num);
      }
      texts.splice(num - 1, 1);
      return texts.join("\n");
    }
    /**
     * 插入多行文本
     * @param {object} args
     * @param {SCarg} args.texts 多行文本
     * @param {SCarg} args.num 插入文本位置
     * @param {SCarg} args.text 要插入的文本
     * @returns {string} 结果
     */
    addMultiplelinestext(args) {
      const texts = multipleText(String(args.texts));
      let num = 0;
      switch (args.num) {
        case "first":
          num = 1;
          break;
        case "last":
          num = texts.length + 1;
          break;
        default:
          num = Number(args.num);
      }
      texts.splice(num - 1, 0, String(args.text));
      return texts.join("\n");
    }
    /**
     * 多行文本第几行
     * @param {object} args
     * @param {SCarg} args.text 多行文本
     * @param {SCarg} args.num 获取的行数
     * @returns {string} 结果
     */
    whatMultiplelinestext(args) {
      const text = String(args.text).split("\n");
      let num = 0;
      switch (args.num) {
        case "first":
          num = 1;
          break;
        case "last":
          num = text.length;
          break;
        default:
          num = Number(args.num);
      }
      if (text.length >= num && num > 0) {
        return text[num - 1].split("\r")[0];
      }
      return "";
    }
    /**
     * 多行文本行数
     * @param {object} args
     * @param {SCarg} args.text 多行文本
     * @returns {number} 行数
     */
    numMultiplelinestext(args) {
      const text = String(args.text).split("\n");
      return text.length;
    }
    /**
     * 多行文本转数组
     * @param {object} args
     * @param {SCarg} args.text 多行文本
     * @returns {string} 数组的JSON
     */
    turnMultiplelinestext(args) {
      const texts = multipleText(String(args.text));
      return JSON.stringify(texts);
    }
    /**
     * 数组转多行文本
     * @param {object} args
     * @param {SCarg} args.text 数组
     * @returns {Promise<string>} 多行文本
     */
    turnsMultiplelinestext(args) {
      const texts = JSON.parse(String(args.text));
      return texts.join("\n");
    }
    /**
     * 判断键值对
     * @deprecated
     */
    number() {
      console.warn("\u6587\u4EF6\u52A9\u624B\uFF1A\u5224\u65AD\u952E\u503C\u5BF9\u79EF\u6728\u5DF2\u4E0B\u7EBF\nFile Helper: Determine the key value pair block has been offline");
    }
    /**
     * 键值对内容
     * @deprecated
     */
    numbers() {
      console.warn("\u6587\u4EF6\u52A9\u624B\uFF1A\u952E\u503C\u5BF9\u6570\u91CF\u79EF\u6728\u5DF2\u4E0B\u7EBF\nFile Helper: number of key value pair block has been offline");
    }
    /**
     * 可下载文本数量
     * @returns {number}
     */
    downloadnum() {
      return 3 - this.downloadcnt;
    }
    /**
     * 数组合并成文本
     * @param {object} args
     * @param {SCarg} args.text 要插入的文本
     * @param {SCarg} args.s 分隔符
     * @returns {Promise<string>} 结果
     */
    arrayjoin(args) {
      return JSON.parse(String(args.text)).join(args.s);
    }
  };
  function multipleText(text) {
    const texts = text.split("\n");
    const a = texts.map((line) => line.slice(-1) === "\r" ? line.slice(0, -1) : line);
    return a;
  }
  function HumanSize(size) {
    const units = ["", "K", "M", "G", "T", "P"];
    let i = 0;
    let sizen = size;
    while (i < units.length - 1 && sizen > 1024) {
      i++;
      sizen /= 1024;
    }
    if (i === 0) {
      return String(sizen);
    }
    return sizen.toFixed(2) + units[i];
  }
  window.tempExt = {
    Extension: WitCatFileHelper,
    info: {
      name: "WitCatFileHelper.name",
      description: "WitCatFileHelper.descp",
      extensionId: witcat_file_helper_extensionId,
      iconURL: witcat_file_helper_picture,
      insetIconURL: witcat_file_helper_icon,
      featured: true,
      disabled: false,
      collaborator: "\u767D\u732B @ CCW"
    },
    l10n: {
      "zh-cn": {
        "WitCatFileHelper.name": "\u767D\u732B\u7684\u6587\u4EF6\u52A9\u624B V2.9",
        "WitCatFileHelper.descp": "\u8BFB\u53D6/\u5904\u7406\u672C\u5730\u6570\u636E"
      },
      en: {
        "WitCatFileHelper.name": "WitCat\u2019s File Helper V2.9",
        "WitCatFileHelper.descp": "Handling local data"
      }
    }
  };
})();
