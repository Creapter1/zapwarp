/*! More Sensing - by Arkos@CCW - LGPL-2.1
 *  From Gandi IDE's community extensions: https://github.com/Gandi-IDE/custom-extension/tree/708f0a7/extensions/Arkos/moreSensing.js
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

  // ../gandi-ide/custom-extension/extensions/Arkos/moreSensing.js
  var { Cast, ArgumentType, BlockType } = window.Scratch;
  var extensionId = "moreSensing";
  var icon = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBzdGFuZGFsb25lPSJubyI/PjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIgImh0dHA6Ly93d3cudzMub3JnL0dyYXBoaWNzL1NWRy8xLjEvRFREL3N2ZzExLmR0ZCI+PHN2ZyB0PSIxNzA4NjE1NDgxNzA3IiBjbGFzcz0iaWNvbiIgdmlld0JveD0iMCAwIDEwMjQgMTAyNCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHAtaWQ9IjE5MTA0IiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayIgd2lkdGg9IjQ4IiBoZWlnaHQ9IjQ4Ij48cGF0aCBkPSJNNTEyIDEyOGMtODkuNiAwLTE3MC42NjY2NjcgMjkuODY2NjY3LTIzNC42NjY2NjcgODEuMDY2NjY3LTQuMjY2NjY3IDAtOC41MzMzMzMgNC4yNjY2NjctMTIuOCA4LjUzMzMzMy0xNy4wNjY2NjcgMTcuMDY2NjY3LTIxLjMzMzMzMyA0Mi42NjY2NjctNC4yNjY2NjYgNTkuNzMzMzMzbDIyMS44NjY2NjYgMjYwLjI2NjY2N2M4LjUzMzMzMyA4LjUzMzMzMyAyMS4zMzMzMzMgMTcuMDY2NjY3IDM0LjEzMzMzNCAxNy4wNjY2NjcgMjUuNiAwIDQyLjY2NjY2Ny0xNy4wNjY2NjcgNDIuNjY2NjY2LTQyLjY2NjY2NyAwLTguNTMzMzMzLTQuMjY2NjY3LTE3LjA2NjY2Ny04LjUzMzMzMy0yMS4zMzMzMzMgMCAwIDAtNC4yNjY2NjctNC4yNjY2NjctNC4yNjY2NjdMNDY5LjMzMzMzMyAzOTIuNTMzMzMzYzEyLjgtNC4yNjY2NjcgMjUuNi04LjUzMzMzMyA0Mi42NjY2NjctOC41MzMzMzMgNzIuNTMzMzMzIDAgMTI4IDU1LjQ2NjY2NyAxMjggMTI4cy01NS40NjY2NjcgMTI4LTEyOCAxMjgtMTI4LTU1LjQ2NjY2Ny0xMjgtMTI4YzAtMjUuNi0xNy4wNjY2NjctNDIuNjY2NjY3LTQyLjY2NjY2Ny00Mi42NjY2NjdzLTQyLjY2NjY2NyAxNy4wNjY2NjctNDIuNjY2NjY2IDQyLjY2NjY2N2MwIDExOS40NjY2NjcgOTMuODY2NjY3IDIxMy4zMzMzMzMgMjEzLjMzMzMzMyAyMTMuMzMzMzMzczIxMy4zMzMzMzMtOTMuODY2NjY3IDIxMy4zMzMzMzMtMjEzLjMzMzMzMy05My44NjY2NjctMjEzLjMzMzMzMy0yMTMuMzMzMzMzLTIxMy4zMzMzMzNjLTM4LjQgMC03Mi41MzMzMzMgOC41MzMzMzMtMTAyLjQgMjUuNkwzNTQuMTMzMzMzIDI2MC4yNjY2NjdDNDAxLjA2NjY2NyAyMzAuNCA0NTIuMjY2NjY3IDIxMy4zMzMzMzMgNTEyIDIxMy4zMzMzMzNjMTY2LjQgMCAyOTguNjY2NjY3IDEzMi4yNjY2NjcgMjk4LjY2NjY2NyAyOTguNjY2NjY3cy0xMzIuMjY2NjY3IDI5OC42NjY2NjctMjk4LjY2NjY2NyAyOTguNjY2NjY3LTI5OC42NjY2NjctMTMyLjI2NjY2Ny0yOTguNjY2NjY3LTI5OC42NjY2NjdjMC0yNS42LTE3LjA2NjY2Ny00Mi42NjY2NjctNDIuNjY2NjY2LTQyLjY2NjY2N3MtNDIuNjY2NjY3IDE3LjA2NjY2Ny00Mi42NjY2NjcgNDIuNjY2NjY3YzAgMjEzLjMzMzMzMyAxNzAuNjY2NjY3IDM4NCAzODQgMzg0czM4NC0xNzAuNjY2NjY3IDM4NC0zODQtMTcwLjY2NjY2Ny0zODQtMzg0LTM4NHoiIGZpbGw9IiNmZmZmZmYiIHAtaWQ9IjE5MTA1Ij48L3BhdGg+PC9zdmc+";
  var cover = "https://m.ccw.site/user_projects_assets/5a02c530a0ebad6acf33c36fcc205f06.png";
  var keyPressed = {};
  var lastKeyPressed = {};
  var unitToSecs = {
    ms: 1e-3,
    s: 1,
    min: 60,
    h: 3600,
    d: 86400,
    m: 86400 * 30,
    y: 86400 * 365
  };
  var getKeysMap = () => {
    const keysMap = {
      MouseLeft: {
        text: "mouseLeft",
        value: "mouse left"
      },
      MouseMiddle: {
        text: "mouseMiddle",
        value: "mouse middle"
      },
      MouseRight: {
        text: "mouseRight",
        value: "mouse right"
      },
      MouseWheelUp: {
        text: "mouseWheelUp",
        value: "mouse wheel up"
      },
      MouseWheelDown: {
        text: "mouseWheelDown",
        value: "mouse wheel down"
      },
      Space: {
        text: "space",
        value: "space"
      },
      ArrowUp: {
        text: "up arrow",
        value: "up arrow"
      },
      ArrowDown: {
        text: "down arrow",
        value: "down arrow"
      },
      ArrowLeft: {
        text: "left arrow",
        value: "left arrow"
      },
      ArrowRight: {
        text: "right arrow",
        value: "right arrow"
      },
      Enter: "enter",
      NumpadEnter: "enter",
      Backspace: "backspace",
      Delete: "delete",
      Escape: "escape",
      Tab: "table",
      CapsLock: "caps lock",
      ShiftLeft: "shift",
      ShiftRight: "shift",
      ControlLeft: "control",
      ControlRight: "control",
      AltLeft: "alt",
      AltRight: "alt",
      MetaLeft: "win",
      MetaRight: "win"
      // KeyA~Z: 'a'~z',
      // Numpad0~9: 0~9, Digit0~9
      // F1~12: 'f1'~'f12',
    };
    for (const l of "abcdefghijklmnopqrstuvwxyz") keysMap[`Key${l.toUpperCase()}`] = l;
    for (let i = 0; i < 10; i += 1) {
      keysMap[`Digit${i}`] = `${i}`;
      keysMap[`Numpad${i}`] = `${i}`;
    }
    Object.assign(keysMap, {
      Comma: ",",
      NumpadDecimal: ".",
      Period: ".",
      NumpadDivide: "/",
      Slash: "/",
      Semicolon: ";",
      Quote: "'",
      BracketLeft: "[",
      BracketRight: "]",
      Backslash: "\\",
      NumpadSubtract: "-",
      Minus: "-",
      Equal: "=",
      NumpadAdd: "+",
      NumpadMultiply: "*",
      Backquote: "`",
      Home: "home",
      End: "end",
      PageUp: "page up",
      PageDown: "page down",
      Insert: "insert",
      NumLock: "num lock"
    });
    for (let i = 1; i < 13; i += 1) keysMap[`F${i}`] = `f${i}`;
    return keysMap;
  };
  var SC_KEYS_MAP = getKeysMap();
  var getScratchKeyByKey = (key) => {
    const c = SC_KEYS_MAP[key];
    if (c) {
      if (typeof c === "string") return c;
      return c.value;
    }
    return key;
  };
  var removeExtMonitors = (extId, runtime) => {
    if (!runtime || !runtime._monitorState?._list?._tail?.array) return;
    runtime._monitorState._list._tail.array.filter((item) => item[0].startsWith(`${extId}_`) && !item[1].visible).forEach((item) => {
      runtime.requestRemoveMonitor(item[0]);
    });
  };
  var cacheDecorator = (func, cacheTime) => {
    let lastRefresh = 0;
    let lastRequest = 0;
    let resultCache = null;
    return function(...args) {
      const now = Date.now();
      if (now < lastRefresh || now - lastRefresh >= cacheTime || !resultCache) {
        lastRefresh = now;
        const promise = func.apply(this, args).then((res) => {
          resultCache = res;
          return res;
        });
        if (now < lastRequest || now - lastRequest >= cacheTime || !resultCache) {
          lastRequest = now;
          return promise;
        }
      }
      lastRequest = now;
      return resultCache;
    };
  };
  var hacked = false;
  var initHack = (runtime) => {
    if (hacked || !runtime) return;
    hacked = true;
    removeExtMonitors(extensionId, runtime);
    runtime.on("AFTER_EXECUTE", () => {
      lastKeyPressed = { ...keyPressed };
    });
    runtime.on("PROJECT_STOP_ALL", () => {
      setTimeout(() => runtime._cloneCounter = 0, 0);
    });
    document.addEventListener("keydown", (event) => {
      if (event.target !== document && event.target !== document.body) {
        return;
      }
      const key = getScratchKeyByKey(event.code);
      keyPressed[key] = true;
    });
    document.addEventListener("keyup", (event) => {
      const key = getScratchKeyByKey(event.code);
      delete keyPressed[key];
    });
    const { canvas } = runtime.renderer;
    const mouseType = ["MouseLeft", "MouseMiddle", "MouseRight"];
    canvas.addEventListener("mousedown", (event) => {
      const code = mouseType[event.button];
      const key = getScratchKeyByKey(code);
      keyPressed[key] = true;
    });
    canvas.addEventListener("mouseup", (event) => {
      const code = mouseType[event.button];
      const key = getScratchKeyByKey(code);
      delete keyPressed[key];
    });
    initHack.wheelTimeout = null;
    canvas.addEventListener(
      "wheel",
      (e) => {
        clearTimeout(initHack.wheelTimeout);
        if (e.deltaY < 0) {
          keyPressed["mouse wheel up"] = true;
        } else {
          keyPressed["mouse wheel down"] = true;
        }
        initHack.wheelTimeout = setTimeout(() => {
          keyPressed["mouse wheel up"] = false;
          keyPressed["mouse wheel down"] = false;
        }, 30);
      },
      { passive: true }
      // { capture: true }
    );
  };
  var MoreSensingExt = class {
    constructor(runtime) {
      this.runtime = runtime;
      initHack(runtime);
      this.lastValue = {};
      const getNetworkTime = async () => {
        try {
          const response = await fetch("https://community-web.ccw.site/base/dateTime", {
            method: "POST"
          });
          const data = await response.json();
          return data.body;
        } catch (error) {
          console.error("\u83B7\u53D6\u7F51\u7EDC\u65F6\u95F4\u5931\u8D25 Error fetching network time.", error);
          return NaN;
        }
      };
      this.__getNetworkDeltaTime = cacheDecorator(async () => {
        const lastTime = Date.now();
        return getNetworkTime().then((networkTime) => {
          const lag = Date.now() - lastTime;
          const networkDeltaTime = networkTime + lag * 0.5 - Date.now();
          return networkDeltaTime;
        });
      }, 1e4);
      this.__getNetworkDeltaTime();
      this.initFormatMessage({
        extensionName: ["\u66F4\u591A\u4FA6\u6D4B", "More Sensing"],
        docsURI: [
          "https://learn.ccw.site/article/a6ad9600-20e8-46f2-9bfd-721e0f3e1e6c",
          "https://getgandi.com/extensions/more-sensing"
        ],
        getStageInfo: ["\u83B7\u53D6\u821E\u53F0[INFO]", "stage[INFO]"],
        me: ["\u6211", "me"],
        getNetWorkTimeInfo: ["\u2601\uFE0F\u83B7\u53D6\u7F51\u7EDC\u65F6\u95F4[TYPE](\u5931\u8D25\u65F6\u8FD4\u56DENaN)", "\u2601\uFE0Fget network time[TYPE](NaN if failed)"],
        "tooltip.getNetWorkTimeInfo": [
          "\u83B7\u53D6\u7F51\u7EDC\u65F6\u95F4\u4FE1\u606F\u3002\u53EF\u5728\u5FAA\u73AF\u4E2D\u9891\u7E41\u8BFB\u53D6\uFF08\u6709\u7F13\u5B58\uFF09\u3002\u5305\u62EC\u56DB\u4E2A\u9009\u9879\uFF1A\n1.\u79D2\u6570\uFF1A\u4E00\u4E2A\u4E0D\u65AD\u53D8\u5316\u7684\u79D2\u6570\u65F6\u95F4\u6233\uFF1B\n2.\u4ECE2000\u5E74\u81F3\u4ECA\u5929\u6570\uFF1A\uFF0C\u53EF\u4F5C\u4E3A\u5929\u65F6\u95F4\u6233\uFF1B\n3.\u4E0E\u672C\u5730\u7684\u65F6\u95F4\u5DEE(\u79D2)\uFF1A\u7F51\u7EDC\u51CF\u672C\u5730\u65F6\u95F4\uFF0C\u4F8B\u5982-3\u8868\u793A\u7F51\u7EDC\u6BD4\u672C\u5730\u61623\u79D2\uFF0C\u53CD\u4E4B\u4EA6\u7136\uFF1B\u53EF\u7528\u4E8E\u5224\u65AD\u672C\u5730\u65F6\u95F4\u662F\u5426\u88AB\u7BE1\u6539\u3002\n4.ISO\u65E5\u671F\uFF1A\u4EE5ISO\u683C\u5F0F\u8868\u793A\u7684\u65E5\u671F\u3002\u53EF\u4EE5\u914D\u5408\u65F6\u95F4\u6269\u5C55\u8BFB\u53D6\u5176\u4E2D\u7684\u65F6\u95F4\u4FE1\u606F\u3002",
          "Fetch network time information. Can be frequently read in loops (with caching). Including four options:\n1. Seconds: A continuously changing timestamp in seconds;\n2. Days since 2000: Can be used as a timestamp in days;\n3. Time offset from local time (in seconds): Network time - Local time, for example, -3 indicates that the network is 3 seconds slower than the local time, and vice versa; It can be used to determine if the local time has been tampered with.\n4. ISO Date: The date represented in ISO format. Can be used with Time extension to read the time info within it."
        ],
        convertTime: ["[VALUE][TYPE1]\u8F6C[TYPE2]", "[VALUE][TYPE1]to[TYPE2]"],
        milliseconds: ["\u6BEB\u79D2", "milliseconds"],
        seconds: ["\u79D2", "seconds"],
        minutes: ["\u5206\u949F", "minutes"],
        hours: ["\u5C0F\u65F6", "hours"],
        days: ["\u5929", "days"],
        months: ["\u6708", "months"],
        years: ["\u5E74", "years"],
        isLogin: ["\u7528\u6237\u767B\u5F55\uFF1F", "user logged in?"],
        getFile: ["\u8BFB\u53D6\u6587\u4EF6[FILE]", "read file[FILE]"],
        "tooltip.getFile": ["\u4ECE\u5DE6\u4FA7\u4EE3\u7801\u7F16\u8F91\u5668\u4E2D\u8BFB\u53D6\u6587\u4EF6\u5185\u5BB9\u3002", "Read the file content from the left-side code editor."],
        mouse: ["\u9F20\u6807\u6307\u9488", "mouse-pointer"],
        noFile: ["\u8FD8\u6CA1\u6709\u6587\u4EF6\uFF0C\u8BF7\u5148\u5728\u4EE3\u7801\u9875\u521B\u5EFA", "No file yet, create in code editor first."],
        "networkTime.tmstp": ["\u79D2\u6570", "seconds"],
        "networkTime.2000": ["2000\u5E74\u81F3\u4ECA\u5929\u6570", "days since 2000"],
        "networkTime.delta": ["\u4E0E\u672C\u5730\u7684\u65F6\u95F4\u5DEE(\u79D2)", "time offset(seconds) from local time"],
        "networkTime.UTC": ["ISO\u65E5\u671F", "ISO date"],
        touchingPoint: ["[SPRITE]\u78B0\u5230 x:[X]y:[Y]\uFF1F", "[SPRITE]touching x:[X]y:[Y]?"],
        "tooltip.touchingPoint": ["\u5224\u65AD\u89D2\u8272\u662F\u5426\u78B0\u5230\u67D0\u4E2A\u70B9\u3002", "Check if the sprite touches with a certain point."],
        tagNote: [
          "- \u652F\u6301\u586B\u5165\u514B\u9686\u4F53ID\uFF0C\u68C0\u6D4B\u67D0\u4E2A\u514B\u9686\u4F53\uFF08\u4F7F\u7528\u591A\u8389\u6269\u5C55\u83B7\u53D6\u514B\u9686\u4F53ID\uFF09\uFF1B\n- \u4F60\u4E5F\u53EF\u4EE5\u6DFB\u52A0\u201Ctag:\u201D\u524D\u7F00\u6765\u68C0\u6D4B\u4E00\u7EC4\u7279\u5B9A\u6807\u7B7E\u514B\u9686\u4F53\u7684\u78B0\u649E\uFF08\u914D\u5408\u591A\u8389Pro\u6269\u5C55\u7684\u514B\u9686\u4F53\u6807\u7B7E\u4F7F\u7528\uFF09\u3002\u4F8B\u5982\u586B\u5165\u201Ctag:\u654C\u4EBA\u201D\uFF0C\u68C0\u6D4B\u548C\u6807\u7B7E\u201C\u654C\u4EBA\u201D\u7684\u78B0\u649E",
          "- Can enter clone ID to detect a specific clone (using Dolly extension to get clone ID);\n- Besides, you can add the 'tag:' prefix to detect collisions for a group of clones with certain tag (with Dolly Pro Extension's clone tagging feature ).\nFor example, enter 'tag:enemy' to detect collisions with the enemy tag."
        ],
        touchingRect: [
          "[SPRITE]\u78B0\u5230\u77E9\u5F62x1:[X1]y1:[Y1]x2:[X2]y2:[Y2]\uFF1F",
          "[SPRITE]touching rect x1:[X1]y1:[Y1]x2:[X2]y2:[Y2]?"
        ],
        "tooltip.touchingRect": [
          "\u68C0\u6D4B\u9F20\u6807/\u89D2\u8272\u662F\u5426\u78B0\u5230\u67D0\u4E2A\u77E9\u5F62\u3002",
          "Check if the mouse/sprite touches with a certain rectangle."
        ],
        pointInRect: [
          "x:[X]y:[Y]\u5728\u77E9\u5F62x1:[X1]y1:[Y1]x2:[X2]y2:[Y2]\u5185\uFF1F",
          "x:[X]y:[Y] inside rectangle x1:[X1]y1:[Y1]x2:[X2]y2:[Y2]?"
        ],
        "tooltip.pointInRect": ["\u68C0\u6D4B\u70B9\u662F\u5426\u5728\u67D0\u4E2A\u77E9\u5F62\u5185\u3002", "Check if the point is inside a certain rectangle."],
        getComment: ["\u83B7\u53D6\u6CE8\u91CA[CID]", "get comment[CID]"],
        "tooltip.getComment": [
          "\u83B7\u53D6\u67D0\u4E2A\u6CE8\u91CA\u7684\u5185\u5BB9\u3002\n\u53EF\u4EE5\u4F7F\u7528\u6CE8\u91CA\u50A8\u5B58\u591A\u884C\u6570\u636E\u3002",
          "Get the text of a certain comment.\nNow you can use comments to store multi-line data and read from it."
        ],
        // touchingLine: [
        //   '[SPRITE]碰到线段x1:[X1]y1:[Y1]x2:[X2]y2:[Y2]?',
        //   '[SPRITE]touching line segment x1:[X1]y1:[Y1]x2:[X2]y2:[Y2]?',
        // ],
        touchingLine: [
          "\u4ECEx1:[X1]y1:[Y1]\u51FA\u53D1\u5230x2:[X2]y2:[Y2]\u7684\u7EBF\u6BB5\u78B0\u5230[SPRITE]\u65F6\u7684\u5750\u6807",
          "position when the line x1:[X1]y1:[Y1]x2:[X2]y2:[Y2] hits [SPRITE]"
        ],
        "tooltip.touchingLine": [
          '\u68C0\u6D4B\u4ECE\u4E00\u70B9\u51FA\u53D1\u5230\u53E6\u4E00\u70B9\u7684\u7EBF\u6BB5\u78B0\u5230\u89D2\u8272\u65F6\u7684\u5750\u6807\u3002\u8FD4\u56DE\u683C\u5F0F\u4E3A"x,y"\uFF0C\u4F8B\u5982 30,30\uFF08\u53EF\u4F7F\u7528\u5B57\u7B26\u4E32\u6269\u5C55\u6309\u9017\u53F7\u5207\u5272\uFF09\u3002\u5982\u679C\u6CA1\u6709\u78B0\u5230\u89D2\u8272\u5219\u8FD4\u56DE\u7A7A\u3002',
          'Detects the position where a line from one point to another intersects with a sprite, with returned format "x,y" (can be split by comma using String/Syntactic Sugar Extension). Returns empty string if no sprite is intersected.'
        ],
        touchingRay: [
          "\u4ECEx1:[X]y1:[Y]\u51FA\u53D1\uFF0C\u65B9\u5411:[DIR]\u7684\u5C04\u7EBF\u78B0\u5230[SPRITE]\u65F6\u7684\u5750\u6807\uFF08\u6700\u5927\u68C0\u6D4B\u8DDD\u79BB[DIS]\uFF09",
          "position when the ray x:[X]y:[Y]direction:[DIR] hits [SPRITE] (maximum distance [DIS])"
        ],
        "tooltip.touchingRay": [
          '\u68C0\u6D4B\u5C04\u7EBF\u78B0\u5230\u89D2\u8272\u65F6\u7684\u5750\u6807\u3002\u8FD4\u56DE\u683C\u5F0F\u4E3A"x,y"\uFF0C\u4F8B\u5982 30,30\uFF08\u53EF\u4F7F\u7528\u5B57\u7B26\u4E32\u6269\u5C55\u6309\u9017\u53F7\u5207\u5272\uFF09\u3002\u5982\u679C\u6CA1\u6709\u78B0\u5230\u89D2\u8272\u5219\u8FD4\u56DE\u7A7A\u3002',
          'Detects the position where a ray hits a sprite, with returned format "x,y" (can be split by comma using String/Syntactic Sugar Extension). Returns empty string if no sprite is intersected.'
        ],
        targetTouchingTarget: ["[TARGET1]\u78B0\u5230[TARGET2]", "[TARGET1]touching[TARGET2]"],
        "tooltip.targetTouchingTarget": [
          "\u68C0\u6D4B\u9F20\u6807/\u4E00\u4E2A\u89D2\u8272\u662F\u5426\u78B0\u5230\u53E6\u4E00\u4E2A\u89D2\u8272\u3002",
          "Detects whether the mouse/a sprite collides with another sprite."
        ],
        amIOnTheTop: ["x:[X]y:[Y]\u9876\u5C42\u89D2\u8272\u662F\u6211\uFF1F", "am I the top-most at x:[X]y:[Y]?"],
        "tooltip.amIOnTheTop": [
          "\u68C0\u6D4B\u67D0\u4E2A\u5750\u6807\u5904\u9876\u5C42\u89D2\u8272\u662F\u4E0D\u662F\u81EA\u5DF1\u3002\u53EF\u4EE5\u7528\u4E8E\u5224\u65AD\u89D2\u8272\u95F4\u7684\u906E\u6321\u60C5\u51B5\u3002",
          "Determines if the sprite is at top-level at the specified coordinate. This can be used to determine the occlusion between sprites."
        ],
        amIOnTheTopAtMouse: ["\u78B0\u5230\u9F20\u6807\u6307\u9488\u4E14\u5728\u9876\u5C42\uFF1F", "touching mouse exactly?"],
        "tooltip.amIOnTheTopAtMouse": [
          "\u68C0\u6D4B\u81EA\u5DF1\u662F\u5426\u78B0\u5230\u9F20\u6807\uFF0C\u4E14\u5728\u6700\u9876\u5C42\u3002\u4E0D\u540C\u4E8E\u4E00\u822C\u7684\u201C\u78B0\u5230\u9F20\u6807\u201D\u79EF\u6728\uFF0C\u89D2\u8272\u88AB\u906E\u6321\u7684\u60C5\u51B5\u4E0D\u4F1A\u88AB\u68C0\u6D4B\u3002",
          "Detect whether the sprite touching the mouse and is on the topmost layer. Unlike the regular 'touching mouse' block, this will not detect if the sprite is being occluded."
        ],
        amIclicked: ["\u6211\u88AB\u70B9\u51FB\uFF1F", "am I clicked?"],
        "tooltip.amIclicked": [
          "\u68C0\u6D4B\u89D2\u8272\u662F\u5426\u88AB\u70B9\u51FB\u3002\u4E0D\u540C\u4E8E\u4E00\u822C\u7684\u201C\u78B0\u5230\u9F20\u6807+\u6309\u4E0B\u9F20\u6807\u201D\u79EF\u6728\uFF0C\u89D2\u8272\u88AB\u906E\u6321\u7684\u60C5\u51B5\u4E0D\u7B97\u70B9\u51FB\uFF0C\n\u4EE5\u53CA\u6309\u4F4F\u9F20\u6807\u5E76\u62D6\u5230\u89D2\u8272\u7684\u60C5\u51B5\u4E5F\u4E0D\u7B97\u70B9\u51FB\u3002\uFF08\u884C\u4E3A\u7C7B\u4F3C\u4E8E\u201C\u5F53\u89D2\u8272\u88AB\u70B9\u51FB\u201D\u5E3D\u5B50\u79EF\u6728\uFF09",
          'Detect whether a sprite is clicked. Unlike the regular "touching mouse + mouse down" block, being occluded or dragging the mouse over the sprite does not count as a click. (The behavior is similar to the "When sprite clicked" hat block.)'
        ],
        whenKeyDown: ["\u5F53\u6309\u952E[KEY][TYPE]\uFF1F", "on key[KEY][TYPE]?"],
        "tooltip.whenKeyDown": [
          "\u68C0\u6D4B\u67D0\u4E2A\u6309\u952E\u7684\u53D8\u4E3A\u6309\u4E0B/\u53D8\u4E3A\u677E\u5F00/\u6309\u4F4F\u3002\u5176\u4E2D\uFF0C\u53D8\u4E3A\u6309\u4E0B/\u53D8\u4E3A\u677E\u5F00\u53EA\u4F1A\u5728\u6309\u952E\u6309\u4E0B\u6216\u677E\u5F00\u7684\u77AC\u95F4\u89E6\u53D1\uFF0C\u53EF\u7528\u4E8E\u9700\u8981\u5355\u6B21\u89E6\u53D1\u7684\u60C5\u51B5\u3002\u6B64\u5916\u652F\u6301\u66F4\u591A\u6309\u952E\u7C7B\u578B\uFF0C\u5305\u62EC\u9F20\u6807\u53F3\u952E\uFF0CEsc\uFF08escape\uFF09/Shift\u952E\u7B49\u3002",
          "Detects when a key is down/up/held, among which the 'down'/'up' options are only triggered at the instant a key is pressed or released.\nAdditionally, it supports more key types, including the right mouse button, Esc (escape) key, Shift key, and more."
        ],
        keyDown: ["\u53D8\u4E3A\u6309\u4E0B", "down"],
        folderPrefix: ["\u6587\u4EF6\u5939\uFF1A", "folder:"],
        keyUp: ["\u53D8\u4E3A\u677E\u5F00", "release"],
        keyPressed: ["\u6309\u4F4F", "pressed"],
        colorAt: ["x:[X]y:[Y]\u5904\u7684\u989C\u8272", "color at x:[X]y:[Y]"],
        whenValueChanged: [
          "(\u26A0\uFE0F\u6682\u4E0D\u652F\u6301\u7F16\u8BD1)\u503C[VALUE]\u53D1\u751F\u53D8\u5316\uFF1F",
          "(\u26A0\uFE0Fnot supported in compile mode)value[VALUE]changed?"
        ],
        space: ["\u7A7A\u683C", "space"],
        "up arrow": ["\u2191", "up arrow"],
        "down arrow": ["\u2193", "down arrow"],
        "right arrow": ["\u2192", "right arrow"],
        "left arrow": ["\u2190", "left arrow"],
        mouseWheelUp: ["\u9F20\u6807\u6EDA\u8F6E\u2191", "mouse wheel\u2191"],
        mouseWheelDown: ["\u9F20\u6807\u6EDA\u8F6E\u2193", "mouse wheel\u2193"],
        mouseLeft: ["\u9F20\u6807\u5DE6\u952E", "mouse left"],
        mouseMiddle: ["\u9F20\u6807\u4E2D\u952E", "mouse middle"],
        mouseRight: ["\u9F20\u6807\u53F3\u952E", "mouse right"],
        width: ["\u5BBD", "width"],
        height: ["\u9AD8", "height"],
        cloneCount: ["\u5F53\u524D\u514B\u9686\u4F53\u6570\u91CF", "clones count"],
        spritesList: ["\u6240\u6709\u89D2\u8272", "all sprites"],
        "tooltip.spritesList": [
          "\u83B7\u53D6\u6240\u6709\u89D2\u8272\u7684\u5217\u8868\uFF0C\u8FD4\u56DEJSON\u683C\u5F0F\u3002\u53EF\u4F7F\u7528\u6570\u636E\u52A9\u624B\u7B49\u6269\u5C55\u8BFB\u53D6JSON\u4FE1\u606F\u3002",
          "Get the list of all sprites in JSON format. Use extensions such as Data Utils to read JSON."
        ],
        colorToHex: ["\u989C\u8272[COLOR]\u7684\u4EE3\u7801", "get code of color[COLOR]"]
      });
    }
    initFormatMessage(l10n) {
      const res = { "zh-cn": {}, en: {} };
      Object.entries(l10n).forEach(([id, msgs]) => {
        const ID = `${extensionId}.${id}`;
        [res["zh-cn"][ID], res.en[ID]] = msgs;
      });
      const _formatMessage = this.runtime.getFormatMessage(res);
      this.fm = (id) => {
        const ID = `${extensionId}.${id}`;
        return _formatMessage({
          ID,
          default: ID,
          description: ID
        });
      };
    }
    getInfo() {
      return {
        id: extensionId,
        // 拓展id
        name: this.fm("extensionName"),
        docsURI: this.fm("docsURI"),
        color1: "#57BAE5",
        menuIconURI: icon,
        blockIconURI: icon,
        blocks: [
          // 获取网络时间
          {
            opcode: "getNetWorkTimeInfo",
            blockType: BlockType.REPORTER,
            disableMonitor: true,
            tooltip: this.fm("tooltip.getNetWorkTimeInfo"),
            text: this.fm("getNetWorkTimeInfo"),
            arguments: {
              TYPE: {
                type: ArgumentType.STRING,
                menu: "NETWORK_TIME"
              }
            }
          },
          // 时间转换
          {
            opcode: "convertTime",
            blockType: BlockType.REPORTER,
            text: this.fm("convertTime"),
            arguments: {
              VALUE: {
                type: ArgumentType.NUMBER,
                defaultValue: 60
              },
              TYPE1: {
                type: ArgumentType.STRING,
                menu: "TIME_UNITS",
                defaultValue: "s"
              },
              TYPE2: {
                type: ArgumentType.STRING,
                menu: "TIME_UNITS2",
                defaultValue: "min"
              }
            }
          },
          // 是否登录
          {
            opcode: "isLogin",
            blockType: BlockType.BOOLEAN,
            disableMonitor: true,
            text: this.fm("isLogin")
          },
          {
            opcode: "getFile",
            blockType: BlockType.REPORTER,
            disableMonitor: true,
            tooltip: this.fm("tooltip.getFile"),
            text: this.fm("getFile"),
            arguments: {
              FILE: {
                type: ArgumentType.STRING,
                menu: "FILE_LIST"
              }
            }
          },
          {
            opcode: "getComment",
            blockType: BlockType.REPORTER,
            disableMonitor: true,
            text: this.fm("getComment"),
            tooltip: this.fm("tooltip.getComment"),
            arguments: {
              CID: {
                type: ArgumentType.STRING,
                menu: "COMMENT_MENU"
              }
            }
          },
          "---",
          // 克隆体数量
          {
            opcode: "cloneCount",
            blockType: BlockType.REPORTER,
            text: this.fm("cloneCount")
          },
          // 获取舞台宽/高
          {
            opcode: "getStageInfo",
            blockType: BlockType.REPORTER,
            text: this.fm("getStageInfo"),
            disableMonitor: true,
            arguments: {
              INFO: {
                type: ArgumentType.STRING,
                menu: "WOrH"
              }
            }
          },
          // 所有角色
          {
            opcode: "spritesList",
            blockType: BlockType.REPORTER,
            text: this.fm("spritesList"),
            tooltip: this.fm("tooltip.spritesList"),
            disableMonitor: true
          },
          "---",
          // 两角色碰撞
          {
            opcode: "targetTouchingTarget",
            blockType: BlockType.BOOLEAN,
            text: this.fm("targetTouchingTarget"),
            tooltip: this.fm("tooltip.targetTouchingTarget"),
            arguments: {
              TARGET1: {
                type: ArgumentType.STRING,
                // 经测试，换菜单不影响兼容（只要原来名字的菜单还存在
                menu: "SPRITE_MENU_WITH_MOUSE_TAG"
              },
              TARGET2: {
                type: ArgumentType.STRING,
                menu: "SPRITE_MENU_WITH_TAG"
              }
            }
          },
          // 角色碰到点？
          {
            opcode: "touchingPoint",
            blockType: BlockType.BOOLEAN,
            text: this.fm("touchingPoint"),
            tooltip: `${this.fm("tooltip.touchingPoint")}
${this.fm("tagNote")}`,
            arguments: {
              SPRITE: {
                type: ArgumentType.STRING,
                menu: "SPRITE_MENU_WITH_TAG"
              },
              X: {
                type: ArgumentType.NUMBER,
                defaultValue: 0
              },
              Y: {
                type: ArgumentType.NUMBER,
                defaultValue: 0
              }
            }
          },
          {
            opcode: "touchingRect",
            blockType: BlockType.BOOLEAN,
            text: this.fm("touchingRect"),
            tooltip: `${this.fm("tooltip.touchingRect")}
${this.fm("tagNote")}`,
            arguments: {
              SPRITE: {
                type: ArgumentType.STRING,
                menu: "SPRITE_MENU_WITH_MOUSE_TAG"
              },
              X1: {
                type: ArgumentType.NUMBER,
                defaultValue: 0
              },
              Y1: {
                type: ArgumentType.NUMBER,
                defaultValue: 0
              },
              X2: {
                type: ArgumentType.NUMBER,
                defaultValue: 100
              },
              Y2: {
                type: ArgumentType.NUMBER,
                defaultValue: 100
              }
            }
          },
          {
            opcode: "pointInRect",
            blockType: BlockType.BOOLEAN,
            text: this.fm("pointInRect"),
            tooltip: this.fm("tooltip.pointInRect"),
            arguments: {
              X: {
                type: ArgumentType.NUMBER,
                defaultValue: 1
              },
              Y: {
                type: ArgumentType.NUMBER,
                defaultValue: 1
              },
              X1: {
                type: ArgumentType.NUMBER,
                defaultValue: 0
              },
              Y1: {
                type: ArgumentType.NUMBER,
                defaultValue: 0
              },
              X2: {
                type: ArgumentType.NUMBER,
                defaultValue: 100
              },
              Y2: {
                type: ArgumentType.NUMBER,
                defaultValue: 100
              }
            }
          },
          {
            opcode: "touchingLine",
            blockType: BlockType.REPORTER,
            text: this.fm("touchingLine"),
            tooltip: `${this.fm("tooltip.touchingLine")}
${this.fm("tagNote")}`,
            arguments: {
              SPRITE: {
                type: ArgumentType.STRING,
                menu: "SPRITE_MENU_WITH_TAG"
              },
              X1: {
                type: ArgumentType.NUMBER,
                defaultValue: -100
              },
              Y1: {
                type: ArgumentType.NUMBER,
                defaultValue: -100
              },
              X2: {
                type: ArgumentType.NUMBER,
                defaultValue: 100
              },
              Y2: {
                type: ArgumentType.NUMBER,
                defaultValue: 100
              }
              // STEP: {
              //   type: ArgumentType.NUMBER,
              //   defaultValue: 1,
              // },
            }
          },
          {
            opcode: "touchingRay",
            blockType: BlockType.REPORTER,
            text: this.fm("touchingRay"),
            tooltip: `${this.fm("tooltip.touchingRay")}
${this.fm("tagNote")}`,
            arguments: {
              SPRITE: {
                type: ArgumentType.STRING,
                menu: "SPRITE_MENU_WITH_TAG"
              },
              X: {
                type: ArgumentType.NUMBER,
                defaultValue: 0
              },
              Y: {
                type: ArgumentType.NUMBER,
                defaultValue: 0
              },
              // STEP: {
              //   type: ArgumentType.NUMBER,
              //   defaultValue: 1,
              // },
              DIS: {
                type: ArgumentType.NUMBER,
                defaultValue: 999
              },
              DIR: {
                type: ArgumentType.ANGLE,
                defaultValue: 45
              }
            }
          },
          "---",
          // 顶层是我？
          {
            opcode: "amIOnTheTop",
            blockType: BlockType.BOOLEAN,
            text: this.fm("amIOnTheTop"),
            tooltip: this.fm("tooltip.amIOnTheTop"),
            arguments: {
              X: {
                type: ArgumentType.NUMBER,
                defaultValue: 0
              },
              Y: {
                type: ArgumentType.NUMBER,
                defaultValue: 0
              }
            }
          },
          {
            opcode: "amIOnTheTopAtMouse",
            blockType: BlockType.BOOLEAN,
            text: this.fm("amIOnTheTopAtMouse"),
            tooltip: this.fm("tooltip.amIOnTheTopAtMouse")
          },
          // 我被鼠标点击（考虑遮挡、上一帧按下鼠标的情况）
          {
            opcode: "amIclicked",
            blockType: BlockType.BOOLEAN,
            text: this.fm("amIclicked"),
            tooltip: this.fm("tooltip.amIclicked")
          },
          // 当按键down/up
          {
            opcode: "whenKeyDown",
            blockType: BlockType.BOOLEAN,
            text: this.fm("whenKeyDown"),
            tooltip: this.fm("tooltip.whenKeyDown"),
            arguments: {
              KEY: {
                type: ArgumentType.STRING,
                menu: "KEYBOARD"
              },
              TYPE: {
                type: ArgumentType.STRING,
                menu: "DOWN_OR_UP"
              }
            }
          },
          "---",
          // 获取颜色HEX
          {
            opcode: "colorToHex",
            blockType: BlockType.REPORTER,
            text: this.fm("colorToHex"),
            arguments: {
              COLOR: {
                type: "color"
                // defaultValue: '1',
              }
            }
          },
          // 某点的颜色
          {
            opcode: "colorAt",
            blockType: BlockType.REPORTER,
            text: this.fm("colorAt"),
            arguments: {
              X: {
                type: ArgumentType.NUMBER,
                defaultValue: 0
              },
              Y: {
                type: ArgumentType.NUMBER,
                defaultValue: 0
              }
            }
          }
          // '---',
          // // 检测某个值是否变化
          // {
          //   opcode: 'whenValueChanged',
          //   blockType: BlockType.BOOLEAN,
          //   text: this.fm('whenValueChanged'),
          //   arguments: {
          //     VALUE: {
          //       type: 'null',
          //     },
          //   },
          // },
        ],
        menus: {
          FILE_LIST: {
            acceptReporters: true,
            items: "buildFileListMenu"
          },
          COMMENT_MENU: "buildCommentMenu",
          TIME_UNITS: {
            acceptReporters: true,
            items: [
              { text: this.fm("milliseconds"), value: "ms" },
              { text: this.fm("seconds"), value: "s" },
              { text: this.fm("minutes"), value: "min" },
              { text: this.fm("hours"), value: "h" },
              { text: this.fm("days"), value: "d" },
              { text: this.fm("months"), value: "m" },
              { text: this.fm("years"), value: "y" }
            ]
          },
          TIME_UNITS2: {
            acceptReporters: true,
            items: [
              { text: this.fm("milliseconds"), value: "ms" },
              { text: this.fm("seconds"), value: "s" },
              { text: this.fm("minutes"), value: "min" },
              { text: this.fm("hours"), value: "h" },
              { text: this.fm("days"), value: "d" },
              { text: this.fm("months"), value: "m" },
              { text: this.fm("years"), value: "y" },
              "hh:mm:ss",
              "h min s"
            ]
          },
          NETWORK_TIME: [
            {
              text: this.fm("networkTime.tmstp"),
              value: "tmstp"
            },
            {
              text: this.fm("networkTime.2000"),
              value: "2000"
            },
            {
              text: this.fm("networkTime.delta"),
              value: "delta"
            },
            {
              text: this.fm("networkTime.UTC"),
              value: "UTC"
            }
          ],
          DOWN_OR_UP: [
            {
              text: this.fm("keyDown"),
              value: "down"
            },
            {
              text: this.fm("keyUp"),
              value: "up"
            },
            {
              text: this.fm("keyPressed"),
              value: "press"
            }
          ],
          SPRITE_MENU_WITH_MYSELF: {
            acceptReporters: true,
            items: "__spriteMenuWithMyself"
          },
          SPRITE_MENU_WITH_MOUSE: {
            acceptReporters: true,
            items: "__spriteMenuWithMouse"
          },
          SPRITE_MENU: {
            acceptReporters: true,
            items: "__getSpriteMenu"
          },
          SPRITE_MENU_WITH_TAG: {
            acceptReporters: true,
            items: "__spriteMenuWithTag"
          },
          SPRITE_MENU_WITH_MOUSE_TAG: {
            acceptReporters: true,
            items: "__spriteMenuWithMouseAndTag"
          },
          KEYBOARD: {
            acceptReporters: true,
            items: "__getKeysMenu"
          },
          // 0宽1高 菜单
          WOrH: [
            {
              text: this.fm("width"),
              value: "0"
            },
            {
              text: this.fm("height"),
              value: "1"
            }
          ]
        }
      };
    }
    buildFileListMenu() {
      const list = this.runtime.getGandiAssetsFileList(void 0).map((file) => ({
        text: file.fullName,
        value: file.fullName
      }));
      if (list.length === 0) {
        return [{ text: this.fm("noFile"), value: "" }];
      }
      return list;
    }
    buildCommentMenu() {
      const curTarget = this.runtime.getEditingTarget();
      const targets = this.runtime.targets.filter((target) => target !== curTarget && target.isOriginal);
      if (curTarget) targets.unshift(curTarget);
      const truncate = (text, maxLength = 20) => {
        if (text.length <= maxLength) return text;
        return `${text.slice(0, maxLength)}...`;
      };
      const menu = [];
      targets.forEach((target) => {
        Object.entries(target.comments).forEach(([id, comment]) => {
          menu.push({
            text: `${target.sprite.name}:  ${truncate(comment.text)}`,
            value: `${target.sprite.name}@@${id}`
          });
        });
      });
      if (menu.length === 0) {
        return [{ text: "-", value: "" }];
      }
      return menu;
    }
    __getSpriteFolders() {
      const { targets } = this.runtime;
      const regexFolder = /(.*?)\/\/.+/gi;
      const rt = /* @__PURE__ */ new Set();
      targets.forEach((target) => {
        const rst = regexFolder.exec(target.getName());
        if (rst && rst[1] !== "") {
          rt.add(rst[1]);
        }
      });
      const folders = [];
      rt.forEach((folder) => {
        folders.push({
          text: `${this.fm("folderPrefix")}${folder}`,
          value: `folder:${folder}`
        });
      });
      return folders;
    }
    /**
     * 获取角色菜单
     */
    __getSpriteMenu() {
      const { targets } = this.runtime;
      const menu = targets.filter((target) => !target.isStage && target.isOriginal).map((target) => ({
        text: target.sprite.name,
        value: target.sprite.name
      }));
      if (menu.length === 0) {
        menu.push({
          text: "-",
          value: "empty"
        });
      }
      return menu;
    }
    /**
     * 角色菜单（但是多一项“自己”）
     */
    __spriteMenuWithMyself() {
      const menu = this.__getSpriteMenu();
      if (!this.runtime._editingTarget) return menu;
      if (this.runtime._editingTarget.isStage) return menu;
      menu.unshift({
        text: this.fm("me"),
        value: "__myself__"
      });
      return menu;
    }
    __spriteMenuWithMouse() {
      const menu = this.__spriteMenuWithMyself();
      menu.unshift({
        text: this.fm("mouse"),
        value: "_mouse_"
      });
      return menu;
    }
    __tagMenu() {
      const dollyPro = this.runtime["ext_witCat.dollyPro"];
      if (!dollyPro) return [];
      return Object.keys(dollyPro.groupsOfClones).map((ID) => `tag:${ID}`);
    }
    __spriteMenuWithMouseAndTag() {
      const menu = this.__spriteMenuWithMouse();
      menu.push(...this.__getSpriteFolders());
      menu.push(...this.__tagMenu());
      return menu;
    }
    __spriteMenuWithTag() {
      const menu = this.__spriteMenuWithMyself();
      menu.push(...this.__getSpriteFolders());
      menu.push(...this.__tagMenu());
      return menu;
    }
    __getKeysMenu() {
      const menu = [];
      let lastItem = "";
      Object.keys(SC_KEYS_MAP).forEach((key) => {
        const c = SC_KEYS_MAP[key];
        if (c !== lastItem) {
          if (typeof c === "object") {
            menu.push({
              text: this.fm(c.text),
              value: c.value
            });
          } else {
            menu.push(c);
          }
        }
        lastItem = c;
      });
      return menu;
    }
    /**
     * 获取网络时间相关信息
     * @param {Object} args
     * @param {'tmstp'|'2000'|'delta'|'UTC'} args.TYPE
     * @returns
     */
    getNetWorkTimeInfo({ TYPE }) {
      const _getNetWorkTimeInfo = (deltaTime) => {
        const networkNow = deltaTime + Date.now();
        if (Number.isNaN(networkNow)) return NaN;
        switch (TYPE) {
          // 时间戳（秒）
          case "tmstp":
            return networkNow / 1e3;
          // 2000年至今天数
          case "2000": {
            const msPerDay = 24 * 60 * 60 * 1e3;
            const start = new Date(2e3, 0, 1);
            const offset = start.getTimezoneOffset() * 60 * 1e3;
            const mSecsSinceStart = networkNow - (start - offset);
            return mSecsSinceStart / msPerDay;
          }
          // 网络-本地时间差（秒）
          case "delta":
            return deltaTime / 1e3;
          // UTC的ISO格式
          case "UTC": {
            const toff = (/* @__PURE__ */ new Date()).getTimezoneOffset();
            const date = new Date(networkNow - toff * 60 * 1e3);
            const isoString = date.toISOString().slice(0, -1);
            const zoneString = (toff > 0 ? "-" : "+") + this._padZero(Math.abs(toff) / 60, 2) + this._padZero(Math.abs(toff) % 60, 2);
            return isoString + zoneString;
          }
          default:
            return 0;
        }
      };
      const delta = this.__getNetworkDeltaTime();
      if (typeof delta === "number") {
        return _getNetWorkTimeInfo(delta);
      }
      return delta.then((deltaTime) => _getNetWorkTimeInfo(deltaTime));
    }
    // 参考了 -6 时间扩展
    _padZero(str, n) {
      const num = Number(str);
      if (isNaN(num) || num < 0) throw new Error(`\`${str}' \u4E0D\u662F\u4E00\u4E2A\u5408\u9002\u7684\u6570\u5B57`);
      return String(Math.floor(num)).padStart(n, "0");
    }
    convertTime({ VALUE, TYPE1, TYPE2 }) {
      const v = Cast.toNumber(VALUE);
      const fac = unitToSecs[TYPE1] / unitToSecs[TYPE2];
      if (!Number.isNaN(fac)) return v * fac;
      const secs = v * unitToSecs[TYPE1];
      if (Number.isNaN(secs) || secs < 0) return NaN;
      const hours = Math.floor(secs / 3600);
      const reMin = Math.floor(secs % 3600 / 60);
      const reSecs = Math.floor(secs % 60);
      switch (TYPE2) {
        case "hh:mm:ss": {
          let str = "";
          if (hours > 0) str += `${hours}:${reMin < 10 ? "0" : ""}`;
          return `${str}${reMin}:${reSecs < 10 ? "0" : ""}${reSecs}`;
        }
        case "h min s": {
          let str = "";
          if (hours > 0) str += `${hours}h`;
          if (reMin > 0) str += `${reMin}min`;
          if (reSecs > 0 || str === "") str += `${reSecs}s`;
          return str;
        }
        default:
      }
      return NaN;
    }
    // /** 读取网络UTC时间（毫秒）（失败时返回NaN） */
    // async _getNetworkTime() {
    //   // 本地 + 时间差
    //   return this.__getNetworkDeltaTime().then((deltaTime) => Date.now() + deltaTime);
    // }
    /**
     * 获取颜色HEX码
     * @param {object} args
     * @param {SCarg} args.COLOR
     * @returns {string}
     */
    colorToHex(args) {
      const c = Cast.toRgbColorList(args.COLOR);
      return color_default.rgbToHex({
        r: c[0] ?? 0,
        g: c[1] ?? 0,
        b: c[2] ?? 0
      });
    }
    getFile({ FILE }) {
      const asset = this.runtime.getGandiAssetContent(FILE);
      if (asset) {
        return asset.decodeText();
      }
      return "";
    }
    getComment({ CID }, util) {
      const [name, id] = CID.split("@@", 2);
      let target = this.runtime.targets.find((target2) => name === target2.sprite.name);
      if (!target) {
        target = util.target;
      }
      return target?.comments[id]?.text ?? "";
    }
    /**
     * 获取舞台0宽1高
     * @param {Object} args
     * @param {'0'|'1'} args.INFO
     */
    getStageInfo({ INFO }) {
      return INFO === "0" ? this.runtime.stageWidth : this.runtime.stageHeight;
    }
    spritesList() {
      return JSON.stringify(
        this.runtime.targets.filter((target) => target.isOriginal && !target.isStage).map((target) => target.sprite.name)
      );
    }
    /**
     * 克隆体数量
     * @returns {number}
     */
    cloneCount() {
      return this.runtime._cloneCounter;
    }
    isLogin() {
      if (this.runtime.ccwAPI.getUserInfo) {
        return this.runtime.ccwAPI.getUserInfo().then((user) => {
          if (user) return user.userId !== "0";
          return false;
        });
      }
      return false;
    }
    /**
     * 按下/松开/按住某键
     * @param {object} args
     * @param {SCarg} args.key
     * @param {Util} util
     * @returns {boolean}
     */
    whenKeyDown({ KEY, TYPE }) {
      const key = Cast.toString(KEY);
      const last = lastKeyPressed[key] ?? false;
      const now = keyPressed[key] ?? false;
      this.runtime.requestRedraw();
      switch (TYPE) {
        case "down":
          return !last && now;
        case "up":
          return last && !now;
        case "press":
          return now;
        default:
          return false;
      }
    }
    /**
     * 检测值变化（目前仅编译模式可以使用）
     * @param {object} args
     * @param {SCarg} args.c
     * @param {Util} util
     * @returns {boolean}
     */
    whenValueChanged({ VALUE }, util) {
      if (!util.thread.peekStackFrame().op) return false;
      const ops = util.thread.peekStackFrame().op._ops;
      const { id } = ops[ops.length - 1];
      const lastV = this.lastValue[id];
      this.lastValue[id] = VALUE;
      if (lastV === void 0) {
        return false;
      }
      return lastV !== VALUE;
    }
    _ScratchXYToClientXY(x, y) {
      let canvasHeight = 0;
      let canvasWidth = 0;
      const cvs = this.runtime.renderer.canvas;
      if (cvs) {
        canvasHeight = cvs.clientHeight;
        canvasWidth = cvs.clientWidth;
      }
      const x1 = (x / this.runtime.stageWidth + 0.5) * canvasWidth;
      const y1 = (-y / this.runtime.stageHeight + 0.5) * canvasHeight;
      return [x1, y1];
    }
    /**
     * 根据角色名/id获取target，或者多莉pro分组名获取多个对象（如果装了多莉pro）
     * @param {*} name 角色名
     * @param {*} util
     * @param {*} tryReadTags 是否尝试读分组
     * @returns {Target[]} 单个target或target数组
     */
    __getTargets(name, util, tryReadTags = false) {
      if (name === "__myself__") return [util.target];
      if (tryReadTags && name.startsWith("tag:")) {
        const dollyPro = this.runtime["ext_witCat.dollyPro"];
        if (dollyPro) {
          const tagName = name.slice(4);
          const IDs = dollyPro.getGroupByName(tagName);
          if (IDs) {
            return IDs.map((ID) => dollyPro.getTargetByID(ID));
          }
        }
      }
      if (tryReadTags && name.startsWith("folder:")) {
        const folderName = name.slice(7);
        return this.runtime.targets.filter((target2) => target2.getName().startsWith(`${folderName}//`));
      }
      let target = this.runtime.getSpriteTargetByName(name);
      if (target) {
        return target.sprite.clones;
      }
      target = this.runtime.getTargetById(name);
      if (!target) return [];
      return [target];
    }
    /** 角色碰到点？ */
    touchingPoint({ SPRITE, X, Y }, util) {
      const targets = this.__getTargets(Cast.toString(SPRITE), util, true);
      if (!targets) return false;
      const { renderer } = this.runtime;
      const [x, y] = this._ScratchXYToClientXY(Cast.toNumber(X), Cast.toNumber(Y));
      return targets.some((target) => target.visible && renderer.drawableTouching(target.drawableID, x, y));
    }
    /**
     * 将线段裁剪在 rect 内
     * @returns {[x1, y1, x2, y2]|null} 返回裁剪后结果或null（线段不在矩形内）
     */
    _clipLineWithinRect(x1, y1, x2, y2, rect) {
      const { left, bottom, right, top } = rect;
      const inRect1 = x1 >= left && x1 <= right && y1 >= bottom && y1 <= top;
      const inRect2 = x2 >= left && x2 <= right && y2 >= bottom && y2 <= top;
      if (inRect1 && inRect2) return [x1, y1, x2, y2];
      const k = (y2 - y1) / (x2 - x1);
      if (Number.isNaN(k)) return null;
      let clippedX1 = x1;
      let clippedY1 = y1;
      let clippedX2 = x2;
      let clippedY2 = y2;
      if (x1 < left) {
        if (x2 < left) return null;
        clippedX1 = left;
        clippedY1 = y1 + k * (left - x1);
      } else if (x1 > right) {
        if (x2 > right) return null;
        clippedX1 = right;
        clippedY1 = y1 + k * (right - x1);
      }
      if (y1 < bottom) {
        if (y2 < bottom) return null;
        clippedY1 = bottom;
        clippedX1 = x1 + (bottom - y1) / k;
      } else if (y1 > top) {
        if (y2 > top) return null;
        clippedY1 = top;
        clippedX1 = x1 + (top - y1) / k;
      }
      if (x2 < left) {
        clippedX2 = left;
        clippedY2 = y1 + k * (left - x1);
      } else if (x2 > right) {
        clippedX2 = right;
        clippedY2 = y1 + k * (right - x1);
      }
      if (y2 < bottom) {
        clippedY2 = bottom;
        clippedX2 = x1 + (bottom - y1) / k;
      } else if (y2 > top) {
        clippedY2 = top;
        clippedX2 = x1 + (top - y1) / k;
      }
      return [clippedX1, clippedY1, clippedX2, clippedY2];
    }
    pointInRect({ X, Y, X1, Y1, X2, Y2 }) {
      const x = Cast.toNumber(X);
      const y = Cast.toNumber(Y);
      const x1 = Math.min(Cast.toNumber(X1), Cast.toNumber(X2));
      const y1 = Math.min(Cast.toNumber(Y1), Cast.toNumber(Y2));
      const x2 = Math.max(Cast.toNumber(X1), Cast.toNumber(X2));
      const y2 = Math.max(Cast.toNumber(Y1), Cast.toNumber(Y2));
      return x >= x1 && x <= x2 && y >= y1 && y <= y2;
    }
    touchingRect({ SPRITE, X1, Y1, X2, Y2 }, util) {
      const x1 = Cast.toNumber(X1);
      const y1 = Cast.toNumber(Y1);
      const x2 = Cast.toNumber(X2);
      const y2 = Cast.toNumber(Y2);
      if (SPRITE === "_mouse_") {
        const mX = util.ioQuery("mouse", "getScratchX");
        const mY = util.ioQuery("mouse", "getScratchY");
        return (mX - x1) * (mX - x2) < 0 && (mY - y1) * (mY - y2) < 0;
      }
      const targets = this.__getTargets(Cast.toString(SPRITE), util, true);
      if (!targets) return false;
      const { renderer } = this.runtime;
      return targets.some((target) => {
        const drawable = renderer._allDrawables[target.drawableID];
        if (!drawable || !drawable._visible) return false;
        const a = drawable.getFastBounds();
        const b = {};
        b.left = Math.min(x1, x2);
        b.right = Math.max(x1, x2);
        b.top = Math.max(y1, y2);
        b.bottom = Math.min(y1, y2);
        const bounds = {};
        bounds.left = Math.max(a.left, b.left);
        bounds.right = Math.min(a.right, b.right);
        bounds.top = Math.min(a.top, b.top);
        bounds.bottom = Math.max(a.bottom, b.bottom);
        const worldPos = [0, 0, 0];
        drawable.updateCPURenderAttributes();
        for (worldPos[1] = bounds.bottom; worldPos[1] <= bounds.top; worldPos[1] += 1) {
          for (worldPos[0] = bounds.left; worldPos[0] <= bounds.right; worldPos[0] += 1) {
            if (drawable.isTouching(worldPos)) {
              return true;
            }
          }
        }
        return false;
      });
    }
    /**
     * 计算从点1出发到点2，和drawables的交点坐标
     * @returns {[x, y]|null}
     */
    _getLineHit(X1, Y1, X2, Y2, drawables, step = 1) {
      const hits = [];
      drawables.forEach((drawable) => {
        if (!drawable || !drawable._visible) return;
        drawable.updateCPURenderAttributes();
        const clipped = this._clipLineWithinRect(X1, Y1, X2, Y2, drawable.getFastBounds());
        if (!clipped) return;
        const [x1, y1, x2, y2] = clipped;
        let hit2 = [x1, y1];
        const length = Math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2);
        if (length > 0) {
          for (let dis = 0; dis < length; dis += step) {
            hit2[0] = x1 + (x2 - x1) * (dis / length);
            hit2[1] = y1 + (y2 - y1) * (dis / length);
            if (drawable.isTouching(hit2)) {
              hits.push(hit2);
              return;
            }
          }
        }
        hit2 = [x2, y2];
        if (drawable.isTouching(hit2)) {
          hits.push(hit2);
        }
      });
      let hit = null;
      let minDis = Infinity;
      hits.forEach((p) => {
        const dis = Math.sqrt((p[0] - X1) ** 2 + (p[1] - Y1) ** 2);
        if (dis < minDis) {
          minDis = dis;
          hit = p;
        }
      });
      return hit;
    }
    touchingLine({ SPRITE, X1, Y1, X2, Y2 }, util) {
      const targets = this.__getTargets(Cast.toString(SPRITE), util, true);
      if (!targets) return "";
      const { renderer } = this.runtime;
      const drawables = targets.map((target) => renderer._allDrawables[target.drawableID]);
      const x1 = Cast.toNumber(X1);
      const y1 = Cast.toNumber(Y1);
      const x2 = Cast.toNumber(X2);
      const y2 = Cast.toNumber(Y2);
      const hit = this._getLineHit(x1, y1, x2, y2, drawables, 1);
      if (hit) {
        return `${Math.round(hit[0] * 100) / 100},${Math.round(hit[1] * 100) / 100}`;
      }
      return "";
    }
    touchingRay({ SPRITE, X, Y, DIR, DIS }, util) {
      const length = Math.min(99999999999, Cast.toNumber(DIS));
      if (length <= 0) return "";
      const targets = this.__getTargets(Cast.toString(SPRITE), util, true);
      if (!targets) return "";
      const { renderer } = this.runtime;
      const drawables = targets.map((target) => renderer._allDrawables[target.drawableID]);
      const x = Cast.toNumber(X);
      const y = Cast.toNumber(Y);
      const radians = Cast.toNumber(DIR) * (Math.PI / 180);
      const x2 = x + length * Math.sin(radians);
      const y2 = y + length * Math.cos(radians);
      const hit = this._getLineHit(x, y, x2, y2, drawables, 1);
      if (hit) {
        return `${Math.round(hit[0] * 100) / 100},${Math.round(hit[1] * 100) / 100}`;
      }
      return "";
    }
    targetTouchingTarget({ TARGET1, TARGET2 }, util) {
      const isMouse = TARGET1 === "_mouse_";
      const targets1 = isMouse ? ["_mouse_"] : this.__getTargets(Cast.toString(TARGET1), util, true);
      const targets2 = this.__getTargets(Cast.toString(TARGET2), util, true);
      if (!targets1 || !targets2) return false;
      const { renderer } = this.runtime;
      if (isMouse) {
        return targets2.some((target) => {
          if (!target.visible) return false;
          const [x, y] = this.getMouseForTarget(target, util);
          return renderer.drawableTouching(target.drawableID, x, y);
        });
      }
      const drawableCandidates = targets2.map((clone) => clone.drawableID);
      return targets1.some((target) => renderer.isTouchingDrawables(target.drawableID, drawableCandidates));
    }
    /** 某点顶层是我？ */
    amIOnTheTop({ X, Y }, util) {
      const { renderer } = this.runtime;
      const [x, y] = this._ScratchXYToClientXY(Cast.toNumber(X), Cast.toNumber(Y));
      if (renderer) {
        if (util.target.isStage) return renderer.pick(x, y) === false;
        return util.target.drawableID === renderer.pick(x, y);
      }
      return false;
    }
    amIOnTheTopAtMouse(args, util) {
      const [x, y] = this.getMouseForTarget(util.target, util);
      const { renderer } = this.runtime;
      if (renderer) {
        if (util.target.isStage) return renderer.pick(x, y) === false;
        return util.target.drawableID === renderer.pick(x, y);
      }
      return false;
    }
    getMouseForTarget(target, util) {
      let mX;
      let mY;
      const camExtIns = this.runtime.ext_GandiKamera;
      if (camExtIns) {
        const coords = camExtIns.getMouseCoordsForTarget(target);
        [mX, mY] = coords;
      } else {
        mX = util.ioQuery("mouse", "getClientX");
        mY = util.ioQuery("mouse", "getClientY");
      }
      return [mX, mY];
    }
    /** 我被鼠标点击（考虑遮挡、上一帧按下鼠标的情况） */
    amIclicked(args, util) {
      if (!this.whenKeyDown({ KEY: "mouse left", TYPE: "down" })) return false;
      const [mX, mY] = this.getMouseForTarget(util.target, util);
      const { renderer } = this.runtime;
      if (renderer) {
        if (util.target.isStage) return renderer.pick(mX, mY) === false;
        return util.target.drawableID === renderer.pick(mX, mY);
      }
      return false;
    }
    /** 某点的颜色（代码参考了clipcc的colorAt） */
    colorAt({ X, Y }) {
      const { renderer } = this.runtime;
      const [x, y] = this._ScratchXYToClientXY(Cast.toNumber(X), Cast.toNumber(Y));
      const { r, g, b } = renderer.extractColor(x, y, 1, true).color;
      return (r << 16) + (g << 8) + b;
    }
  };
  window.tempExt = {
    Extension: MoreSensingExt,
    info: {
      name: `${extensionId}.extensionName`,
      description: `${extensionId}.description`,
      extensionId,
      iconURL: cover,
      insetIconURL: icon,
      featured: true,
      disabled: false,
      docsURI: "https://learn.ccw.site/article/a6ad9600-20e8-46f2-9bfd-721e0f3e1e6c",
      collaborator: "Arkos@CCW",
      collaboratorList: [
        {
          collaborator: "Arkos@CCW",
          collaboratorURL: "https://www.ccw.site/student/628979aa804a3a2bc801b097"
        }
      ]
    },
    l10n: {
      "zh-cn": {
        [`${extensionId}.extensionName`]: "\u66F4\u591A\u4FA6\u6D4B",
        [`${extensionId}.description`]: "\u63D0\u4F9B\u4E91\u65F6\u95F4\u3001\u66F4\u65B9\u4FBF\u7684\u6309\u952E\u68C0\u6D4B\u7B49\u529F\u80FD"
      },
      en: {
        [`${extensionId}.extensionName`]: "More Sensing",
        [`${extensionId}.description`]: "Provide cloud time, better key detection and other functions."
      }
    }
  };
})();
