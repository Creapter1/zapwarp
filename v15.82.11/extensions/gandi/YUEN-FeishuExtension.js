/*! Feishu - by YUEN @ CCW, 酷可 @ CCW - LGPL-2.1
 *  From Gandi IDE's community extensions: https://github.com/Gandi-IDE/custom-extension/tree/708f0a7/extensions/YUEN/FeishuExtension
 *  Put together into one file for ZapWarp; its own code is not changed. Libraries inside: axios (MIT).
 *  License text: LICENSE-LGPL-2.1.txt (next to this file) */
(() => {
  var __defProp = Object.defineProperty;
  var __export = (target, all3) => {
    for (var name in all3)
      __defProp(target, name, { get: all3[name], enumerable: true });
  };

  // node_modules/axios/lib/helpers/bind.js
  function bind(fn, thisArg) {
    return function wrap() {
      return fn.apply(thisArg, arguments);
    };
  }

  // node_modules/axios/lib/utils.js
  var { toString } = Object.prototype;
  var { getPrototypeOf } = Object;
  var { iterator, toStringTag } = Symbol;
  var hasOwnProperty = (({ hasOwnProperty: hasOwnProperty2 }) => (obj, prop) => hasOwnProperty2.call(obj, prop))(Object.prototype);
  var isUnsafeObjectKey = (prop) => typeof prop === "string" && (prop === "__proto__" || prop === "constructor" || prop === "prototype");
  var isPrototypeBoundary = (obj, prototype2, source) => obj === Object.prototype || !source && prototype2 === null;
  var isSafeAndFullyMutable = (obj) => {
    if (!Object.isExtensible(obj)) {
      return false;
    }
    const props = Object.getOwnPropertyNames(obj);
    if (Object.getOwnPropertySymbols) {
      props.push(...Object.getOwnPropertySymbols(obj));
    }
    return props.every((prop) => {
      if (isUnsafeObjectKey(prop)) {
        return false;
      }
      const descriptor = Object.getOwnPropertyDescriptor(obj, prop);
      return !!descriptor && descriptor.configurable && descriptor.writable === true;
    });
  };
  var hasOwnInPrototypeChain = (thing, prop) => {
    let obj = thing;
    const seen = [];
    while (obj != null) {
      if (seen.indexOf(obj) !== -1) {
        return false;
      }
      seen.push(obj);
      const prototype2 = getPrototypeOf(obj);
      if (isPrototypeBoundary(obj, prototype2, obj === thing)) {
        return false;
      }
      if (hasOwnProperty(obj, prop)) {
        return true;
      }
      obj = prototype2;
    }
    return false;
  };
  var getSafeProp = (obj, prop) => obj != null && hasOwnInPrototypeChain(obj, prop) ? obj[prop] : void 0;
  var toSafeFlatObject = (thing) => {
    if (thing == null || typeof thing !== "object" && typeof thing !== "function") {
      return thing;
    }
    const sourcePrototype = getPrototypeOf(thing);
    if (sourcePrototype === null && isSafeAndFullyMutable(thing)) {
      return thing;
    }
    const result = /* @__PURE__ */ Object.create(null);
    const merged = /* @__PURE__ */ Object.create(null);
    const seen = [];
    let current = thing;
    while (current != null) {
      if (seen.indexOf(current) !== -1) {
        break;
      }
      seen.push(current);
      const prototype2 = current === thing ? sourcePrototype : getPrototypeOf(current);
      if (isPrototypeBoundary(current, prototype2, current === thing)) {
        break;
      }
      const props = Object.getOwnPropertyNames(current);
      if (Object.getOwnPropertySymbols) {
        props.push(...Object.getOwnPropertySymbols(current));
      }
      for (const prop of props) {
        if (isUnsafeObjectKey(prop)) {
          continue;
        }
        if (!hasOwnProperty(merged, prop)) {
          result[prop] = thing[prop];
          merged[prop] = true;
        }
      }
      current = prototype2;
    }
    return result;
  };
  var kindOf = /* @__PURE__ */ ((cache) => (thing) => {
    const str = toString.call(thing);
    return cache[str] || (cache[str] = str.slice(8, -1).toLowerCase());
  })(/* @__PURE__ */ Object.create(null));
  var kindOfTest = (type) => {
    type = type.toLowerCase();
    return (thing) => kindOf(thing) === type;
  };
  var typeOfTest = (type) => (thing) => typeof thing === type;
  var { isArray } = Array;
  var isUndefined = typeOfTest("undefined");
  function isBuffer(val) {
    return val !== null && !isUndefined(val) && val.constructor !== null && !isUndefined(val.constructor) && isFunction(val.constructor.isBuffer) && val.constructor.isBuffer(val);
  }
  var isArrayBuffer = kindOfTest("ArrayBuffer");
  function isArrayBufferView(val) {
    let result;
    if (typeof ArrayBuffer !== "undefined" && ArrayBuffer.isView) {
      result = ArrayBuffer.isView(val);
    } else {
      result = val && val.buffer && isArrayBuffer(val.buffer);
    }
    return result;
  }
  var isString = typeOfTest("string");
  var isFunction = typeOfTest("function");
  var isNumber = typeOfTest("number");
  var isObject = (thing) => thing !== null && typeof thing === "object";
  var isBoolean = (thing) => thing === true || thing === false;
  var isPlainObject = (val) => {
    if (!isObject(val)) {
      return false;
    }
    const prototype2 = getPrototypeOf(val);
    return (prototype2 === null || prototype2 === Object.prototype || getPrototypeOf(prototype2) === null) && // Treat own Symbol.toStringTag or Symbol.iterator members as evidence the
    // value is tagged/iterable, ignoring members reachable only through shared
    // or terminal prototype boundaries. This is exactly what
    // hasOwnInPrototypeChain(val, prop) computes here: every prototype admitted
    // above (null, Object.prototype, or a terminal null-prototype template) is
    // a boundary, so the walk never inspects anything but `val`'s own members,
    // and stops before even those when `val` is itself the boundary
    // Object.prototype. Checking that inline avoids allocating the walker's
    // `seen` list twice per call on the mergeConfig / merge hot path.
    (isPrototypeBoundary(val, prototype2, true) || !hasOwnProperty(val, toStringTag) && !hasOwnProperty(val, iterator));
  };
  var isEmptyObject = (val) => {
    if (!isObject(val) || isBuffer(val)) {
      return false;
    }
    try {
      return Object.keys(val).length === 0 && Object.getPrototypeOf(val) === Object.prototype;
    } catch (e) {
      return false;
    }
  };
  var isDate = kindOfTest("Date");
  var isFile = kindOfTest("File");
  var isReactNativeBlob = (value) => {
    return !!(value && typeof value.uri !== "undefined");
  };
  var isReactNative = (formData) => formData && typeof formData.getParts !== "undefined";
  var isBlob = kindOfTest("Blob");
  var isFileList = kindOfTest("FileList");
  var isSet = kindOfTest("Set");
  var isStream = (val) => isObject(val) && isFunction(val.pipe);
  function getGlobal() {
    if (typeof globalThis !== "undefined") return globalThis;
    if (typeof self !== "undefined") return self;
    if (typeof window !== "undefined") return window;
    if (typeof global !== "undefined") return global;
    return {};
  }
  var G = getGlobal();
  var FormDataCtor = typeof G.FormData !== "undefined" ? G.FormData : void 0;
  var isFormData = (thing) => {
    if (!thing) return false;
    if (FormDataCtor && thing instanceof FormDataCtor) return true;
    const proto = getPrototypeOf(thing);
    if (!proto || proto === Object.prototype) return false;
    if (!isFunction(thing.append)) return false;
    const kind = kindOf(thing);
    return kind === "formdata" || // detect form-data instance
    kind === "object" && isFunction(thing.toString) && thing.toString() === "[object FormData]";
  };
  var isURLSearchParams = kindOfTest("URLSearchParams");
  var [isReadableStream, isRequest, isResponse, isHeaders] = [
    "ReadableStream",
    "Request",
    "Response",
    "Headers"
  ].map(kindOfTest);
  var trim = (str) => {
    return str.trim ? str.trim() : str.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
  };
  function forEach(obj, fn, { allOwnKeys = false } = {}) {
    if (obj === null || typeof obj === "undefined") {
      return;
    }
    let i;
    let l;
    if (typeof obj !== "object") {
      obj = [obj];
    }
    if (isArray(obj)) {
      for (i = 0, l = obj.length; i < l; i++) {
        fn.call(null, obj[i], i, obj);
      }
    } else {
      if (isBuffer(obj)) {
        return;
      }
      const keys = allOwnKeys ? Object.getOwnPropertyNames(obj) : Object.keys(obj);
      const len = keys.length;
      let key;
      for (i = 0; i < len; i++) {
        key = keys[i];
        fn.call(null, obj[key], key, obj);
      }
    }
  }
  function findKey(obj, key) {
    if (isBuffer(obj)) {
      return null;
    }
    key = key.toLowerCase();
    const keys = Object.keys(obj);
    let i = keys.length;
    let _key;
    while (i-- > 0) {
      _key = keys[i];
      if (key === _key.toLowerCase()) {
        return _key;
      }
    }
    return null;
  }
  var _global = (() => {
    if (typeof globalThis !== "undefined") return globalThis;
    return typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : global;
  })();
  var isContextDefined = (context) => !isUndefined(context) && context !== _global;
  function merge(...objs) {
    const { caseless, skipUndefined } = isContextDefined(this) && this || {};
    const result = {};
    const lowerCaseKeys = caseless ? /* @__PURE__ */ Object.create(null) : null;
    const assignValue = (val, key) => {
      if (key === "__proto__" || key === "constructor" || key === "prototype") {
        return;
      }
      let targetKey = key;
      if (lowerCaseKeys && typeof key === "string") {
        const lowerKey = key.toLowerCase();
        const knownKey = lowerCaseKeys[lowerKey];
        if (knownKey !== void 0 && hasOwnProperty(result, knownKey)) {
          targetKey = knownKey;
        } else {
          lowerCaseKeys[lowerKey] = key;
        }
      }
      const existing = hasOwnProperty(result, targetKey) ? result[targetKey] : void 0;
      if (isPlainObject(existing) && isPlainObject(val)) {
        result[targetKey] = merge(existing, val);
      } else if (isPlainObject(val)) {
        result[targetKey] = merge({}, val);
      } else if (isArray(val)) {
        result[targetKey] = val.slice();
      } else if (!skipUndefined || !isUndefined(val)) {
        result[targetKey] = val;
      }
    };
    for (let i = 0, l = objs.length; i < l; i++) {
      const source = objs[i];
      if (!source || isBuffer(source)) {
        continue;
      }
      forEach(source, assignValue);
      if (typeof source !== "object" || isArray(source) || !Object.getOwnPropertySymbols) {
        continue;
      }
      const symbols = Object.getOwnPropertySymbols(source);
      for (let j = 0; j < symbols.length; j++) {
        const symbol = symbols[j];
        if (propertyIsEnumerable.call(source, symbol)) {
          assignValue(source[symbol], symbol);
        }
      }
    }
    return result;
  }
  var extend = (a, b, thisArg, { allOwnKeys } = {}) => {
    forEach(
      b,
      (val, key) => {
        if (thisArg && isFunction(val)) {
          Object.defineProperty(a, key, {
            // Null-proto descriptor so a polluted Object.prototype.get cannot
            // hijack defineProperty's accessor-vs-data resolution.
            __proto__: null,
            value: bind(val, thisArg),
            writable: true,
            enumerable: true,
            configurable: true
          });
        } else {
          Object.defineProperty(a, key, {
            __proto__: null,
            value: val,
            writable: true,
            enumerable: true,
            configurable: true
          });
        }
      },
      { allOwnKeys }
    );
    return a;
  };
  var stripBOM = (content) => {
    if (content.charCodeAt(0) === 65279) {
      content = content.slice(1);
    }
    return content;
  };
  var inherits = (constructor, superConstructor, props, descriptors) => {
    constructor.prototype = Object.create(superConstructor.prototype, descriptors);
    Object.defineProperty(constructor.prototype, "constructor", {
      __proto__: null,
      value: constructor,
      writable: true,
      enumerable: false,
      configurable: true
    });
    Object.defineProperty(constructor, "super", {
      __proto__: null,
      value: superConstructor.prototype
    });
    props && Object.assign(constructor.prototype, props);
  };
  var toFlatObject = (sourceObj, destObj, filter2, propFilter) => {
    let props;
    let i;
    let prop;
    const merged = {};
    destObj = destObj || {};
    if (sourceObj == null) return destObj;
    do {
      props = Object.getOwnPropertyNames(sourceObj);
      i = props.length;
      while (i-- > 0) {
        prop = props[i];
        if ((!propFilter || propFilter(prop, sourceObj, destObj)) && !merged[prop]) {
          destObj[prop] = sourceObj[prop];
          merged[prop] = true;
        }
      }
      sourceObj = filter2 !== false && getPrototypeOf(sourceObj);
    } while (sourceObj && (!filter2 || filter2(sourceObj, destObj)) && sourceObj !== Object.prototype);
    return destObj;
  };
  var endsWith = (str, searchString, position) => {
    str = String(str);
    if (position === void 0 || position > str.length) {
      position = str.length;
    }
    position -= searchString.length;
    const lastIndex = str.indexOf(searchString, position);
    return lastIndex !== -1 && lastIndex === position;
  };
  var toArray = (thing) => {
    if (!thing) return null;
    if (isArray(thing)) return thing;
    let i = thing.length;
    if (!Number.isSafeInteger(i) || i < 0 || i > 4294967295) return null;
    const indexes = /* @__PURE__ */ new Set();
    const seen = /* @__PURE__ */ new Set();
    let source = thing;
    while (source != null && indexes.size < i) {
      if (seen.has(source)) return null;
      seen.add(source);
      const prototype2 = getPrototypeOf(source);
      if (isPrototypeBoundary(source, prototype2, source === thing)) break;
      Object.getOwnPropertyNames(source).forEach((key) => {
        const index = +key;
        if (Number.isInteger(index) && index >= 0 && index < i && String(index) === key && hasOwnProperty(source, key)) {
          indexes.add(index);
        }
      });
      source = prototype2;
    }
    if (indexes.size !== i) return null;
    const arr = new Array(i);
    while (i-- > 0) {
      arr[i] = thing[i];
    }
    return arr;
  };
  var isTypedArray = /* @__PURE__ */ ((TypedArray) => {
    return (thing) => {
      return TypedArray && thing instanceof TypedArray;
    };
  })(typeof Uint8Array !== "undefined" && getPrototypeOf(Uint8Array));
  var forEachEntry = (obj, fn) => {
    const generator = obj && obj[iterator];
    const _iterator = generator.call(obj);
    let result;
    while ((result = _iterator.next()) && !result.done) {
      const pair = result.value;
      fn.call(obj, pair[0], pair[1]);
    }
  };
  var matchAll = (regExp, str) => {
    let matches;
    const arr = [];
    while ((matches = regExp.exec(str)) !== null) {
      arr.push(matches);
    }
    return arr;
  };
  var isHTMLForm = kindOfTest("HTMLFormElement");
  var toCamelCase = (str) => {
    return str.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function replacer(m, p1, p2) {
      return p1.toUpperCase() + p2;
    });
  };
  var { propertyIsEnumerable } = Object.prototype;
  var isRegExp = kindOfTest("RegExp");
  var reduceDescriptors = (obj, reducer) => {
    const descriptors = Object.getOwnPropertyDescriptors(obj);
    const reducedDescriptors = {};
    forEach(descriptors, (descriptor, name) => {
      let ret;
      if ((ret = reducer(descriptor, name, obj)) !== false) {
        reducedDescriptors[name] = ret || descriptor;
      }
    });
    Object.defineProperties(obj, reducedDescriptors);
  };
  var freezeMethods = (obj) => {
    reduceDescriptors(obj, (descriptor, name) => {
      if (isFunction(obj) && ["arguments", "caller", "callee"].includes(name)) {
        return false;
      }
      const value = obj[name];
      if (!isFunction(value)) return;
      descriptor.enumerable = false;
      if ("writable" in descriptor) {
        descriptor.writable = false;
        return;
      }
      if (!descriptor.set) {
        descriptor.set = () => {
          throw Error("Can not rewrite read-only method '" + name + "'");
        };
      }
    });
  };
  var toObjectSet = (arrayOrString, delimiter) => {
    const obj = {};
    const define = (arr) => {
      arr.forEach((value) => {
        obj[value] = true;
      });
    };
    isArray(arrayOrString) ? define(arrayOrString) : define(String(arrayOrString).split(delimiter));
    return obj;
  };
  var noop = () => {
  };
  var toFiniteNumber = (value, defaultValue) => {
    return value != null && Number.isFinite(value = +value) ? value : defaultValue;
  };
  function isSpecCompliantForm(thing) {
    return !!(thing && isFunction(thing.append) && thing[toStringTag] === "FormData" && thing[iterator]);
  }
  var toJSONObject = (obj) => {
    const visited = /* @__PURE__ */ new WeakSet();
    const visit = (source) => {
      if (isObject(source)) {
        if (visited.has(source)) {
          return;
        }
        if (isBuffer(source)) {
          return source;
        }
        if (!("toJSON" in source)) {
          visited.add(source);
          let target;
          if (isSet(source)) {
            target = [];
            for (const value of source) {
              const reducedValue = visit(value);
              !isUndefined(reducedValue) && target.push(reducedValue);
            }
          } else {
            target = isArray(source) ? [] : {};
            forEach(source, (value, key) => {
              const reducedValue = visit(value);
              !isUndefined(reducedValue) && (target[key] = reducedValue);
            });
          }
          visited.delete(source);
          return target;
        }
      }
      return source;
    };
    return visit(obj);
  };
  var isAsyncFn = kindOfTest("AsyncFunction");
  var isThenable = (thing) => thing && (isObject(thing) || isFunction(thing)) && isFunction(thing.then) && isFunction(thing.catch);
  var _setImmediate = ((setImmediateSupported, postMessageSupported) => {
    if (setImmediateSupported) {
      return setImmediate;
    }
    return postMessageSupported ? ((token, callbacks) => {
      _global.addEventListener(
        "message",
        ({ source, data }) => {
          if (source === _global && data === token) {
            callbacks.length && callbacks.shift()();
          }
        },
        false
      );
      return (cb) => {
        callbacks.push(cb);
        _global.postMessage(token, "*");
      };
    })(`axios@${Math.random()}`, []) : (cb) => setTimeout(cb);
  })(typeof setImmediate === "function", isFunction(_global.postMessage));
  var asap = typeof queueMicrotask !== "undefined" ? queueMicrotask.bind(_global) : typeof process !== "undefined" && process.nextTick || _setImmediate;
  var isIterable = (thing) => thing != null && isFunction(thing[iterator]);
  var isSafeIterable = (thing) => thing != null && hasOwnInPrototypeChain(thing, iterator) && isIterable(thing);
  var utils_default = {
    isArray,
    isArrayBuffer,
    isBuffer,
    isFormData,
    isArrayBufferView,
    isString,
    isNumber,
    isBoolean,
    isObject,
    isPlainObject,
    isEmptyObject,
    isReadableStream,
    isRequest,
    isResponse,
    isHeaders,
    isUndefined,
    isDate,
    isFile,
    isReactNativeBlob,
    isReactNative,
    isBlob,
    isRegExp,
    isFunction,
    isStream,
    isURLSearchParams,
    isTypedArray,
    isFileList,
    forEach,
    merge,
    extend,
    trim,
    stripBOM,
    inherits,
    toFlatObject,
    kindOf,
    kindOfTest,
    endsWith,
    toArray,
    forEachEntry,
    matchAll,
    isHTMLForm,
    hasOwnProperty,
    hasOwnProp: hasOwnProperty,
    // an alias to avoid ESLint no-prototype-builtins detection
    hasOwnInPrototypeChain,
    getSafeProp,
    toSafeFlatObject,
    reduceDescriptors,
    freezeMethods,
    toObjectSet,
    toCamelCase,
    noop,
    toFiniteNumber,
    findKey,
    global: _global,
    isContextDefined,
    isSpecCompliantForm,
    toJSONObject,
    isAsyncFn,
    isThenable,
    setImmediate: _setImmediate,
    asap,
    isIterable,
    isSafeIterable
  };

  // node_modules/axios/lib/helpers/parseHeaders.js
  var ignoreDuplicateOf = utils_default.toObjectSet([
    "age",
    "authorization",
    "content-length",
    "content-type",
    "etag",
    "expires",
    "from",
    "host",
    "if-modified-since",
    "if-unmodified-since",
    "last-modified",
    "location",
    "max-forwards",
    "proxy-authorization",
    "referer",
    "retry-after",
    "user-agent"
  ]);
  var parseHeaders_default = (rawHeaders) => {
    const parsed = /* @__PURE__ */ Object.create(null);
    let key;
    let val;
    let i;
    rawHeaders && rawHeaders.split("\n").forEach(function parser(line) {
      i = line.indexOf(":");
      key = line.substring(0, i).trim().toLowerCase();
      val = line.substring(i + 1).trim();
      const hasKey = utils_default.hasOwnProp(parsed, key);
      if (!key || hasKey && utils_default.hasOwnProp(ignoreDuplicateOf, key)) {
        return;
      }
      if (key === "set-cookie") {
        if (hasKey) {
          parsed[key].push(val);
        } else {
          parsed[key] = [val];
        }
      } else {
        parsed[key] = hasKey ? parsed[key] + ", " + val : val;
      }
    });
    return parsed;
  };

  // node_modules/axios/lib/helpers/sanitizeHeaderValue.js
  function trimSPorHTAB(str) {
    let start = 0;
    let end = str.length;
    while (start < end) {
      const code = str.charCodeAt(start);
      if (code !== 9 && code !== 32) {
        break;
      }
      start += 1;
    }
    while (end > start) {
      const code = str.charCodeAt(end - 1);
      if (code !== 9 && code !== 32) {
        break;
      }
      end -= 1;
    }
    return start === 0 && end === str.length ? str : str.slice(start, end);
  }
  var INVALID_UNICODE_HEADER_VALUE_CHARS = new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+", "g");
  var INVALID_BYTE_STRING_HEADER_VALUE_CHARS = new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+", "g");
  function sanitizeValue(value, invalidChars) {
    if (utils_default.isArray(value)) {
      return value.map((item) => sanitizeValue(item, invalidChars));
    }
    return trimSPorHTAB(String(value).replace(invalidChars, ""));
  }
  var sanitizeHeaderValue = (value) => sanitizeValue(value, INVALID_UNICODE_HEADER_VALUE_CHARS);
  var sanitizeByteStringHeaderValue = (value) => sanitizeValue(value, INVALID_BYTE_STRING_HEADER_VALUE_CHARS);
  function toByteStringHeaderObject(headers) {
    const byteStringHeaders = /* @__PURE__ */ Object.create(null);
    utils_default.forEach(headers.toJSON(), (value, header) => {
      byteStringHeaders[header] = sanitizeByteStringHeaderValue(value);
    });
    return byteStringHeaders;
  }

  // node_modules/axios/lib/core/AxiosHeaders.js
  var $internals = Symbol("internals");
  function normalizeHeader(header) {
    return header && String(header).trim().toLowerCase();
  }
  function normalizeValue(value) {
    if (value === false || value == null) {
      return value;
    }
    return utils_default.isArray(value) ? value.map(normalizeValue) : sanitizeHeaderValue(String(value));
  }
  function parseTokens(str) {
    const tokens = /* @__PURE__ */ Object.create(null);
    const tokensRE = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
    let match;
    while (match = tokensRE.exec(str)) {
      tokens[match[1]] = match[2];
    }
    return tokens;
  }
  var parameterNameRE = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
  function trimOWS(value) {
    let start = 0;
    let end = value.length;
    while (start < end) {
      const code = value.charCodeAt(start);
      if (code !== 9 && code !== 32) {
        break;
      }
      start += 1;
    }
    while (end > start) {
      const code = value.charCodeAt(end - 1);
      if (code !== 9 && code !== 32) {
        break;
      }
      end -= 1;
    }
    return start === 0 && end === value.length ? value : value.slice(start, end);
  }
  function decodeQuotedString(value) {
    const last = value.length - 1;
    if (last < 1 || value.charCodeAt(0) !== 34 || value.charCodeAt(last) !== 34) {
      return value;
    }
    let decoded = "";
    for (let i = 1; i < last; i++) {
      const code = value.charCodeAt(i);
      if (code === 34) {
        return value;
      }
      if (code === 92) {
        i += 1;
        if (i >= last) {
          return value;
        }
      }
      decoded += value[i];
    }
    return decoded;
  }
  function parseParameters(value) {
    const parameters = /* @__PURE__ */ Object.create(null);
    const str = String(value);
    let start = 0;
    let quoted = false;
    let escaped = false;
    function parseParameter(end) {
      const part = trimOWS(str.slice(start, end));
      const equals = part.indexOf("=");
      if (equals < 1) {
        return;
      }
      const name = trimOWS(part.slice(0, equals));
      if (!parameterNameRE.test(name)) {
        return;
      }
      const normalizedName = name.toLowerCase();
      if (normalizedName === "__proto__" || normalizedName === "constructor" || normalizedName === "prototype") {
        return;
      }
      const parameterValue = trimOWS(part.slice(equals + 1));
      parameters[normalizedName] = decodeQuotedString(parameterValue);
    }
    for (let i = 0; i < str.length; i++) {
      const code = str.charCodeAt(i);
      if (quoted) {
        if (escaped) {
          escaped = false;
        } else if (code === 92) {
          escaped = true;
        } else if (code === 34) {
          quoted = false;
        }
      } else if (code === 34) {
        quoted = true;
      } else if (code === 44 || code === 59) {
        parseParameter(i);
        start = i + 1;
      }
    }
    parseParameter(str.length);
    return parameters;
  }
  var isValidHeaderName = (str) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(str.trim());
  var PROTO_HEADER_SLOT = "__Proto__";
  var headerSlot = (name) => name === "__proto__" ? PROTO_HEADER_SLOT : name;
  function matchHeaderValue(context, value, header, filter2, isHeaderNameFilter) {
    if (utils_default.isFunction(filter2)) {
      return filter2.call(context, value, header);
    }
    if (isHeaderNameFilter) {
      value = header;
    }
    if (!utils_default.isString(value)) return;
    if (utils_default.isString(filter2)) {
      return value.indexOf(filter2) !== -1;
    }
    if (utils_default.isRegExp(filter2)) {
      return filter2.test(value);
    }
  }
  function formatHeader(header) {
    return header.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (w, char, str) => {
      return char.toUpperCase() + str;
    });
  }
  function buildAccessors(obj, header) {
    const accessorName = utils_default.toCamelCase(" " + header);
    ["get", "set", "has"].forEach((methodName) => {
      Object.defineProperty(obj, methodName + accessorName, {
        // Null-proto descriptor so a polluted Object.prototype.get cannot turn
        // this data descriptor into an accessor descriptor on the way in.
        __proto__: null,
        value: function(arg1, arg2, arg3) {
          return this[methodName].call(this, header, arg1, arg2, arg3);
        },
        configurable: true
      });
    });
  }
  var AxiosHeaders = class {
    constructor(headers) {
      headers && this.set(headers);
    }
    set(header, valueOrRewrite, rewrite) {
      const self2 = this;
      function setHeader(_value, _header, _rewrite) {
        const lHeader = normalizeHeader(_header);
        if (!lHeader) {
          return;
        }
        const key = utils_default.findKey(self2, lHeader);
        if (!key || self2[key] === void 0 || _rewrite === true || _rewrite === void 0 && self2[key] !== false) {
          self2[headerSlot(key || _header)] = normalizeValue(_value);
        }
      }
      const setHeaders = (headers, _rewrite) => utils_default.forEach(headers, (_value, _header) => setHeader(_value, _header, _rewrite));
      if (utils_default.isPlainObject(header) || header instanceof this.constructor) {
        setHeaders(header, valueOrRewrite);
      } else if (utils_default.isString(header) && (header = header.trim()) && !isValidHeaderName(header)) {
        setHeaders(parseHeaders_default(header), valueOrRewrite);
      } else if (utils_default.isObject(header) && utils_default.isSafeIterable(header)) {
        let obj = /* @__PURE__ */ Object.create(null), dest, key;
        for (const entry of header) {
          if (!utils_default.isArray(entry)) {
            throw new TypeError("Object iterator must return a key-value pair");
          }
          key = entry[0];
          if (utils_default.hasOwnProp(obj, key)) {
            dest = obj[key];
            obj[key] = utils_default.isArray(dest) ? [...dest, entry[1]] : [dest, entry[1]];
          } else {
            obj[key] = entry[1];
          }
        }
        setHeaders(obj, valueOrRewrite);
      } else {
        header != null && setHeader(valueOrRewrite, header, rewrite);
      }
      return this;
    }
    get(header, parser) {
      header = normalizeHeader(header);
      if (header) {
        const key = utils_default.findKey(this, header);
        if (key) {
          const value = this[key];
          if (!parser) {
            return value;
          }
          if (parser === true) {
            return parseTokens(value);
          }
          if (utils_default.isFunction(parser)) {
            return parser.call(this, value, key);
          }
          if (utils_default.isRegExp(parser)) {
            return parser.exec(value);
          }
          throw new TypeError("parser must be boolean|regexp|function");
        }
      }
    }
    has(header, matcher) {
      header = normalizeHeader(header);
      if (header) {
        const key = utils_default.findKey(this, header);
        return !!(key && this[key] !== void 0 && (!matcher || matchHeaderValue(this, this[key], key, matcher)));
      }
      return false;
    }
    delete(header, matcher) {
      const self2 = this;
      let deleted = false;
      function deleteHeader(_header) {
        _header = normalizeHeader(_header);
        if (_header) {
          const key = utils_default.findKey(self2, _header);
          if (key && (!matcher || matchHeaderValue(self2, self2[key], key, matcher))) {
            delete self2[key];
            deleted = true;
          }
        }
      }
      if (utils_default.isArray(header)) {
        header.forEach(deleteHeader);
      } else {
        deleteHeader(header);
      }
      return deleted;
    }
    clear(matcher) {
      const keys = Object.keys(this);
      let i = keys.length;
      let deleted = false;
      while (i--) {
        const key = keys[i];
        if (!matcher || matchHeaderValue(this, this[key], key, matcher, true)) {
          delete this[key];
          deleted = true;
        }
      }
      return deleted;
    }
    normalize(format) {
      const self2 = this;
      const headers = /* @__PURE__ */ Object.create(null);
      utils_default.forEach(this, (value, header) => {
        const key = utils_default.findKey(headers, header);
        if (key) {
          self2[key] = normalizeValue(value);
          delete self2[header];
          return;
        }
        const normalized = headerSlot(format ? formatHeader(header) : String(header).trim());
        if (normalized !== header) {
          delete self2[header];
        }
        self2[normalized] = normalizeValue(value);
        headers[normalized] = true;
      });
      return this;
    }
    concat(...targets) {
      return this.constructor.concat(this, ...targets);
    }
    toJSON(asStrings) {
      const obj = /* @__PURE__ */ Object.create(null);
      utils_default.forEach(this, (value, header) => {
        value != null && value !== false && (obj[header] = asStrings && utils_default.isArray(value) ? value.join(", ") : value);
      });
      return obj;
    }
    [Symbol.iterator]() {
      return Object.entries(this.toJSON())[Symbol.iterator]();
    }
    toString() {
      return Object.entries(this.toJSON()).map(([header, value]) => header + ": " + value).join("\n");
    }
    getSetCookie() {
      const value = this.get("set-cookie");
      return utils_default.isArray(value) ? value : value == null || value === false ? [] : [value];
    }
    get [Symbol.toStringTag]() {
      return "AxiosHeaders";
    }
    static from(thing) {
      return thing instanceof this ? thing : new this(thing);
    }
    static parseParameters(value) {
      return parseParameters(value);
    }
    static concat(first, ...targets) {
      const computed = new this(first);
      targets.forEach((target) => computed.set(target));
      return computed;
    }
    static accessor(header) {
      const internals = this[$internals] = this[$internals] = {
        accessors: {}
      };
      const accessors = internals.accessors;
      const prototype2 = this.prototype;
      function defineAccessor(_header) {
        const lHeader = normalizeHeader(_header);
        if (!accessors[lHeader]) {
          buildAccessors(prototype2, _header);
          accessors[lHeader] = true;
        }
      }
      utils_default.isArray(header) ? header.forEach(defineAccessor) : defineAccessor(header);
      return this;
    }
  };
  AxiosHeaders.accessor([
    "Content-Type",
    "Content-Length",
    "Content-Encoding",
    "Accept",
    "Accept-Encoding",
    "User-Agent",
    "Authorization"
  ]);
  utils_default.reduceDescriptors(AxiosHeaders.prototype, ({ value }, key) => {
    let mapped = key[0].toUpperCase() + key.slice(1);
    return {
      get: () => value,
      set(headerValue) {
        this[mapped] = headerValue;
      }
    };
  });
  utils_default.freezeMethods(AxiosHeaders);
  var AxiosHeaders_default = AxiosHeaders;

  // node_modules/axios/lib/core/AxiosError.js
  var REDACTED = "[REDACTED ****]";
  function hasOwnOrPrototypeToJSON(source) {
    if (utils_default.hasOwnProp(source, "toJSON")) {
      return true;
    }
    let prototype2 = Object.getPrototypeOf(source);
    while (prototype2 && prototype2 !== Object.prototype) {
      if (utils_default.hasOwnProp(prototype2, "toJSON")) {
        return true;
      }
      prototype2 = Object.getPrototypeOf(prototype2);
    }
    return false;
  }
  function redactConfig(config, redactKeys) {
    const lowerKeys = new Set(redactKeys.map((k) => String(k).toLowerCase()));
    const seen = [];
    const visit = (source) => {
      if (source === null || typeof source !== "object") return source;
      if (utils_default.isBuffer(source)) return source;
      if (seen.indexOf(source) !== -1) return void 0;
      if (source instanceof AxiosHeaders_default) {
        source = source.toJSON();
      }
      seen.push(source);
      let result;
      if (utils_default.isArray(source)) {
        result = [];
        source.forEach((v, i) => {
          const reducedValue = visit(v);
          if (!utils_default.isUndefined(reducedValue)) {
            result[i] = reducedValue;
          }
        });
      } else {
        if (!utils_default.isPlainObject(source) && hasOwnOrPrototypeToJSON(source)) {
          seen.pop();
          return source;
        }
        result = /* @__PURE__ */ Object.create(null);
        for (const [key, value] of Object.entries(source)) {
          const reducedValue = lowerKeys.has(key.toLowerCase()) ? REDACTED : visit(value);
          if (!utils_default.isUndefined(reducedValue)) {
            result[key] = reducedValue;
          }
        }
      }
      seen.pop();
      return result;
    };
    return visit(config);
  }
  function stringifySafely(value) {
    try {
      return String(value);
    } catch (err) {
      return "";
    }
  }
  function aggregateErrorMessage(error) {
    const message = error.errors.map((entry) => {
      try {
        return entry && entry.message ? stringifySafely(entry.message) : stringifySafely(entry);
      } catch (err) {
        return "";
      }
    }).filter(Boolean).join("; ");
    return message || error.name || "AggregateError";
  }
  var CAUSED_BY_SEPARATOR = "\nCaused by: ";
  var $causeStack = Symbol("causeStack");
  function getCauseStackIndex(error, stack) {
    const causeStack = utils_default.hasOwnProp(error, $causeStack) && error[$causeStack];
    return causeStack && stack.endsWith(causeStack) ? stack.length - causeStack.length : -1;
  }
  function appendCauseStack(target, source) {
    try {
      const sourceStack = source && source.stack;
      if (typeof sourceStack !== "string" || !sourceStack) {
        return;
      }
      const targetStack = target.stack;
      if (typeof targetStack !== "string" || !targetStack) {
        return;
      }
      const causeStack = CAUSED_BY_SEPARATOR + sourceStack;
      target.stack = targetStack + causeStack;
      Object.defineProperty(target, $causeStack, { __proto__: null, value: causeStack });
    } catch (e) {
    }
  }
  var AxiosError = class _AxiosError extends Error {
    static from(error, code, config, request, response, customProps) {
      let message = error.message;
      if (!message && utils_default.isArray(error.errors) && error.errors.length) {
        message = aggregateErrorMessage(error);
      }
      const axiosError = new _AxiosError(message, code || error.code, config, request, response);
      Object.defineProperty(axiosError, "cause", {
        __proto__: null,
        value: error,
        writable: true,
        enumerable: false,
        configurable: true
      });
      axiosError.name = error.name;
      appendCauseStack(axiosError, error);
      if (error.status != null && axiosError.status == null) {
        axiosError.status = error.status;
      }
      customProps && Object.assign(axiosError, customProps);
      return axiosError;
    }
    /**
     * Create an Error with the specified message, config, error code, request and response.
     *
     * @param {string} message The error message.
     * @param {string} [code] The error code (for example, 'ECONNABORTED').
     * @param {Object} [config] The config.
     * @param {Object} [request] The request.
     * @param {Object} [response] The response.
     *
     * @returns {Error} The created error.
     */
    constructor(message, code, config, request, response) {
      super(message);
      Object.defineProperty(this, "message", {
        // Null-proto descriptor so a polluted Object.prototype.get cannot turn
        // this data descriptor into an accessor descriptor on the way in.
        __proto__: null,
        value: message,
        enumerable: true,
        writable: true,
        configurable: true
      });
      this.name = "AxiosError";
      this.isAxiosError = true;
      code && (this.code = code);
      config && (this.config = config);
      request && (this.request = request);
      if (response) {
        this.response = response;
        this.status = response.status;
      }
    }
    toJSON() {
      const config = this.config;
      const redactKeys = config && utils_default.hasOwnProp(config, "redact") ? config.redact : void 0;
      const serializedConfig = utils_default.isArray(redactKeys) && redactKeys.length > 0 ? redactConfig(config, redactKeys) : utils_default.toJSONObject(config);
      return {
        // Standard
        message: this.message,
        name: this.name,
        // Microsoft
        description: this.description,
        number: this.number,
        // Mozilla
        fileName: this.fileName,
        lineNumber: this.lineNumber,
        columnNumber: this.columnNumber,
        stack: this.stack,
        // Axios
        config: serializedConfig,
        code: this.code,
        status: this.status
      };
    }
  };
  AxiosError.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
  AxiosError.ERR_BAD_OPTION = "ERR_BAD_OPTION";
  AxiosError.ECONNABORTED = "ECONNABORTED";
  AxiosError.ETIMEDOUT = "ETIMEDOUT";
  AxiosError.ECONNREFUSED = "ECONNREFUSED";
  AxiosError.ERR_NETWORK = "ERR_NETWORK";
  AxiosError.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
  AxiosError.ERR_DEPRECATED = "ERR_DEPRECATED";
  AxiosError.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
  AxiosError.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
  AxiosError.ERR_CANCELED = "ERR_CANCELED";
  AxiosError.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
  AxiosError.ERR_INVALID_URL = "ERR_INVALID_URL";
  AxiosError.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";
  var AxiosError_default = AxiosError;

  // node_modules/axios/lib/helpers/null.js
  var null_default = null;

  // node_modules/axios/lib/helpers/toFormData.js
  var DEFAULT_FORM_DATA_MAX_DEPTH = 100;
  function isVisitable(thing) {
    return utils_default.isPlainObject(thing) || utils_default.isArray(thing);
  }
  function removeBrackets(key) {
    return utils_default.endsWith(key, "[]") ? key.slice(0, -2) : key;
  }
  function renderKey(path, key, dots) {
    if (!path) return key;
    return path.concat(key).map(function each(token, i) {
      token = removeBrackets(token);
      return !dots && i ? "[" + token + "]" : token;
    }).join(dots ? "." : "");
  }
  function isFlatArray(arr) {
    return utils_default.isArray(arr) && !arr.some(isVisitable);
  }
  var predicates = utils_default.toFlatObject(utils_default, {}, null, function filter(prop) {
    return /^is[A-Z]/.test(prop);
  });
  function toFormData(obj, formData, options) {
    if (!utils_default.isObject(obj)) {
      throw new TypeError("target must be an object");
    }
    formData = formData || new (null_default || FormData)();
    const option = (name, fallback) => {
      const value = utils_default.getSafeProp(options, name);
      return utils_default.isUndefined(value) ? fallback : value;
    };
    const metaTokens = option("metaTokens", true);
    const visitor = option("visitor") || defaultVisitor;
    const dots = option("dots", false);
    const indexes = option("indexes", false);
    const _Blob = option("Blob") || typeof Blob !== "undefined" && Blob;
    const maxDepth = option("maxDepth", DEFAULT_FORM_DATA_MAX_DEPTH);
    const useBlob = _Blob && utils_default.isSpecCompliantForm(formData);
    const stack = [];
    if (!utils_default.isFunction(visitor)) {
      throw new TypeError("visitor must be a function");
    }
    function convertValue(value) {
      if (value === null) return "";
      if (utils_default.isDate(value)) {
        return value.toISOString();
      }
      if (utils_default.isBoolean(value)) {
        return value.toString();
      }
      if (!useBlob && utils_default.isBlob(value)) {
        throw new AxiosError_default("Blob is not supported. Use a Buffer instead.");
      }
      if (utils_default.isArrayBuffer(value) || utils_default.isTypedArray(value)) {
        if (useBlob && typeof _Blob === "function") {
          return new _Blob([value]);
        }
        if (null_default && null_default.isBufferAvailable()) {
          return null_default.from(value);
        }
        throw new AxiosError_default(
          "Blob is not supported. Use a Buffer instead.",
          AxiosError_default.ERR_NOT_SUPPORT
        );
      }
      return value;
    }
    function throwIfMaxDepthExceeded(depth) {
      if (depth > maxDepth) {
        throw new AxiosError_default(
          "Object is too deeply nested (" + depth + " levels). Max depth: " + maxDepth,
          AxiosError_default.ERR_FORM_DATA_DEPTH_EXCEEDED
        );
      }
    }
    function stringifyWithDepthLimit(value, depth) {
      if (maxDepth === Infinity) {
        return JSON.stringify(value);
      }
      const ancestors = [];
      return JSON.stringify(value, function limitDepth(_key, currentValue) {
        if (!utils_default.isObject(currentValue)) {
          return currentValue;
        }
        while (ancestors.length && ancestors[ancestors.length - 1] !== this) {
          ancestors.pop();
        }
        ancestors.push(currentValue);
        throwIfMaxDepthExceeded(depth + ancestors.length - 1);
        return currentValue;
      });
    }
    function defaultVisitor(value, key, path) {
      let arr = value;
      if (utils_default.isReactNative(formData) && utils_default.isReactNativeBlob(value)) {
        formData.append(renderKey(path, key, dots), convertValue(value));
        return false;
      }
      if (value && !path && typeof value === "object") {
        if (utils_default.endsWith(key, "{}")) {
          key = metaTokens ? key : key.slice(0, -2);
          value = stringifyWithDepthLimit(value, 1);
        } else if (utils_default.isArray(value) && isFlatArray(value) || (utils_default.isFileList(value) || utils_default.endsWith(key, "[]")) && (arr = utils_default.toArray(value))) {
          key = removeBrackets(key);
          arr.forEach(function each(el, index) {
            !(utils_default.isUndefined(el) || el === null) && formData.append(
              // eslint-disable-next-line no-nested-ternary
              indexes === true ? renderKey([key], index, dots) : indexes === null ? key : key + "[]",
              convertValue(el)
            );
          });
          return false;
        }
      }
      if (isVisitable(value)) {
        return true;
      }
      formData.append(renderKey(path, key, dots), convertValue(value));
      return false;
    }
    const exposedHelpers = Object.assign(predicates, {
      defaultVisitor,
      convertValue,
      isVisitable
    });
    function build(value, path, depth = 0) {
      if (utils_default.isUndefined(value)) return;
      throwIfMaxDepthExceeded(depth);
      if (stack.indexOf(value) !== -1) {
        throw new Error("Circular reference detected in " + path.join("."));
      }
      stack.push(value);
      utils_default.forEach(value, function each(el, key) {
        const result = !(utils_default.isUndefined(el) || el === null) && visitor.call(formData, el, utils_default.isString(key) ? key.trim() : key, path, exposedHelpers);
        if (result === true) {
          build(el, path ? path.concat(key) : [key], depth + 1);
        }
      });
      stack.pop();
    }
    if (!utils_default.isObject(obj)) {
      throw new TypeError("data must be an object");
    }
    build(obj);
    return formData;
  }
  var toFormData_default = toFormData;

  // node_modules/axios/lib/helpers/AxiosURLSearchParams.js
  function encode(str) {
    const charMap = {
      "!": "%21",
      "'": "%27",
      "(": "%28",
      ")": "%29",
      "~": "%7E",
      "%20": "+"
    };
    return encodeURIComponent(str).replace(/[!'()~]|%20/g, function replacer(match) {
      return charMap[match];
    });
  }
  function AxiosURLSearchParams(params, options) {
    this._pairs = [];
    params && toFormData_default(params, this, options);
  }
  var prototype = AxiosURLSearchParams.prototype;
  prototype.append = function append(name, value) {
    this._pairs.push([name, value]);
  };
  prototype.toString = function toString2(encoder) {
    const _encode = encoder ? (value) => encoder.call(this, value, encode) : encode;
    return this._pairs.map(function each(pair) {
      return _encode(pair[0]) + "=" + _encode(pair[1]);
    }, "").join("&");
  };
  var AxiosURLSearchParams_default = AxiosURLSearchParams;

  // node_modules/axios/lib/helpers/buildURL.js
  function encode2(val) {
    return encodeURIComponent(val).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
  }
  function buildURL(url, params, options) {
    if (!params) {
      return url;
    }
    url = url || "";
    const _options = utils_default.isFunction(options) ? {
      serialize: options
    } : options;
    const _encode = utils_default.getSafeProp(_options, "encode") || encode2;
    const serializeFn = utils_default.getSafeProp(_options, "serialize");
    let serializedParams;
    if (serializeFn) {
      serializedParams = serializeFn(params, _options);
    } else {
      serializedParams = utils_default.isURLSearchParams(params) ? params.toString() : new AxiosURLSearchParams_default(params, _options).toString(_encode);
    }
    if (serializedParams) {
      const hashmarkIndex = url.indexOf("#");
      if (hashmarkIndex !== -1) {
        url = url.slice(0, hashmarkIndex);
      }
      url += (url.indexOf("?") === -1 ? "?" : "&") + serializedParams;
    }
    return url;
  }

  // node_modules/axios/lib/core/InterceptorManager.js
  var $internals2 = Symbol("internals");
  function countHandlers(handlers) {
    return handlers ? handlers.length : 0;
  }
  function trimHandlers(handlers) {
    if (!handlers) {
      return;
    }
    while (handlers.length && handlers[handlers.length - 1] === null) {
      handlers.pop();
    }
  }
  function normalizeHandlerId(id) {
    if (typeof id === "string" && id !== "" && String(Number(id)) === id) {
      return Number(id);
    }
    return id;
  }
  function syncHandlerEntries(manager, internals) {
    const handlers = manager.handlers;
    const length = countHandlers(handlers);
    if (handlers !== internals.handlersRef) {
      internals.handlersRef = handlers;
      internals.handlerEntries.clear();
    } else if (length !== internals.handlersLength) {
      if (!length) {
        internals.handlerEntries.clear();
      } else {
        internals.handlerEntries.forEach(function removeStaleEntry(entry, id) {
          if (handlers[entry.index] !== entry.handler) {
            internals.handlerEntries.delete(id);
          }
        });
      }
    }
    internals.handlersLength = length;
  }
  var InterceptorManager = class {
    constructor() {
      this.handlers = [];
      this[$internals2] = {
        handlersRef: this.handlers,
        handlersLength: this.handlers.length,
        handlerEntries: /* @__PURE__ */ new Map(),
        iterationDepth: 0,
        nextId: 0
      };
    }
    /**
     * Add a new interceptor to the stack
     *
     * @param {Function} fulfilled The function to handle `then` for a `Promise`
     * @param {Function} rejected The function to handle `reject` for a `Promise`
     * @param {Object} options The options for the interceptor, synchronous and runWhen
     *
     * @return {Number} An ID used to remove interceptor later
     */
    use(fulfilled, rejected, options) {
      const handler = {
        fulfilled,
        rejected,
        // Options from a class or template object are read as usual; a value
        // only inherited from Object.prototype is ignored.
        synchronous: options && utils_default.hasOwnInPrototypeChain(options, "synchronous") ? options.synchronous : false,
        runWhen: options && utils_default.hasOwnInPrototypeChain(options, "runWhen") ? options.runWhen : null
      };
      const internals = this[$internals2];
      if (this.handlers == null) {
        this.handlers = [];
      }
      syncHandlerEntries(this, internals);
      const id = internals.nextId++;
      this.handlers.push(handler);
      internals.handlerEntries.set(id, {
        handler,
        index: this.handlers.length - 1
      });
      internals.handlersLength = this.handlers.length;
      return id;
    }
    /**
     * Remove an interceptor from the stack
     *
     * @param {Number} id The ID that was returned by `use`
     *
     * @returns {void}
     */
    eject(id) {
      const internals = this[$internals2];
      syncHandlerEntries(this, internals);
      const handlerId = normalizeHandlerId(id);
      const entry = internals.handlerEntries.get(handlerId);
      if (entry) {
        internals.handlerEntries.delete(handlerId);
        if (this.handlers[entry.index] !== entry.handler) {
          return;
        }
        this.handlers[entry.index] = null;
        if (!internals.iterationDepth) {
          trimHandlers(this.handlers);
          internals.handlersLength = this.handlers.length;
        }
      }
    }
    /**
     * Clear all interceptors from the stack
     *
     * @returns {void}
     */
    clear() {
      if (this.handlers) {
        this.handlers = [];
        syncHandlerEntries(this, this[$internals2]);
      }
    }
    /**
     * Iterate over all the registered interceptors
     *
     * This method is particularly useful for skipping over any
     * interceptors that may have become `null` calling `eject`.
     *
     * @param {Function} fn The function to call for each interceptor
     *
     * @returns {void}
     */
    forEach(fn) {
      const internals = this[$internals2];
      syncHandlerEntries(this, internals);
      internals.iterationDepth++;
      try {
        utils_default.forEach(this.handlers, function forEachHandler(h) {
          if (h !== null) {
            fn(h);
          }
        });
      } finally {
        if (!--internals.iterationDepth) {
          syncHandlerEntries(this, internals);
          trimHandlers(this.handlers);
          internals.handlersLength = countHandlers(this.handlers);
        }
      }
    }
  };
  var InterceptorManager_default = InterceptorManager;

  // node_modules/axios/lib/defaults/transitional.js
  var transitional_default = {
    silentJSONParsing: true,
    forcedJSONParsing: true,
    clarifyTimeoutError: false,
    legacyInterceptorReqResOrdering: true,
    advertiseZstdAcceptEncoding: false,
    validateStatusUndefinedResolves: true,
    encodeBasicAuthUsername: false
  };

  // node_modules/axios/lib/platform/browser/classes/URLSearchParams.js
  var URLSearchParams_default = typeof URLSearchParams !== "undefined" ? URLSearchParams : AxiosURLSearchParams_default;

  // node_modules/axios/lib/platform/browser/classes/FormData.js
  var FormData_default = typeof FormData !== "undefined" ? FormData : null;

  // node_modules/axios/lib/platform/browser/classes/Blob.js
  var Blob_default = typeof Blob !== "undefined" ? Blob : null;

  // node_modules/axios/lib/platform/browser/index.js
  var browser_default = {
    isBrowser: true,
    classes: {
      URLSearchParams: URLSearchParams_default,
      FormData: FormData_default,
      Blob: Blob_default
    },
    protocols: ["http", "https", "file", "blob", "url", "data"]
  };

  // node_modules/axios/lib/platform/common/utils.js
  var utils_exports = {};
  __export(utils_exports, {
    hasBrowserEnv: () => hasBrowserEnv,
    hasStandardBrowserEnv: () => hasStandardBrowserEnv,
    hasStandardBrowserWebWorkerEnv: () => hasStandardBrowserWebWorkerEnv,
    navigator: () => _navigator,
    origin: () => origin
  });
  var hasBrowserEnv = typeof window !== "undefined" && typeof document !== "undefined";
  var _navigator = typeof navigator === "object" && navigator || void 0;
  var hasStandardBrowserEnv = hasBrowserEnv && (!_navigator || ["ReactNative", "NativeScript", "NS"].indexOf(_navigator.product) < 0);
  var hasStandardBrowserWebWorkerEnv = (() => {
    return typeof WorkerGlobalScope !== "undefined" && // eslint-disable-next-line no-undef
    self instanceof WorkerGlobalScope && typeof self.importScripts === "function";
  })();
  var origin = hasBrowserEnv && window.location.href || "http://localhost";

  // node_modules/axios/lib/platform/index.js
  var platform_default = {
    ...utils_exports,
    ...browser_default
  };

  // node_modules/axios/lib/helpers/toURLEncodedForm.js
  function toURLEncodedForm(data, options) {
    return toFormData_default(data, new platform_default.classes.URLSearchParams(), {
      visitor: function(value, key, path, helpers) {
        if (platform_default.isNode && utils_default.isBuffer(value)) {
          this.append(key, value.toString("base64"));
          return false;
        }
        return helpers.defaultVisitor.apply(this, arguments);
      },
      ...options
    });
  }

  // node_modules/axios/lib/helpers/formDataToJSON.js
  var MAX_DEPTH = DEFAULT_FORM_DATA_MAX_DEPTH;
  function throwIfDepthExceeded(index) {
    if (index > MAX_DEPTH) {
      throw new AxiosError_default(
        "FormData field is too deeply nested (" + index + " levels). Max depth: " + MAX_DEPTH,
        AxiosError_default.ERR_FORM_DATA_DEPTH_EXCEEDED
      );
    }
  }
  function parsePropPath(name) {
    const path = [];
    const pattern = /[^.[\]]+|\[([^.[\]]*)]/g;
    let match;
    while ((match = pattern.exec(name)) !== null) {
      throwIfDepthExceeded(path.length);
      path.push(match[0] === "[]" ? "" : match[1] || match[0]);
    }
    return path;
  }
  function arrayToObject(arr) {
    const obj = {};
    const keys = Object.keys(arr);
    let i;
    const len = keys.length;
    let key;
    for (i = 0; i < len; i++) {
      key = keys[i];
      obj[key] = arr[key];
    }
    return obj;
  }
  function normalizeArray(value) {
    if (!utils_default.isArray(value)) return value;
    const keys = Object.keys(value);
    return keys.length !== value.length || keys.some((key, index) => key !== String(index)) ? arrayToObject(value) : value;
  }
  function normalizeArrays(obj) {
    const pending = [obj];
    while (pending.length) {
      const target = pending.pop();
      Object.keys(target).forEach((key) => {
        const value = target[key] = normalizeArray(target[key]);
        if (utils_default.isArray(value) || utils_default.isPlainObject(value)) {
          pending.push(value);
        }
      });
    }
    return obj;
  }
  function formDataToJSON(formData) {
    function buildPath(path, value, target, index) {
      throwIfDepthExceeded(index);
      let name = path[index++];
      if (name === "__proto__") return true;
      const isNumericKey = Number.isFinite(+name);
      const isLast = index >= path.length;
      name = !name && utils_default.isArray(target) ? target.length : name;
      if (isLast) {
        if (utils_default.hasOwnProp(target, name)) {
          target[name] = normalizeArray(target[name]);
          target[name] = utils_default.isArray(target[name]) ? target[name].concat(value) : [target[name], value];
        } else {
          target[name] = value;
        }
        return !isNumericKey;
      }
      if (!utils_default.hasOwnProp(target, name) || !utils_default.isObject(target[name])) {
        target[name] = [];
      }
      const result = buildPath(path, value, target[name], index);
      if (result && utils_default.isArray(target[name])) {
        target[name] = arrayToObject(target[name]);
      }
      return !isNumericKey;
    }
    if (utils_default.isFormData(formData) && utils_default.isFunction(formData.entries)) {
      const obj = {};
      utils_default.forEachEntry(formData, (name, value) => {
        buildPath(parsePropPath(name), value, obj, 0);
      });
      return normalizeArrays(obj);
    }
    return null;
  }
  var formDataToJSON_default = formDataToJSON;

  // node_modules/axios/lib/core/methodList.js
  var methodList = Object.freeze([
    "get",
    "delete",
    "head",
    "options",
    "post",
    "put",
    "patch",
    "purge",
    "link",
    "unlink",
    "query"
  ]);
  var methodList_default = methodList;

  // node_modules/axios/lib/defaults/index.js
  var own = (obj, key) => obj != null && utils_default.hasOwnProp(obj, key) ? obj[key] : void 0;
  function stringifySafely2(rawValue, parser, encoder) {
    if (utils_default.isString(rawValue)) {
      try {
        (parser || JSON.parse)(rawValue);
        return utils_default.trim(rawValue);
      } catch (e) {
        if (e.name !== "SyntaxError") {
          throw e;
        }
      }
    }
    return (encoder || JSON.stringify)(rawValue);
  }
  var defaults = {
    transitional: transitional_default,
    adapter: ["xhr", "http", "fetch"],
    transformRequest: [
      function transformRequest(data, headers) {
        const contentType = headers.getContentType() || "";
        const hasJSONContentType = contentType.indexOf("application/json") > -1;
        const isObjectPayload = utils_default.isObject(data);
        if (isObjectPayload && utils_default.isHTMLForm(data)) {
          data = new FormData(data);
        }
        const isFormData2 = utils_default.isFormData(data);
        if (isFormData2) {
          return hasJSONContentType ? JSON.stringify(formDataToJSON_default(data)) : data;
        }
        if (utils_default.isArrayBuffer(data) || utils_default.isBuffer(data) || utils_default.isStream(data) || utils_default.isFile(data) || utils_default.isBlob(data) || utils_default.isReadableStream(data)) {
          return data;
        }
        if (utils_default.isArrayBufferView(data)) {
          return data.buffer;
        }
        if (utils_default.isURLSearchParams(data)) {
          headers.setContentType("application/x-www-form-urlencoded;charset=utf-8", false);
          return data.toString();
        }
        let isFileList2;
        if (isObjectPayload) {
          const formSerializer = own(this, "formSerializer");
          if (contentType.indexOf("application/x-www-form-urlencoded") > -1) {
            return toURLEncodedForm(data, formSerializer).toString();
          }
          if ((isFileList2 = utils_default.isFileList(data)) || contentType.indexOf("multipart/form-data") > -1) {
            const env = own(this, "env");
            const _FormData = env && env.FormData;
            return toFormData_default(
              isFileList2 ? { "files[]": data } : data,
              _FormData && new _FormData(),
              formSerializer
            );
          }
        }
        if (isObjectPayload || hasJSONContentType) {
          headers.setContentType("application/json", false);
          return stringifySafely2(data);
        }
        return data;
      }
    ],
    transformResponse: [
      function transformResponse(data) {
        const transitional2 = own(this, "transitional") || defaults.transitional;
        const forcedJSONParsing = transitional2 && transitional2.forcedJSONParsing;
        const responseType = own(this, "responseType");
        const JSONRequested = responseType === "json";
        if (utils_default.isResponse(data) || utils_default.isReadableStream(data)) {
          return data;
        }
        if (data && utils_default.isString(data) && (forcedJSONParsing && !responseType || JSONRequested)) {
          const silentJSONParsing = transitional2 && transitional2.silentJSONParsing;
          const strictJSONParsing = !silentJSONParsing && JSONRequested;
          try {
            return JSON.parse(data, own(this, "parseReviver"));
          } catch (e) {
            if (strictJSONParsing) {
              if (e.name === "SyntaxError") {
                throw AxiosError_default.from(e, AxiosError_default.ERR_BAD_RESPONSE, this, null, own(this, "response"));
              }
              throw e;
            }
          }
        }
        return data;
      }
    ],
    /**
     * A timeout in milliseconds to abort a request. If set to 0 (default) a
     * timeout is not created.
     */
    timeout: 0,
    xsrfCookieName: "XSRF-TOKEN",
    xsrfHeaderName: "X-XSRF-TOKEN",
    maxContentLength: -1,
    maxBodyLength: -1,
    env: {
      FormData: platform_default.classes.FormData,
      Blob: platform_default.classes.Blob
    },
    validateStatus: function validateStatus(status) {
      return status >= 200 && status < 300;
    },
    headers: {
      common: {
        Accept: "application/json, text/plain, */*",
        "Content-Type": void 0
      }
    }
  };
  utils_default.forEach(methodList_default, (method) => {
    defaults.headers[method] = {};
  });
  var defaults_default = defaults;

  // node_modules/axios/lib/core/transformData.js
  function transformData(fns, response) {
    const config = this || defaults_default;
    const context = response || config;
    const headers = AxiosHeaders_default.from(context.headers);
    let data = context.data;
    utils_default.forEach(fns, function transform(fn) {
      data = fn.call(config, data, headers.normalize(), response ? response.status : void 0);
    });
    headers.normalize();
    return data;
  }

  // node_modules/axios/lib/cancel/isCancel.js
  function isCancel(value) {
    return !!(value && value.__CANCEL__);
  }

  // node_modules/axios/lib/cancel/CanceledError.js
  var CanceledError = class extends AxiosError_default {
    /**
     * A `CanceledError` is an object that is thrown when an operation is canceled.
     *
     * @param {string=} message The message.
     * @param {Object=} config The config.
     * @param {Object=} request The request.
     *
     * @returns {CanceledError} The created error.
     */
    constructor(message, config, request) {
      super(message == null ? "canceled" : message, AxiosError_default.ERR_CANCELED, config, request);
      this.name = "CanceledError";
      this.__CANCEL__ = true;
    }
  };
  var CanceledError_default = CanceledError;

  // node_modules/axios/lib/core/settle.js
  function settle(resolve, reject, response) {
    const validateStatus2 = response.config.validateStatus;
    if (!response.status || !validateStatus2 || validateStatus2(response.status)) {
      resolve(response);
    } else {
      reject(new AxiosError_default(
        "Request failed with status code " + response.status,
        response.status >= 400 && response.status < 500 ? AxiosError_default.ERR_BAD_REQUEST : AxiosError_default.ERR_BAD_RESPONSE,
        response.config,
        response.request,
        response
      ));
    }
  }

  // node_modules/axios/lib/helpers/normalizeURLForProtocolCheck.js
  var urlParserControlCharacters = /[\t\n\r]/g;
  function normalizeURLForProtocolCheck(url) {
    if (typeof url !== "string") {
      return url;
    }
    let start = 0;
    while (start < url.length && url.charCodeAt(start) <= 32) {
      start++;
    }
    return url.slice(start).replace(urlParserControlCharacters, "");
  }

  // node_modules/axios/lib/helpers/parseProtocol.js
  function parseProtocol(url) {
    const match = /^([-+\w]{1,25}):(?:\/\/)?/.exec(url);
    return match && match[1].toLowerCase() || "";
  }

  // node_modules/axios/lib/helpers/cookies.js
  var decodeCookieValue = (value) => {
    try {
      return decodeURIComponent(value);
    } catch (e) {
      return value;
    }
  };
  var cookies_default = platform_default.hasStandardBrowserEnv ? (
    // Standard browser envs support document.cookie
    {
      write(name, value, expires, path, domain, secure, sameSite) {
        if (typeof document === "undefined") return;
        const cookie = [`${name}=${encodeURIComponent(value)}`];
        if (utils_default.isNumber(expires)) {
          cookie.push(`expires=${new Date(expires).toUTCString()}`);
        }
        if (utils_default.isString(path)) {
          cookie.push(`path=${path}`);
        }
        if (utils_default.isString(domain)) {
          cookie.push(`domain=${domain}`);
        }
        if (secure === true) {
          cookie.push("secure");
        }
        if (utils_default.isString(sameSite)) {
          cookie.push(`SameSite=${sameSite}`);
        }
        document.cookie = cookie.join("; ");
      },
      read(name) {
        if (typeof document === "undefined") return null;
        const cookieString = document.cookie;
        if (!cookieString) return null;
        const cookies = cookieString.split(";");
        for (let i = 0; i < cookies.length; i++) {
          const cookie = cookies[i].replace(/^\s+/, "");
          const eq = cookie.indexOf("=");
          if (eq !== -1 && cookie.slice(0, eq) === name) {
            return decodeCookieValue(cookie.slice(eq + 1));
          }
        }
        return null;
      },
      async readAsync(name) {
        try {
          const store = typeof window !== "undefined" && window.cookieStore;
          if (store && utils_default.isFunction(store.get)) {
            const cookie = await store.get(name);
            return cookie ? decodeCookieValue(cookie.value) : null;
          }
        } catch (e) {
        }
        return this.read(name);
      },
      remove(name) {
        this.write(name, "", Date.now() - 864e5, "/");
      }
    }
  ) : (
    // Non-standard browser env (web workers, react-native) lack needed support.
    {
      write() {
      },
      read() {
        return null;
      },
      async readAsync() {
        return null;
      },
      remove() {
      }
    }
  );

  // node_modules/axios/lib/helpers/speedometer.js
  function speedometer(samplesCount, min) {
    samplesCount = samplesCount || 10;
    const bytes = new Array(samplesCount);
    const timestamps = new Array(samplesCount);
    let head = 0;
    let tail = 0;
    let firstSampleTS;
    min = min !== void 0 ? min : 1e3;
    return function push(chunkLength) {
      const now = Date.now();
      const startedAt = timestamps[tail];
      if (!firstSampleTS) {
        firstSampleTS = now;
      }
      bytes[head] = chunkLength;
      timestamps[head] = now;
      let i = tail;
      let bytesCount = 0;
      while (i !== head) {
        bytesCount += bytes[i++];
        i = i % samplesCount;
      }
      head = (head + 1) % samplesCount;
      if (head === tail) {
        tail = (tail + 1) % samplesCount;
      }
      if (now - firstSampleTS < min) {
        return;
      }
      const passed = startedAt && now - startedAt;
      return passed ? Math.round(bytesCount * 1e3 / passed) : void 0;
    };
  }
  var speedometer_default = speedometer;

  // node_modules/axios/lib/helpers/throttle.js
  function throttle(fn, freq) {
    let timestamp = 0;
    let threshold = 1e3 / freq;
    let lastArgs;
    let timer;
    const invoke = (args, now = Date.now()) => {
      timestamp = now;
      lastArgs = null;
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      fn(...args);
    };
    const throttled = (...args) => {
      const now = Date.now();
      const passed = now - timestamp;
      if (passed >= threshold) {
        invoke(args, now);
      } else {
        lastArgs = args;
        if (!timer) {
          timer = setTimeout(() => {
            timer = null;
            invoke(lastArgs);
          }, threshold - passed);
        }
      }
    };
    const flush = () => lastArgs && invoke(lastArgs);
    const flushWith = (...args) => invoke(args);
    return [throttled, flush, flushWith];
  }
  var throttle_default = throttle;

  // node_modules/axios/lib/helpers/progressEventReducer.js
  var progressEventReducer = (listener, isDownloadStream, freq = 3) => {
    let bytesNotified = 0;
    const _speedometer = speedometer_default(50, 250);
    return throttle_default((e) => {
      if (!e || !utils_default.isNumber(e.loaded)) {
        return;
      }
      const rawLoaded = e.loaded;
      const total = e.lengthComputable ? e.total : void 0;
      const loaded = Math.max(0, total != null ? Math.min(rawLoaded, total) : rawLoaded);
      const progressBytes = Math.max(0, loaded - bytesNotified);
      const rate = _speedometer(progressBytes);
      bytesNotified = Math.max(bytesNotified, loaded);
      const data = {
        loaded,
        total,
        progress: total ? loaded / total : void 0,
        bytes: progressBytes,
        rate: rate ? rate : void 0,
        estimated: rate && total ? (total - loaded) / rate : void 0,
        event: e,
        lengthComputable: total != null,
        [isDownloadStream ? "download" : "upload"]: true
      };
      listener(data);
    }, freq);
  };
  var progressEventDecorator = (total, throttled) => {
    const lengthComputable = total != null;
    return [
      (loaded) => throttled[0]({
        lengthComputable,
        total,
        loaded
      }),
      throttled[1]
    ];
  };
  var asyncDecorator = (fn, scheduler = utils_default.asap) => (...args) => scheduler(() => fn(...args));

  // node_modules/axios/lib/helpers/isURLSameOrigin.js
  var isURLSameOrigin_default = platform_default.hasStandardBrowserEnv ? /* @__PURE__ */ ((origin2) => (url) => {
    url = new URL(url, document.baseURI || platform_default.origin);
    return origin2.protocol === url.protocol && origin2.host === url.host && origin2.port === url.port;
  })(new URL(platform_default.origin)) : () => true;

  // node_modules/axios/lib/helpers/isAbsoluteURL.js
  function isAbsoluteURL(url) {
    if (typeof url !== "string") {
      return false;
    }
    return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(url);
  }

  // node_modules/axios/lib/helpers/combineURLs.js
  function combineURLs(baseURL, relativeURL) {
    if (!relativeURL) {
      return baseURL;
    }
    let end = baseURL.length;
    while (end > 0 && baseURL.charCodeAt(end - 1) === 47) {
      end--;
    }
    if (end === 0) {
      return "/" + relativeURL.replace(/^[/\\\t\n\r]+/, "");
    }
    return baseURL.slice(0, end) + "/" + relativeURL.replace(/^\/+/, "");
  }

  // node_modules/axios/lib/core/buildFullPath.js
  var malformedHttpProtocol = /^https?:(?!\/\/)/i;
  function redactFragment(fragment) {
    if (!fragment) {
      return fragment;
    }
    return fragment.replace(/(^|&)([^=&]*=)?[^&]+/g, (match, separator, parameterName = "") => {
      return `${separator}${parameterName}${REDACTED}`;
    });
  }
  function redactSensitiveURLParts(url) {
    const redactedURL = url.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${REDACTED}@`);
    const fragmentIndex = redactedURL.indexOf("#");
    const urlWithoutFragment = fragmentIndex === -1 ? redactedURL : redactedURL.slice(0, fragmentIndex);
    const redactedURLWithoutFragment = urlWithoutFragment.replace(
      /([?&][^=&#]*=)[^&#]*/g,
      `$1${REDACTED}`
    );
    if (fragmentIndex === -1) {
      return redactedURLWithoutFragment;
    }
    return `${redactedURLWithoutFragment}#${redactFragment(redactedURL.slice(fragmentIndex + 1))}`;
  }
  function assertValidHttpProtocolURL(url, config) {
    if (typeof url === "string") {
      const normalizedURL = normalizeURLForProtocolCheck(url);
      if (malformedHttpProtocol.test(normalizedURL)) {
        throw new AxiosError_default(
          `Invalid URL ${JSON.stringify(redactSensitiveURLParts(normalizedURL))}: missing "//" after protocol`,
          AxiosError_default.ERR_INVALID_URL,
          config
        );
      }
    }
  }
  function buildFullPath(baseURL, requestedURL, allowAbsoluteUrls, config) {
    assertValidHttpProtocolURL(requestedURL, config);
    let isRelativeUrl = !isAbsoluteURL(requestedURL);
    if (baseURL && (isRelativeUrl || allowAbsoluteUrls === false)) {
      assertValidHttpProtocolURL(baseURL, config);
      return combineURLs(baseURL, requestedURL);
    }
    return requestedURL;
  }

  // node_modules/axios/lib/core/assertParamsAcyclic.js
  function assertParamsAcyclic(params) {
    const pending = [{ value: params }];
    const active = /* @__PURE__ */ new WeakSet();
    const visited = /* @__PURE__ */ new WeakSet();
    while (pending.length) {
      const { value, done } = pending.pop();
      if (!utils_default.isPlainObject(value) && !utils_default.isArray(value)) continue;
      if (done) {
        active.delete(value);
        continue;
      }
      if (active.has(value)) {
        throw new AxiosError_default(
          "Circular reference detected in params",
          AxiosError_default.ERR_BAD_OPTION_VALUE
        );
      }
      if (visited.has(value)) continue;
      visited.add(value);
      active.add(value);
      pending.push({ value, done: true });
      const keys = Object.keys(value);
      if (Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor) {
        Object.getOwnPropertySymbols(value).forEach((key) => {
          const descriptor = Object.getOwnPropertyDescriptor(value, key);
          if (descriptor && descriptor.enumerable) keys.push(key);
        });
      }
      keys.forEach((key) => {
        if (key === "__proto__" || key === "constructor" || key === "prototype") {
          const descriptor = Object.getOwnPropertyDescriptor(value, key);
          if (descriptor && utils_default.hasOwnProp(descriptor, "value")) {
            pending.push({ value: descriptor.value });
          }
        } else {
          pending.push({ value: value[key] });
        }
      });
    }
  }

  // node_modules/axios/lib/core/mergeConfig.js
  var headersToObject = (thing) => thing instanceof AxiosHeaders_default ? { ...thing } : thing;
  var ownEnumerableKeys = (thing) => {
    if (Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor) {
      return Object.keys(thing).concat(
        Object.getOwnPropertySymbols(thing).filter((symbol) => {
          const descriptor = Object.getOwnPropertyDescriptor(thing, symbol);
          return descriptor && descriptor.enumerable;
        })
      );
    }
    return Object.keys(thing);
  };
  function mergeParams(a, b) {
    const pending = [];
    const copies = /* @__PURE__ */ new WeakMap();
    const empty = {};
    function copy(target, source) {
      if (!utils_default.isPlainObject(source)) {
        return utils_default.isArray(source) ? source.slice() : source;
      }
      const base = utils_default.isPlainObject(target) ? target : empty;
      let bases = copies.get(source);
      if (!bases) {
        bases = /* @__PURE__ */ new WeakMap();
        copies.set(source, bases);
      }
      if (bases.has(base)) return bases.get(base);
      const result2 = {};
      bases.set(base, result2);
      pending.push({ base, source, result: result2 });
      return result2;
    }
    const result = utils_default.isUndefined(b) ? copy(void 0, a) : copy(a, b);
    while (pending.length) {
      const { base, source, result: target } = pending.pop();
      const baseKeys = new Set(ownEnumerableKeys(base));
      const sourceKeys = new Set(ownEnumerableKeys(source));
      const keys = /* @__PURE__ */ new Set([...baseKeys, ...sourceKeys]);
      keys.forEach((key) => {
        if (key === "__proto__" || key === "constructor" || key === "prototype") return;
        const hasSource = sourceKeys.has(key);
        const value = hasSource ? source[key] : void 0;
        const previous = (!hasSource || utils_default.isPlainObject(value)) && baseKeys.has(key) ? base[key] : void 0;
        target[key] = hasSource ? copy(previous, value) : copy(void 0, previous);
      });
    }
    assertParamsAcyclic(result);
    return result;
  }
  function getMergedValue(target, source, prop, caseless) {
    if (utils_default.isPlainObject(target) && utils_default.isPlainObject(source)) {
      return utils_default.merge.call({ caseless }, target, source);
    } else if (utils_default.isPlainObject(source)) {
      return utils_default.merge({}, source);
    } else if (utils_default.isArray(source)) {
      return source.slice();
    }
    return source;
  }
  function mergeDeepProperties(a, b, prop, caseless) {
    if (!utils_default.isUndefined(b)) {
      return getMergedValue(a, b, prop, caseless);
    } else if (!utils_default.isUndefined(a)) {
      return getMergedValue(void 0, a, prop, caseless);
    }
  }
  function valueFromConfig2(a, b) {
    if (!utils_default.isUndefined(b)) {
      return getMergedValue(void 0, b);
    }
  }
  function defaultToConfig2(a, b) {
    if (!utils_default.isUndefined(b)) {
      return getMergedValue(void 0, b);
    } else if (!utils_default.isUndefined(a)) {
      return getMergedValue(void 0, a);
    }
  }
  function getMergedTransitionalOption(config1, config2, prop) {
    const transitional2 = utils_default.hasOwnProp(config2, "transitional") ? config2.transitional : void 0;
    if (!utils_default.isUndefined(transitional2)) {
      if (utils_default.isPlainObject(transitional2)) {
        if (utils_default.hasOwnProp(transitional2, prop)) {
          return transitional2[prop];
        }
      } else {
        return void 0;
      }
    }
    const transitional1 = utils_default.hasOwnProp(config1, "transitional") ? config1.transitional : void 0;
    if (utils_default.isPlainObject(transitional1) && utils_default.hasOwnProp(transitional1, prop)) {
      return transitional1[prop];
    }
    return void 0;
  }
  function mergeDirectKeys(a, b, prop, config1, config2) {
    if (utils_default.hasOwnProp(config2, prop)) {
      return getMergedValue(a, b);
    } else if (utils_default.hasOwnProp(config1, prop)) {
      return getMergedValue(void 0, a);
    }
  }
  function mergeHeaders(a, b, prop) {
    return mergeDeepProperties(headersToObject(a), headersToObject(b), prop, true);
  }
  var hasOwnPropertyDescriptor = Object.freeze({
    __proto__: null,
    value: Object.prototype.hasOwnProperty,
    enumerable: false,
    writable: true,
    configurable: true
  });
  var mergeMap = {
    url: valueFromConfig2,
    method: valueFromConfig2,
    data: valueFromConfig2,
    baseURL: defaultToConfig2,
    transformRequest: defaultToConfig2,
    transformResponse: defaultToConfig2,
    params: mergeParams,
    paramsSerializer: defaultToConfig2,
    timeout: defaultToConfig2,
    timeoutErrorMessage: defaultToConfig2,
    withCredentials: defaultToConfig2,
    withXSRFToken: defaultToConfig2,
    adapter: defaultToConfig2,
    responseType: defaultToConfig2,
    xsrfCookieName: defaultToConfig2,
    xsrfHeaderName: defaultToConfig2,
    onUploadProgress: defaultToConfig2,
    onDownloadProgress: defaultToConfig2,
    decompress: defaultToConfig2,
    maxContentLength: defaultToConfig2,
    maxBodyLength: defaultToConfig2,
    beforeRedirect: defaultToConfig2,
    transport: defaultToConfig2,
    httpAgent: defaultToConfig2,
    httpsAgent: defaultToConfig2,
    cancelToken: defaultToConfig2,
    socketPath: defaultToConfig2,
    allowedSocketPaths: defaultToConfig2,
    responseEncoding: defaultToConfig2,
    validateStatus: mergeDirectKeys,
    headers: mergeHeaders
  };
  function mergeConfig(config1, config2) {
    config1 = config1 || {};
    config2 = config2 || {};
    const config = /* @__PURE__ */ Object.create(null);
    Object.defineProperty(config, "hasOwnProperty", hasOwnPropertyDescriptor);
    const keys = ownEnumerableKeys({ ...config1, ...config2 });
    for (let i = 0, len = keys.length; i < len; i++) {
      const prop = keys[i];
      if (prop === "__proto__" || prop === "constructor" || prop === "prototype") continue;
      const merge2 = utils_default.hasOwnProp(mergeMap, prop) ? mergeMap[prop] : mergeDeepProperties;
      const a = utils_default.hasOwnProp(config1, prop) ? config1[prop] : void 0;
      const b = utils_default.hasOwnProp(config2, prop) ? config2[prop] : void 0;
      const configValue = merge2 === mergeDirectKeys ? merge2(a, b, prop, config1, config2) : merge2(a, b, prop);
      utils_default.isUndefined(configValue) && merge2 !== mergeDirectKeys || (config[prop] = configValue);
    }
    if (utils_default.hasOwnProp(config2, "validateStatus") && utils_default.isUndefined(config2.validateStatus) && getMergedTransitionalOption(config1, config2, "validateStatusUndefinedResolves") === false) {
      if (utils_default.hasOwnProp(config1, "validateStatus")) {
        config.validateStatus = getMergedValue(void 0, config1.validateStatus);
      } else {
        delete config.validateStatus;
      }
    }
    return config;
  }

  // node_modules/axios/lib/core/setFormDataHeaders.js
  var FORM_DATA_CONTENT_HEADERS = ["content-type", "content-length"];
  function setFormDataHeaders(headers, formHeaders, policy) {
    if (policy !== "content-only") {
      headers.set(formHeaders);
      return;
    }
    Object.entries(formHeaders || {}).forEach(([key, val]) => {
      if (FORM_DATA_CONTENT_HEADERS.includes(key.toLowerCase())) {
        headers.set(key, val);
      }
    });
  }

  // node_modules/axios/lib/helpers/resolveConfig.js
  var encodeUTF8 = (str) => encodeURIComponent(str).replace(
    /%([0-9A-F]{2})/gi,
    (_, hex) => String.fromCharCode(parseInt(hex, 16))
  );
  var readCookie = (name) => cookies_default.read(name);
  function resolveConfig(config, readXsrfCookie = readCookie) {
    const newConfig = mergeConfig({}, config);
    const own2 = (key) => utils_default.hasOwnProp(newConfig, key) ? newConfig[key] : void 0;
    const data = own2("data");
    let withXSRFToken = own2("withXSRFToken");
    const xsrfHeaderName = own2("xsrfHeaderName");
    const xsrfCookieName = own2("xsrfCookieName");
    let headers = own2("headers");
    const auth = own2("auth");
    const baseURL = own2("baseURL");
    const allowAbsoluteUrls = own2("allowAbsoluteUrls");
    const url = own2("url");
    newConfig.headers = headers = AxiosHeaders_default.from(headers);
    newConfig.url = buildURL(
      buildFullPath(baseURL, url, allowAbsoluteUrls, newConfig),
      own2("params"),
      own2("paramsSerializer")
    );
    if (auth) {
      const username = utils_default.getSafeProp(auth, "username") || "";
      const password = utils_default.getSafeProp(auth, "password") || "";
      const transitional2 = own2("transitional");
      const encodeUsername = transitional2 && utils_default.hasOwnProp(transitional2, "encodeBasicAuthUsername") && transitional2.encodeBasicAuthUsername === true;
      try {
        headers.set(
          "Authorization",
          // Preserve legacy username bytes unless the caller opts in to UTF-8.
          "Basic " + btoa(
            (encodeUsername ? encodeUTF8(username) : username) + ":" + (password ? encodeUTF8(password) : "")
          )
        );
      } catch (e) {
        throw AxiosError_default.from(e, AxiosError_default.ERR_BAD_OPTION_VALUE, config);
      }
    }
    if (utils_default.isFormData(data)) {
      const getHeaders = utils_default.getSafeProp(data, "getHeaders");
      if (platform_default.hasStandardBrowserEnv || platform_default.hasStandardBrowserWebWorkerEnv || utils_default.isReactNative(data)) {
        headers.setContentType(void 0);
      } else if (utils_default.isFunction(getHeaders)) {
        setFormDataHeaders(headers, getHeaders.call(data), own2("formDataHeaderPolicy"));
      }
    }
    if (platform_default.hasStandardBrowserEnv) {
      if (utils_default.isFunction(withXSRFToken)) {
        withXSRFToken = withXSRFToken(newConfig);
      }
      const shouldSendXSRF = withXSRFToken === true || withXSRFToken == null && isURLSameOrigin_default(newConfig.url);
      if (shouldSendXSRF) {
        const xsrfValue = xsrfHeaderName && xsrfCookieName && readXsrfCookie(xsrfCookieName);
        if (xsrfValue) {
          headers.set(xsrfHeaderName, xsrfValue);
        }
      }
    }
    return newConfig;
  }
  var resolveConfig_default = resolveConfig;

  // node_modules/axios/lib/adapters/xhr.js
  var isXHRAdapterSupported = typeof XMLHttpRequest !== "undefined";
  var xhr_default = isXHRAdapterSupported && function(config) {
    return new Promise(function dispatchXhrRequest(resolve, reject) {
      let useAsyncXsrf;
      try {
        const store = platform_default.hasStandardBrowserEnv && typeof window !== "undefined" && window.cookieStore;
        useAsyncXsrf = store && utils_default.isFunction(store.get);
      } catch (e) {
      }
      let xsrfCookieName;
      const _config = resolveConfig_default(
        config,
        useAsyncXsrf ? (name) => {
          xsrfCookieName = name;
          return null;
        } : void 0
      );
      let requestData = _config.data;
      const requestHeaders = AxiosHeaders_default.from(_config.headers).normalize();
      let { responseType, onUploadProgress, onDownloadProgress } = _config;
      let onCanceled;
      let timeoutId;
      let uploadThrottled, downloadThrottled;
      let flushUpload, flushDownload, flushDownloadWithEvent;
      function done() {
        clearTimeout(timeoutId);
        try {
          flushUpload && flushUpload();
        } catch (err) {
          setTimeout(() => {
            throw err;
          });
        }
        try {
          flushDownload && flushDownload();
        } catch (err) {
          setTimeout(() => {
            throw err;
          });
        }
        if (request) {
          downloadThrottled && request.removeEventListener("progress", downloadThrottled);
          if (request.upload) {
            uploadThrottled && request.upload.removeEventListener("progress", uploadThrottled);
            flushUpload && request.upload.removeEventListener("loadend", flushUpload);
          }
        }
        _config.cancelToken && _config.cancelToken.unsubscribe(onCanceled);
        _config.signal && _config.signal.removeEventListener("abort", onCanceled);
      }
      let request = new XMLHttpRequest();
      request.open(_config.method.toUpperCase(), _config.url, true);
      request.timeout = _config.timeout;
      function onloadend(event) {
        if (!request) {
          return;
        }
        if (request.status === 0 && (parseProtocol(normalizeURLForProtocolCheck(_config.url)) || parseProtocol(platform_default.origin)) !== "file" && !(request.responseURL && request.responseURL.startsWith("file:"))) {
          reject(new AxiosError_default("Request aborted", AxiosError_default.ECONNABORTED, config, request));
          done();
          request = null;
          return;
        }
        try {
          if (event) {
            flushDownloadWithEvent && flushDownloadWithEvent(event);
          } else {
            flushDownload && flushDownload();
          }
        } catch (err) {
          setTimeout(() => {
            throw err;
          });
        }
        if (!request) {
          return;
        }
        const responseHeaders = AxiosHeaders_default.from(
          "getAllResponseHeaders" in request && request.getAllResponseHeaders()
        );
        const responseData = !responseType || responseType === "text" || responseType === "json" ? request.responseText : request.response;
        const response = {
          data: responseData,
          status: request.status,
          statusText: request.statusText,
          headers: responseHeaders,
          config,
          request
        };
        settle(
          function _resolve(value) {
            resolve(value);
            done();
          },
          function _reject(err) {
            reject(err);
            done();
          },
          response
        );
        request = null;
      }
      if ("onloadend" in request) {
        request.onloadend = onloadend;
      } else {
        request.onreadystatechange = function handleLoad() {
          if (!request || request.readyState !== 4) {
            return;
          }
          if (request.status === 0 && !(request.responseURL && request.responseURL.startsWith("file:"))) {
            return;
          }
          setTimeout(onloadend);
        };
      }
      request.onabort = function handleAbort() {
        if (!request) {
          return;
        }
        reject(new AxiosError_default("Request aborted", AxiosError_default.ECONNABORTED, config, request));
        done();
        request = null;
      };
      request.onerror = function handleError(event) {
        const msg = event && event.message ? event.message : "Network Error";
        const err = new AxiosError_default(msg, AxiosError_default.ERR_NETWORK, config, request);
        err.event = event || null;
        reject(err);
        done();
        request = null;
      };
      request.ontimeout = function handleTimeout() {
        if (!request) return;
        let timeoutErrorMessage = _config.timeout ? "timeout of " + _config.timeout + "ms exceeded" : "timeout exceeded";
        const transitional2 = _config.transitional || transitional_default;
        if (_config.timeoutErrorMessage) {
          timeoutErrorMessage = _config.timeoutErrorMessage;
        }
        reject(
          new AxiosError_default(
            timeoutErrorMessage,
            transitional2.clarifyTimeoutError ? AxiosError_default.ETIMEDOUT : AxiosError_default.ECONNABORTED,
            config,
            request
          )
        );
        done();
        request = null;
      };
      requestData === void 0 && requestHeaders.setContentType(null);
      if (!utils_default.isUndefined(_config.withCredentials)) {
        request.withCredentials = !!_config.withCredentials;
      }
      if (responseType && responseType !== "json") {
        request.responseType = _config.responseType;
      }
      if (onDownloadProgress) {
        [downloadThrottled, flushDownload, flushDownloadWithEvent] = progressEventReducer(
          onDownloadProgress,
          true
        );
        request.addEventListener("progress", downloadThrottled);
      }
      if (onUploadProgress && request.upload) {
        [uploadThrottled, flushUpload] = progressEventReducer(onUploadProgress);
        request.upload.addEventListener("progress", uploadThrottled);
        request.upload.addEventListener("loadend", flushUpload);
      }
      if (_config.cancelToken || _config.signal) {
        onCanceled = (cancel) => {
          if (!request) {
            return;
          }
          reject(!cancel || cancel.type ? new CanceledError_default(null, config, request) : cancel);
          const xhr = request;
          done();
          request = null;
          xhr.abort();
        };
        _config.cancelToken && _config.cancelToken.subscribe(onCanceled);
        if (!request) return;
        if (_config.signal) {
          _config.signal.aborted ? onCanceled() : _config.signal.addEventListener("abort", onCanceled);
        }
      }
      if (!request) return;
      const protocol = parseProtocol(_config.url);
      if (protocol && !platform_default.protocols.includes(protocol)) {
        reject(
          new AxiosError_default(
            "Unsupported protocol " + protocol + ":",
            AxiosError_default.ERR_BAD_REQUEST,
            config
          )
        );
        done();
        return;
      }
      const sendRequest = () => {
        if (!request) return;
        if ("setRequestHeader" in request) {
          utils_default.forEach(
            toByteStringHeaderObject(requestHeaders),
            function setRequestHeader(val, key) {
              request.setRequestHeader(key, val);
            }
          );
        }
        request.send(requestData || null);
      };
      if (xsrfCookieName) {
        const now = typeof performance !== "undefined" && utils_default.isFunction(performance.now) ? () => performance.now() : Date.now;
        const deadline = request.timeout > 0 ? now() + Number(request.timeout) : void 0;
        const abortOnTimeout = () => {
          if (!request) return;
          const xhr = request;
          xhr.ontimeout();
          xhr.abort();
        };
        if (deadline !== void 0) {
          const scheduleTimeout = () => {
            const remaining = deadline - now();
            if (remaining > 0) {
              timeoutId = setTimeout(scheduleTimeout, Math.min(remaining, 2147483647));
            } else {
              abortOnTimeout();
            }
          };
          scheduleTimeout();
        }
        cookies_default.readAsync(xsrfCookieName).then((value) => {
          if (!request) return;
          if (deadline !== void 0 && now() >= deadline) {
            abortOnTimeout();
            return;
          }
          if (value) {
            const headerName = utils_default.hasOwnProp(_config, "xsrfHeaderName") && _config.xsrfHeaderName;
            requestHeaders.set(headerName, value);
          }
          sendRequest();
        }).catch((error) => {
          if (!request) return;
          reject(AxiosError_default.from(error, null, config, request));
          done();
          request = null;
        });
      } else {
        sendRequest();
      }
    });
  };

  // node_modules/axios/lib/helpers/composeSignals.js
  var composeSignals = (signals, timeout) => {
    signals = signals ? signals.filter(Boolean) : [];
    if (!timeout && !signals.length) {
      return;
    }
    const controller = new AbortController();
    let aborted = false;
    const onabort = function(reason) {
      if (!aborted) {
        aborted = true;
        unsubscribe();
        const err = reason instanceof Error ? reason : this.reason;
        controller.abort(
          err instanceof AxiosError_default ? err : new CanceledError_default(err instanceof Error ? err.message : err)
        );
      }
    };
    let timer = timeout && setTimeout(() => {
      timer = null;
      onabort(new AxiosError_default(`timeout of ${timeout}ms exceeded`, AxiosError_default.ETIMEDOUT));
    }, timeout);
    const unsubscribe = () => {
      if (!signals) {
        return;
      }
      timer && clearTimeout(timer);
      timer = null;
      signals.forEach((signal2) => {
        const unsubscribeSignal = utils_default.getSafeProp(signal2, "unsubscribe");
        utils_default.isFunction(unsubscribeSignal) ? unsubscribeSignal.call(signal2, onabort) : signal2.removeEventListener("abort", onabort);
      });
      signals = null;
    };
    signals.forEach((signal2) => {
      if (aborted) {
        return;
      }
      if (signal2.aborted) {
        onabort.call(signal2);
        return;
      }
      signal2.addEventListener("abort", onabort, { once: true });
    });
    const { signal } = controller;
    signal.unsubscribe = () => utils_default.asap(unsubscribe);
    return signal;
  };
  var composeSignals_default = composeSignals;

  // node_modules/axios/lib/helpers/trackStream.js
  var streamChunk = function* (chunk, chunkSize) {
    let len = chunk.byteLength;
    if (!chunkSize || len < chunkSize) {
      yield chunk;
      return;
    }
    let pos = 0;
    let end;
    while (pos < len) {
      end = pos + chunkSize;
      yield chunk.slice(pos, end);
      pos = end;
    }
  };
  var readBytes = async function* (iterable, chunkSize) {
    for await (const chunk of readStream(iterable)) {
      yield* streamChunk(chunk, chunkSize);
    }
  };
  var readStream = async function* (stream) {
    if (stream[Symbol.asyncIterator]) {
      yield* stream;
      return;
    }
    const reader = stream.getReader();
    try {
      for (; ; ) {
        const { done, value } = await reader.read();
        if (done) {
          break;
        }
        yield value;
      }
    } finally {
      await reader.cancel();
    }
  };
  var trackStream = (stream, chunkSize, onProgress, onFinish) => {
    const iterator2 = readBytes(stream, chunkSize);
    let bytes = 0;
    let done;
    let _onFinish = (e) => {
      if (!done) {
        done = true;
        onFinish && onFinish(e);
      }
    };
    return new ReadableStream(
      {
        async pull(controller) {
          try {
            const { done: done2, value } = await iterator2.next();
            if (done2) {
              _onFinish();
              controller.close();
              return;
            }
            let len = value.byteLength;
            if (onProgress) {
              let loadedBytes = bytes += len;
              onProgress(loadedBytes);
            }
            controller.enqueue(new Uint8Array(value));
          } catch (err) {
            iterator2.return().catch(() => {
            });
            _onFinish(err);
            throw err;
          }
        },
        cancel(reason) {
          _onFinish(reason);
          return iterator2.return();
        }
      },
      {
        highWaterMark: 2
      }
    );
  };

  // node_modules/axios/lib/helpers/formDataToBlob.js
  var CRLF = "\r\n";
  var normalizeLines = (value) => String(value).replace(/\r\n|\r|\n/g, CRLF);
  var escapeName = (value) => String(value).replace(
    /[\r\n"]/g,
    (char) => char === "\r" ? "%0D" : char === "\n" ? "%0A" : "%22"
  );
  var stringBytes = (value, normalize) => {
    let length = 0;
    for (let i = 0; i < value.length; i++) {
      const code = value.charCodeAt(i);
      if (normalize && (code === 13 || code === 10)) {
        if (code === 13 && value.charCodeAt(i + 1) === 10) i++;
        length += 2;
      } else if (code < 128) {
        length++;
      } else if (code < 2048) {
        length += 2;
      } else if (code >= 55296 && code <= 56319 && value.charCodeAt(i + 1) >= 56320 && value.charCodeAt(i + 1) <= 57343) {
        length += 4;
        i++;
      } else {
        length += 3;
      }
    }
    return length;
  };
  var FormDataError = class extends TypeError {
    constructor(message, reason) {
      super(message);
      this.name = "FormDataError";
      this.reason = reason;
    }
  };
  function formDataToBlob(form, Blob2, limit, limitError, boundary) {
    if (!utils_default.isFunction(Blob2)) {
      throw new FormDataError("Blob is not supported", "blob");
    }
    if (!utils_default.isString(boundary) || !/^[A-Za-z0-9'()+_,./:=? -]{1,70}$/.test(boundary) || / $/.test(boundary)) {
      throw new FormDataError("Invalid multipart boundary", "boundary");
    }
    const footer = "--" + boundary + "--" + CRLF;
    let length = footer.length;
    const parts = [];
    const checkLength = (extra) => {
      if (length + extra > limit) throw limitError();
    };
    checkLength(0);
    for (const [name, value] of form) {
      const isString2 = utils_default.isString(value);
      const valueLength = isString2 ? stringBytes(value, true) : value.size;
      if (!Number.isFinite(valueLength) || valueLength < 0) {
        throw new FormDataError("Unsupported FormData part size", "part");
      }
      checkLength(
        valueLength + stringBytes(name, true) + (!isString2 && value.name ? stringBytes(value.name, false) : 0) + (!isString2 && value.type ? stringBytes(value.type, false) : 0)
      );
      let header = "--" + boundary + CRLF + 'Content-Disposition: form-data; name="' + escapeName(normalizeLines(name)) + '"';
      if (!isString2) {
        header += '; filename="' + escapeName(utils_default.isString(value.name) ? value.name : "blob") + '"' + CRLF + "Content-Type: " + String(value.type || "application/octet-stream").replace(/[\r\n]/g, "");
      }
      header += CRLF + CRLF;
      const partLength = stringBytes(header, false) + valueLength + CRLF.length;
      checkLength(partLength);
      length += partLength;
      parts.push({ header, value, isString: isString2 });
    }
    const blobParts = [];
    for (const part of parts) {
      blobParts.push(part.header, part.isString ? normalizeLines(part.value) : part.value, CRLF);
    }
    blobParts.push(footer);
    return new Blob2(blobParts, { type: "multipart/form-data; boundary=" + boundary });
  }

  // node_modules/axios/lib/core/createMultipartBody.js
  function createMultipartBody(form, Blob2, limit, limitError, boundary) {
    if (!utils_default.isFunction(Blob2)) {
      throw new AxiosError_default("Blob is not supported", AxiosError_default.ERR_NOT_SUPPORT);
    }
    if (boundary === void 0) {
      if (utils_default.isFunction(platform_default.generateString)) {
        boundary = "axios-" + platform_default.generateString(36, "0123456789abcdef");
      } else {
        const crypto = utils_default.global.crypto;
        if (!crypto || !utils_default.isFunction(crypto.getRandomValues)) {
          throw new AxiosError_default("Random byte generation is not supported", AxiosError_default.ERR_NOT_SUPPORT);
        }
        const random = new Uint8Array(18);
        crypto.getRandomValues(random);
        boundary = "axios-" + Array.from(random, (value) => ("0" + value.toString(16)).slice(-2)).join("");
      }
    }
    try {
      return formDataToBlob(form, Blob2, limit, limitError, boundary);
    } catch (error) {
      if (error instanceof FormDataError) {
        const code = error.reason === "boundary" ? AxiosError_default.ERR_BAD_OPTION_VALUE : AxiosError_default.ERR_BAD_REQUEST;
        throw new AxiosError_default(error.message, code);
      }
      throw error;
    }
  }

  // node_modules/axios/lib/helpers/estimateDataURLDecodedBytes.js
  var isHexDigit = (charCode) => charCode >= 48 && charCode <= 57 || charCode >= 65 && charCode <= 70 || charCode >= 97 && charCode <= 102;
  var isPercentEncodedByte = (str, i, len) => i + 2 < len && isHexDigit(str.charCodeAt(i + 1)) && isHexDigit(str.charCodeAt(i + 2));
  var hexValue = (charCode) => charCode <= 57 ? charCode - 48 : (charCode & 223) - 55;
  var isBase64Char = (charCode) => charCode >= 65 && charCode <= 90 || // A-Z
  charCode >= 97 && charCode <= 122 || // a-z
  charCode >= 48 && charCode <= 57 || // 0-9
  charCode === 43 || // +
  charCode === 47 || // /
  charCode === 45 || // - (base64url)
  charCode === 95;
  var isBase64Whitespace = (charCode) => charCode === 9 || charCode === 10 || charCode === 12 || charCode === 13 || charCode === 32;
  var base64Bytes = (significant) => {
    const groups = Math.floor(significant / 4);
    const remainder = significant % 4;
    return groups * 3 + (remainder === 2 ? 1 : remainder === 3 ? 2 : 0);
  };
  var estimateBase64BufferAllocation = (body) => {
    const len = body.length;
    let padding = 0;
    if (len > 0 && body.charCodeAt(len - 1) === 61) {
      padding++;
      if (len > 1 && body.charCodeAt(len - 2) === 61) {
        padding++;
      }
    }
    return Math.floor((len - padding) * 3 / 4);
  };
  var estimatePercentDecodedBase64Bytes = (body) => {
    const len = body.length;
    let significant = 0;
    let padding = 0;
    let invalid = false;
    for (let i = 0; i < len; i++) {
      let code = body.charCodeAt(i);
      if (code === 37 && isPercentEncodedByte(body, i, len)) {
        code = hexValue(body.charCodeAt(i + 1)) * 16 + hexValue(body.charCodeAt(i + 2));
        i += 2;
      }
      if (isBase64Whitespace(code)) {
        continue;
      }
      if (code === 61) {
        padding++;
        continue;
      }
      if (!isBase64Char(code) || padding > 0) {
        invalid = true;
        continue;
      }
      significant++;
    }
    if (invalid || padding > 2 || padding > 0 && (significant + padding) % 4 !== 0 || significant % 4 === 1) {
      return estimateBase64BufferAllocation(body);
    }
    return base64Bytes(significant);
  };
  var estimateDataURLBytes = (url, estimateBase64, base64Pattern) => {
    if (!url || typeof url !== "string") return 0;
    if (!/^data:/i.test(url)) return 0;
    const comma = url.indexOf(",");
    if (comma < 0) return 0;
    const meta = url.slice(5, comma);
    const body = url.slice(comma + 1);
    const isBase64 = base64Pattern.test(meta);
    if (isBase64) {
      return estimateBase64(body);
    }
    let bytes = 0;
    for (let i = 0, len = body.length; i < len; i++) {
      const c = body.charCodeAt(i);
      if (c === 37 && isPercentEncodedByte(body, i, len)) {
        bytes += 1;
        i += 2;
      } else if (c < 128) {
        bytes += 1;
      } else if (c < 2048) {
        bytes += 2;
      } else if (c >= 55296 && c <= 56319 && i + 1 < len) {
        const next = body.charCodeAt(i + 1);
        if (next >= 56320 && next <= 57343) {
          bytes += 4;
          i++;
        } else {
          bytes += 3;
        }
      } else {
        bytes += 3;
      }
    }
    return bytes;
  };
  function estimateDataURLDecodedBytes(url) {
    const fragmentIndex = typeof url === "string" ? url.indexOf("#") : -1;
    return estimateDataURLBytes(
      fragmentIndex === -1 ? url : url.slice(0, fragmentIndex),
      estimatePercentDecodedBase64Bytes,
      /; *base64[\t\n\f\r ]*$/i
    );
  }

  // node_modules/axios/lib/env/data.js
  var VERSION = "1.22.0";

  // node_modules/axios/lib/adapters/fetch.js
  var DEFAULT_CHUNK_SIZE = 64 * 1024;
  var DEFAULT_REQUEST_OPTIONS = {
    cache: "default",
    redirect: "follow",
    referrer: "about:client",
    referrerPolicy: "",
    mode: "cors",
    integrity: "",
    keepalive: false,
    priority: "auto",
    window: null
  };
  var { isFunction: isFunction2 } = utils_default;
  var encodeUTF82 = (str) => encodeURIComponent(str).replace(
    /%([0-9A-F]{2})/gi,
    (_, hex) => String.fromCharCode(parseInt(hex, 16))
  );
  var decodeURIComponentSafe = (value) => {
    if (!utils_default.isString(value)) {
      return value;
    }
    try {
      return decodeURIComponent(value);
    } catch (error) {
      return value;
    }
  };
  var test = (fn, ...args) => {
    try {
      return !!fn(...args);
    } catch (e) {
      return false;
    }
  };
  var ignoreRejection = (result) => {
    try {
      if (result !== null && (typeof result === "object" || typeof result === "function")) {
        const then = result.then;
        if (isFunction2(then)) {
          then.call(result, void 0, utils_default.noop);
        }
      }
    } catch (e) {
    }
  };
  var cancelProbeBody = (body) => {
    if (body == null) {
      return;
    }
    try {
      const cancel = body.cancel;
      if (isFunction2(cancel)) {
        ignoreRejection(cancel.call(body));
      }
    } catch (e) {
    }
  };
  var maybeWithAuthCredentials = (url) => {
    const protocolIndex = url.indexOf("://");
    let urlToCheck = url;
    if (protocolIndex !== -1) {
      urlToCheck = urlToCheck.slice(protocolIndex + 3);
    }
    return urlToCheck.includes("@") || urlToCheck.includes(":");
  };
  var factory = (env) => {
    const globalObject = utils_default.global !== void 0 && utils_default.global !== null ? utils_default.global : globalThis;
    const { ReadableStream: ReadableStream2, TextEncoder } = globalObject;
    env = utils_default.merge.call(
      {
        skipUndefined: true
      },
      {
        Request: globalObject.Request,
        Response: globalObject.Response,
        Blob: globalObject.Blob
      },
      env
    );
    const envFetch = utils_default.hasOwnProp(env, "fetch") ? env.fetch : void 0;
    const { Request, Response, Blob: Blob2 } = env;
    const isFetchSupported = envFetch ? isFunction2(envFetch) : typeof fetch === "function";
    const isRequestSupported = isFunction2(Request);
    const isResponseSupported = isFunction2(Response);
    if (!isFetchSupported) {
      return false;
    }
    const isReadableStreamSupported = isFetchSupported && isFunction2(ReadableStream2);
    const encodeText = isFetchSupported && (typeof TextEncoder === "function" ? /* @__PURE__ */ ((encoder) => (str) => encoder.encode(str))(new TextEncoder()) : async (str) => new Uint8Array(await new Request(str).arrayBuffer()));
    const supportsRequestStream = isRequestSupported && isReadableStreamSupported && test(() => {
      let duplexAccessed = false;
      const request = new Request(platform_default.origin, {
        body: new ReadableStream2(),
        method: "POST",
        get duplex() {
          duplexAccessed = true;
          return "half";
        }
      });
      const hasContentType = request.headers.has("Content-Type");
      if (request.body != null) {
        ignoreRejection(request.body.cancel());
      }
      return duplexAccessed && !hasContentType;
    });
    const supportsResponseStream = isResponseSupported && isReadableStreamSupported && test(() => {
      const probeBody = new Response("").body;
      try {
        return utils_default.isReadableStream(probeBody);
      } finally {
        cancelProbeBody(probeBody);
      }
    });
    const requestDefaults = Object.assign(/* @__PURE__ */ Object.create(null), DEFAULT_REQUEST_OPTIONS);
    if (isRequestSupported && !test(() => new Request(platform_default.origin, requestDefaults))) {
      delete requestDefaults.cache;
      if (!test(() => new Request(platform_default.origin, requestDefaults))) {
        requestDefaults.cache = DEFAULT_REQUEST_OPTIONS.cache;
      }
    }
    const resolvers = {
      stream: supportsResponseStream && ((res) => res.body)
    };
    isFetchSupported && (() => {
      ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((type) => {
        !resolvers[type] && (resolvers[type] = (res, config) => {
          let method = res && res[type];
          if (method) {
            return method.call(res);
          }
          throw new AxiosError_default(
            `Response type '${type}' is not supported`,
            AxiosError_default.ERR_NOT_SUPPORT,
            config
          );
        });
      });
    })();
    const getBodyLength = async (body) => {
      if (body == null) {
        return 0;
      }
      if (utils_default.isBlob(body)) {
        return body.size;
      }
      if (utils_default.isArrayBufferView(body) || utils_default.isArrayBuffer(body)) {
        return body.byteLength;
      }
      if (utils_default.isURLSearchParams(body)) {
        body = body + "";
      }
      if (utils_default.isString(body)) {
        return (await encodeText(body)).byteLength;
      }
    };
    const resolveBodyLength = async (headers, body) => {
      const length = utils_default.toFiniteNumber(headers.getContentLength());
      return length == null ? getBodyLength(body) : length;
    };
    return async (config) => {
      let {
        url,
        method,
        data,
        signal,
        cancelToken,
        timeout,
        onDownloadProgress,
        onUploadProgress,
        responseType,
        headers,
        withCredentials = "same-origin",
        fetchOptions,
        maxContentLength,
        maxBodyLength,
        maxRedirects
      } = resolveConfig_default(config);
      const hasMaxContentLength = utils_default.isNumber(maxContentLength) && maxContentLength > -1;
      const hasMaxBodyLength = utils_default.isNumber(maxBodyLength) && maxBodyLength > -1;
      const own2 = (key) => utils_default.hasOwnProp(config, key) ? config[key] : void 0;
      let _fetch = envFetch || fetch;
      responseType = responseType ? (responseType + "").toLowerCase() : "text";
      let composedSignal = composeSignals_default(
        [signal, cancelToken && cancelToken.toAbortSignal()],
        timeout
      );
      let request = null;
      const unsubscribe = composedSignal && composedSignal.unsubscribe && (() => {
        composedSignal.unsubscribe();
      });
      let requestContentLength;
      let pendingBodyError = null;
      let pendingResponseError = null;
      const maxBodyLengthError = () => new AxiosError_default(
        "Request body larger than maxBodyLength limit",
        AxiosError_default.ERR_BAD_REQUEST,
        config,
        request
      );
      try {
        let auth = void 0;
        const configAuth = own2("auth");
        if (configAuth) {
          const username = utils_default.getSafeProp(configAuth, "username") || "";
          const password = utils_default.getSafeProp(configAuth, "password") || "";
          auth = {
            username,
            password
          };
        }
        let parsedURL;
        if (maybeWithAuthCredentials(url)) {
          parsedURL = new URL(url, platform_default.origin);
          if (!auth && (parsedURL.username || parsedURL.password)) {
            const urlUsername = decodeURIComponentSafe(parsedURL.username);
            const urlPassword = decodeURIComponentSafe(parsedURL.password);
            auth = {
              username: urlUsername,
              password: urlPassword
            };
          }
          if (parsedURL.username || parsedURL.password) {
            parsedURL.username = "";
            parsedURL.password = "";
            url = parsedURL.href;
          }
        }
        if (auth) {
          headers.delete("authorization");
          headers.set(
            "Authorization",
            "Basic " + btoa(encodeUTF82((auth.username || "") + ":" + (auth.password || "")))
          );
        }
        if (hasMaxContentLength && parsedURL && parsedURL.protocol === "data:") {
          const estimated = estimateDataURLDecodedBytes(parsedURL.href);
          if (estimated > maxContentLength) {
            throw new AxiosError_default(
              "maxContentLength size of " + maxContentLength + " exceeded",
              AxiosError_default.ERR_BAD_RESPONSE,
              config,
              request
            );
          }
        }
        const formContentType = utils_default.isSpecCompliantForm(data) && AxiosHeaders_default.from(own2("headers")).getContentType();
        let formBoundary;
        if (utils_default.isString(formContentType) && /^multipart\/form-data(?:\s*;|$)/i.test(formContentType.trim())) {
          const parameters = AxiosHeaders_default.parseParameters(formContentType);
          if (utils_default.hasOwnProp(parameters, "boundary")) formBoundary = parameters.boundary;
        }
        if (utils_default.isSpecCompliantForm(data) && method !== "get" && method !== "head" && (hasMaxBodyLength || onUploadProgress && supportsRequestStream || formBoundary !== void 0)) {
          data = createMultipartBody(
            data,
            Blob2,
            hasMaxBodyLength ? maxBodyLength : Infinity,
            maxBodyLengthError,
            formBoundary
          );
          headers.setContentType(formBoundary === void 0 ? data.type : formContentType);
          requestContentLength = data.size;
        }
        if (hasMaxBodyLength && method !== "get" && method !== "head") {
          const outboundLength = await getBodyLength(data);
          if (typeof outboundLength === "number" && isFinite(outboundLength)) {
            requestContentLength = outboundLength;
            if (outboundLength > maxBodyLength) {
              throw maxBodyLengthError();
            }
          }
        }
        const mustEnforceStreamBody = hasMaxBodyLength && (utils_default.isReadableStream(data) || utils_default.isStream(data));
        const trackRequestStream = (stream, onProgress, flush) => trackStream(
          stream,
          DEFAULT_CHUNK_SIZE,
          (loadedBytes) => {
            if (hasMaxBodyLength && loadedBytes > maxBodyLength) {
              throw pendingBodyError = maxBodyLengthError();
            }
            onProgress && onProgress(loadedBytes);
          },
          flush
        );
        if (supportsRequestStream && method !== "get" && method !== "head" && (onUploadProgress || mustEnforceStreamBody)) {
          requestContentLength = requestContentLength == null ? await resolveBodyLength(headers, data) : requestContentLength;
          if (requestContentLength !== 0 || mustEnforceStreamBody) {
            let _request = new Request(url, {
              method: "POST",
              body: data,
              duplex: "half"
            });
            let contentTypeHeader;
            if (utils_default.isFormData(data) && (contentTypeHeader = _request.headers.get("content-type"))) {
              headers.setContentType(contentTypeHeader);
            }
            if (_request.body) {
              const [onProgress, flush] = onUploadProgress && progressEventDecorator(
                requestContentLength,
                progressEventReducer(asyncDecorator(onUploadProgress))
              ) || [];
              data = trackRequestStream(_request.body, onProgress, flush);
            }
          }
        } else if (mustEnforceStreamBody && !isRequestSupported && isReadableStreamSupported && method !== "get" && method !== "head") {
          data = trackRequestStream(data);
        } else if (mustEnforceStreamBody && isRequestSupported && !supportsRequestStream && method !== "get" && method !== "head") {
          throw new AxiosError_default(
            "Stream request bodies are not supported by the current fetch implementation",
            AxiosError_default.ERR_NOT_SUPPORT,
            config,
            request
          );
        }
        if (!utils_default.isString(withCredentials)) {
          withCredentials = withCredentials ? "include" : "omit";
        }
        const isCredentialsSupported = isRequestSupported && "credentials" in Request.prototype;
        if (utils_default.isFormData(data)) {
          const contentType = headers.getContentType();
          if (contentType && /^multipart\/form-data/i.test(contentType) && !/boundary=/i.test(contentType)) {
            headers.delete("content-type");
          }
        }
        headers.set("User-Agent", "axios/" + VERSION, false);
        const safeFetchOptions = fetchOptions == null ? fetchOptions : Object.assign(/* @__PURE__ */ Object.create(null), fetchOptions);
        if (safeFetchOptions) {
          delete safeFetchOptions.body;
          delete safeFetchOptions.headers;
          delete safeFetchOptions.method;
          delete safeFetchOptions.signal;
          delete safeFetchOptions.duplex;
          delete safeFetchOptions.credentials;
        }
        const resolvedOptions = Object.assign(/* @__PURE__ */ Object.create(null), safeFetchOptions, {
          signal: composedSignal,
          method: method.toUpperCase(),
          headers: toByteStringHeaderObject(headers.normalize()),
          body: data,
          duplex: "half",
          credentials: isCredentialsSupported ? withCredentials : void 0
        });
        if (isRequestSupported) {
          utils_default.forEach(requestDefaults, (value, key) => {
            if (resolvedOptions[key] === void 0) {
              resolvedOptions[key] = value;
            }
          });
          if (resolvedOptions.signal === void 0) {
            resolvedOptions.signal = null;
          }
          if (resolvedOptions.body === void 0) {
            resolvedOptions.body = null;
          }
        }
        if (maxRedirects === 0) {
          resolvedOptions.redirect = "manual";
          if (safeFetchOptions) {
            safeFetchOptions.redirect = "manual";
          }
        }
        request = isRequestSupported && new Request(url, resolvedOptions);
        let response = await (isRequestSupported ? _fetch(request, safeFetchOptions) : _fetch(url, resolvedOptions));
        const responseHeaders = AxiosHeaders_default.from(response.headers);
        if (hasMaxContentLength) {
          const declaredLength = utils_default.toFiniteNumber(responseHeaders.getContentLength());
          if (declaredLength != null && declaredLength > maxContentLength) {
            throw new AxiosError_default(
              "maxContentLength size of " + maxContentLength + " exceeded",
              AxiosError_default.ERR_BAD_RESPONSE,
              config,
              request
            );
          }
        }
        const isStreamResponse = supportsResponseStream && (responseType === "stream" || responseType === "response");
        if (supportsResponseStream && response.body && (onDownloadProgress || hasMaxContentLength || isStreamResponse && unsubscribe)) {
          const options = {};
          ["status", "statusText", "headers"].forEach((prop) => {
            options[prop] = response[prop];
          });
          const responseContentLength = utils_default.toFiniteNumber(responseHeaders.getContentLength());
          const [onProgress, flush] = onDownloadProgress && progressEventDecorator(
            responseContentLength,
            progressEventReducer(asyncDecorator(onDownloadProgress), true)
          ) || [];
          let bytesRead = 0;
          const onChunkProgress = (loadedBytes) => {
            if (hasMaxContentLength) {
              bytesRead = loadedBytes;
              if (bytesRead > maxContentLength) {
                throw pendingResponseError = new AxiosError_default(
                  "maxContentLength size of " + maxContentLength + " exceeded",
                  AxiosError_default.ERR_BAD_RESPONSE,
                  config,
                  request
                );
              }
            }
            onProgress && onProgress(loadedBytes);
          };
          response = new Response(
            trackStream(response.body, DEFAULT_CHUNK_SIZE, onChunkProgress, () => {
              flush && flush();
              unsubscribe && unsubscribe();
            }),
            options
          );
        }
        responseType = responseType || "text";
        let responseData = await resolvers[utils_default.findKey(resolvers, responseType) || "text"](
          response,
          config
        );
        if (hasMaxContentLength && !supportsResponseStream && !isStreamResponse) {
          let materializedSize;
          if (responseData != null) {
            if (typeof responseData.byteLength === "number") {
              materializedSize = responseData.byteLength;
            } else if (typeof responseData.size === "number") {
              materializedSize = responseData.size;
            } else if (typeof responseData === "string") {
              materializedSize = typeof TextEncoder === "function" ? new TextEncoder().encode(responseData).byteLength : responseData.length;
            }
          }
          if (typeof materializedSize === "number" && materializedSize > maxContentLength) {
            throw new AxiosError_default(
              "maxContentLength size of " + maxContentLength + " exceeded",
              AxiosError_default.ERR_BAD_RESPONSE,
              config,
              request
            );
          }
        }
        !isStreamResponse && unsubscribe && unsubscribe();
        return await new Promise((resolve, reject) => {
          settle(resolve, reject, {
            data: responseData,
            headers: AxiosHeaders_default.from(response.headers),
            status: response.status,
            statusText: response.statusText,
            config,
            request
          });
        });
      } catch (err) {
        unsubscribe && unsubscribe();
        if (composedSignal && composedSignal.aborted && composedSignal.reason instanceof AxiosError_default) {
          const canceledError = composedSignal.reason;
          canceledError.config = config;
          request && (canceledError.request = request);
          if (err !== canceledError) {
            Object.defineProperty(canceledError, "cause", {
              __proto__: null,
              value: err,
              writable: true,
              enumerable: false,
              configurable: true
            });
          }
          throw canceledError;
        }
        if (pendingBodyError) {
          request && !pendingBodyError.request && (pendingBodyError.request = request);
          throw pendingBodyError;
        }
        if (pendingResponseError) {
          throw pendingResponseError;
        }
        if (err instanceof AxiosError_default) {
          request && !err.request && (err.request = request);
          throw err;
        }
        if (err && err.name === "TypeError" && /Load failed|fetch/i.test(err.message)) {
          const networkError = new AxiosError_default(
            "Network Error",
            AxiosError_default.ERR_NETWORK,
            config,
            request,
            err && err.response
          );
          Object.defineProperty(networkError, "cause", {
            __proto__: null,
            value: err.cause || err,
            writable: true,
            enumerable: false,
            configurable: true
          });
          throw networkError;
        }
        throw AxiosError_default.from(err, err && err.code, config, request, err && err.response);
      }
    };
  };
  var seedCache = /* @__PURE__ */ new Map();
  var createdAdapters = /* @__PURE__ */ new WeakSet();
  var createAdapter = (env) => {
    const adapter2 = factory(env);
    adapter2 && createdAdapters.add(adapter2);
    return adapter2;
  };
  var isFetchAdapter = (adapter2) => createdAdapters.has(adapter2);
  var getFetch = (config) => {
    const env = /* @__PURE__ */ Object.create(null);
    const configuredEnv = config && utils_default.hasOwnProp(config, "env") && config.env;
    ["fetch", "Request", "Response", "Blob"].forEach((key) => {
      if (configuredEnv && utils_default.hasOwnProp(configuredEnv, key)) {
        env[key] = configuredEnv[key];
      }
    });
    const { fetch: fetch2, Request, Response, Blob: Blob2 } = env;
    const seeds = [Request, Response, fetch2, Blob2];
    let len = seeds.length, i = len, seed, target, map = seedCache;
    while (i--) {
      seed = seeds[i];
      target = map.get(seed);
      target === void 0 && map.set(seed, target = i ? /* @__PURE__ */ new Map() : createAdapter(env));
      map = target;
    }
    return target;
  };
  var adapter = getFetch();

  // node_modules/axios/lib/adapters/adapters.js
  var knownAdapters = {
    http: null_default,
    xhr: xhr_default,
    fetch: {
      get: getFetch
    }
  };
  utils_default.forEach(knownAdapters, (fn, value) => {
    if (fn) {
      try {
        Object.defineProperty(fn, "name", { __proto__: null, value });
      } catch (e) {
      }
      Object.defineProperty(fn, "adapterName", { __proto__: null, value });
    }
  });
  var renderReason = (reason) => `- ${reason}`;
  var isResolvedHandle = (adapter2) => utils_default.isFunction(adapter2) || adapter2 === null || adapter2 === false;
  function getAdapter(adapters, config) {
    adapters = utils_default.isArray(adapters) ? adapters : [adapters];
    const { length } = adapters;
    let nameOrAdapter;
    let adapter2;
    const rejectedReasons = {};
    for (let i = 0; i < length; i++) {
      nameOrAdapter = adapters[i];
      let id;
      adapter2 = nameOrAdapter;
      if (!isResolvedHandle(nameOrAdapter)) {
        adapter2 = knownAdapters[(id = String(nameOrAdapter)).toLowerCase()];
        if (adapter2 === void 0) {
          throw new AxiosError_default(`Unknown adapter '${id}'`);
        }
      }
      if (adapter2 && (utils_default.isFunction(adapter2) || (adapter2 = adapter2.get(config)))) {
        break;
      }
      rejectedReasons[id || "#" + i] = adapter2;
    }
    if (!adapter2) {
      const reasons = Object.entries(rejectedReasons).map(
        ([id, state]) => `adapter ${id} ` + (state === false ? "is not supported by the environment" : "is not available in the build")
      );
      let s = length ? reasons.length > 1 ? "since :\n" + reasons.map(renderReason).join("\n") : " " + renderReason(reasons[0]) : "as no adapter specified";
      throw new AxiosError_default(
        `There is no suitable adapter to dispatch the request ` + s,
        AxiosError_default.ERR_NOT_SUPPORT
      );
    }
    return adapter2;
  }
  function isBuiltinAdapter(adapter2) {
    return !!adapter2 && (adapter2 === knownAdapters.xhr || adapter2 === knownAdapters.http || isFetchAdapter(adapter2));
  }
  var adapters_default = {
    /**
     * Resolve an adapter from a list of adapter names or functions.
     * @type {Function}
     */
    getAdapter,
    /**
     * Check whether a resolved adapter is a built-in one.
     * @type {Function}
     */
    isBuiltinAdapter,
    /**
     * Exposes all known adapters
     * @type {Object<string, Function|Object>}
     */
    adapters: knownAdapters
  };

  // node_modules/axios/lib/core/assertValidRequestUrl.js
  function assertValidRequestUrl(config, resolveAdapter) {
    const url = utils_default.getSafeProp(config, "url");
    if (url !== null && url !== void 0) {
      return;
    }
    if (utils_default.getSafeProp(config, "baseURL")) {
      return;
    }
    const adapter2 = resolveAdapter();
    const httpAdapter = adapters_default.adapters.http;
    if (httpAdapter && adapter2 === httpAdapter && utils_default.getSafeProp(config, "socketPath")) {
      return;
    }
    if (!adapters_default.isBuiltinAdapter(adapter2)) {
      return;
    }
    throw new AxiosError_default(
      `Invalid URL: url cannot be ${url === null ? "null" : "undefined"} when baseURL is not set`,
      AxiosError_default.ERR_INVALID_URL,
      config
    );
  }

  // node_modules/axios/lib/core/dispatchRequest.js
  function throwIfCancellationRequested(config) {
    if (config.cancelToken) {
      config.cancelToken.throwIfRequested();
    }
    if (config.signal && config.signal.aborted) {
      throw new CanceledError_default(null, config);
    }
  }
  function resolveClock() {
    return typeof performance !== "undefined" && utils_default.isFunction(performance.now) ? () => performance.now() : Date.now;
  }
  function elapsedSince(now, start) {
    return Math.max(0, Math.round(now() - start));
  }
  function dispatchRequest(_config) {
    const config = utils_default.toSafeFlatObject(_config);
    throwIfCancellationRequested(config);
    config.headers = AxiosHeaders_default.from(utils_default.getSafeProp(config, "headers"));
    config.data = transformData.call(config, config.transformRequest);
    if (["post", "put", "patch"].indexOf(config.method) !== -1) {
      config.headers.setContentType("application/x-www-form-urlencoded", false);
    }
    const adapter2 = adapters_default.getAdapter(config.adapter || defaults_default.adapter, config);
    assertValidRequestUrl(config, () => adapter2);
    const now = resolveClock();
    const start = now();
    return adapter2(config).then(
      function onAdapterResolution(response) {
        throwIfCancellationRequested(config);
        response.duration = elapsedSince(now, start);
        config.response = response;
        try {
          response.data = transformData.call(config, config.transformResponse, response);
        } finally {
          delete config.response;
        }
        response.headers = AxiosHeaders_default.from(response.headers);
        return response;
      },
      function onAdapterRejection(reason) {
        if (!isCancel(reason)) {
          throwIfCancellationRequested(config);
          if (reason && reason.response) {
            reason.response.duration = elapsedSince(now, start);
            config.response = reason.response;
            try {
              reason.response.data = transformData.call(
                config,
                config.transformResponse,
                reason.response
              );
            } finally {
              delete config.response;
            }
            reason.response.headers = AxiosHeaders_default.from(reason.response.headers);
          }
        }
        return Promise.reject(reason);
      }
    );
  }

  // node_modules/axios/lib/helpers/validator.js
  var validators = {};
  ["object", "boolean", "number", "function", "string", "symbol"].forEach((type, i) => {
    validators[type] = function validator(thing) {
      return typeof thing === type || "a" + (i < 1 ? "n " : " ") + type;
    };
  });
  var deprecatedWarnings = {};
  validators.transitional = function transitional(validator, version, message) {
    function formatMessage(opt, desc) {
      return "[Axios v" + VERSION + "] Transitional option '" + opt + "'" + desc + (message ? ". " + message : "");
    }
    return (value, opt, opts) => {
      if (validator === false) {
        throw new AxiosError_default(
          formatMessage(opt, " has been removed" + (version ? " in " + version : "")),
          AxiosError_default.ERR_DEPRECATED
        );
      }
      if (version && !deprecatedWarnings[opt]) {
        deprecatedWarnings[opt] = true;
        console.warn(
          formatMessage(
            opt,
            " has been deprecated since v" + version + " and will be removed in the near future"
          )
        );
      }
      return validator ? validator(value, opt, opts) : true;
    };
  };
  validators.spelling = function spelling(correctSpelling) {
    return (value, opt) => {
      console.warn(`${opt} is likely a misspelling of ${correctSpelling}`);
      return true;
    };
  };
  function assertOptions(options, schema, allowUnknown) {
    if (typeof options !== "object" || options === null) {
      throw new AxiosError_default("options must be an object", AxiosError_default.ERR_BAD_OPTION_VALUE);
    }
    const keys = Object.keys(options);
    let i = keys.length;
    while (i-- > 0) {
      const opt = keys[i];
      const validator = Object.prototype.hasOwnProperty.call(schema, opt) ? schema[opt] : void 0;
      if (validator) {
        const value = options[opt];
        const result = value === void 0 || validator(value, opt, options);
        if (result !== true) {
          throw new AxiosError_default(
            "option " + opt + " must be " + result,
            AxiosError_default.ERR_BAD_OPTION_VALUE
          );
        }
        continue;
      }
      if (allowUnknown !== true) {
        throw new AxiosError_default("Unknown option " + opt, AxiosError_default.ERR_BAD_OPTION);
      }
    }
  }
  var validator_default = {
    assertOptions,
    validators
  };

  // node_modules/axios/lib/core/Axios.js
  var validators2 = validator_default.validators;
  var isHeadersBucket = (value) => {
    if (value == null || utils_default.isPlainObject(value) || value instanceof AxiosHeaders_default) {
      return true;
    }
    try {
      return utils_default.isObject(value) && utils_default.getSafeProp(value, Symbol.toStringTag) === "AxiosHeaders" && [
        "toJSON",
        "set",
        "get",
        "has",
        "delete",
        "clear",
        "normalize",
        "concat",
        "toString",
        Symbol.iterator
      ].every((method) => utils_default.isFunction(utils_default.getSafeProp(value, method)));
    } catch (e) {
      return false;
    }
  };
  var Axios = class {
    constructor(instanceConfig) {
      this.defaults = instanceConfig || {};
      this.interceptors = {
        request: new InterceptorManager_default(),
        response: new InterceptorManager_default()
      };
    }
    /**
     * Dispatch a request
     *
     * @param {String|Object} configOrUrl The config specific for this request (merged with this.defaults)
     * @param {?Object} config
     *
     * @returns {Promise} The Promise to be fulfilled
     */
    async request(configOrUrl, config) {
      try {
        return await this._request(configOrUrl, config);
      } catch (err) {
        if (err instanceof Error) {
          try {
            let dummy = {};
            Error.captureStackTrace ? Error.captureStackTrace(dummy) : dummy = new Error();
            const dummyStack = dummy.stack;
            let stack = "";
            if (typeof dummyStack === "string") {
              const firstNewlineIndex = dummyStack.indexOf("\n");
              stack = firstNewlineIndex === -1 ? "" : dummyStack.slice(firstNewlineIndex + 1);
            }
            if (!err.stack) {
              err.stack = stack;
            } else if (stack) {
              const firstNewlineIndex = stack.indexOf("\n");
              const secondNewlineIndex = firstNewlineIndex === -1 ? -1 : stack.indexOf("\n", firstNewlineIndex + 1);
              const duplicateCheckSuffix = secondNewlineIndex === -1 ? stack : stack.slice(secondNewlineIndex + 1);
              const currentStack = String(err.stack);
              const causeIndex = getCauseStackIndex(err, currentStack);
              const stackHead = causeIndex === -1 ? currentStack : currentStack.slice(0, causeIndex);
              const causeSection = causeIndex === -1 ? "" : currentStack.slice(causeIndex);
              if (!stackHead.endsWith(duplicateCheckSuffix)) {
                err.stack = stackHead + "\n" + stack + causeSection;
              }
            }
          } catch (e) {
          }
        }
        throw err;
      }
    }
    _request(configOrUrl, config) {
      if (typeof configOrUrl === "string") {
        config = config || {};
        config.url = configOrUrl;
      } else {
        config = configOrUrl || {};
      }
      config = mergeConfig(this.defaults, config);
      const { transitional: transitional2, paramsSerializer, headers } = config;
      if (transitional2 !== void 0) {
        validator_default.assertOptions(
          transitional2,
          {
            silentJSONParsing: validators2.transitional(validators2.boolean),
            forcedJSONParsing: validators2.transitional(validators2.boolean),
            clarifyTimeoutError: validators2.transitional(validators2.boolean),
            legacyInterceptorReqResOrdering: validators2.transitional(validators2.boolean),
            advertiseZstdAcceptEncoding: validators2.transitional(validators2.boolean),
            validateStatusUndefinedResolves: validators2.transitional(validators2.boolean),
            encodeBasicAuthUsername: validators2.transitional(validators2.boolean)
          },
          false
        );
      }
      if (paramsSerializer != null) {
        if (utils_default.isFunction(paramsSerializer)) {
          config.paramsSerializer = {
            serialize: paramsSerializer
          };
        } else {
          validator_default.assertOptions(
            paramsSerializer,
            {
              encode: validators2.function,
              serialize: validators2.function
            },
            true
          );
        }
      }
      if (config.allowAbsoluteUrls !== void 0) {
      } else if (utils_default.hasOwnProp(this.defaults, "allowAbsoluteUrls") && this.defaults.allowAbsoluteUrls !== void 0) {
        config.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls;
      } else {
        config.allowAbsoluteUrls = true;
      }
      validator_default.assertOptions(
        config,
        {
          baseUrl: validators2.spelling("baseURL"),
          withXsrfToken: validators2.spelling("withXSRFToken")
        },
        true
      );
      config.method = (utils_default.getSafeProp(config, "method") || utils_default.getSafeProp(this.defaults, "method") || "get").toLowerCase();
      const commonHeaders = utils_default.getSafeProp(headers, "common");
      const methodHeaders = utils_default.getSafeProp(headers, config.method);
      const contextHeaders = headers && utils_default.merge(
        isHeadersBucket(commonHeaders) ? commonHeaders : void 0,
        isHeadersBucket(methodHeaders) ? methodHeaders : void 0
      );
      headers && utils_default.forEach(methodList_default.concat("common"), (method) => {
        if (isHeadersBucket(utils_default.getSafeProp(headers, method))) {
          delete headers[method];
        }
      });
      config.headers = AxiosHeaders_default.concat(contextHeaders, headers);
      const requestInterceptorChain = [];
      let synchronousRequestInterceptors = true;
      this.interceptors.request.forEach(function unshiftRequestInterceptors(interceptor) {
        if (typeof interceptor.runWhen === "function" && interceptor.runWhen(config) === false) {
          return;
        }
        synchronousRequestInterceptors = synchronousRequestInterceptors && interceptor.synchronous;
        const transitional3 = config.transitional || transitional_default;
        const legacyInterceptorReqResOrdering = transitional3 && transitional3.legacyInterceptorReqResOrdering;
        if (legacyInterceptorReqResOrdering) {
          requestInterceptorChain.unshift(interceptor.fulfilled, interceptor.rejected);
        } else {
          requestInterceptorChain.push(interceptor.fulfilled, interceptor.rejected);
        }
      });
      const responseInterceptorChain = [];
      this.interceptors.response.forEach(function pushResponseInterceptors(interceptor) {
        responseInterceptorChain.push(interceptor.fulfilled, interceptor.rejected);
      });
      let promise;
      let i = 0;
      let len;
      if (!synchronousRequestInterceptors) {
        const chain = [dispatchRequest.bind(this), void 0];
        chain.unshift(...requestInterceptorChain);
        chain.push(...responseInterceptorChain);
        len = chain.length;
        promise = Promise.resolve(config);
        while (i < len) {
          promise = promise.then(chain[i++], chain[i++]);
        }
        return promise;
      }
      len = requestInterceptorChain.length;
      let newConfig = config;
      while (i < len) {
        const onFulfilled = requestInterceptorChain[i++];
        const onRejected = requestInterceptorChain[i++];
        try {
          newConfig = onFulfilled ? onFulfilled(newConfig) : newConfig;
        } catch (error) {
          if (!onRejected) {
            promise = Promise.reject(error);
            break;
          }
          try {
            const rejectedResult = onRejected.call(this, error);
            if (utils_default.isThenable(rejectedResult)) {
              promise = Promise.resolve(rejectedResult).then(
                () => dispatchRequest.call(this, newConfig)
              );
            }
          } catch (rejectedError) {
            promise = Promise.reject(rejectedError);
          }
          break;
        }
      }
      if (!promise) {
        try {
          promise = dispatchRequest.call(this, newConfig);
        } catch (error) {
          promise = Promise.reject(error);
        }
      }
      i = 0;
      len = responseInterceptorChain.length;
      while (i < len) {
        promise = promise.then(responseInterceptorChain[i++], responseInterceptorChain[i++]);
      }
      return promise;
    }
    getUri(config) {
      config = mergeConfig(this.defaults, config);
      assertValidRequestUrl(
        config,
        () => adapters_default.getAdapter(config.adapter || defaults_default.adapter, config)
      );
      const fullPath = buildFullPath(config.baseURL, config.url, config.allowAbsoluteUrls, config);
      return buildURL(fullPath, config.params, config.paramsSerializer);
    }
  };
  utils_default.forEach(["delete", "get", "head", "options"], function forEachMethodNoData(method) {
    Axios.prototype[method] = async function(url, config) {
      return this.request(
        mergeConfig(config || {}, {
          method,
          url,
          data: config && utils_default.hasOwnProp(config, "data") ? config.data : void 0
        })
      );
    };
  });
  utils_default.forEach(["post", "put", "patch", "query"], function forEachMethodWithData(method) {
    function generateHTTPMethod(isForm) {
      return async function httpMethod(url, data, config) {
        return this.request(
          mergeConfig(config || {}, {
            method,
            headers: isForm ? {
              "Content-Type": "multipart/form-data"
            } : {},
            url,
            data
          })
        );
      };
    }
    Axios.prototype[method] = generateHTTPMethod();
    if (method !== "query") {
      Axios.prototype[method + "Form"] = generateHTTPMethod(true);
    }
  });
  var Axios_default = Axios;

  // node_modules/axios/lib/cancel/CancelToken.js
  var CancelToken = class _CancelToken {
    constructor(executor) {
      if (typeof executor !== "function") {
        throw new TypeError("executor must be a function.");
      }
      let resolvePromise;
      this.promise = new Promise(function promiseExecutor(resolve) {
        resolvePromise = resolve;
      });
      const token = this;
      this.promise.then((cancel) => {
        if (!token._listeners) return;
        let i = token._listeners.length;
        while (i-- > 0) {
          token._listeners[i](cancel);
        }
        token._listeners = null;
      });
      this.promise.then = (onfulfilled) => {
        let _resolve;
        const promise = new Promise((resolve) => {
          token.subscribe(resolve);
          _resolve = resolve;
        }).then(onfulfilled);
        promise.cancel = function reject() {
          token.unsubscribe(_resolve);
        };
        return promise;
      };
      executor(function cancel(message, config, request) {
        if (token.reason) {
          return;
        }
        token.reason = new CanceledError_default(message, config, request);
        resolvePromise(token.reason);
      });
    }
    /**
     * Throws a `CanceledError` if cancellation has been requested.
     */
    throwIfRequested() {
      if (this.reason) {
        throw this.reason;
      }
    }
    /**
     * Subscribe to the cancel signal
     */
    subscribe(listener) {
      if (this.reason) {
        listener(this.reason);
        return;
      }
      if (this._listeners) {
        this._listeners.push(listener);
      } else {
        this._listeners = [listener];
      }
    }
    /**
     * Unsubscribe from the cancel signal
     */
    unsubscribe(listener) {
      if (!this._listeners) {
        return;
      }
      const index = this._listeners.indexOf(listener);
      if (index !== -1) {
        this._listeners.splice(index, 1);
      }
    }
    toAbortSignal() {
      const controller = new AbortController();
      const abort = (err) => {
        controller.abort(err);
      };
      this.subscribe(abort);
      controller.signal.unsubscribe = () => this.unsubscribe(abort);
      return controller.signal;
    }
    /**
     * Returns an object that contains a new `CancelToken` and a function that, when called,
     * cancels the `CancelToken`.
     */
    static source() {
      let cancel;
      const token = new _CancelToken(function executor(c) {
        cancel = c;
      });
      return {
        token,
        cancel
      };
    }
  };
  var CancelToken_default = CancelToken;

  // node_modules/axios/lib/helpers/spread.js
  function spread(callback) {
    return function wrap(arr) {
      return callback.apply(null, arr);
    };
  }

  // node_modules/axios/lib/helpers/isAxiosError.js
  function isAxiosError(payload) {
    return utils_default.isObject(payload) && payload.isAxiosError === true;
  }

  // node_modules/axios/lib/helpers/HttpStatusCode.js
  var HttpStatusCode = {
    Continue: 100,
    SwitchingProtocols: 101,
    Processing: 102,
    EarlyHints: 103,
    Ok: 200,
    Created: 201,
    Accepted: 202,
    NonAuthoritativeInformation: 203,
    NoContent: 204,
    ResetContent: 205,
    PartialContent: 206,
    MultiStatus: 207,
    AlreadyReported: 208,
    ImUsed: 226,
    MultipleChoices: 300,
    MovedPermanently: 301,
    Found: 302,
    SeeOther: 303,
    NotModified: 304,
    UseProxy: 305,
    Unused: 306,
    TemporaryRedirect: 307,
    PermanentRedirect: 308,
    BadRequest: 400,
    Unauthorized: 401,
    PaymentRequired: 402,
    Forbidden: 403,
    NotFound: 404,
    MethodNotAllowed: 405,
    NotAcceptable: 406,
    ProxyAuthenticationRequired: 407,
    RequestTimeout: 408,
    Conflict: 409,
    Gone: 410,
    LengthRequired: 411,
    PreconditionFailed: 412,
    /**
     * @deprecated Use `ContentTooLarge` instead.
     */
    PayloadTooLarge: 413,
    ContentTooLarge: 413,
    UriTooLong: 414,
    UnsupportedMediaType: 415,
    RangeNotSatisfiable: 416,
    ExpectationFailed: 417,
    ImATeapot: 418,
    MisdirectedRequest: 421,
    /**
     * @deprecated Use `UnprocessableContent` instead.
     */
    UnprocessableEntity: 422,
    UnprocessableContent: 422,
    Locked: 423,
    FailedDependency: 424,
    TooEarly: 425,
    UpgradeRequired: 426,
    PreconditionRequired: 428,
    TooManyRequests: 429,
    RequestHeaderFieldsTooLarge: 431,
    UnavailableForLegalReasons: 451,
    InternalServerError: 500,
    NotImplemented: 501,
    BadGateway: 502,
    ServiceUnavailable: 503,
    GatewayTimeout: 504,
    HttpVersionNotSupported: 505,
    VariantAlsoNegotiates: 506,
    InsufficientStorage: 507,
    LoopDetected: 508,
    NotExtended: 510,
    NetworkAuthenticationRequired: 511,
    WebServerReturnsAnUnknownError: 520,
    WebServerIsDown: 521,
    ConnectionTimedOut: 522,
    OriginIsUnreachable: 523,
    TimeoutOccurred: 524,
    SslHandshakeFailed: 525,
    InvalidSslCertificate: 526
  };
  Object.entries(HttpStatusCode).forEach(([key, value]) => {
    if (HttpStatusCode[value] === void 0) {
      HttpStatusCode[value] = key;
    }
  });
  var HttpStatusCode_default = HttpStatusCode;

  // node_modules/axios/lib/axios.js
  function createInstance(defaultConfig) {
    const context = new Axios_default(defaultConfig);
    const instance = bind(Axios_default.prototype.request, context);
    utils_default.extend(instance, Axios_default.prototype, context, { allOwnKeys: true });
    utils_default.extend(instance, context, null, { allOwnKeys: true });
    instance.create = function create2(instanceConfig) {
      return createInstance(mergeConfig(defaultConfig, instanceConfig));
    };
    return instance;
  }
  var axios = createInstance(defaults_default);
  axios.Axios = Axios_default;
  axios.CanceledError = CanceledError_default;
  axios.CancelToken = CancelToken_default;
  axios.isCancel = isCancel;
  axios.VERSION = VERSION;
  axios.toFormData = toFormData_default;
  axios.AxiosError = AxiosError_default;
  axios.Cancel = axios.CanceledError;
  axios.all = function all(promises) {
    return Promise.all(promises);
  };
  axios.spread = spread;
  axios.isAxiosError = isAxiosError;
  axios.mergeConfig = mergeConfig;
  axios.AxiosHeaders = AxiosHeaders_default;
  axios.formToJSON = (thing) => formDataToJSON_default(utils_default.isHTMLForm(thing) ? new FormData(thing) : thing);
  axios.getAdapter = adapters_default.getAdapter;
  axios.HttpStatusCode = HttpStatusCode_default;
  axios.default = axios;
  var axios_default = axios;

  // node_modules/axios/index.js
  var {
    Axios: Axios2,
    AxiosError: AxiosError2,
    CanceledError: CanceledError2,
    isCancel: isCancel2,
    CancelToken: CancelToken2,
    VERSION: VERSION2,
    all: all2,
    Cancel,
    isAxiosError: isAxiosError2,
    spread: spread2,
    toFormData: toFormData2,
    AxiosHeaders: AxiosHeaders2,
    HttpStatusCode: HttpStatusCode2,
    formToJSON,
    getAdapter: getAdapter2,
    mergeConfig: mergeConfig2,
    create
  } = axios_default;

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

  // ../gandi-ide/custom-extension/extensions/YUEN/FeishuExtension/src/assets/icon.png
  var icon_default = "data:image/png;base64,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";

  // ../gandi-ide/custom-extension/extensions/YUEN/FeishuExtension/src/assets/cover.png
  var cover_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAABJIAAALQCAYAAADLrVpCAAAAAXNSR0IArs4c6QAAIABJREFUeF7s3WeQXed95/nfzbkTGokIRCAJMJOgGEVSIsUgSrYly2NLsjwey5JnxrJV3rE8O1O1Vd6d3dqqfTlVW/tiy2+2ZsoztmYsjyVZOVkUg0gxkwCRG7kRGmigu2865zxn639ONwmSAPp0972NDt/j6mqE557wOQ8s4of/839SYRiG4kAAAQQQQAABBBBAAAEEEEAAAQQQQGAagRRBEnMEAQQQQAABBBBAAAEEEEAAAQQQQCCJAEFSEiXGIIAAAggggAACCCCAAAIIIIAAAgiIIIlJgAACCCCAAAIIIIAAAggggAACCCCQSIAgKRETgxBAAAEEEEAAAQQQQAABBBBAAAEECJKYAwgggAACCCCAAAIIIIAAAggggAACiQQIkhIxMQgBBBBAAAEEEEAAAQQQQAABBBBAgCCJOYAAAggggAACCCCAAAIIIIAAAgggkEiAICkRE4MQQAABBBBAAAEEEEAAAQQQQAABBAiSmAMIIIAAAggggAACCCCAAAIIIIAAAokECJISMTEIAQQQQAABBBBAAAEEEEAAAQQQQIAgiTmAAAIIIIAAAggggAACCCCAAAIIIJBIgCApERODEEAAAQQQQAABBBBAAAEEEEAAAQQIkpgDCCCAAAIIIIAAAggggAACCCCAAAKJBAiSEjExCAEEEEAAAQQQQAABBBBAAAEEEECAIIk5gAACCCCAAAIIIIAAAggggAACCCCQSIAgKRETgxBAAAEEEEAAAQQQQAABBBBAAAEECJKYAwgggAACCCCAAAIIIIAAAggggAACiQQIkhIxMQgBBBBAAAEEEEAAAQQQQAABBBBAgCCJOYAAAggggAACCCCAAAIIIIAAAgggkEiAICkRE4MQQAABBBBAAAEEEEAAAQQQQAABBAiSmAMIIIAAAggggAACCCCAAAIIIIAAAokECJISMTEIAQQQQAABBBBAAAEEEEAAAQQQQIAgiTmAAAIIIIAAAggggAACCCCAAAIIIJBIgCApERODEEAAAQQQQAABBBBAAAEEEEAAAQQIkpgDCCCAAAIIIIAAAggggAACCCCAAAKJBAiSEjExCAEEEEAAAQQQQAABBBBAAAEEEECAIIk5gAACCCCAAAIIIIAAAggggAACCCCQSIAgKRETgxBAAAEEEEAAAQQQQAABBBBAAAEECJKYAwgggAACCCCAAAIIIIAAAggggAACiQQIkhIxMQgBBBBAAAEEEEAAAQQQQAABBBBAgCCJOYAAAggggAACCCCAAAIIIIAAAgggkEiAICkRE4MQQAABBBBAAAEEEEAAAQQQQAABBAiSmAMIIIAAAggggAACCCCAAAIIIIAAAokECJISMTEIAQQQQAABBBBAAAEEEEAAAQQQQIAgiTmAAAIIIIAAAggggAACCCCAAAIIIJBIgCApERODEEAAAQQQQAABBBBAAAEEEEAAAQQIkpgDCCCAAAIIIIAAAggggAACCCCAAAKJBAiSEjExCAEEEEAAAQQQQAABBBBAAAEEEECAIIk5gAACCCCAAAIIIIAAAggggAACCCCQSIAgKRETgxBAAAEEEEAAAQQQQAABBBBAAAEECJKYAwgggAACCCCAAAIIIIAAAggggAACiQQIkhIxMQgBBBBAAAEEEEAAAQQQQAABBBBAgCCJOYAAAggggAACCCCAAAIIIIAAAgggkEiAICkRE4MQQAABBBBAAAEEEEAAAQQQQAABBAiSmAMIIIAAAggggAACCCCAAAIIIIAAAokECJISMTEIAQQQQAABBBBAAAEEEEAAAQQQQIAgiTmAAAIIIIAAAggggAACCCCAAAIIIJBIgCApERODEEAAAQQQQAABBBBAAAEEEEAAAQQIkpgDCCCAAAIIIIAAAggggAACCCCAAAKJBAiSEjExCAEEEEAAAQQQQAABBBBAAAEEEECAIIk5gAACCCCAAAIIIIAAAggggAACCCCQSIAgKRETgxBAAAEEEEAAAQQQQAABBBBAAAEECJKYAwgggAACCCCAAAIIIIAAAggggAACiQQIkhIxMQgBBBBAAAEEEEAAAQQQQAABBBBAgCCJOYAAAggggAACCCCAAAIIIIAAAgggkEiAICkRE4MQQAABBBBAAAEEEEAAAQQQQAABBAiSmAMIIIAAAggggAACCCCAAAIIIIAAAokECJISMTEIAQQQQAABBBBAAAEEEEAAAQQQQIAgiTmAAAIIIIAAAggggAACCCCAAAIIIJBIgCApERODEEAAAQQQQAABBBBAAAEEEEAAAQQIkpgDCCCAAAIIIIAAAggggAACCCCAAAKJBAiSEjExCAEEEEAAAQQQQAABBBBAAAEEEECAIIk5gAACCCCAAAIIIIAAAggggAACCCCQSIAgKRETgxBAAAEEEEAAAQQQQAABBBBAAAEECJKYAwgggAACCCCAAAIIIIAAAggggAACiQQIkhIxMQgBBBBAAAEEEEAAAQQQQAABBBBAgCCJOYAAAggggAACCCCAAAIIIIAAAgggkEiAICkRE4MQQAABBBBAAAEEEEAAAQQQQAABBAiSmAMIIIAAAggggAACCCCAAAIIIIAAAokECJISMTEIAQQQQAABBBBAAAEEEEAAAQQQQIAgiTmAAAIIIIAAAggggAACCCCAAAIIIJBIgCApERODEEAAAQQQQAABBBBAAAEEEEAAAQQIkpgDCCCAAAIIIIAAAggggAACCCCAAAKJBAiSEjExCAEEEEAAAQQQQAABBBBAAAEEEECAIIk5gAACCCCAAAIIIIAAAggggAACCCCQSIAgKRETgxBAAAEEEEAAAQQQQAABBBBAAAEECJKYAwgggAACCCCAAAIIIIAAAggggAACiQQIkhIxMQgBBBBAAAEEEEAAAQQQQAABBBBAgCCJOYAAAggggAACCCCAAAIIIIAAAgggkEiAICkRE4MQQAABBBBAAAEEEEAAAQQQQAABBAiSmAMIIIAAAggggAACCCCAAAIIIIAAAokECJISMTEIAQQQQAABBBBAAAEEEEAAAQQQQIAgiTmAAAIIIIAAAggggAACCCCAAAIIIJBIgCApERODEEAAAQQQQAABBBBAAAEEEEAAAQQIkpgDCCCAAAIIIIAAAggggAACCCCAAAKJBAiSEjExCAEEEEAAAQQQQAABBBBAAAEEEECAIIk5gAACCCCAAAIIIIAAAggggAACCCCQSIAgKRETgxBAAAEEEEAAAQQQQAABBBBAAAEECJKYAwgggAACCCCAAAIIIIAAAggggAACiQQIkhIxMQgBBBBAAAEEEEAAAQQQQAABBBBAgCCJOYAAAggggAACCCCAAAIIIIAAAgggkEiAICkRE4MQQAABBBBAAAEEEEAAAQQQQAABBAiSmAMIIIAAAggggAACCCCAAAIIIIAAAokECJISMTEIAQQQQAABBBBAAAEEEEAAAQQQQIAgiTmAAAIIIIAAAggggAACCCCAAAIIIJBIgCApERODEEAAAQQQQAABBBBAAAEEEEAAAQQIkpgDCCCAAAIIIIAAAggggAACCCCAAAKJBAiSEjExCAEEEEAAAQQQQAABBBBAAAEEEECAIIk5gAACCCCAAAIIIIAAAggggAACCCCQSIAgKRETgxBAAAEEEEAAAQQQQAABBBBAAAEECJKYAwgggAACCCCAAAIIIIAAAggggAACiQQIkhIxMQgBBBBAAAEEEEAAAQQQQAABBBBAgCCJOYAAAggggAACCCCAAAIIIIAAAgggkEiAICkRE4MQQAABBBBAAAEEEEAAAQQQQAABBAiSmAMIIIAAAggggAACCCCAAAIIIIAAAokECJISMTEIAQQQQAABBBBAAAEEEEAAAQQQQIAgiTmAAAIIIIAAAggggAACCCCAAAIIIJBIgCApERODEEAAAQQQQAABBBBAAAEEEEAAAQQIkpgDCCCAAAIIIIAAAggggAACCCCAAAKJBAiSEjExCAEEEEAAAQQQQAABBBBAAAEEEECAIIk5gAACCCCAAAIIIIAAAggggAACCCCQSIAgKRETgxBAAAEEEEAAAQQQQAABBBBAAAEECJKYAwgggAACCCCAAAIIIIAAAggggAACiQQIkhIxMQgBBBBAAAEEEEAAAQQQQAABBBBAgCCJOYAAAggggAACCCCAAAIIIIAAAgggkEiAICkRE4MQQAABBBBAAAEEEEAAAQQQQAABBAiSmAMIIIAAAggggAACCCCAAAIIIIAAAokECJISMTEIAQQQQAABBBBAAAEEEEAAAQQQQIAgiTmAAAIIIIAAAggggAACCCCAAAIIIJBIgCApERODEEAAAQQQQAABBBBAAAEEEEAAAQQIkpgDCCCAAAIIIIAAAggggAACCCCAAAKJBAiSEjExCAEEEEAAAQQQQAABBBBAAAEEEECAIIk5gAACCCCAAAIIIIAAAggggAACCCCQSIAgKRETgxBAAAEEEEAAAQQQQAABBBBAAAEECJKYAwgggAACCCCAAAIIIIAAAggggAACiQQIkhIxMQgBBBBAAAEEEEAAAQQQQAABBBBAgCCJOYAAAggggAACCCCAAAIIIIAAAgggkEiAICkRE4MQQAABBBBAAAEEEEAAAQQQQAABBAiSmAMIIIAAAggggAACCCCAAAIIIIAAAokECJISMTEIAQQQQAABBBBAAAEEEEAAAQQQQIAgiTmAAAIIIIAAAggggAACCCCAAAIIIJBIgCApERODEEAAAQQQQAABBBBAAAEEEEAAAQQIkpgDCCCAAAIIIIAAAggggAACCCCAAAKJBAiSEjExCAEEEEAAAQQQQAABBBBAAAEEEECAIIk5gAACCCCAAAIIIIAAAggggAACCCCQSIAgKRETgxBAAAEEEEAAAQQQQAABBBBAAAEECJKYAwgggAACCCCAAAIIIIAAAggggAACiQQIkhIxMQgBBBBAAAEEEEAAAQQQQAABBBBAgCCJOYAAAggggAACCCCAAAIIIIAAAgggkEiAICkRE4MQQAABBBBAAAEEEEAAAQQQQAABBAiSmAMIIIAAAggggAACCCCAAAIIIIAAAokECJISMTEIAQQQQAABBBBAAAEEEEAAAQQQQIAgiTmAAAIIIIAAAggggAACCCCAAAIIIJBIgCApERODEEAAAQQQQAABBBBAAAEEEEAAAQQIkpgDCCCAAAIIIIAAAggggAACCCCAAAKJBAiSEjExCAEEEEAAAQQQQAABBBBAAAEEEECAIIk5gAACCCCAAAIIIIAAAggggAACCCCQSIAgKRETgxBAAAEEEEAAAQQQQAABBBBAAAEECJKYAwgggAACCCCAAAIIIIAAAggggAACiQQIkhIxMQgBBBBAAAEEEEAAAQQQQAABBBBAgCCJOYAAAggggAACCCCAAAIIIIAAAgggkEiAICkRE4MQQAABBBBAAAEEEEAAAQQQQAABBAiSmAMIIIAAAggggAACCCCAAAIIIIAAAokECJISMTEIAQQQQAABBBBAAAEEEEAAAQQQQIAgiTmAAAIIIIAAAggggAACCCCAAAIIIJBIgCApERODEEAAAQQQQAABBBBAAAEEEEAAAQQIkpgDCCCAAAIIIIAAAggggAACCCCAAAKJBAiSEjExCAEEEEAAAQQQQAABBBBAAAEEEECAIIk5gAACCCCAAAIIIIAAAggggAACCCCQSIAgKRETgxBAAAEEEEAAAQQQQAABBBBAAAEECJKYAwgggAACCCCAAAIIIIAAAggggAACiQQIkhIxMQgBBBBAAAEEEEAAAQQQQAABBBBAgCCJOYAAAggggAACCCCAAAIIIIAAAgggkEiAICkRE4MQQAABBBBAAAEEEEAAAQQQQAABBAiSmAMIIIAAAggggAACCCCAAAIIIIAAAokECJISMTEIAQQQQAABBBBAAAEEEEAAAQQQQIAgiTmAAAIIIIAAAggggAACCCCAAAIIIJBIgCApERODEEAAAQQQQAABBBBAAAEEEEAAAQQIkpgDCCCAAAIIIIAAAggggAACCCCAAAKJBAiSEjExCAEEEEAAAQQQQAABBBBAAAEEEECAIIk5gAACCCCAAAIIIIAAAggggAACCCCQSIAgKRETgxBAAAEEEEAAAQQQQAABBBBAAAEECJKYAwgggAACCCCAAAIIIIAAAggggAACiQQIkhIxMQgBBBBAAAEEEEAAAQQQQAABBBBAgCCJOYAAAggggAACCCCAAAIIIIAAAgggkEiAICkRE4MQQAABBBBAAAEEEEAAAQQQQAABBAiSmAMIIIAAAggggAACCCCAAAIIIIAAAokECJISMTEIAQQQQAABBBBAAAEEEEAAAQQQQIAgiTmAAAIIIIAAAggggAACCCCAAAIIIJBIgCApERODEEAAAQQQQAABBBBAAAEEEEAAAQQIkpgDCCCAAAIIIIAAAggggAACCCCAAAKJBAiSEjExCAEEEEAAAQQQQAABBBBAAAEEEECAIIk5gAACCCCAAAIIIIAAAggggAACCCCQSIAgKRETgxBAAAEEEEAAAQQQQAABBBBAAAEECJKYAwgggAACCCCAAAIIIIAAAggggAACiQQIkhIxMQgBBBBAAAEEEEAAAQQQQAABBBBAgCCJOYAAAggggAACCCCAAAIIIIAAAgggkEiAICkRE4MQQAABBBBAAAEEEEAAAQQQQAABBAiSmAMIIIAAAggggAACCCCAAAIIIIAAAokECJISMTEIAQQQQAABBBBAAAEEEEAAAQQQQIAgiTmAAAIIIIAAAggggAACCCCAAAIIIJBIgCApERODEEAAAQQQQAABBBBAAAEEEEAAAQQIkpgDCCCAAAIIIIAAAggggAACCCCAAAKJBAiSEjExCAEEEEAAAQQQQAABBBBAAAEEEECAIIk5gAACCCCAAAIIIIAAAggggAACCCCQSIAgKRETgxBAAAEEEEAAAQQQQAABBBBAAAEECJKYAwgggAACCCCAAAIIIIAAAggggAACiQQIkhIxMQgBBBBAAAEEEEAAAQQQQAABBBBAgCCJOYAAAggggAACCCCAAAIIIIAAAgggkEiAICkRE4MQQAABBBBAAAEEEEAAAQQQQAABBAiSmAMIIIAAAggggAACCCCAAAIIIIAAAokECJISMTEIAQQQQAABBBBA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2r56cfLPP4WSAAECBAgQIECAAIEqBARJVajrkwABAgSyamfyw9XJyh3J1oPJqdPJ+5/gMmpwct305K55yR1zARIgQIAAAQIECBAgUIWAIKkKdX0SIECAQA4eay5ze+CtZNnWZMO+5PQnJEnjhyVfWtA8se3KqQAJECBAgAABAgQIEKhCQJBUhbo+CRAgQKAh8P77zRCpLHN7dlOypyM5/DGnuU0Zkfzh1cni6cn00QAJECBAgAABAgQIEKhCQJBUhbo+CRAgQOBXBN7clXz/9eSVD5a5lYDpw5OTyp7aM0Yn//rm5IqpydCBAAkQIECAAAECBAgQqEJAkFSFuj4JECBA4FcEDhxLthxIHn4nWbol2bw/OXH6lx8ZPzS5dFLyJ4uT+eOd1ub1IUCAAAECBAgQIFCVgCCpKnn9EiBAgMA/ESgh0nObmkvddnX88jS3Eh4tntY8rc2yNi8OAQIECBAgQIAAgeoEBEnV2euZAAECBH5NoGy2/fae5jK3FTuSTfubH7huWnLHnOS22cnEEdgIECBAgAABAgQIEKhKQJBUlbx+CRAgQOAjBcppbuv2Jk9saM5M2nqgGSDde0mycFIycjA4AgQIECBAgAABAgSqEhAkVSWvXwIECBD4RIFlW5KnNzb3TCpB0jcuTSYOTwa3gyNAgAABAgQIECBAoCoBQVJV8volQIAAgU8UOH4q2bAv+cc3kkVTkzvnJe1t0AgQIECAAAECBAgQqFJAkFSlvr4JECBA4BMFDh9P3nkvmTA8mTEaFgECBAgQIECAAAECVQsIkqqugP4JECBAgAABAgQIECBAgAABAjURECTVpFCGSYAAAQIECBAgQIAAAQIECBCoWkCQVHUF9E+AAAECBAgQIECAAAECBAgQqImAIKkmhTJMAgQIECBAgAABAgQIECBAgEDVAoKkqiugfwIECBAgQIAAAQIECBAgQIBATQQESTUplGESIECAAAECBAgQIECAAAECBKoWECRVXQH9EyBAgAABAgQIECBAgAABAgRqIiBIqkmhDJMAAQIECBAgQIAAAQIECBAgULWAIKnqCuifAAECBAgQIECAAAECBAgQIFATAUFSTQplmAQIECBAgAABAgQIECBAgACBqgUESVVXQP8ECBAgQIAAAQIECBAgQIAAgZoICJJqUijDJECAAAECBAgQIECAAAECBAhULSBIqroC+idAgAABAgQIECBAgAABAgQI1ERAkFSTQhkmAQIECBAgQIAAAQIECBAgQKBqAUFS1RXQPwECBAgQIECAAAECBAgQIECgJgKCpJoUyjAJECBAgAABAgQIECBAgAABAlULCJKqroD+CRAgQIAAAQIECBAgQIAAAQI1ERAk1aRQhkmAAAECBAgQIECAAAECBAgQqFpAkFR1BfRPgAABAgQIECBAgAABAgQIEKiJgCCpJoUyTAIECBAgQIAAAQIECBAgQIBA1QKCpKoroH8CBAgQIECAAAECBAgQIECAQE0EBEk1KZRhEiBAgAABAgQIECBAgAABAgSqFhAkVV0B/RMgQIAAAQIECBAgQIAAAQIEaiIgSKpJoQyTAAECBAgQIECAAAECBAgQIFC1gCCp6gronwABAgQIECBAgAABAgQIECBQEwFBUk0KZZgECBAgQIAAAQIECBAgQIAAgaoFBElVV0D/BAgQIECAAAECBAgQIECAAIGaCAiSalIowyRAgAABAgQIECBAgAABAgQIVC0gSKq6AvonQIAAAQIECBAgQIAAAQIECNREQJBUk0IZJgECBAgQIECAAAECBAgQIECgagFBUtUV0D8BAgQIECBAgAABAgQIECBAoCYCgqSaFMowCRAgQIAAAQIECBAgQIAAAQJVCwiSqq6A/gkQIECAAAECBAgQIECAAAECNREQJNWkUIZJgAABAgQIECBAgAABAgQIEKhaQJBUdQX0T4AAAQIECBAgQIAAAQIECBCoiYAgqSaFMkwCBAgQIECAAAECBAgQIECAQNUCgqSqK6B/AgQIECBAgAABAgQIECBAgEBNBARJNSmUYRIgQIAAAQIECBAgQIAAAQIEqhYQJFVdAf0TIECAAAECBAgQIECAAAECBGoiIEiqSaEMkwABAgQIECBAgAABAgQIECBQtYAgqeoK6J8AAQIECBAgQIAAAQIECBAgUBMBQVJNCmWYBAgQIECAAAECBAgQIECAAIGqBQRJVVdA/wQIECBAgAABAgQIECBAgACBmggIkmpSKMMkQIAAAQIECBAgQIAAAQIECFQtIEiqugL6J0CAAAECBAgQIECAAAECBAjURECQVJNCGSYBAgQIECBAgAABAgQIECBAoGoBQVLVFdA/AQIECBAgQIAAAQIECBAgQKAmAoKkmhTKMAkQIECAAAECBAgQIECAAAECVQsIkqqugP4JECBAgAABAgQIECBAgAABAjURECTVpFCGSYAAAQIECBAgQIAAAQIECBCoWkCQVHUF9E+AAAECBAgQIECAAAECBAgQqImAIKkmhTJMAgQIECBAgAABAgQIECBAgEDVAoKkqiugfwIECBAgQIAAAQIECBAgQIBATQQESTUplGESIECAAAECBAgQIECAAAECBKoWECRVXQH9EyBAgAABAgQIECBAgAABAgRqIiBIqkmhDJMAAQIECBAgQIAAAQIECBAgULWAIKnqCuifAAECBAgQIECAAAECBAgQIFATAUFSTQplmAQIECBAgAABAgQIECBAgACBqgUESVVXQP8ECBAgQIAAAQIECBAgQIAAgZoICJJqUijDJECAAAECBAgQIECAAAECBAhULSBIqroC+idAgAABAgQIECBAgAABAgQI1ERAkFSTQhkmAQIECBAgQIAAAQIECBAgQKBqAUFS1RXQPwECBAgQIECAAAECBAgQIECgJgKCpJoUyjAJECBAgAABAgQIECBAgAABAlULCJKqroD+CRAgQIAAAQIECBAgQIAAAQI1ERAk1aRQhkmAAAECBAgQIECAAAECBAgQqFpAkFR1BfRPgAABAgQIECBAgAABAgQIEKiJgCCpJoUyTAIECBAgQIAAAQIECBAgQIBA1QKCpKoroH8CBAgQIECAAAECBAgQIECAQE0EBEk1KZRhEiBAgAABAgQIECBAgAABAgSqFhAkVV0B/RMgQIAAAQIECBAgQIAAAQIEaiIgSKpJoQyTAAECBAgQIECAAAECBAgQIFC1gCCp6gronwABAgQIECBAgAABAgQIECBQEwFBUk0KZZgECBAgQIAAAQIECBAgQIAAgaoFBElVV0D/BAgQIECAAAECBAgQIECAAIGaCAiSalIowyRAgAABAgQIECBAgAABAgQIVC0gSKq6AvonQIAAAQIECBAgQIAAAQIECNREQJBUk0IZJgECBAgQIECAAAECBAgQIECgagFBUtUV0D8BAgQIECBAgAABAgQIECBAoCYCgqSaFMowCRAgQIAAAQIECBAgQIAAAQJVCwiSqq6A/gkQIECAAAECBAgQIECAAAECNREQJNWkUIZJgAABAgQIECBAgAABAgQIEKhaQJBUdQX0T4AAAQIECBAgQIAAAQIECBCoiYAgqSaFMkwCBAgQIECAAAECBAgQIECAQNUCgqSqK6B/AgQIECBAgAABAgQIECBAgEBNBARJNSmUYRIgQIAAAQIECBAgQIAAAQIEqhYQJFVdAf0TIECAAAECBAgQIECAAAECBGoiIEiqSaEMkwABAgQIECBAgAABAgQIECBQtYAgqeoK6J8AAQIECBAgQIAAAQIECBAgUBMBQVJNCmWYBAgQIECAAAECBAgQIECAAIGqBQRJVVdA/wQIECBAgAABAgQIECBAgACBmggIkmpSKMMkQIAAAQIECBAgQIAAAQIECFQtIEiqugL6J0CAAAECBAgQIECAAAECBAjURECQVJNCGSYBAgQIECBAgAABAgQIECBAoGoBQVLVFdA/AQIECBAgQIAAAQIECBAgQKAmAoKkmhTKMAkQIECAAAECBAgQIECAAAECVQsIkqqugP4JECBAgAABAgQIECBAgAABAjURECTVpFCGSYAAAQIECBAgQIAAAQIECBCoWkCQVHUF9E+AAAECBAgQIECAAAECBAgQqImAIKkmhTJMAgQIECBAgAABAgQIECBAgEDVAoKkqiugfwIECBAgQIAAAQIECBAgQIBATQQESTUplGESIECAAAECBAgQIECAAAECBKoWECRVXQH9EyBAgAABAgQIECBAgAABAgRqIiBIqkmhDJMAAQIECBAgQIAAAQIECBAgULWAIKnqCuifAAECBAgQIECAAAECBAgQIFATAUFSTQplmAQIECBAgAABAgQIECBAgACBqgUESVVXQP8ECBAgQIAAAQIECBAgQIAAgZoICJJqUijDJECAAAECBAgQIECAAAECBAhULSBIqroC+idAgAABAgQIECBAgAABAgQI1ERAkFSTQhkmAQIECBAgQIAAAQIECBAgQKBqAUFS1RXQPwECBAgQIECAAAECBAgQIECgJgKCpJoUyjAJECBAgAABAgQIECBAgAABAlULCJKqroD+CRAgQIAAAQIECBAgQIAAAQI1ERAk1aRQhkmAAAECBAgQIECAAAECBAgQqFpAkFSH6gNdAAAI+ElEQVR1BfRPgAABAgQIECBAgAABAgQIEKiJgCCpJoUyTAIECBAgQIAAAQIECBAgQIBA1QKCpKoroH8CBAgQIECAAAECBAgQIECAQE0EBEk1KZRhEiBAgAABAgQIECBAgAABAgSqFhAkVV0B/RMgQIAAAQIECBAgQIAAAQIEaiIgSKpJoQyTAAECBAgQIECAAAECBAgQIFC1gCCp6gronwABAgQIECBAgAABAgQIECBQEwFBUk0KZZgECBAgQIAAAQIECBAgQIAAgaoFBElVV0D/BAgQIECAAAECBAgQIECAAIGaCAiSalIowyRAgAABAgQIECBAgAABAgQIVC0gSKq6AvonQIAAAQIECBAgQIAAAQIECNREQJBUk0IZJgECBAgQIECAAAECBAgQIECgagFBUtUV0D8BAgQIECBAgAABAgQIECBAoCYCgqSaFMowCRAgQIAAAQIECBAgQIAAAQJVCwiSqq6A/gkQIECAAAECBAgQIECAAAECNREQJNWkUIZJgAABAgQIECBAgAABAgQIEKhaQJBUdQX0T4AAAQIECBAgQIAAAQIECBCoiYAgqSaFMkwCBAgQIECAAAECBAgQIECAQNUCgqSqK6B/AgQIECBAgAABAgQIECBAgEBNBARJNSmUYRIgQIAAAQIECBAgQIAAAQIEqhYQJFVdAf0TIECAAAECBAgQIECAAAECBGoiIEiqSaEMkwABAgQIECBAgAABAgQIECBQtYAgqeoK6J8AAQIECBAgQIAAAQIECBAgUBMBQVJNCmWYBAgQIECAAAECBAgQIECAAIGqBQRJVVdA/wQIECBAgAABAgQIECBAgACBmggIkmpSKMMkQIAAAQIECBAgQIAAAQIECFQtIEiqugL6J0CAAAECBAgQIECAAAECBAjURECQVJNCGSYBAgQIECBAgAABAgQIECBAoGoBQVLVFdA/AQIECBAgQIAAAQIECBAgQKAmAoKkmhTKMAkQIECAAAECBAgQIECAAAECVQsIkqqugP4JECBAgAABAgQIECBAgAABAjURECTVpFCGSYAAAQIECBAgQIAAAQIECBCoWkCQVHUF9E+AAAECBAgQIECAAAECBAgQqImAIKkmhTJMAgQIECBAgAABAgQIECBAgEDVAoKkqiugfwIECBAgQIAAAQIECBAgQIBATQQESTUplGESIECAAAECBAgQIECAAAECBKoWECRVXQH9EyBAgAABAgQIECBAgAABAgRqIiBIqkmhDJMAAQIECBAgQIAAAQIECBAgULWAIKnqCuifAAECBAgQIECAAAECBAgQIFATAUFSTQplmAQIECBAgAABAgQIECBAgACBqgUESVVXQP8ECBAgQIAAAQIECBAgQIAAgZoICJJqUijDJECAAAECBAgQIECAAAECBAhULSBIqroC+idAgAABAgQIECBAgAABAgQI1ERAkFSTQhkmAQIECBAgQIAAAQIECBAgQKBqAUFS1RXQPwECBAgQIECAAAECBAgQIECgJgKCpJoUyjAJECBAgAABAgQIECBAgAABAlULCJKqroD+CRAgQIAAAQIECBAgQIAAAQI1ERAk1aRQhkmAAAECBAgQIECAAAECBAgQqFpAkFR1BfRPgAABAgQIECBAgAABAgQIEKiJgCCpJoUyTAIECBAgQIAAAQIECBAgQIBA1QKCpKoroH8CBAgQIECAAAECBAgQIECAQE0EBEk1KZRhEiBAgAABAgQIECBAgAABAgSqFhAkVV0B/RMgQIAAAQIECBAgQIAAAQIEaiIgSKpJoQyTAAECBAgQIECAAAECBAgQIFC1gCCp6gronwABAgQIECBAgAABAgQIECBQEwFBUk0KZZgECBAgQIAAAQIECBAgQIAAgaoFBElVV0D/BAgQIECAAAECBAgQIECAAIGaCAiSalIowyRAgAABAgQIECBAgAABAgQIVC0gSKq6AvonQIAAAQIECBAgQIAAAQIECNREQJBUk0IZJgECBAgQIECAAAECBAgQIECgagFBUtUV0D8BAgQIECBAgAABAgQIECBAoCYCgqSaFMowCRAgQIAAAQIECBAgQIAAAQJVCwiSqq6A/gkQIECAAAECBAgQIECAAAECNREQJNWkUIZJgAABAgQIECBAgAABAgQIEKhaQJBUdQX0T4AAAQIECBAgQIAAAQIECBCoiYAgqSaFMkwCBAgQIECAAAECBAgQIECAQNUCgqSqK6B/AgQIECBAgAABAgQIECBAgEBNBARJNSmUYRIgQIAAAQIECBAgQIAAAQIEqhYQJFVdAf0TIECAAAECBAgQIECAAAECBGoiIEiqSaEMkwABAgQIECBAgAABAgQIECBQtYAgqeoK6J8AAQIECBAgQIAAAQIECBAgUBMBQVJNCmWYBAgQIECAAAECBAgQIECAAIGqBQRJVVdA/wQIECBAgAABAgQIECBAgACBmggIkmpSKMMkQIAAAQIECBAgQIAAAQIECFQtIEiqugL6J0CAAAECBAgQIECAAAECBAjURECQVJNCGSYBAgQIECBAgAABAgQIECBAoGoBQVLVFdA/AQIECBAgQIAAAQIECBAgQKAmAoKkmhTKMAkQIECAAAECBAgQIECAAAECVQsIkqqugP4JECBAgAABAgQIECBAgAABAjURECTVpFCGSYAAAQIECBAgQIAAAQIECBCoWkCQVHUF9E+AAAECBAgQIECAAAECBAgQqImAIKkmhTJMAgQIECBAgAABAgQIECBAgEDVAoKkqiugfwIECBAgQIAAAQIECBAgQIBATQQESTUplGESIECAAAECBAgQIECAAAECBKoWECRVXQH9EyBAgAABAgQIECBAgAABAgRqIiBIqkmhDJMAAQIECBAgQIAAAQIECBAgULWAIKnqCuifAAECBAgQIECAAAECBAgQIFATAUFSTQplmAQIECBAgAABAgQIECBAgACBqgUESVVXQP8ECBAgQIAAAQIECBAgQIAAgZoICJJqUijDJECAAAECBAgQIECAAAECBAhULSBIqroC+idAgAABAgQIECBAgAABAgQI1ETg/wd4ea59qrJA7gAAAABJRU5ErkJggg==";

  // ../gandi-ide/custom-extension/extensions/YUEN/FeishuExtension/src/constants.js
  var extensionNS = "YUEN";
  var extensionId = `${extensionNS}.feishu${false ? "1" : ""}`;

  // ../gandi-ide/custom-extension/extensions/YUEN/FeishuExtension/src/extension.js
  var { BlockType, ArgumentType } = window.Scratch;
  var FeishuExtension = class {
    constructor(runtime) {
      this.runtime = runtime;
      this._formatMessage = ((l10n) => {
        Object.keys(l10n).forEach((lang) => {
          let _temp = l10n[lang];
          l10n[lang] = {};
          Object.keys(_temp).forEach((key) => {
            l10n[lang][`${extensionId}.${key}`] = _temp[key];
          });
        });
        return this.runtime.getFormatMessage(l10n);
      })({
        en: {
          name: "Feishu",
          docsUrl: "https://learn.ccw.site/article/e895cb95-cc0c-47a0-9bbb-a5aabf82750d",
          // Message
          "tag.message": "\u{1F4F0} Message",
          "block.triggerWebhook.message": "Trigger Group Custom Bot WebHook [ID] With Send Text [TEXT]",
          "block.triggerWebhook.atUser": "Trigger Group Custom Bot WebHook [ID] With @[USER_NAME]([USER_ID]) And Send Text [TEXT]",
          "block.triggerWebhook.image": "Trigger Group Custom Bot WebHook [ID] With Send Image [IMAGE_KEY]",
          "block.triggerWebhook.card": "Trigger Group Custom Bot WebHook [ID] With Send Card [CARD_ID]",
          // Card
          "tag.card": "\u{1F516} Card",
          "block.card.set": "Set Card [ID] `s [TYPE] To [DATA]",
          "block.card.create": "Create Card [ID]",
          "block.card.join": "Add Commponent [TYPE] Params [DATA] To Card [ID]",
          "block.card.remove": "Remove Card [ID] `S [TYPE] Commponent(s)",
          // Set Cart Config Menu
          "menu.card.set.template": "HeaderTemplate",
          "menu.card.set.title": "HeaderTitle",
          "menu.card.set.config": "CardConfig",
          // Remove Card Component Menu
          "menu.card.remove.last": "Last",
          "menu.card.remove.all": "All",
          // Add Card Component Menu
          "menu.card.component.div": "Container",
          "menu.card.component.markdown": "MarkDown",
          "menu.card.component.plain_text": "Text",
          "menu.card.component.img": "Image",
          "menu.card.component.hr": "Divider",
          "menu.card.component.action": "Button",
          "menu.card.component.lark_md": "Rich Text",
          "menu.card.component.note": "Note",
          // Shortcut
          "tag.shortcut": "\u2708 Shortcut",
          "block.triggerWebhook.json": "Trigger Shortcut Bot webhook [ID] With Params [DATA]",
          // Some Constant Variable
          "defaultValue.text": "Hello!",
          "resultMessage.emptyMenu": "Has no content",
          "block.switch": "[STATE] Request"
        },
        "zh-cn": {
          name: "\u98DE\u4E66",
          docsUrl: "https://learn.ccw.site/article/7795eb4b-170b-435b-bca3-8b7d4e0c24f8",
          // 消息
          "tag.message": "\u{1F4F0} \u6D88\u606F",
          "block.triggerWebhook.message": "\u89E6\u53D1\u7FA4\u673A\u5668\u4EBAwebhook [ID] \u5E76\u53D1\u9001\u6587\u672C [TEXT]",
          "block.triggerWebhook.atUser": "\u89E6\u53D1webhook [ID] \u5E76@[USER_NAME]([USER_ID]) \u53D1\u9001\u6587\u672C [TEXT]",
          "block.triggerWebhook.image": "\u89E6\u53D1webhook [ID] \u5E76\u53D1\u9001\u56FE\u50CF [IMAGE_KEY]",
          "block.triggerWebhook.card": "\u89E6\u53D1webhook [ID] \u5E76\u53D1\u9001\u5361\u7247 [CARD_ID]",
          // 卡片
          "tag.card": "\u{1F516} \u5361\u7247",
          "block.card.set": "\u8BBE\u7F6E\u5361\u7247 [ID] \u7684 [TYPE] \u4E3A [DATA]",
          "block.card.create": "\u521B\u5EFA\u5361\u7247 [ID]",
          "block.card.join": "\u5C06\u7EC4\u4EF6 [TYPE] \u53C2\u6570 [DATA] \u6DFB\u52A0\u5230\u5361\u7247 [ID]",
          "block.card.remove": "\u79FB\u9664\u5361\u7247 [ID] \u7684 [TYPE] \u7EC4\u4EF6",
          // 设置卡片参数菜单
          "menu.card.set.template": "\u5934\u90E8\u6A21\u677F",
          "menu.card.set.title": "\u5934\u90E8\u6807\u9898",
          "menu.card.set.config": "\u5361\u7247\u914D\u7F6E",
          // 移除卡片组件菜单
          "menu.card.remove.last": "\u6700\u540E\u4E00\u4E2A",
          "menu.card.remove.all": "\u6240\u6709",
          // 新增卡片组件菜单
          "menu.card.component.div": "\u5BB9\u5668",
          "menu.card.component.markdown": "MarkDown",
          "menu.card.component.plain_text": "\u6587\u672C",
          "menu.card.component.img": "\u56FE\u7247",
          "menu.card.component.hr": "\u5206\u5272\u7EBF",
          "menu.card.component.action": "\u6309\u94AE",
          "menu.card.component.lark_md": "\u5BCC\u6587\u672C",
          "menu.card.component.note": "\u5907\u6CE8",
          // 捷径
          "tag.shortcut": "\u2708 \u6377\u5F84",
          "block.triggerWebhook.json": "\u89E6\u53D1\u6377\u5F84webhook [ID] \u5E76\u4F20\u53C2 [DATA]",
          // 一些常量
          "defaultValue.text": "\u4F60\u597D\uFF01",
          "resultMessage.emptyMenu": "\u6CA1\u6709\u5185\u5BB9",
          "block.switch": "[STATE] \u8BF7\u6C42"
        }
      });
      this.app = axios_default.create();
      this.requestSwitch = false;
      this.customCards = {
        myCard: {
          config: {},
          elements: [
            {
              tag: "div",
              text: {
                content: "**\u5185\u5BB9**",
                tag: "lark_md"
              }
            }
          ],
          header: {
            template: "blue",
            title: {
              content: "\u6211\u7684\u5361\u7247",
              tag: "plain_text"
            }
          }
        }
      };
    }
    fm(id) {
      id = `${extensionId}.${id}`;
      return this._formatMessage({
        id,
        default: id,
        description: id
      });
    }
    cloneReporterBlocks(blocks, blockTypes, filterHideBlockTypes, beforeBlockType) {
      if (typeof blocks !== "object" || typeof blockTypes !== "object") return [];
      let _clonedBlocks = [];
      blocks.forEach((block) => {
        for (const i in blockTypes) {
          if (block.opcode && block.blockType) {
            _clonedBlocks.push({
              ...block,
              opcode: beforeBlockType === blockTypes[i] ? block.opcode : block.opcode + blockTypes[i],
              blockType: blockTypes[i],
              hideFromPalette: filterHideBlockTypes.includes(blockTypes[i]) ? true : false
            });
            this[beforeBlockType === blockTypes[i] ? block.opcode : block.opcode + blockTypes[i]] = this[block.opcode];
          }
        }
      });
      return _clonedBlocks;
    }
    getHats() {
      return [];
    }
    getInfo() {
      const triggerWebhookMessage = {
        opcode: "triggerWebhookMessage",
        blockType: BlockType.REPORTER,
        hideFromPalette: true,
        text: this.fm("block.triggerWebhook.message"),
        arguments: {
          ID: {
            type: ArgumentType.STRING,
            defaultValue: ""
          },
          TEXT: {
            type: ArgumentType.STRING,
            defaultValue: this.fm("defaultValue.text")
          }
        }
      };
      const triggerWebhookAtUser = {
        opcode: "triggerWebhookAtUser",
        blockType: BlockType.REPORTER,
        hideFromPalette: true,
        text: this.fm("block.triggerWebhook.atUser"),
        arguments: {
          ID: {
            type: ArgumentType.STRING,
            defaultValue: ""
          },
          USER_ID: {
            type: ArgumentType.STRING,
            defaultValue: "all"
          },
          USER_NAME: {
            type: ArgumentType.STRING,
            defaultValue: "\u6240\u6709\u4EBA"
          },
          TEXT: {
            type: ArgumentType.STRING,
            defaultValue: this.fm("defaultValue.text")
          }
        }
      };
      const triggerWebhookImage = {
        opcode: "triggerWebhookImage",
        blockType: BlockType.REPORTER,
        text: this.fm("block.triggerWebhook.image"),
        hideFromPalette: true,
        arguments: {
          ID: {
            type: ArgumentType.STRING,
            defaultValue: ""
          },
          IMAGE_KEY: {
            type: ArgumentType.STRING,
            defaultValue: "img_v3_025j_16d1594a-f4d1-455f-a339-a1c5cfb24deg"
          }
        }
      };
      const triggerWebhookCard = {
        opcode: "triggerWebhookCard",
        blockType: BlockType.REPORTER,
        hideFromPalette: true,
        text: this.fm("block.triggerWebhook.card"),
        arguments: {
          ID: {
            type: ArgumentType.STRING,
            defaultValue: ""
          },
          CARD_ID: {
            type: ArgumentType.STRING,
            menu: "CARD_ID"
          }
        }
      };
      const cardCreate = {
        opcode: "cardCreate",
        blockType: BlockType.COMMAND,
        text: this.fm("block.card.create"),
        arguments: {
          ID: {
            type: ArgumentType.STRING,
            defaultValue: "myCard1"
          }
        }
      };
      const cardSet = {
        opcode: "cardSet",
        blockType: BlockType.COMMAND,
        text: this.fm("block.card.set"),
        arguments: {
          ID: {
            type: ArgumentType.STRING,
            menu: "CARD_ID"
          },
          TYPE: {
            type: ArgumentType.STRING,
            menu: "CARD_CONFIG_TYPE"
          },
          DATA: {
            type: ArgumentType.STRING,
            defaultValue: '{"wide_screen_mode":true}'
          }
        }
      };
      const cardJoin = {
        opcode: "cardJoin",
        blockType: BlockType.COMMAND,
        text: this.fm("block.card.join"),
        arguments: {
          TYPE: {
            type: ArgumentType.STRING,
            menu: "CARD_COMPONENT_TYPE"
          },
          DATA: {
            type: ArgumentType.STRING,
            defaultValue: '{"content":"\u6211\u7684\u5361\u7247"}'
          },
          ID: {
            type: ArgumentType.STRING,
            menu: "CARD_ID"
          }
        }
      };
      const cardRemove = {
        opcode: "cardRemove",
        blockType: BlockType.COMMAND,
        text: this.fm("block.card.remove"),
        arguments: {
          ID: {
            type: ArgumentType.STRING,
            menu: "CARD_ID"
          },
          TYPE: {
            type: ArgumentType.STRING,
            menu: "CARD_REMOVE_TYPE"
          }
        }
      };
      const triggerWebhookJson = {
        opcode: "triggerWebhookJson",
        blockType: BlockType.REPORTER,
        hideFromPalette: true,
        text: this.fm("block.triggerWebhook.json"),
        arguments: {
          ID: {
            type: ArgumentType.STRING,
            defaultValue: ""
          },
          DATA: {
            type: ArgumentType.STRING,
            defaultValue: "{}"
          }
        }
      };
      const switchRequest = {
        opcode: "switchRequest",
        blockType: BlockType.COMMAND,
        text: this.fm("block.switch"),
        arguments: {
          STATE: {
            type: ArgumentType.STRING,
            menu: "SWITCH_LIST"
          }
        }
      };
      return {
        id: extensionId,
        name: this.fm("name"),
        blockIconURI: icon_default,
        menuIconURI: icon_default,
        docsURI: this.fm("docsUrl"),
        color1: "#8eace1",
        color2: "#86a2d4",
        blocks: [
          switchRequest,
          "---" + this.fm("tag.message"),
          ...this.cloneReporterBlocks(
            [
              triggerWebhookMessage,
              triggerWebhookAtUser,
              triggerWebhookImage,
              triggerWebhookCard
            ],
            [BlockType.REPORTER, BlockType.COMMAND],
            [BlockType.REPORTER],
            BlockType.REPORTER
          ),
          "---" + this.fm("tag.card"),
          cardCreate,
          cardSet,
          cardJoin,
          cardRemove,
          "---" + this.fm("tag.shortcut"),
          ...this.cloneReporterBlocks(
            [triggerWebhookJson],
            [BlockType.REPORTER, BlockType.COMMAND],
            [BlockType.REPORTER],
            BlockType.REPORTER
          )
        ],
        menus: {
          CARD_ID: {
            items: "__cardIdMenu"
          },
          CARD_CONFIG_TYPE: [
            {
              text: this.fm("menu.card.set.template"),
              value: "template"
            },
            {
              text: this.fm("menu.card.set.title"),
              value: "title"
            },
            {
              text: this.fm("menu.card.set.config"),
              value: "config"
            }
          ],
          CARD_COMPONENT_TYPE: [
            {
              text: this.fm("menu.card.component.div"),
              value: "div"
            },
            {
              text: this.fm("menu.card.component.markdown"),
              value: "markdown"
            },
            {
              text: this.fm("menu.card.component.plain_text"),
              value: "plain_text"
            },
            {
              text: this.fm("menu.card.component.img"),
              value: "img"
            },
            {
              text: this.fm("menu.card.component.hr"),
              value: "hr"
            },
            {
              text: this.fm("menu.card.component.action"),
              value: "action"
            },
            {
              text: this.fm("menu.card.component.lark_md"),
              value: "lark_md"
            },
            {
              text: this.fm("menu.card.component.note"),
              value: "note"
            }
          ],
          CARD_REMOVE_TYPE: [
            {
              text: this.fm("menu.card.remove.last"),
              value: "last"
            },
            {
              text: this.fm("menu.card.remove.all"),
              value: "all"
            }
          ],
          SWITCH_LIST: ["on", "off"]
        }
      };
    }
    switchRequest({ STATE }) {
      STATE = cast_default.toString(STATE);
      STATE === "on" ? this.requestSwitch = true : this.requestSwitch = false;
    }
    triggerWebhookMessage({ ID, TEXT }) {
      ID = cast_default.toString(ID);
      TEXT = cast_default.toString(TEXT);
      if (!ID || !TEXT || !this.requestSwitch) return;
      this.app.post(`https://open.feishu.cn/open-apis/bot/v2/hook/${ID}`, {
        msg_type: "text",
        content: {
          text: TEXT
        }
      });
    }
    triggerWebhookAtUser({ ID, USER_ID, USER_NAME, TEXT }) {
      ID = cast_default.toString(ID);
      USER_ID = cast_default.toString(USER_ID);
      USER_NAME = cast_default.toString(USER_NAME);
      TEXT = cast_default.toString(TEXT);
      if (!ID || !USER_ID || !USER_NAME || !TEXT || !this.requestSwitch) return;
      this.app.post(`https://open.feishu.cn/open-apis/bot/v2/hook/${ID}`, {
        msg_type: "text",
        content: {
          text: `<at user_id="${USER_ID}">${USER_ID === "all" ? "\u6240\u6709\u4EBA" : USER_NAME}</at> ${TEXT}`
        }
      });
    }
    triggerWebhookImage({ ID, IMAGE_KEY }) {
      ID = cast_default.toString(ID);
      IMAGE_KEY = cast_default.toString(IMAGE_KEY);
      if (!ID || !IMAGE_KEY || !this.requestSwitch) return;
      this.app.post(`https://open.feishu.cn/open-apis/bot/v2/hook/${ID}`, {
        msg_type: "image",
        content: {
          image_key: IMAGE_KEY
        }
      });
    }
    triggerWebhookCard({ ID, CARD_ID }) {
      ID = cast_default.toString(ID);
      CARD_ID = cast_default.toString(CARD_ID);
      if (!ID || !CARD_ID || !(CARD_ID in this.customCards) || !this.requestSwitch)
        return;
      this.app.post(`https://open.feishu.cn/open-apis/bot/v2/hook/${ID}`, {
        msg_type: "interactive",
        card: this.customCards[CARD_ID]
      });
    }
    cardCreate({ ID }) {
      ID = cast_default.toString(ID);
      if (!ID) return;
      this.customCards[ID] = {
        config: {},
        elements: [],
        header: {
          template: "blue",
          title: {
            content: "\u672A\u547D\u540D\u5361\u7247",
            tag: "plain_text"
          }
        }
      };
    }
    cardSet({ ID, TYPE, DATA }) {
      ID = cast_default.toString(ID);
      TYPE = cast_default.toString(TYPE);
      DATA = cast_default.toString(DATA);
      if (!ID || !TYPE || !DATA || !(ID in this.customCards)) return;
      try {
        switch (TYPE) {
          case "template":
            this.customCards[ID].header.template = DATA;
            break;
          case "title":
            this.customCards[ID].header.title.content = DATA;
            break;
          case "config":
            this.customCards[ID].config = JSON.parse(DATA) || {};
            break;
        }
      } catch (e) {
        console.error(`${extensionId} parse card failed`, e);
      }
    }
    cardJoin({ TYPE, DATA, ID }) {
      TYPE = cast_default.toString(TYPE);
      DATA = cast_default.toString(DATA);
      ID = cast_default.toString(ID);
      if (!TYPE || !DATA || !ID || !(ID in this.customCards)) return;
      try {
        const data = JSON.parse(DATA) || {};
        this.customCards[ID].elements.push({
          tag: TYPE,
          ...data
        });
      } catch (e) {
        console.error(`${extensionId} parse card failed`, e);
      }
    }
    cardRemove({ ID, TYPE }) {
      ID = cast_default.toString(ID);
      if (!ID || !(ID in this.customCards) || !TYPE) return;
      if (TYPE === "last")
        this.customCards[ID].elements = this.customCards[ID].elements.slice(
          0,
          -1
        );
      if (TYPE === "all") this.customCards[ID].elements = [];
    }
    triggerWebhookJson({ ID, DATA }) {
      ID = cast_default.toString(ID);
      DATA = cast_default.toString(DATA);
      if (!DATA || !ID || !this.requestSwitch) return;
      try {
        DATA = JSON.parse(DATA) || {};
      } catch (e) {
        console.error(`${extensionId} parse card failed`, e);
      }
      fetch(`https://www.feishu.cn/flow/api/trigger-webhook/${ID}`, {
        method: "POST",
        headers: {
          Accept: "application/json"
        },
        cors: true,
        body: JSON.stringify(DATA)
      });
    }
    __cardIdMenu() {
      return Object.keys(this.customCards).length > 0 ? Object.keys(this.customCards).map((v) => {
        return {
          text: v,
          value: v
        };
      }) : [
        {
          text: this.fm("resultMessage.emptyMenu"),
          value: ""
        }
      ];
    }
  };

  // ../gandi-ide/custom-extension/extensions/YUEN/FeishuExtension/src/index.js
  window.tempExt = {
    Extension: FeishuExtension,
    info: {
      name: "YUEN.feishu.extensionName",
      description: "YUEN.feishu.description",
      doc: "YUEN.feishu.doc",
      extensionId,
      iconURL: cover_default,
      insetIconURL: icon_default,
      featured: true,
      disabled: false,
      collaborator: "YUEN @ CCW",
      collaboratorURL: "https://www.ccw.site/student/628979aa804a3a2bc801b097",
      collaboratorList: [
        {
          collaborator: "YUEN @ CCW",
          collaboratorURL: "https://www.ccw.site/student/628979aa804a3a2bc801b097"
        },
        {
          collaborator: "\u9177\u53EF @ CCW",
          collaboratorURL: "https://www.ccw.site/student/610b508176415b2f27e0f851"
        }
      ]
    },
    l10n: {
      "zh-cn": {
        "YUEN.feishu.extensionName": "\u98DE\u4E66",
        "YUEN.feishu.description": "\u2728 \u66F4\u597D\u7684WebHook",
        "YUEN.feishu.doc": "https://learn.ccw.site/article/7795eb4b-170b-435b-bca3-8b7d4e0c24f8"
      },
      en: {
        "YUEN.feishu.extensionName": "Feishu",
        "YUEN.feishu.description": "\u2728 Enhanced WebHook",
        "YUEN.feishu.doc": "https://learn.ccw.site/article/e895cb95-cc0c-47a0-9bbb-a5aabf82750d"
      }
    }
  };
})();
