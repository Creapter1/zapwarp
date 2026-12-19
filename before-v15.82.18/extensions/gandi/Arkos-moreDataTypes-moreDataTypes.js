/*! Advanced Data Structure - by Arkos @ CCW - LGPL-2.1
 *  From Gandi IDE's community extensions: https://github.com/Gandi-IDE/custom-extension/tree/708f0a7/extensions/Arkos/moreDataTypes
 *  Put together into one file for ZapWarp; its own code is not changed.
 *  License text: LICENSE-LGPL-2.1.txt (next to this file) */
(() => {
  // ../gandi-ide/custom-extension/utils/use-expandable-blocks.js
  var INPUT_TYPES_OPTIONS_LABEL = {
    s: "ADD_TEXT_PARAMETER",
    n: "ADD_NUM_PARAMETER",
    b: "ADD_BOOL_PARAMETER"
  };
  var leftArrow = "data:image/svg+xml;base64,PHN2ZyB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHdpZHRoPSIyNi4zMzU2MSIgaGVpZ2h0PSI0Ni42NjgzOSIgdmlld0JveD0iMCwwLDI2LjMzNTYxLDQ2LjY2ODM5Ij48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzA2LjgzMjIsLTE1Ni42NjU4KSI+PGcgZGF0YS1wYXBlci1kYXRhPSJ7JnF1b3Q7aXNQYWludGluZ0xheWVyJnF1b3Q7OnRydWV9IiBmaWxsPSIjZmZmZmZmIiBmaWxsLXJ1bGU9Im5vbnplcm8iIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBzdHJva2UtbGluZWNhcD0iYnV0dCIgc3Ryb2tlLWxpbmVqb2luPSJtaXRlciIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtZGFzaGFycmF5PSIiIHN0cm9rZS1kYXNob2Zmc2V0PSIwIiBzdHlsZT0ibWl4LWJsZW5kLW1vZGU6IG5vcm1hbCI+PHBhdGggZD0iTTMyOC4wNDY4LDIwMi40NTcyNWwtMjAuMzM1NSwtMjAuMzM3Yy0wLjU2Mjg3LC0wLjU2MjY0IC0wLjg3OTExLC0xLjMyNTg5IC0wLjg3OTExLC0yLjEyMTc1YzAsLTAuNzk1ODYgMC4zMTYyNCwtMS41NTkxMSAwLjg3OTExLC0yLjEyMTc1bDIwLjMzNTUsLTIwLjMzMjVjMC44NTc5OCwtMC44NTc3MiAyLjE0ODExLC0xLjExNDI3IDMuMjY4OTYsLTAuNjUwMDNjMS4xMjA4NSwwLjQ2NDIzIDEuODUxNzgsMS41NTc4NSAxLjg1MjA0LDIuNzcxMDN2NDAuNjY5NWMtMC4wMDAyNiwxLjIxMzE5IC0wLjczMTE4LDIuMzA2OCAtMS44NTIwNCwyLjc3MTAzYy0xLjEyMDg1LDAuNDY0MjMgLTIuNDEwOTgsMC4yMDc2OSAtMy4yNjg5NiwtMC42NTAwM3oiLz48L2c+PC9nPjwvc3ZnPg==";
  var rightArrow = "data:image/svg+xml;base64,PHN2ZyB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHdpZHRoPSIyNi4zMzU2MSIgaGVpZ2h0PSI0Ni42NjgzOSIgdmlld0JveD0iMCwwLDI2LjMzNTYxLDQ2LjY2ODM5Ij48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzA2LjgzMjE5LC0xNTYuNjY1ODEpIj48ZyBkYXRhLXBhcGVyLWRhdGE9InsmcXVvdDtpc1BhaW50aW5nTGF5ZXImcXVvdDs6dHJ1ZX0iIGZpbGw9IiNmZmZmZmYiIGZpbGwtcnVsZT0ibm9uemVybyIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIHN0cm9rZS1saW5lY2FwPSJidXR0IiBzdHJva2UtbGluZWpvaW49Im1pdGVyIiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiIHN0cm9rZS1kYXNoYXJyYXk9IiIgc3Ryb2tlLWRhc2hvZmZzZXQ9IjAiIHN0eWxlPSJtaXgtYmxlbmQtbW9kZTogbm9ybWFsIj48cGF0aCBkPSJNMzExLjk1MzE5LDIwMi40NTU3NWMtMC44NTc5OCwwLjg1NzcyIC0yLjE0ODExLDEuMTE0MjYgLTMuMjY4OTYsMC42NTAwM2MtMS4xMjA4NiwtMC40NjQyMyAtMS44NTE3OCwtMS41NTc4NCAtMS44NTIwNCwtMi43NzEwM3YtNDAuNjY5NWMwLjAwMDI2LC0xLjIxMzE4IDAuNzMxMTksLTIuMzA2OCAxLjg1MjA0LC0yLjc3MTAzYzEuMTIwODUsLTAuNDY0MjQgMi40MTA5OCwtMC4yMDc2OSAzLjI2ODk2LDAuNjUwMDNsMjAuMzM1NSwyMC4zMzI1YzAuNTYyODcsMC41NjI2NCAwLjg3OTExLDEuMzI1ODkgMC44NzkxMSwyLjEyMTc1YzAsMC43OTU4NiAtMC4zMTYyNCwxLjU1OTExIC0wLjg3OTExLDIuMTIxNzVsLTIwLjMzNTUsMjAuMzM3eiIgZGF0YS1wYXBlci1kYXRhPSJ7JnF1b3Q7aW5kZXgmcXVvdDs6bnVsbH0iLz48L2c+PC9nPjwvc3ZnPg==";
  var minusButton = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZlcnNpb249IjEuMSIgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0Ij48cGF0aCBkPSJNMTggMTFoLTEyYy0xLjEwNCAwLTIgLjg5Ni0yIDJzLjg5NiAyIDIgMmgxMmMxLjEwNCAwIDItLjg5NiAyLTJzLS44OTYtMi0yLTJ6IiBmaWxsPSJ3aGl0ZSIgLz48L3N2Zz4K";
  var plusButton = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZlcnNpb249IjEuMSIgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0Ij48cGF0aCBkPSJNMTggMTBoLTR2LTRjMC0xLjEwNC0uODk2LTItMi0ycy0yIC44OTYtMiAybC4wNzEgNGgtNC4wNzFjLTEuMTA0IDAtMiAuODk2LTIgMnMuODk2IDIgMiAybDQuMDcxLS4wNzEtLjA3MSA0LjA3MWMwIDEuMTA0Ljg5NiAyIDIgMnMyLS44OTYgMi0ydi00LjA3MWw0IC4wNzFjMS4xMDQgMCAyLS44OTYgMi0ycy0uODk2LTItMi0yeiIgZmlsbD0id2hpdGUiIC8+PC9zdmc+Cg==";
  var defaultPlusSelectImage = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTQiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCA1NCAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3QgeD0iMC41IiB5PSIwLjUiIHdpZHRoPSI1MyIgaGVpZ2h0PSIzMSIgcng9IjE1LjUiIHN0cm9rZT0iYmxhY2siIHN0cm9rZS1vcGFjaXR5PSIwLjIiLz4KPHBhdGggZD0iTTE3Ljk5OTggMTAuMTY0MVYyMS44MzA3TTEyLjE2NjUgMTUuOTk3NEgyMy44MzMyIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjEuNjY2NjciIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8cGF0aCBkPSJNMzkuNzYzOCAxOC44Mzg2QzM5LjMyNTQgMTkuMjE4MiAzOC42NzQ2IDE5LjIxODIgMzguMjM2MiAxOC44Mzg2TDM1LjMwMzMgMTYuMjk4NkMzNC40ODY4IDE1LjU5MTQgMzQuOTg2OSAxNC4yNSAzNi4wNjcxIDE0LjI1TDQxLjkzMjkgMTQuMjVDNDMuMDEzMSAxNC4yNSA0My41MTMyIDE1LjU5MTQgNDIuNjk2NyAxNi4yOTg2TDM5Ljc2MzggMTguODM4NloiIGZpbGw9IndoaXRlIi8+Cjwvc3ZnPgo=";
  var enabledDynamicArgBlocksInfo = {};
  var extInfo = {};
  var proxingBlocklyBlocks = false;
  function hijack(fn) {
    const _orig = Function.prototype.apply;
    Function.prototype.apply = (thisArg) => thisArg;
    const result = fn();
    Function.prototype.apply = _orig;
    return result;
  }
  function getEventListener(e) {
    return e instanceof Array ? e[e.length - 1] : e;
  }
  function getScratchBlocks(runtime) {
    return runtime.scratchBlocks || window.ScratchBlocks || hijack(getEventListener(runtime._events.EXTENSION_ADDED))?.ScratchBlocks;
  }
  function setLocales(Blockly) {
    Object.assign(Blockly.ScratchMsgs.locales.en, {
      ADD_TEXT_PARAMETER: "Add Text Parameter",
      ADD_NUM_PARAMETER: "Add Num Parameter",
      ADD_BOOL_PARAMETER: "Add Booln Parameter",
      DELETE_DYNAMIC_PARAMETER: "Delete Dynamic Parameter"
    });
    Object.assign(Blockly.ScratchMsgs.locales["zh-cn"], {
      ADD_TEXT_PARAMETER: "\u6DFB\u52A0\u6587\u672C\u53C2\u6570",
      ADD_NUM_PARAMETER: "\u6DFB\u52A0\u6570\u5B57\u53C2\u6570",
      ADD_BOOL_PARAMETER: "\u6DFB\u52A0\u5E03\u5C14\u503C\u53C2\u6570",
      DELETE_DYNAMIC_PARAMETER: "\u5220\u9664\u52A8\u6001\u53C2\u6570"
    });
  }
  function translate(Blockly, key) {
    return Blockly.ScratchMsgs.translate(key);
  }
  function createButtons(Blockly, plusImage = rightArrow, minusImage = leftArrow) {
    let w = 25;
    let h = 47;
    let size = 0.35;
    if (plusImage === "+") {
      plusImage = plusButton;
      w = 18;
      h = 18;
      size = 0.7;
    }
    if (minusImage === "-") {
      minusImage = minusButton;
      w = 18;
      h = 18;
      size = 0.7;
    }
    class FieldButton extends Blockly.FieldImage {
      constructor(src, width = w * size, height = h * size) {
        super(src, width, height, void 0, false);
        this.initialized = false;
      }
      init() {
        super.init();
        if (!this.initialized) {
          this.getSvgRoot().style.cursor = "pointer";
          Blockly.bindEventWithChecks_(this.getSvgRoot(), "mousedown", this, (e) => {
            e.stopPropagation();
          });
          Blockly.bindEventWithChecks_(this.getSvgRoot(), "mouseup", this, this.handleClick.bind(this));
        }
        this.initialized = true;
      }
      handleClick(e) {
        if (!this.sourceBlock_ || !this.sourceBlock_.workspace) return;
        if (this.sourceBlock_.workspace.isDragging()) return;
        if (this.sourceBlock_.isInFlyout) return;
        this.onClick(e);
      }
      onClick() {
      }
    }
    class PlusSelectButton extends FieldButton {
      constructor() {
        super(defaultPlusSelectImage, 54, 32);
      }
      onClick(e) {
        const menuOptions = this.sourceBlock_.dynamicArgOptionalTypes_.map((i) => ({
          text: translate(Blockly, INPUT_TYPES_OPTIONS_LABEL[i]),
          enabled: true,
          callback: () => {
            this.sourceBlock_.addDynamicArg(i);
          }
        }));
        Blockly.ContextMenu.show(e, menuOptions, false);
      }
    }
    class PlusButton extends FieldButton {
      constructor() {
        super(plusImage);
      }
      onClick() {
        this.sourceBlock_.addDynamicArg(this.sourceBlock_.dynamicArgOptionalTypes_[0]);
      }
    }
    class MinusButton extends FieldButton {
      constructor() {
        super(minusImage);
      }
      onClick() {
        const { dynamicArgumentIds_ } = this.sourceBlock_;
        this.sourceBlock_.removeDynamicArg(dynamicArgumentIds_[dynamicArgumentIds_.length - 1]);
      }
    }
    return {
      PlusSelectButton,
      PlusButton,
      MinusButton
    };
  }
  function proxyBlocklyBlocksObject(runtime) {
    if (proxingBlocklyBlocks) return;
    proxingBlocklyBlocks = true;
    const Blockly = getScratchBlocks(runtime);
    if (!Blockly) return;
    setLocales(Blockly);
    Blockly.Blocks = new Proxy(Blockly.Blocks, {
      set(target, opcode, blockDefinition) {
        if (Object.prototype.hasOwnProperty.call(enabledDynamicArgBlocksInfo, opcode)) {
          initExpandableBlock(runtime, blockDefinition, enabledDynamicArgBlocksInfo[opcode]);
        }
        return Reflect.set(target, opcode, blockDefinition);
      }
    });
  }
  function initExpandableBlock(runtime, blockDefinition, dynamicArgInfo) {
    const { PlusSelectButton, PlusButton, MinusButton } = dynamicArgInfo.extInfo;
    const Blockly = getScratchBlocks(runtime);
    function getValue(value, i, defaultValue, valueWhenOutOfRange) {
      if (value === void 0) return defaultValue;
      if (Array.isArray(value)) {
        if (i < value.length) return value[i];
        if (valueWhenOutOfRange !== void 0) return valueWhenOutOfRange;
        return value[value.length - 1];
      }
      return typeof value === "function" ? value(i) : value;
    }
    function getParamsIncPerClick(i) {
      return getValue(this.dynamicArgInfo_.paramsIncrement, i, 1, 0);
    }
    function getAddClickCount(num) {
      let sum = 0;
      let i = 0;
      while (sum < num) {
        const inc = getParamsIncPerClick.call(this, i);
        if (inc === 0) throw new Error(`Unreachable param num`);
        sum += inc;
        i++;
      }
      return i;
    }
    function getParamsGroupindexes(num) {
      let sum = 0;
      let i = 0;
      let inc = 0;
      while (sum < num) {
        inc = getParamsIncPerClick.call(this, i);
        if (inc === 0) throw new Error(`Unreachable param num`);
        sum += inc;
        i++;
      }
      sum -= inc;
      return Array.from({ length: inc }, (_, j) => sum + j + 1);
    }
    function getNextParamInc() {
      return getParamsIncPerClick.call(this, getAddClickCount.call(this, this.dynamicArgumentTypes_.length));
    }
    const moveButtonToTheRightPlace = function() {
      const showPlus = getNextParamInc.call(this) > 0;
      if (showPlus) {
        this.getInput("PLUS").setVisible(true);
        const { afterArg } = this.dynamicArgInfo_;
        if (afterArg) {
          this.moveInputBefore("PLUS", afterArg);
          this.moveInputBefore(afterArg, "PLUS");
        } else {
          this.moveInputBefore("PLUS", null);
        }
      } else {
        this.getInput("PLUS").setVisible(false);
      }
      if (this.getInput("ENDTEXT")) this.moveInputBefore("ENDTEXT", "PLUS");
      const cnt = this.dynamicArgumentTypes_.length;
      if (cnt === 0) {
        this.removeInput("MINUS");
      } else {
        if (!this.getInput("MINUS")) this.appendDummyInput("MINUS").appendField(new MinusButton());
        this.moveInputBefore("MINUS", "PLUS");
      }
    };
    const orgInit = blockDefinition.init;
    blockDefinition.init = function() {
      orgInit.call(this);
      this.dynamicArgumentIds_ = [];
      this.dynamicArgumentTypes_ = [];
      this.dynamicArgInfo_ = dynamicArgInfo;
      this.dynamicArgOptionalTypes_ = dynamicArgInfo.dynamicArgTypes;
      this.plusButton_ = dynamicArgInfo.dynamicArgTypes.length > 1 ? new PlusSelectButton() : new PlusButton();
      this.minusButton_ = new MinusButton();
      const { afterArg, endText } = dynamicArgInfo;
      if (!this.getInput) return;
      updatePreText(this, 0);
      const endTxt = getValue(endText, 0, "");
      if (endTxt !== "") this.appendDummyInput("ENDTEXT").appendField(endTxt, "ENDTEXT");
      this.appendDummyInput("PLUS").appendField(this.plusButton_);
      if (afterArg) {
        const plusInput = this.getInput("PLUS");
        const endTxtInput = this.getInput("ENDTEXT");
        const afterArgInput = this.getInput(afterArg);
        const plusIndex = this.inputList.indexOf(plusInput);
        const endTxtIndex = this.inputList.indexOf(endTxtInput);
        const afterArgIndex = this.inputList.indexOf(afterArgInput);
        if (plusIndex > -1 && afterArgIndex > -1) {
          this.inputList.splice(plusIndex, 1);
          this.inputList.splice(afterArgIndex + 1, 0, plusInput);
          if (endTxtIndex > -1) {
            this.inputList.splice(endTxtIndex, 1);
            this.inputList.splice(afterArgIndex + 1, 0, endTxtInput);
          }
        }
      }
    };
    blockDefinition.customContextMenu = function(contextMenu) {
      this.dynamicArgOptionalTypes_.forEach(
        (i) => contextMenu.push({
          text: translate(Blockly, INPUT_TYPES_OPTIONS_LABEL[i]),
          enabled: true,
          callback: () => {
            this.addDynamicArg(i);
          }
        })
      );
    };
    blockDefinition.attachShadow_ = function(input, argumentType, defaultValue = "") {
      if (argumentType === "n" || argumentType === "s") {
        const blockType = argumentType === "n" ? "math_number" : "text";
        Blockly.Events.disable();
        const newBlock = this.workspace.newBlock(blockType);
        try {
          if (argumentType === "n") {
            newBlock.setFieldValue(defaultValue, "NUM");
          } else {
            newBlock.setFieldValue(defaultValue, "TEXT");
          }
          newBlock.setShadow(true);
          if (!this.isInsertionMarker()) {
            newBlock.initSvg();
            newBlock.render(false);
          }
        } finally {
          Blockly.Events.enable();
        }
        if (Blockly.Events.isEnabled()) {
          Blockly.Events.fire(new Blockly.Events.BlockCreate(newBlock));
        }
        newBlock.outputConnection.connect(input.connection);
      }
    };
    blockDefinition.mutationToDom = function() {
      const container = document.createElement("mutation");
      container.setAttribute("dynamicargids", JSON.stringify(this.dynamicArgumentIds_));
      container.setAttribute("dynamicargtypes", JSON.stringify(this.dynamicArgumentTypes_));
      return container;
    };
    blockDefinition.domToMutation = function(xmlElement) {
      this.dynamicArgumentIds_ = JSON.parse(xmlElement.getAttribute("dynamicargids")) || [];
      this.dynamicArgumentTypes_ = JSON.parse(xmlElement.getAttribute("dynamicargtypes")) || [];
      this.updateDisplay_();
    };
    blockDefinition.addDynamicArg = function(type) {
      const oldMutationDom = this.mutationToDom();
      const oldMutation = oldMutationDom && Blockly.Xml.domToText(oldMutationDom);
      Blockly.Events.setGroup(true);
      let index = 0;
      const lastArgName = this.dynamicArgumentIds_.slice(-1)[0];
      if (lastArgName) {
        [index] = lastArgName.match(/\d+/g);
      }
      index = Number(index);
      const cnt = getNextParamInc.call(this);
      for (let i = 0; i < cnt; i++) {
        this.dynamicArgumentIds_.push(`DYNAMIC_ARGS${index + i + 1}`);
        this.dynamicArgumentTypes_.push(type);
      }
      this.updateDisplay_();
      const newMutationDom = this.mutationToDom();
      const newMutation = newMutationDom && Blockly.Xml.domToText(newMutationDom);
      if (oldMutation !== newMutation) {
        Blockly.Events.fire(new Blockly.Events.BlockChange(this, "mutation", null, oldMutation, newMutation));
      }
      Blockly.Events.setGroup(false);
    };
    blockDefinition.removeDynamicArg = function(id) {
      Blockly.Events.setGroup(true);
      const oldMutationDom = this.mutationToDom();
      const oldMutation = oldMutationDom && Blockly.Xml.domToText(oldMutationDom);
      const matches = id.match(/^([^\d]+)(\d+)$/);
      const name = matches[1];
      const i = Number(matches[2]);
      const paramsToRemove = getParamsGroupindexes.call(this, i);
      paramsToRemove.forEach((it) => {
        const curId = `${name}${it}`;
        const idx = this.dynamicArgumentIds_.indexOf(curId);
        this.dynamicArgumentIds_.splice(idx, 1);
        this.dynamicArgumentTypes_.splice(idx, 1);
        this.removeInput(curId);
      });
      this.updateDisplay_();
      const newMutationDom = this.mutationToDom();
      const newMutation = newMutationDom && Blockly.Xml.domToText(newMutationDom);
      if (oldMutation !== newMutation) {
        Blockly.Events.fire(new Blockly.Events.BlockChange(this, "mutation", null, oldMutation, newMutation));
        setTimeout(() => {
          const target = runtime.getEditingTarget();
          const block = target.blocks._blocks[this.id];
          Object.keys(block.inputs).forEach((name2) => {
            if (/^DYNAMIC_ARGS\d+$/.test(name2) && !this.dynamicArgumentIds_.includes(name2)) {
              target.blocks.deleteBlock(block.inputs[name2].shadow, {
                source: "default",
                targetId: target.id
              });
              delete block.inputs[name2];
              if (runtime.emitTargetBlocksChanged) {
                runtime.emitTargetBlocksChanged(target.id, ["deleteInput", { id: block.id, inputName: name2 }]);
              }
            }
          });
        }, 0);
      }
      Blockly.Events.setGroup(false);
    };
    blockDefinition.updateDisplay_ = function() {
      const wasRendered = this.rendered;
      this.rendered = false;
      const connectionMap = this.disconnectDynamicArgBlocks_();
      this.removeAllDynamicArgInputs_();
      this.createAllDynamicArgInputs_(connectionMap);
      this.deleteShadows_(connectionMap);
      this.rendered = wasRendered;
      if (wasRendered && !this.isInsertionMarker()) {
        this.initSvg();
        this.render();
      }
    };
    blockDefinition.disconnectDynamicArgBlocks_ = function() {
      const connectionMap = {};
      for (let i = 0; this.inputList[i]; i++) {
        const input = this.inputList[i];
        if (input.connection && /^DYNAMIC_ARGS\d+$/.test(input.name)) {
          const target = input.connection.targetBlock();
          const saveInfo = {
            shadow: input.connection.getShadowDom(),
            block: target
          };
          connectionMap[input.name] = saveInfo;
          input.connection.setShadowDom(null);
          if (target) {
            input.connection.disconnect();
          }
        }
      }
      return connectionMap;
    };
    blockDefinition.removeAllDynamicArgInputs_ = function() {
      const inputList = [];
      for (let i = 0; this.inputList[i]; i++) {
        const input = this.inputList[i];
        if (/^DYNAMIC_ARGS\d+$/.test(input.name)) {
          input.dispose();
        } else {
          inputList.push(input);
        }
      }
      this.inputList = inputList;
    };
    function updatePreText(block, num) {
      const { preText, afterArg } = block.dynamicArgInfo_;
      if (preText) {
        const txt = getValue(preText, num, "");
        const input = afterArg ? block.inputList.find((i) => i.name === afterArg) : block.inputList.findLast((it) => it.name !== "PLUS" && it.name !== "MINUS" && it.name !== "ENDTEXT");
        input.fieldRow.findLast((it) => it instanceof Blockly.FieldLabel)?.setText(txt);
      }
    }
    blockDefinition.createAllDynamicArgInputs_ = function(connectionMap) {
      const num = this.dynamicArgumentTypes_.length;
      const { endText, joinCh, afterArg } = this.dynamicArgInfo_;
      updatePreText(this, num);
      for (let i = 0; i < num; i++) {
        const argumentType = this.dynamicArgumentTypes_[i];
        if (!(argumentType === "n" || argumentType === "b" || argumentType === "s")) {
          throw new Error(`Found an dynamic argument with an invalid type: ${argumentType}`);
        }
        const id = this.dynamicArgumentIds_[i];
        const input = this.appendValueInput(id);
        if (joinCh && (i !== 0 || afterArg)) {
          input.appendField(getValue(joinCh, i, ""));
        }
        if (argumentType === "b") {
          input.setCheck("Boolean");
        }
        this.populateArgument_(argumentType, connectionMap, id, input, i);
      }
      const txt = getValue(endText, num, "");
      if (txt === "") {
        this.removeInput("ENDTEXT", true);
      } else {
        const field = this.getField("ENDTEXT");
        if (field) field.setValue(txt);
        else this.appendDummyInput("ENDTEXT").appendField(txt, "ENDTEXT");
      }
      moveButtonToTheRightPlace.call(this);
      if (afterArg) {
        const cnt = this.dynamicArgumentTypes_.length;
        for (let i = cnt - 1; i >= 0; i--) {
          const id = this.dynamicArgumentIds_[i];
          this.moveInputBefore(id, afterArg);
          this.moveInputBefore(afterArg, id);
        }
      }
    };
    blockDefinition.populateArgument_ = function(type, connectionMap, id, input, i) {
      let oldBlock = null;
      let oldShadow = null;
      if (connectionMap && id in connectionMap) {
        const saveInfo = connectionMap[id];
        oldBlock = saveInfo.block;
        oldShadow = saveInfo.shadow;
      }
      const getDefaultValue = (id2, i2) => {
        const { defaultValues } = this.dynamicArgInfo_;
        const type2 = typeof defaultValues;
        if (type2 === "function") return defaultValues(i2, id2);
        if (Array.isArray(defaultValues)) {
          const len = defaultValues.length;
          if (i2 < len - 1) return defaultValues[i2];
          if (i2 === len - 1) return defaultValues[len - 1];
          return `${defaultValues[len - 1]}${i2 - len + 2}`;
        }
        return defaultValues;
      };
      if (connectionMap && oldBlock) {
        connectionMap[input.name] = null;
        oldBlock.outputConnection.connect(input.connection);
        if (type !== "b") {
          const shadowDom = oldShadow || this.buildShadowDom_(type);
          input.connection.setShadowDom(shadowDom);
        }
      } else {
        this.attachShadow_(input, type, getDefaultValue(id, i));
      }
    };
    blockDefinition.deleteShadows_ = Blockly.ScratchBlocks.ProcedureUtils.deleteShadows_;
    blockDefinition.buildShadowDom_ = Blockly.ScratchBlocks.ProcedureUtils.buildShadowDom_;
  }
  var patchSymbol = Symbol("patch");
  function initExpandableBlocks(extension, plusImage = rightArrow, minusImage = leftArrow) {
    const { runtime } = extension;
    const Blockly = getScratchBlocks(runtime);
    const { PlusSelectButton, PlusButton, MinusButton } = createButtons(Blockly, plusImage, minusImage);
    proxyBlocklyBlocksObject(runtime);
    if (extension[patchSymbol]) return;
    extension[patchSymbol] = true;
    const origGetInfo = extension.getInfo;
    extension.getInfo = function() {
      const info = origGetInfo.call(this);
      const { id, blocks: blocksInfo } = info;
      extInfo[id] = { id, PlusSelectButton, PlusButton, MinusButton };
      blocksInfo.forEach((i) => {
        const { dynamicArgsInfo } = i;
        if (dynamicArgsInfo) {
          dynamicArgsInfo.dynamicArgTypes = dynamicArgsInfo.dynamicArgTypes || ["s"];
          dynamicArgsInfo.extInfo = extInfo[id];
          enabledDynamicArgBlocksInfo[`${id}_${i.opcode}`] = dynamicArgsInfo;
        }
      });
      return info;
    };
  }
  function getDynamicArgs(args) {
    for (const res = []; ; ) {
      const k = `DYNAMIC_ARGS${res.length + 1}`;
      if (!args.hasOwnProperty(k)) return res;
      res.push(args[k]);
    }
  }

  // ../gandi-ide/custom-extension/extensions/Arkos/moreDataTypes/SafeObject.js
  var OLD_PREFIX = "<SafeObject> ";
  var OBJ_ID_KEY = "@id\u{1F5C4}\uFE0F";
  var OBJ_REF = "@ref\u{1F5C4}\uFE0F";
  var SafeObject = class _SafeObject extends String {
    /**
     * 以 obj 作为值初始化 SafeObject
     * @param {object} obj 对象或数组
     */
    constructor(obj = /* @__PURE__ */ Object.create(null)) {
      super("<SafeObject>");
      this.assign(typeof obj === "object" ? obj : /* @__PURE__ */ Object.create(null));
    }
    /**
     * 以 value 作为值赋给 SafeObject
     * @param {any} value 值
     */
    assign(value) {
      if (typeof value !== "object") {
        throw new Error("Invalid object to assign for SafeObject");
      }
      this.value = _SafeObject.getActualObject(value);
      if (!Array.isArray(this.value) && this.value instanceof Object) {
        Object.setPrototypeOf(this.value, null);
      }
    }
    /**
     * 将字符串解析为 SafeObject
     * @param {string} string 字符串
     * @returns {SafeObject} SafeObject
     */
    static parse(string) {
      return JSON.parse(string, (key, value) => _SafeObject.toSafeObject(value));
    }
    static simpleParse(string) {
      return _SafeObject.toSafeObject(JSON.parse(string));
    }
    /**
     * 检查是否是类SafeObject的对象（继承String且含属性value）
     * @param {*} obj
     * @returns {boolean}
     */
    static isSafeObjectLike(obj) {
      return obj instanceof String && "value" in obj;
    }
    /**
     * 将 SafeObject 转换为字符串
     * 遇到循环引用报错时，用'<Circular Reference>'代替循环引用对象
     * @param {SafeObject} obj SafeObject
     * @returns {string} 字符串
     */
    static stringify(obj) {
      try {
        return JSON.stringify(obj, (key, v) => _SafeObject.getActualObject(v));
      } catch (e) {
        try {
          const parents = /* @__PURE__ */ new Map();
          return JSON.stringify(obj, function(key, v) {
            const value = _SafeObject.getActualObject(v);
            if (typeof value !== "object" || value === null) return value;
            if (parents.has(value)) {
              for (let p = this; p; p = parents.get(p)) {
                if (p === value) return "<Circular Reference>";
              }
            } else {
              parents.set(value, this);
            }
            return value;
          });
        } catch (e2) {
          return `error: ${e2.message}`;
        }
      }
    }
    /**
     * 如果是 SafeObject，取出其实际对象。否则返回原值
     * @param {object} obj The object to check.
     * @returns {object} The actual object.
     */
    static getActualObject(obj) {
      if (_SafeObject.isSafeObjectLike(obj)) {
        return obj.value;
      }
      return obj;
    }
    /**
     * 如果是对象，套一层 SafeObject
     * @param {any} value 值
     * @returns {SafeObject} SafeObject
     */
    static toSafeObject(obj) {
      if (typeof obj === "object" && obj !== null && !_SafeObject.isSafeObjectLike(obj)) {
        return new _SafeObject(obj);
      }
      return obj;
    }
    /**
     * 深拷贝，支持处理循环引用
     * @param {*} obj
     * @param {*} cache
     * @returns
     */
    static deepCopy(OBJ, cache = /* @__PURE__ */ new Map()) {
      if (cache.has(OBJ)) {
        return cache.get(OBJ);
      }
      const obj = _SafeObject.getActualObject(OBJ);
      if (obj === null || typeof obj !== "object") {
        return obj;
      }
      const safeObj = new _SafeObject();
      cache.set(OBJ, safeObj);
      let copyObj;
      if (Array.isArray(obj)) {
        copyObj = [];
        safeObj.assign(copyObj);
        obj.forEach((item, index) => {
          copyObj[index] = _SafeObject.deepCopy(item, cache);
        });
        return safeObj;
      }
      copyObj = {};
      safeObj.assign(copyObj);
      Object.keys(obj).forEach((key) => {
        copyObj[key] = _SafeObject.deepCopy(obj[key], cache);
      });
      return safeObj;
    }
    /**
     * 返回 SafeObject 字符串表示(例如："<SafeObject> [1,2,3]")
     * @returns {string} 字符串表示
     */
    toString() {
      return _SafeObject.stringify(this.value);
    }
    valueOf() {
      return this.toString();
    }
    /**
     * stringify，保留引用（用于保存到作品)
     * - 对于首次对象，转为{@id🗄️: 0, value: {...}}的形式，记录id
     * - 对于第二次出现的对象，使用'@ref🗄️id'的形式，通过id引用对象
     * @param {Object} obj 要序列化的对象
     * @param {{nextId: number, seen: Map<Object, number>}} info 记录ID，对象对应ID
     * @returns {string} 序列化结果
     */
    static stringifyWithRef(obj, info = { nextId: 0, seen: /* @__PURE__ */ new Map() }) {
      return JSON.stringify(obj, function(key, v) {
        const value = _SafeObject.getActualObject(v);
        if (typeof value !== "object" || value === null) return value;
        if (OBJ_ID_KEY in this && key === "value") {
          return value;
        }
        const id = info.seen.get(value);
        if (id !== void 0) {
          return `${OBJ_REF}${id}`;
        }
        const warp = { [OBJ_ID_KEY]: info.nextId, value };
        info.seen.set(value, info.nextId);
        info.nextId += 1;
        return warp;
      });
    }
    /**
     * 解析字符串为对象。可解析出对象引用关系
     * - 例如，一个含循环引用的对象的字符串表示：{@id🗄️: 0, value: {a:1, b: '@ref🗄️0'}}
     * @param {string} string 待解析字符串
     * @param {Map<number, Object>} map id到对象的映射
     * @returns {Object} 解析结果
     */
    static parseWithRef(string, info = { map: /* @__PURE__ */ new Map(), refsToResolve: [] }) {
      const res = JSON.parse(string, function(key, value) {
        if (typeof value === "string" && value.startsWith(OBJ_REF)) {
          const id = parseInt(value.slice(OBJ_REF.length), 10);
          const obj = info.map.get(id);
          if (obj === void 0) {
            info.refsToResolve.push([this, key, id]);
            return "not found";
          }
          return obj;
        }
        if (typeof value !== "object" || value === null) return value;
        if (OBJ_ID_KEY in value) {
          info.map.set(value[OBJ_ID_KEY], value.value);
          return _SafeObject.toSafeObject(value.value);
        }
        return _SafeObject.toSafeObject(value);
      });
      return res;
    }
    /**
     * 处理调用parseWithRef后未解决的引用
     * @param {*} info
     * @private
     */
    static resolveRef(info = { map: /* @__PURE__ */ new Map(), refsToResolve: [] }) {
      const remains = [];
      info.refsToResolve.forEach((item) => {
        const [obj, key, id] = item;
        const value = info.map.get(id);
        if (value === void 0) {
          obj[key] = "not found";
          remains.push(item);
        } else {
          obj[key] = value;
        }
      });
      info.refsToResolve = remains;
    }
    /**
     * 尝试匹配形如 <SafeObject> {"a": 1, "b": 2} 的字符串，转为SafeObject对象
     * @param {string} string 要转换的字符串
     * @returns {string | SafeObject} 转换结果（如果失败，返回原内容）
     */
    static tryParseSafeObjectString(string, info) {
      if (!string.startsWith(OLD_PREFIX)) return string;
      const jsonString = string.slice(OLD_PREFIX.length);
      try {
        const obj = _SafeObject.parseWithRef(jsonString, info);
        if (typeof obj !== "object" || obj === null) return string;
        return obj;
      } catch (error) {
        console.error("Error parsing SafeObject:", error);
        return string;
      }
    }
    /**
     * 将作品里的存放形如<SafeObject> {...}字符串的变量、列表转为SafeObject
     * 可以解析出对象间的相互引用
     * @param {*} runtime runtime 对象
     */
    static parseAllVarInProject(runtime) {
      const info = { map: /* @__PURE__ */ new Map(), refsToResolve: [] };
      runtime.targets.forEach(({ variables }) => {
        Object.values(variables).forEach((variable) => {
          if (variable.type === "") {
            if (typeof variable.value === "string") {
              variable.value = _SafeObject.tryParseSafeObjectString(variable.value, info);
            }
          } else if (variable.type === "list") {
            const list = variable.value;
            for (let i = 0; i < list.length; i += 1) {
              if (typeof list[i] === "string") {
                list[i] = _SafeObject.tryParseSafeObjectString(list[i], info);
              }
            }
          }
        });
      });
      _SafeObject.resolveRef(info);
    }
    // toJSON() {
    //   return '<SafeObject>';
    // }
  };
  var SafeObject_default = SafeObject;

  // ../gandi-ide/custom-extension/extensions/Arkos/moreDataTypes/l10n.js
  var l10n = {
    extensionName: ["\u9AD8\u7EA7\u6570\u636E\u7ED3\u6784", "Advanced Data Structure"],
    docsURI: [
      "https://learn.ccw.site/article/3b5fb890-b480-4157-b104-dacd53449549",
      "https://learn.ccw.site/article/3b5fb890-b480-4157-b104-dacd53449549"
    ],
    "name.list": ["\uFF08\u5217\u8868\uFF09", "(list) "],
    "name.object": ["\uFF08\u5BF9\u8C61\uFF09", "(object) "],
    "tag.config": ["\u2699\uFE0F \u6269\u5C55\u8BBE\u7F6E\uFF08\u4F1A\u901A\u8FC7\u821E\u53F0\u6CE8\u91CA\u4FDD\u5B58\u5728\u4F5C\u54C1\u4E2D\uFF09", "\u2699\uFE0F Settings (will be saved in stage's comment)"],
    "block.setAutoCreate": ["\u8BBE\u7F6E\u7684\u5BF9\u8C61\u4E0D\u5B58\u5728\u65F6\u81EA\u52A8\u521B\u5EFA[ON]", "auto create when object not exist[ON]"],
    "tooltip.setAutoCreate": [
      "\uFF08\u9ED8\u8BA4\u5173\u95ED\uFF09\u5F53\u8BBE\u7F6E\u5BF9\u8C61\u5C5E\u6027\u65F6\uFF0C\u5BF9\u8C61\u4E0D\u5B58\u5728\uFF0C\u662F\u5426\u81EA\u52A8\u521B\u5EFA\u5BF9\u8C61\u3002",
      "(Off by default) Whether to create the object automatically when the object to set dose not exist."
    ],
    "block.setShowPrefix": ["\u8FD4\u56DE\u503C\u663E\u793A\u524D\u7F00[ON]", "show prefix[ON]"],
    "tooltip.setShowPrefix": [
      "\uFF08\u9ED8\u8BA4\u5F00\u542F\uFF09\u662F\u5426\u5728\u8FD4\u56DE\u503C/\u53D8\u91CF\u663E\u793A\u5668\u4E2D\uFF0C\u663E\u793A (list) \u6216 (object) \u524D\u7F00\u4F5C\u4E3A\u5BF9\u8C61\u7C7B\u578B\u7684\u63D0\u793A\n\u6CE8\uFF1A\u7C7B\u578B\u63D0\u793A\u4E0D\u5F71\u54CD\u5B9E\u9645\u7684\u503C\uFF0C\u53EA\u4F5C\u4E3A\u89C6\u89C9\u4E0A\u7684\u63D0\u793A\u3002",
      "(On by default) Whether to use '(list)' or '(object)' prefixes in the return value bubble/variable monitor as a hint for the object type.\nNote: The type hint does not affect the actual value, only as a visual hint."
    ],
    "block.allowInputJSON": ["\u5141\u8BB8\u4F20\u5165JSON[ON]", "allow JSON input[ON]"],
    "tooltip.allowInputJSON": [
      "\uFF08\u9ED8\u8BA4\u5F00\u542F\uFF09\u5BF9\u4E8E\u63A5\u53D7\u5BF9\u8C61\u7684\u53C2\u6570\uFF0C\u662F\u5426\u5141\u8BB8\u76F4\u63A5\u8F93\u5165JSON\u5B57\u7B26\u4E32\u3002\n\u4F8B\u5982\uFF1A\u5F00\u542F\u540E\uFF0C\u5141\u8BB8\u76F4\u63A5\u7528\u957F\u5EA6\u79EF\u6728\u8BFB\u53D6JSON'[1,2,3]'\u7684\u957F\u5EA6\u4E3A3\uFF1B\u5426\u5219\uFF0CJSON'[1,2,3]'\u4F1A\u5F53\u6210\u666E\u901A\u5B57\u7B26\u4E32\u5904\u7406\u3002",
      `(On by default) Whether JSON strings can be directly input for arguments expecting an object.
For instance, if enabled, the "size of" block can directly read the length of JSON '[1,2,3]' as 3; otherwise the JSON '[1,2,3]' will be treated as a string, not an object.`
    ],
    "block.indexStart": ["\u5217\u8868\u7D22\u5F15\u4ECE[IDX]\u5F00\u59CB", "list index start from [IDX]"],
    "tooltip.indexStart": [
      "\u5217\u8868\u7D22\u5F15\u4ECE 0 \u5F00\u59CB\u8FD8\u662F\u4ECE 1 \u5F00\u59CB\uFF08\u9ED8\u8BA4\u4E3A1\uFF0C\u548C Scratch \u5217\u8868\u4E00\u81F4\uFF09",
      "Set the list index to start from 0 or 1 (default is 1, consistent with Scratch's list convention)"
    ],
    "block.setCase": ["\u5217\u8868\u67E5\u627E\u533A\u5206\u5927\u5C0F\u5199[ON]", "case sensitive [ON] for list searches"],
    "tooltip.setCase": [
      '\uFF08\u9ED8\u8BA4\u5173\u95ED\uFF09\u67E5\u627E\u5217\u8868\u5185\u5BB9\u65F6\uFF0C\u662F\u5426\u533A\u5206\u5927\u5C0F\u5199\u3002\n- \u4F8B\u5982\uFF0C\u5173\u95ED\u5927\u5C0F\u5199\u533A\u5206\u65F6\uFF0C\u5224\u65AD\u5217\u8868 ["a","b","c"] \u5305\u542B A \u5C06\u8FD4\u56DEtrue',
      '(Off by default) Whether to be case-sensitive when searching for content in the list.\n- For example, with case sensitivity turned off, checking if the list ["a","b","c"] contains "A" will return true.'
    ],
    "block.pop": ["\u4ECE[LIST]\u5F39\u51FA\u7B2C[IDX]\u9879", "pop item[IDX] from [LIST]"],
    "tooltip.pop": [
      "\u4ECE\u5217\u8868\u5F39\u51FA\u67D0\u4E00\u9879\uFF0C\u5E76\u8FD4\u56DE\u3002\n\u652F\u6301\u8D1F\u6570\u7D22\u5F15\uFF0C\u5982-1\u8868\u793A\u6700\u540E\u4E00\u9879\u3002",
      "Pop nth item from list and return the item.\nNegative indices supported (e.g. -1 for the last item)"
    ],
    "menu.on": ["\u5F00\u542F", "On"],
    "menu.off": ["\u5173\u95ED", "Off"],
    "tag.tempData": ["\u6570\u636E", "Data"],
    "tag.tools": ["\u{1F527}\u5E38\u7528\u5DE5\u5177", "\u{1F527}Common Tools"],
    "tag.tempVar": ["\u{1F4BE}\u4E34\u65F6\u6570\u636E", "\u{1F4BE}Temporary Data"],
    "tag.complexData": ["\u{1F5C4}\uFE0F\u5BF9\u8C61/\u5217\u8868", "\u{1F5C4}\uFE0FObject/List"],
    "tag.var": ["\u53D8\u91CF", "Variable"],
    "tag.list": ["\u{1F4C3}\u5217\u8868\u4E13\u7528", "\u{1F4C3}List Dedicated"],
    "tag.object": ["\u5BF9\u8C61\u4E13\u7528", "Object Dedicated"],
    tip: ["\u6CE8\uFF1A\u5217\u8868\u8BFB/\u5199\u79EF\u6728\u5408\u5E76\u5230\u4E86\u5BF9\u8C61\u79EF\u6728\u4E2D", "Note: Read/Write blocks for list are merged into object blocks."],
    // 'tag.Advlist': ['高级列表操作', 'Advanced List Operation'],
    "tag.ScratchList": ["\u{1F431}\u539F\u7248\u5217\u8868", "\u{1F431}Scratch List"],
    "block.getScratchList": ["\u{1F5C4}\uFE0F\u539F\u7248\u5217\u8868[NAME]", "\u{1F5C4}\uFE0FScratch list[NAME]"],
    "block.setScratchList": [
      "\u5C06\u539F\u7248\u5217\u8868[NAME]\u6307\u5411\u{1F5C4}\uFE0F\u5217\u8868[OBJ]",
      "set Scratch list[NAME]to\u{1F5C4}\uFE0F[OBJ]"
    ],
    "button.showMoreList": ["\u663E\u793A\u66F4\u591A\u5217\u8868\u79EF\u6728", "Show More List Blocks"],
    "button.showMoreObj": ["\u663E\u793A\u66F4\u591A\u5BF9\u8C61\u79EF\u6728", "Show More Object Blocks"],
    "button.hideMoreList": ["\u9690\u85CF\u4E0B\u65B9\u5217\u8868\u79EF\u6728", "Hide Extra List Blocks"],
    "button.hideMoreObj": ["\u9690\u85CF\u4E0B\u65B9\u5BF9\u8C61\u79EF\u6728", "Hide Extra Object Blocks"],
    "config.tip": [
      "\u8BE5\u6CE8\u91CA\u7528\u4E8E\u4FDD\u5B58\u9AD8\u7EA7\u6570\u636E\u7ED3\u6784\u6269\u5C55\u4FE1\u606F\n\u53EF\u4EE5\u5220\u9664\u8FD9\u4E2A\u6CE8\u91CA\u6765\u6E05\u9664\u6269\u5C55\u914D\u7F6E\u4FE1\u606F",
      "Configuration for Advanced Data Structure Extension(Inspired by TurboWarp)\nCan be deleted to remove the stored settings."
    ],
    "block.deleteAllTempData": ["\u5220\u9664\u6240\u6709\u6570\u636E", "delete all data"],
    "block.getSubObject": ["\u{1F5C4}\uFE0F\u6839\u636E\u952E[KEYS]\u83B7\u53D6[OBJ]\u7684[TYPE]", "\u{1F5C4}\uFE0Fget [TYPE] from [OBJ] by keys[KEYS]"],
    "menu.values": ["\u503C\u5217\u8868", "values"],
    "menu.subObj": ["\u5B50\u5BF9\u8C61", "sub-object"],
    "tooltip.getSubObject": ["\u6839\u636E\u952E(\u5C5E\u6027)\u5217\u8868\uFF0C\u4ECE\u5BF9\u8C61\u4E2D\u83B7\u53D6\u503C/\u5B50\u5BF9\u8C61\u3002", "Get the values/object from an object based on a list of keys (properties)."],
    "block.getCountOfTempData": ["\u6570\u636E\u91CF", "data count"],
    "block.listAllData": ["\u5DF2\u6709\u6570\u636E\u540D\u79F0", "names of existing data"],
    "block.delTempData": [
      "\u5220\u9664\u540D\u4E3A[NAME]\u7684\u6570\u636E",
      "delete data named[NAME]"
    ],
    "block.ifTempDataExist": [
      "\u5B58\u5728\u540D\u4E3A[NAME]\u7684\u6570\u636E\uFF1F",
      "data named[NAME]exists?"
    ],
    "defaultValue.dataName": ["\u6570\u636E", "data"],
    "defaultValue.listName": ["\u5217\u8868", "list"],
    "defaultValue.objName": ["\u5BF9\u8C61", "object"],
    "defaultValue.JSON": [
      '"a":1,"b":2',
      '"a":1,"b":2'
    ],
    "defaultValue.LIST": [
      "[1,2,3]",
      "[1,2,3]"
    ],
    "defaultValue.dataNameOrObj": [
      "\u540D\u79F0(\u6216\u4F20\u5165\u5BF9\u8C61)",
      "name (or input object)"
    ],
    "button.showNestingSupportedBlock": [
      "\u663E\u793A\u9AD8\u7EA7\u79EF\u6728",
      "Show Advanced Block"
    ],
    "button.hideNestingSupportedBlock": [
      "\u9690\u85CF\u9AD8\u7EA7\u79EF\u6728",
      "Hide Advanced Block"
    ],
    "block.setTempData": ["\u540D\u4E3A[NAME]\u7684\u6570\u636E[OP][VALUE]", "data named[NAME][OP][VALUE]"],
    "block.createObjFromKeyValue": ["\u{1F5C4}\uFE0F\u6839\u636E\u952E[KEYS]\u503C[VALUES]\u5217\u8868\u521B\u5EFA\u5BF9\u8C61", "\u{1F5C4}\uFE0Fcreate object from lists of keys[KEYS]values[VALUES]"],
    "tooltip.createObjFromKeyValue": [
      "\u6839\u636E\u952E\uFF08\u5C5E\u6027\uFF09\u5217\u8868\u548C\u503C\u5217\u8868\u521B\u5EFA\u5BF9\u8C61",
      "Create an object from a list of keys (properties) and a list of values"
    ],
    "menu.op.set": ["\u8BBE\u4E3A", "set to"],
    "menu.op.add": ["\u589E\u52A0", "change by"],
    "menu.op.insert": ["\u524D\u63D2\u5165", "insert before"],
    "menu.op.parse": ["\u4ECEJSON\u89E3\u6790", "parse from JSON"],
    "menu.op.parse_warning": ["\u4ECEJSON\u89E3\u6790", "parse from JSON"],
    "menu.op.shallowCopy": ["\u5355\u5C42\u62F7\u8D1D\u5BF9\u8C61", "shallow copy from"],
    "menu.op.deepCopy": ["\u6DF1\u5EA6\u62F7\u8D1D\u5BF9\u8C61", "deep copy from"],
    "block.copyFrom": ["\u{1F5C4}\uFE0F[OP]\u590D\u5236\u5BF9\u8C61[OBJ]", "\u{1F5C4}\uFE0F[OP]object[OBJ]"],
    "menu.shallow": ["\u5355\u5C42", "shallow copy"],
    "menu.deep": ["\u5B8C\u5168", "deep copy"],
    "block.getTempData": ["\u540D\u4E3A[NAME]\u7684\u6570\u636E", "data named[NAME]"],
    "menu.getOption.objectAllowed": ["\u503C", "value"],
    "menu.getOption.json": ["JSON", "JSON"],
    "block.getObjFromJson": [
      "\u{1F5C4}\uFE0F[VALUE]\u89E3\u6790\u4E3A\u5BF9\u8C61",
      "\u{1F5C4}\uFE0Fparse JSON [VALUE] to object"
    ],
    "block.newEmptyObjOrArray": [
      "\u{1F5C4}\uFE0F\u8FD4\u56DE\u4E00\u4E2A[OPTION]",
      "\u{1F5C4}\uFE0Fcreate an [OPTION]"
    ],
    "block.checkType": ["[VALUE]\u662F[TYPE]\uFF1F", "is[VALUE][TYPE]?"],
    "menu.list": ["\u5217\u8868", "a list"],
    "menu.object": ["\u5BF9\u8C61", "an object"],
    "menu.listOrObj": ["\u5BF9\u8C61\u6216\u5217\u8868", "a list or object"],
    "menu.emptyList": ["\u7A7A\u5217\u8868", "empty list"],
    "menu.emptyObj": ["\u7A7A\u5BF9\u8C61", "empty object"],
    "block.getNewList": ["\u{1F5C4}\uFE0F\u7A7A\u5217\u8868", "\u{1F5C4}\uFE0F empty list"],
    "block.getNewObject": ["\u{1F5C4}\uFE0F\u7A7A\u5BF9\u8C61", "\u{1F5C4}\uFE0F empty object"],
    "block.createList": ["\u{1F5C4}\uFE0F\u5217\u8868", "\u{1F5C4}\uFE0Flist"],
    "block.createObj": ["\u{1F5C4}\uFE0F\u5BF9\u8C61", "\u{1F5C4}\uFE0Fobject"],
    "block.defaultList": ["\u82F9\u679C,\u9999\u8549,\u4E1C\u897F", "apple,banana,thing"],
    "block.defaultProps": ["\u5B50\u5C5E\u6027", "sub-prop"],
    "block.de": ["", ""],
    "block.x": ["x", "x"],
    "block.defaultObj": [
      "\u540D\u79F0=\u5C0F\u660E,\u5E74\u9F84=12,\u5F97\u5206=100,\u670B\u53CB=\u6CF0\u62C9,\u5C5E\u6027=\u4E1C\u897F",
      "name=Tera,age=12,score=100,property=thing"
    ],
    "block.typeOf": ["[VALUE]\u7684\u7C7B\u578B", "type of [VALUE]"],
    "block.strictlyEqual": ["[A]\u5C31\u662F[B]", "[A]is exactly[B]"],
    "block.JSONOf": ["\u5BF9\u8C61[VALUE]\u8F6CJSON\u5B57\u7B26\u4E32", "convert object[VALUE] to JSON"],
    "block.createOrClearList": [
      "\u5C06\u6570\u636E[NAME]\u8BBE\u4E3A\u7A7A\u5217\u8868",
      "set data[NAME] to an empty list"
    ],
    "block.addItemToList": [
      "\u5411\u5217\u8868[NAME_OR_OBJ]\u52A0\u5165[VALUE]",
      "add [VALUE] to list [NAME_OR_OBJ]"
    ],
    "block.mergeList": ["\u{1F5C4}\uFE0F[OP][LIST1][LIST2]", "\u{1F5C4}\uFE0F[OP][LIST1][LIST2]"],
    "menu.merge": ["\u5408\u5E76\u5217\u8868", "merge lists"],
    "menu.union": ["\u5408\u5E76\u5217\u8868\u5E76\u53BB\u91CD", "merge lists and remove duplicates"],
    "menu.intersection": ["\u5217\u8868\u4EA4\u96C6", "common elements between lists"],
    "menu.difference": [
      "\u5217\u88681\u6709\u800C\u5217\u88682\u6CA1\u6709",
      "elements in list1 but not in list2"
    ],
    "block.mergeObject": [
      "\u7ED9[NAME_OR_OBJ]\u8FFD\u52A0\u{1F5C4}\uFE0F[OBJ]\u91CC\u7684\u5185\u5BB9",
      "add contents of\u{1F5C4}\uFE0F[OBJ] to [NAME_OR_OBJ]"
    ],
    "block.opList": ["\u5C06\u5217\u8868[NAME_OR_OBJ][OP]", "[OP]list[NAME_OR_OBJ]"],
    "menu.shuffle": ["\u6253\u4E71", "shuffle"],
    "menu.reverse": ["\u53CD\u8F6C", "reverse"],
    "menu.ascSort": ["\u5347\u5E8F\u6392\u5E8F", "sort (ascending)"],
    "menu.descSort": ["\u964D\u5E8F\u6392\u5E8F", "sort (descending)"],
    "menu.removeDuplicates": ["\u53BB\u91CD", "remove duplicates from"],
    "block.sortListByProp": [
      "\u5C06\u5217\u8868[NAME_OR_OBJ]\u91CC\u7684\u6BCF\u4E2A\u5BF9\u8C61\u4EE5\u5C5E\u6027[PROP][OP]",
      "[OP]list[NAME_OR_OBJ]containing objects by property[PROP]"
    ],
    "block.addItemToList2": [
      "\u5411[NAME_OR_OBJ][OP][VALUE]",
      "[VALUE][OP][NAME_OR_OBJ]"
    ],
    "menu.addTo": ["\u52A0\u5165", "add to"],
    "menu.removeFrom": ["\u79FB\u9664", "remove from"],
    "menu.ifNotExistsaddTo": ["(\u5982\u679C\u4E0D\u5B58\u5728)\u52A0\u5165", "(if not exists) add to"],
    "block.addItemToListAndReturn": [
      "\u{1F5C4}\uFE0F\u5411[OBJ][OP][VALUE]\u5E76\u8FD4\u56DE",
      "\u{1F5C4}\uFE0F[VALUE][OP]list[OBJ]and return"
    ],
    "block.createListWithLength": [
      "\u{1F5C4}\uFE0F\u542B[N]\u4E2A[VALUE]\u7684\u5217\u8868",
      "\u{1F5C4}\uFE0Flist with [N]of[VALUE]"
    ],
    "defaultValue.thing": ["\u4E1C\u897F", "thing"],
    "block.setItemOfList": [
      "\u5217\u8868[NAME_OR_OBJ]\u7B2C[IDX]\u9879[OP][VALUE]",
      "item [IDX] of list [NAME_OR_OBJ][OP][VALUE]"
    ],
    "block.insertItemIntoList": [
      "\u5728\u5217\u8868[NAME_OR_OBJ]\u7B2C[IDX]\u9879\u524D\u63D2\u5165[VALUE]",
      "insert [VALUE] at [IDX] of list [NAME_OR_OBJ]"
    ],
    "menu.value": ["\u503C", "value"],
    "block.delItemOfList": [
      "\u5220\u9664\u5217\u8868[NAME_OR_OBJ]\u7B2C[IDX]\u9879",
      "delete item [IDX] of list [NAME_OR_OBJ]"
    ],
    "block.getItemOfList": [
      "\u5217\u8868[NAME_OR_OBJ]\u7B2C[IDX]\u9879",
      "item [IDX] of list [NAME_OR_OBJ]"
    ],
    "block.lengthOfList": [
      "\u5217\u8868[NAME_OR_OBJ]\u957F\u5EA6",
      "length of list [NAME_OR_OBJ]"
    ],
    "block.ifListItemExist": [
      "\u5217\u8868[NAME_OR_OBJ]\u5305\u542B[VALUE]\uFF1F",
      "list [NAME_OR_OBJ] contains [VALUE]?"
    ],
    "block.split": [
      "\u{1F5C4}\uFE0F\u4EE5[CH]\u5207\u5272[STR]\u4E3A\u5217\u8868",
      "\u{1F5C4}\uFE0Fsplit[STR]by[CH]as a list"
    ],
    "block.slice": [
      "\u{1F5C4}\uFE0F\u53D6\u5217\u8868[NAME_OR_OBJ][A]~[B]\u9879",
      "get items [A]~[B]from list[NAME_OR_OBJ]"
    ],
    "block.join": [
      "\u7528[CH]\u8FDE\u63A5\u5217\u8868[NAME_OR_OBJ]\u4E3A\u5B57\u7B26\u4E32",
      "join list[NAME_OR_OBJ] with[CH] as a string"
    ],
    "block.getListItemIdxByItem": [
      "\u5217\u8868[NAME_OR_OBJ]\u4E2D\u7B2C\u4E00\u4E2A[VALUE]\u7684\u7F16\u53F7",
      "item # of [VALUE] in list [NAME_OR_OBJ]"
    ],
    "block.indexOf": [
      "\u5217\u8868[NAME_OR_OBJ]\u4E2D[VALUE]\u7B2C[N]\u6B21\u51FA\u73B0\u7684\u4F4D\u7F6E",
      "item # of [N]th occurrence of [VALUE] in [NAME_OR_OBJ]"
    ],
    "tooltip.indexOf": [
      "\u83B7\u53D6\u5185\u5BB9\u5728\u5217\u8868\u4E2D\u7B2C[N]\u6B21\u51FA\u73B0\u65F6\u7684\u4F4D\u7F6E\u3002\n\u652F\u6301\u8D1F\u6570\uFF0C-1\u8868\u793A\u6700\u540E\u4E00\u6B21\u51FA\u73B0\u7684\u4F4D\u7F6E\uFF0C\u4EE5\u6B64\u7C7B\u63A8\u3002",
      "Get position of the [N]th occurrence of content in the list.\n- Supports negative indices. For instance, -1 represents the the last occurrence."
    ],
    "block.createOrClearObject": [
      "\u5C06\u6570\u636E[NAME]\u8BBE\u4E3A\u7A7A\u5BF9\u8C61",
      "set data[NAME]to an empty object"
    ],
    "block.clear": [
      "\u6E05\u7A7A[NAME]\u4E2D\u7684\u5185\u5BB9",
      "clear contents of[NAME]"
    ],
    "tooltip.clear": [
      "\u5220\u9664\u67D0\u4E2A\u5DF2\u6709\u5BF9\u8C61/\u5217\u8868\u4E2D\u7684\u6240\u6709\u5185\u5BB9",
      "clear all contents of the object/list"
    ],
    "block.setPropOfObject": [
      "[NAME_OR_OBJ]\u7684[PROP][OP][VALUE]",
      "[PROP] of [NAME_OR_OBJ][OP][VALUE]"
    ],
    "block.setPropOfObjectAndReturn": [
      "\u{1F5C4}\uFE0F[OBJ]\u7684[PROP][OP][VALUE]\u5E76\u8FD4\u56DE",
      "\u{1F5C4}\uFE0F[PROP] of [OBJ][OP][VALUE]and return"
    ],
    "defaultValue.prop": ["\u5C5E\u6027", "prop"],
    "block.delPropOfObject": [
      "\u5220\u9664[NAME_OR_OBJ]\u7684[PROP]",
      "delete [PROP] of [NAME_OR_OBJ]"
    ],
    "block.getPropOfObject": [
      "[NAME_OR_OBJ]\u7684[PROP]",
      "[PROP]of[NAME_OR_OBJ]"
    ],
    "block.getPropOfObjectByIdx": [
      "\u5BF9\u8C61[NAME_OR_OBJ]\u7B2C[IDX]\u9879\u7684[OPTION]",
      "[OPTION] of item [IDX] of object [NAME_OR_OBJ]"
    ],
    "menu.conInfo.name": ["\u540D\u79F0", "name"],
    "menu.conInfo.value": ["\u5185\u5BB9", "content"],
    "menu.conInfo.objValue": ["\u5185\u5BB9", "content"],
    "menu.conInfo.json": ["JSON", "JSON"],
    "block.getAllProperties": [
      "\u{1F5C4}\uFE0F\u5BF9\u8C61[NAME_OR_OBJ]\u7684\u6240\u6709[OPTION]\u7684\u5217\u8868",
      "\u{1F5C4}\uFE0Fget [OPTION] list of object [NAME_OR_OBJ]"
    ],
    "block.setProtoOfObj": [
      "\u26A0\uFE0F\u5BF9\u8C61[NAME_OR_OBJ]\u7684\u539F\u578B\u8BBE\u4E3A\u{1F5C4}\uFE0F[OBJ]",
      "\u26A0\uFE0Fset prototype of [NAME_OR_OBJ] to \u{1F5C4}\uFE0F[OBJ]"
    ],
    "warn.cyclicProto": [
      "\u68C0\u6D4B\u5230\u5FAA\u73AF\u7684\u539F\u578B\u94FE\u3002\u539F\u578B\u5173\u7CFB\u4E0D\u80FD\u5F62\u6210\u4E00\u4E2A\u73AF\uFF01",
      "A circular prototype chain detected. Prototype relationships cannot form a loop!"
    ],
    "menu.keys": ["\u952E", "keys"],
    "menu.values": ["\u503C", "values"],
    "menu.entries": [" [\u952E, \u503C] \u5BF9", "entries"],
    "block.sizeOfObject": [
      "[NAME_OR_OBJ]\u7684\u5185\u5BB9\u6570",
      "size of [NAME_OR_OBJ]"
    ],
    "block.ifObjectPropExist": [
      "[NAME_OR_OBJ]\u5305\u542B[PROP]\uFF1F",
      "[NAME_OR_OBJ] has [PROP]?"
    ],
    // tooltip
    "tooltip.typeOf": [
      "\u5224\u65AD\u8F93\u5165\u6570\u636E\u7684\u7C7B\u578B\uFF0C\u6709\u4EE5\u4E0B\u51E0\u79CD\u53EF\u80FD\u7ED3\u679C\uFF1A\n- list: \u5217\u8868\uFF1B\n- object: \u5BF9\u8C61\uFF1B\n- number: \u6570\u5B57\uFF1B\n- string: \u5B57\u7B26\u4E32\uFF1B\n- boolean: \u5E03\u5C14\u503C(true/false)\uFF1B\n- undefined: \u672A\u586B\u5165\u5185\u5BB9\uFF1B",
      "Get the type of the value, with the following possible types:\n- list;\n- object;\n- number;\n- string;\n- boolean(true/false);\n- undefined(nothing enter);"
    ],
    "tooltip.insertItemIntoList": [
      "\u5728\u5217\u8868\u7684\u7B2C n \u9879\u524D\u63D2\u5165\u4E00\u4E2A\u503C\u3002",
      "Insert a value before the nth item of the list."
    ],
    "tooltip.checkType": [
      "\u5224\u65AD\u8F93\u5165\u5185\u5BB9\u662F\u5426\u662F\u5217\u8868/\u5BF9\u8C61/\u5217\u8868\u6216\u5BF9\u8C61",
      "Check if the input content is a list / object / list or object."
    ],
    "tooltip.strictlyEqual": [
      "\u5224\u65AD\u4E24\u4E2A\u5BF9\u8C61\u662F\u5426\u5C31\u662F\u540C\u4E00\u4E2A\u5BF9\u8C61",
      "Check if two objects are the exact same object."
    ],
    "tooltip.JSONOf": [
      "\u5C06\u5BF9\u8C61\u8F6C\u6362\u4E3AJSON\u5B57\u7B26\u4E32\u3002",
      "Convert an object to a JSON string."
    ],
    "tooltip.getObjFromJson": [
      "\u5C06JSON\u5B57\u7B26\u4E32\u8F6C\u6362\u4E3A\u5BF9\u8C61\u3002",
      "Convert a JSON string to an object."
    ],
    "tooltip.copyFrom": [
      "\u5355\u5C42\u6216\u5B8C\u5168\u590D\u5236\u5BF9\u8C61\u3002\n- \u5355\u5C42\u590D\u5236\uFF1A\u4EC5\u590D\u5236\u5BF9\u8C61\u7684\u7B2C\u4E00\u5C42\uFF0C\u5982\u679C\u5BF9\u8C61\u7684\u5C5E\u6027\u6307\u5411\u4E86\u53E6\u4E00\u4E2A\u5BF9\u8C61\uFF0C\u5219\u53EA\u590D\u5236\u5F15\u7528\uFF1B\n- \u5B8C\u5168\u590D\u5236\uFF1A\u5B8C\u5168\u590D\u5236\u6574\u4E2A\u5BF9\u8C61\u3002\u5982\u679C\u5BF9\u8C61\u7684\u5C5E\u6027\u6307\u5411\u4E86\u53E6\u4E00\u4E2A\u5BF9\u8C61\uFF0C\u5219\u5C06\u8FDE\u540C\u53E6\u4E00\u4E2A\u5BF9\u8C61\u5B8C\u6574\u590D\u5236\u3002",
      "Shallow or deep copy an object.\n- Shallow copy: Only copies the first layer of the object;\n- Deep copy: Fully duplicates the entire object."
    ],
    "tooltip.deleteAllTempData": [
      "\u5220\u9664\u6240\u6709\u901A\u8FC7\u540D\u5B57\u521B\u5EFA\u7684\u6570\u636E",
      "Delete all data created by name."
    ],
    "tooltip.getCountOfTempData": [
      "\u83B7\u53D6\u5B58\u5728\u7684\u4E34\u65F6\u6570\u636E\u7684\u6570\u91CF",
      "Get count of existing data."
    ],
    "tooltip.listAllData": [
      "\u5217\u51FA\u6240\u6709\u5DF2\u5B58\u5728\u4E34\u65F6\u6570\u636E\u7684\u540D\u79F0\uFF0C\u7528\u9017\u53F7\u5206\u9694\u3002",
      "List names of all existing data, separated by commas."
    ],
    "tooltip.delTempData": [
      "\u5220\u9664\u6307\u5B9A\u540D\u79F0\u7684\u4E34\u65F6\u6570\u636E\u3002",
      "Delete the data with certain name."
    ],
    "tooltip.ifTempDataExist": [
      "\u5224\u65AD\u6307\u5B9A\u540D\u79F0\u7684\u6570\u636E\u662F\u5426\u5B58\u5728\u3002",
      "Determine if the data with certain name exists."
    ],
    "tooltip.setTempData": [
      "\u5C06\u7279\u5B9A\u540D\u79F0\u7684\u6570\u636E\u8BBE\u4E3A\u6216\u589E\u52A0\u67D0\u4E2A\u503C\u3002\u5F53\u6307\u5B9A\u540D\u5B57\u7684\u6570\u636E\u4E0D\u5B58\u5728\uFF0C\u4F1A\u81EA\u52A8\u521B\u5EFA\u3002",
      "Set or add a value to the data with specified name, automatically created if not exists."
    ],
    "tooltip.getTempData": [
      "\u83B7\u53D6\u5BF9\u5E94\u540D\u79F0\u7684\u6570\u636E",
      "Get data with the specified name."
    ],
    // \n- 以"🗄️"开头的积木暗示了这个积木会返回一个复杂对象（列表/对象）\n- 列表/对象和字符串不一样，是一个特殊的类型。当一个列表/对象在返回值中显示，通常\n会以“<SafeObject>”开头作为视觉上的提示。但并不意味者它实际以这串字符开头。\n
    // \n- Blocks starting with "🗄️" indicate that they will return a complex object (i.e. list/object).\n- Lists/objects are special types distinct from strings. When a list/object is displayed in a return value, it is often\n visually indicated with a prefix like "<SafeObject>". However, this does not mean that they actually starts with those characters.\n
    "tooltip.getNewList": [
      "\u521B\u5EFA\u4E00\u4E2A\u5217\u8868\u3002\n- \u70B9\u51FB\u201C+/-\u201D\u53F7\uFF0C\u589E\u51CF\u5217\u8868\u5185\u5BB9\u3002\n*\u9E23\u8C22\uFF1A\u611F\u8C22Nights/\u51CC\u63D0\u4F9B\u7684\u53EF\u6269\u5C55\u79EF\u6728\uFF01",
      'Create a list.\n- Click the "+/-" button to add / remove list items.\n*Credits: Thanks Nights/FurryR for the extendible blocks!'
    ],
    "tooltip.createListWithLength": [
      "\u521B\u5EFA\u4E00\u4E2A\u542B\u6709 n \u4E2A\u6307\u5B9A\u5185\u5BB9\u7684\u5217\u8868\n- \u53EF\u4EE5\u7528\u590D\u6742\u5BF9\u8C61\u4F5C\u4E3A\u9879\u76EE\u521B\u5EFA\u5217\u8868\uFF08\u4F20\u5165\u7684\u5BF9\u8C61\u4F1A\u88AB\u5B8C\u5168\u590D\u5236\uFF09\uFF1B\n- \u901A\u8FC7\u5D4C\u5957\u4F7F\u7528\u53EF\u4EE5\u521B\u5EFA\u591A\u7EF4\u5217\u8868\uFF0C\u4F8B\u5982 4 x 3 \u7684\u4E8C\u7EF4\u5217\u8868\u3002",
      "Create a list with n specified items.\n- You can use list/object as items to create the list (the passed objects will be fully duplicated);\n- By nesting the use of this block, you can create N-D lists, such as a 4 x 3 two-dimensional list."
    ],
    "tooltip.addItemToListAndReturn": [
      "\u5C06\u5185\u5BB9\u52A0\u5165\u5217\u8868\uFF0C\u5E76\u8FD4\u56DE\u8BE5\u5217\u8868\u672C\u8EAB",
      "Add item to list and return the list itself."
    ],
    "tooltip.createOrClearList": [
      "\u5C06\u7279\u5B9A\u540D\u5B57\u7684\u6570\u636E\u8BBE\u4E3A\u7A7A\u5217\u8868\n\u6CE8\uFF1A\u4E5F\u53EF\u4F20\u5165\u5217\u8868\u6765\u6E05\u7A7A\u8BE5\u5217\u8868\uFF1B\u4F20\u5165\u542B\u666E\u901A\u503C\u7684\u53D8\u91CF\u6CA1\u6709\u6548\u679C\u3002",
      "Set the data with a specific name to an empty list.\nNote: You can also pass a list to empty it. However, passing a variable containing a non-list value will have no effect."
    ],
    "tooltip.addItemToList": ["\u5411\u5217\u8868\u52A0\u5165\u5185\u5BB9\u3002", "Add item to list."],
    "tooltip.addItemToList2": [
      "\u5411\u5217\u8868\u52A0\u5165/\u79FB\u9664\u67D0\u4E2A\u5185\u5BB9\u3002\u6709\u4E09\u4E2A\u9009\u9879\uFF1A\n- \u5C06\u5185\u5BB9\u76F4\u63A5\u52A0\u5230\u672B\u5C3E\uFF1B\n- \u4ECE\u5217\u8868\u4E2D\u79FB\u9664\u7279\u5B9A\u5185\u5BB9(\u5982\u679C\u5185\u5BB9\u591A\u6B21\u51FA\u73B0\uFF0C\u53EA\u4F1A\u79FB\u9664\u7B2C\u4E00\u4E2A)\uFF1B\n- \u5982\u679C\u8981\u52A0\u5165\u7684\u5185\u5BB9\u5728\u5217\u8868\u4E2D\u4E0D\u5B58\u5728\uFF0C\u624D\u5C06\u5185\u5BB9\u52A0\u5165\u3002",
      "Add/remove content to/from the list. There are three options:\n- Add content directly to the end of the list;\n- Remove content from the list (if it occurs more than once, only the first one will be removed);\n- Add content only if it does not exist in the list."
    ],
    "tooltip.setItemOfList": [
      "\u5C06\u5217\u8868\u7684\u7B2C n \u9879\u8BBE\u4E3A/\u589E\u52A0\u67D0\u4E2A\u503C",
      "Set/add a value to the nth item of the list."
    ],
    "tooltip.delItemOfList": [
      "\u5220\u9664\u5217\u8868\u7684\u7B2C n \u9879",
      "Delete the nth item from the list."
    ],
    "tooltip.getItemOfList": [
      "\u83B7\u53D6\u5217\u8868\u7B2C n \u9879\n- \u53EF\u4EE5\u4F7F\u7528\u8D1F\u7D22\u5F15\uFF08\u4F8B\u5982-1\u662F\u6700\u540E\u4E00\u9879\uFF0C-2\u662F\u5012\u6570\u7B2C\u4E8C\u9879\uFF0C\u4EE5\u6B64\u7C7B\u63A8\uFF09",
      "Get the nth item in the list\n- Negative index supported (e.g. -1 for the last item, -2 for the second-to-last item, etc.)"
    ],
    "tooltip.lengthOfList": ["\u83B7\u53D6\u5217\u8868\u957F\u5EA6", "Get the length of the list"],
    "tooltip.ifListItemExist": [
      "\u5224\u65AD\u5217\u8868\u4E2D\u662F\u5426\u5305\u542B\u67D0\u5185\u5BB9\u3002",
      "Determines whether something is in a list."
    ],
    "tooltip.getListItemIdxByItem": [
      "\u83B7\u53D6\u5185\u5BB9\u5728\u5217\u8868\u4E2D\u7B2C\u4E00\u6B21\u51FA\u73B0\u7684\u4F4D\u7F6E\u3002\u5982\u679C\u4E0D\u5B58\u5728\u5219\u8FD4\u56DE0\u3002",
      "Get the first occurrence of the content in the list. If not exist, return 0."
    ],
    "tooltip.mergeList": [
      "\u5408\u5E76\u4E24\u4E2A\u5217\u8868\uFF0C\u5E76\u8FD4\u56DE\u4E00\u4E2A\u65B0\u5217\u8868\u3002\u6709 4 \u4E2A\u9009\u9879\uFF1A\n- \u76F4\u63A5\u5408\u5E76\u4E3A\u4E00\u4E2A\u5217\u8868\uFF1B\n- \u5408\u5E76\u4E14\u53BB\u9664\u91CD\u590D\u5185\u5BB9\uFF1B\n- \u5408\u5E76\u4E14\u53EA\u4FDD\u7559\u4E24\u4E2A\u5217\u8868\u5171\u6709\u7684\u5185\u5BB9\uFF1B\n- \u5408\u5E76\u4E14\u53EA\u4FDD\u7559\u5217\u88681\u6709\u800C\u5217\u88682\u6CA1\u6709\u7684\u5185\u5BB9\u3002",
      "Merge two lists and return a new list. There are 4 options:\n- Combine the lists directly;\n- Merge and remove duplicate items;\n- Merge and keep only the common items in both lists;\n- Merge and keep only the items in list 1 that are not in list 2."
    ],
    "tooltip.slice": [
      "\u83B7\u53D6\u5217\u8868A~B\u9879\uFF08\u542BA\u3001B\u81EA\u5DF1\uFF09\n- \u53EF\u4EE5\u4F7F\u7528\u8D1F\u7D22\u5F15",
      "Get items from index A to index B (including A and B themselves)\n- Negative indices supported (e.g. -1 is the last item, -2 is the second-to-last item, etc.)"
    ],
    "tooltip.split": [
      "\u7528\u5206\u9694\u7B26\u5206\u5272\u5B57\u7B26\u4E32\uFF0C\u5E76\u8FD4\u56DE\u5217\u8868",
      "Split the string with the separator and return a list."
    ],
    "tooltip.join": [
      "\u5C06\u5217\u8868\u7528\u5B57\u7B26\u4E32\u8FDE\u8D77\u6765\u3002",
      "Join the list items with a specific string"
    ],
    "tooltip.opList": [
      "\u5BF9\u5217\u8868\u6267\u884C\u67D0\u4E2A\u64CD\u4F5C\uFF1A\n- \u6253\u4E71\uFF1A\u5C06\u5217\u8868\u7684\u5185\u5BB9\u968F\u673A\u91CD\u6392\uFF1B\n- \u53CD\u8F6C\uFF1A\u5C06\u5217\u8868\u5185\u5BB9\u53CD\u8F6C\u8FC7\u6765\uFF1B\n- \u5347\u5E8F\u6392\u5E8F\uFF1A\u5C06\u5217\u8868\u5185\u5BB9\u4ECE\u5C0F\u5230\u5927\u6392\u5E8F\uFF1B\n- \u964D\u5E8F\u6392\u5E8F\uFF1A\u5C06\u5217\u8868\u5185\u5BB9\u4ECE\u5927\u5230\u5C0F\u6392\u5E8F\uFF1B\n- \u53BB\u91CD\uFF1A\u5220\u9664\u5217\u8868\u4E2D\u7684\u91CD\u590D\u9879\u3002",
      "Perform an operation on the list:\n- Shuffle: Randomly rearrange the contents of the list;\n- Reverse: Reverse the order of the list contents;\n- Sort Ascending: Sort the list contents from smallest to biggest;\n- Sort Descending: Sort the list contents from biggest to smallest;\n- Remove Duplicates: Delete duplicate items from the list."
    ],
    "tooltip.sortListByProp": [
      "\u5728\u5217\u8868\u4E2D\u6BCF\u4E00\u9879\u90FD\u662F\u5BF9\u8C61\u7684\u60C5\u51B5\u4E0B\uFF0C\u6839\u636E\u5217\u8868\u4E2D\u6BCF\u4E2A\u5BF9\u8C61\u7684\u67D0\u4E2A\u5C5E\u6027\u8FDB\u884C\u6392\u5E8F\u3002\n\u4F8B\u5982\uFF0C\u5047\u8BBE\u5217\u8868\u6BCF\u4E00\u9879\u662F\u5305\u542B\u201C\u5206\u6570\u201D\u5C5E\u6027\u7684\u5BF9\u8C61\uFF0C\u6839\u636E\u5206\u6570\u5BF9\u5BF9\u8C61\u8FDB\u884C\u6392\u5E8F\u3002",
      'When each item in the list is an object, sort the objects based on a certain property of each list item.\ne.g., assuming that each item in the list is an object containing the "score" property, and sort the objects according to their scores.'
    ],
    "tooltip.getNewObject": [
      "\u521B\u5EFA\u4E00\u4E2A\u5BF9\u8C61\u3002\n\u70B9\u51FB\u201C+/-\u201D\u53F7\uFF0C\u589E\u52A0\u6216\u51CF\u5C11\u5BF9\u8C61\u7684\u5C5E\u6027\u3002\n*\u9E23\u8C22\uFF1A\u611F\u8C22Nights/\u51CC\u63D0\u4F9B\u7684\u53EF\u6269\u5C55\u79EF\u6728\uFF01",
      'Create an object.\nClick the "+/-" button to add / remove properties of object.\n*Credits: Thanks Nights/FurryR for the extendible blocks!'
    ],
    "tooltip.setPropOfObjectAndReturn": [
      "\u8BBE\u7F6E\u5BF9\u8C61\u7684\u5C5E\u6027\uFF0C\u5E76\u8FD4\u56DE\u5BF9\u8C61\u672C\u8EAB\u3002",
      "Set/change a property of the object and return the object itself."
    ],
    "tooltip.createOrClearObject": [
      "\u5C06\u7279\u5B9A\u540D\u5B57\u7684\u6570\u636E\u8BBE\u4E3A\u7A7A\u5BF9\u8C61\n\u6CE8\uFF1A\u4E5F\u53EF\u4F20\u5165\u5BF9\u8C61\u6765\u6E05\u7A7A\u8BE5\u5BF9\u8C61\uFF1B\u4F20\u5165\u542B\u666E\u901A\u503C\u7684\u53D8\u91CF\u6CA1\u6709\u6548\u679C\u3002",
      "Set the data with a specific name to an empty object.\nNote: You can also pass a object to empty it. However, passing a variable containing a non-object value will have no effect."
    ],
    "tooltip.setPropOfObject": [
      "\u4FEE\u6539\u5217\u8868\u7B2C n \u9879\uFF0C\u6216\u4FEE\u6539\u5BF9\u8C61\u7279\u5B9A\u540D\u79F0\u7684\u5185\u5BB9\u3002\n- \u7B2C\u4E00\u4E2A\u7A7A\u53EF\u4EE5\u76F4\u63A5\u586B\u4E34\u65F6\u6570\u636E\u540D\u79F0\uFF0C\u4E5F\u53EF\u4EE5\u4F20\u5165\u4E00\u4E2A\u5217\u8868/\u5BF9\u8C61\uFF1B\n- \u5BF9\u4E8E\u5BF9\u8C61\uFF0C\u586B\u6570\u636E\u7684\u540D\u79F0\u3002\n- \u5BF9\u4E8E\u5217\u8868\uFF0C\u586B\u6570\u5B57\u7D22\u5F15\uFF08\u4ECE1\u5F00\u59CB\uFF0C\u652F\u6301\u8D1F\u6570\u7D22\u5F15\u3002\u4F8B\u5982-2\u662F\u5012\u6570\u7B2C\u4E8C\u9879\uFF09\n- \u70B9\u201C+/-\u201D\u8BBF\u95EE\u5D4C\u5957\u7684\u5B50\u5BF9\u8C61\u7684\u5C5E\u6027",
      'Set/change a property of a list/object.\n- For object, set property by name;\n- For list, use numerical indices starting from 1. Negative indices supported (e.g. -1 for the last item, -2 for the second-to-last item, etc.)\nClick the "+/-" button to set prop of the nested sub-object.'
    ],
    "tooltip.delPropOfObject": [
      "\u5220\u9664\u5217\u8868\u4E2D\u7B2C n \u9879\uFF0C\u6216\u5220\u9664\u5BF9\u8C61\u4E2D\u6307\u5B9A\u540D\u79F0\u7684\u5185\u5BB9\u3002",
      "Remove the nth item from the list, or property with the specified name from the object."
    ],
    "tooltip.getPropOfObject": [
      "\u83B7\u53D6\u5217\u8868\u7B2C n \u9879\uFF0C\u6216\u8005\u5BF9\u8C61\u4E2D\u6307\u5B9A\u540D\u79F0\u7684\u5185\u5BB9\u3002\n- \u5BF9\u4E8E\u5BF9\u8C61\uFF0C\u586B\u6570\u636E\u7684\u540D\u79F0\u3002\n- \u5BF9\u4E8E\u5217\u8868\uFF0C\u4F7F\u7528\u4ECE1\u5F00\u59CB\u7684\u6570\u5B57\u7D22\u5F15\u3002\u652F\u6301\u8D1F\u6570\u7D22\u5F15\uFF08\u4F8B\u5982-2\u662F\u5012\u6570\u7B2C\u4E8C\u9879\uFF09\n- \u70B9\u201C+/-\u201D\u8BBF\u95EE\u5D4C\u5957\u7684\u5B50\u5BF9\u8C61\u7684\u5C5E\u6027",
      'Get item from a list or property from an object.\n- For object, get property by name;\n- For list, use numerical indices starting from 1. Negative indices supported (e.g. -1 for the last item etc.)\nClick the "+/-" button to get prop of the nested sub-object.'
    ],
    "tooltip.sizeOfObject": [
      "\u83B7\u53D6\u5217\u8868/\u5BF9\u8C61\u4E2D\u5185\u5BB9\u7684\u6570\u91CF\u3002",
      "Get the number of items/properties in the list/object."
    ],
    "tooltip.ifObjectPropExist": [
      "\u5224\u65AD\u5217\u8868\u662F\u5426\u5305\u542B\u67D0\u4E2A\u5185\u5BB9\uFF0C\u6216\u5BF9\u8C61\u662F\u5426\u6709\u67D0\u4E2A\u540D\u79F0\u7684\u5C5E\u6027\u3002",
      "Determine whether the list has a certain thing, or if the object has a specific named property."
    ],
    "tooltip.getPropOfObjectByIdx": [
      "\u83B7\u53D6\u5BF9\u8C61\u7684\u7B2Cn\u4E2A\u5C5E\u6027\u7684\u952E(\u5C5E\u6027)/\u503C",
      "Get the key/value of the nth property of the object."
    ],
    "tooltip.getAllProperties": [
      "\u83B7\u53D6\u5BF9\u8C61\u7684\u6240\u6709\u952E(\u5C5E\u6027)\u5217\u8868/\u503C\u5217\u8868/[\u952E,\u503C]\u5BF9\u5217\u8868\u3002",
      "Get list of keys(properties)/values/[key, value] pairs of the object."
    ],
    "tooltip.mergeObject": [
      "\u5C06\u4E00\u4E2A\u5BF9\u8C61\u4E2D\u7684\u5185\u5BB9\u590D\u5236\u4E00\u4EFD\u5230\u53E6\u4E00\u4E2A\u5BF9\u8C61\u3002\n- \u4E5F\u53EF\u7528\u4E8E\u5217\u8868\uFF0C\u5C06\u4E00\u4E2A\u5217\u8868\u4E2D\u7684\u5185\u5BB9\u52A0\u5230\u53E6\u4E00\u4E2A\u5217\u8868\u7684\u672B\u5C3E",
      "Copy the contents of one object to another.\n- Can also be used for lists, to append the contents of one list to the end of another list."
    ],
    "tooltip.setProtoOfObj": [
      "\uFF08\u5B9E\u9A8C\u6027\u529F\u80FD\uFF09\u5C06\u4E00\u4E2A\u5BF9\u8C61\u7684\u201C\u539F\u578B\u201D\u8BBE\u4E3A\u53E6\u4E00\u4E2A\u5BF9\u8C61\uFF1A\n- \u5F53\u8BFB\u53D6\u5BF9\u8C61\u7684\u5C5E\u6027\u4E0D\u5B58\u5728\u65F6\uFF0C\u5982\u679C\u8BE5\u5BF9\u8C61\u6709\u539F\u578B\uFF0C\u5219\u8BFB\u53D6\u539F\u578B\u7684\u5C5E\u6027\u3002\n- \u901A\u8FC7\u5C06\u591A\u4E2A\u5BF9\u8C61\u6307\u5411\u540C\u4E00\u4E2A\u201C\u539F\u578B\u201D\uFF0C\u5B9E\u73B0\u5171\u4EAB\u901A\u7528\u7684\u5C5E\u6027\u3002\n- \u4F8B\u5982\uFF1A\u5C06\u201C\u82F9\u679C\u201D\u3001\u201C\u9999\u8549\u201D\u7684\u539F\u578B\u8BBE\u4E3A\u201C\u6C34\u679C\u201D\uFF0C\u7136\u540E\u5728\u201C\u6C34\u679C\u201D\u4E2D\u8BBE\u7F6E\u82F9\u679C\u548C\u9999\u8549\u901A\u7528\u7684\u5C5E\u6027\u3002\n",
      '(Experimental) Set the "prototype" of an object to another object:\n- When reading something non-existing in an object, it will read from the prototype of the object;\n- Multiple objects can be pointed to the same prototype, enabling them to share common props\n- For instance, set the prototype of "apple" and "banana" to "fruit", and set common props of apple and banana in "fruit".'
    ],
    "tooltip.getScratchList": [
      "\u83B7\u53D6\u539F\u7248 Scratch \u5217\u8868\u3002\n\u53EF\u4EE5\u5C06\u5B83\u4F20\u7ED9\u5217\u8868\u76F8\u5173\u79EF\u6728\u6765\u5B9E\u73B0\u64CD\u4F5C\u539F\u7248\u5217\u8868\uFF01",
      "Get the Scratch list.\nYou can manipulate the list by pass it to the list operation blocks!"
    ],
    "tooltip.setScratchList": [
      "\u5C06\u539F\u7248\u5217\u8868\u6307\u5411\u4E00\u4E2A\u5217\u8868\u3002\n\u53EF\u4EE5\u8BA9\u4E24\u4E2A\u5217\u8868\u6307\u5411\u540C\u4E00\u5217\u8868\u3002\u6B64\u65F6\u64CD\u7EB5\u5176\u4E2D\u4E00\u4E2A\u5217\u8868\u90FD\u4F1A\u5BFC\u81F4\u53E6\u4E00\u4E2A\u5217\u8868\u4E5F\u53D1\u751F\u6539\u53D8\u3002",
      "Point the Scratch list to a list.\n- Allows two Scratch lists to refer to the same list. Modifying one of them will update the other as well."
    ]
  };
  var l10n_default = l10n;

  // ../gandi-ide/custom-extension/extensions/Arkos/moreDataTypes/moreDataTypes.js
  var icon = "data:image/svg+xml;base64,PHN2ZyB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHdpZHRoPSIxOC4yNSIgaGVpZ2h0PSIxOC4yNSIgdmlld0JveD0iMCwwLDE4LjI1LDE4LjI1Ij48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMzEwLjg3NSwtMTcwLjg3NSkiPjxnIGRhdGEtcGFwZXItZGF0YT0ieyZxdW90O2lzUGFpbnRpbmdMYXllciZxdW90Ozp0cnVlfSIgZmlsbC1ydWxlPSJub256ZXJvIiBzdHJva2U9Im5vbmUiIHN0cm9rZS1saW5lY2FwPSJidXR0IiBzdHJva2UtbGluZWpvaW49Im1pdGVyIiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiIHN0cm9rZS1kYXNoYXJyYXk9IiIgc3Ryb2tlLWRhc2hvZmZzZXQ9IjAiIHN0eWxlPSJtaXgtYmxlbmQtbW9kZTogbm9ybWFsIj48cGF0aCBkPSJNMzE5LjQzNzUsMTc0LjYxNzE5djJjMCwwLjM0NTE4IC0wLjI3OTgyLDAuNjI1IC0wLjYyNSwwLjYyNWgtNC4xODc1Yy0wLjM0NTE4LDAgLTAuNjI1LC0wLjI3OTgyIC0wLjYyNSwtMC42MjV2LTJjMCwtMC4zNDUxOCAwLjI3OTgyLC0wLjYyNSAwLjYyNSwtMC42MjVoNC4xODc1YzAuMzQ1MTgsMCAwLjYyNSwwLjI3OTgyIDAuNjI1LDAuNjI1ek0zMjYsMTc0LjYxNzE5djJjMCwwLjM0NTE4IC0wLjI3OTgyLDAuNjI1IC0wLjYyNSwwLjYyNWgtNC4xODc1Yy0wLjM0NTE4LDAgLTAuNjI1LC0wLjI3OTgyIC0wLjYyNSwtMC42MjV2LTJjMCwtMC4zNDUxOCAwLjI3OTgyLC0wLjYyNSAwLjYyNSwtMC42MjVoNC4xODc1YzAuMzQ1MTgsMCAwLjYyNSwwLjI3OTgyIDAuNjI1LDAuNjI1ek0zMTkuNDM3NSwxNzguOTkyMTl2MmMwLDAuMzQ1MTggLTAuMjc5ODIsMC42MjUgLTAuNjI1LDAuNjI1aC00LjE4NzVjLTAuMzQ1MTgsMCAtMC42MjUsLTAuMjc5ODIgLTAuNjI1LC0wLjYyNXYtMmMwLC0wLjM0NTE4IDAuMjc5ODIsLTAuNjI1IDAuNjI1LC0wLjYyNWg0LjE4NzVjMC4zNDUxOCwwIDAuNjI1LDAuMjc5ODIgMC42MjUsMC42MjV6TTMyNiwxNzl2MmMwLDAuMzQ1MTggLTAuMjc5ODIsMC42MjUgLTAuNjI1LDAuNjI1aC00LjE4NzVjLTAuMzQ1MTgsMCAtMC42MjUsLTAuMjc5ODIgLTAuNjI1LC0wLjYyNXYtMmMwLC0wLjM0NTE4IDAuMjc5ODIsLTAuNjI1IDAuNjI1LC0wLjYyNWg0LjE4NzVjMC4zNDUxOCwwIDAuNjI1LDAuMjc5ODIgMC42MjUsMC42MjV6TTMxOS40Mzc1LDE4My4zODI4MXYyYzAsMC4zNDUxOCAtMC4yNzk4MiwwLjYyNSAtMC42MjUsMC42MjVoLTQuMTg3NWMtMC4zNDUxOCwwIC0wLjYyNSwtMC4yNzk4MiAtMC42MjUsLTAuNjI1di0yYzAsLTAuMzQ1MTggMC4yNzk4MiwtMC42MjUgMC42MjUsLTAuNjI1aDQuMTg3NWMwLjM0NTE4LDAgMC42MjUsMC4yNzk4MiAwLjYyNSwwLjYyNXpNMzI2LDE4My4zODI4MXYyYzAsMC4zNDUxOCAtMC4yNzk4MiwwLjYyNSAtMC42MjUsMC42MjVoLTQuMTg3NWMtMC4zNDUxOCwwIC0wLjYyNSwtMC4yNzk4MiAtMC42MjUsLTAuNjI1di0yYzAsLTAuMzQ1MTggMC4yNzk4MiwtMC42MjUgMC42MjUsLTAuNjI1aDQuMTg3NWMwLjM0NTE4LDAgMC42MjUsMC4yNzk4MiAwLjYyNSwwLjYyNXoiIGZpbGw9IiNmZmZmZmYiIHN0cm9rZS13aWR0aD0iMSIvPjxwYXRoIGQ9Ik0zMTAuODc1LDE4OS4xMjV2LTE4LjI1aDE4LjI1djE4LjI1eiIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIwIi8+PC9nPjwvZz48L3N2Zz4=";
  var cover = "https://m.ccw.site/user_projects_assets/40d3aa39d5101bd5df854cf3a079fa4a.png";
  var { Scratch } = window;
  var { Cast } = Scratch;
  var extensionId = "test";
  var EXT_CONFIG_COMMENT_ID = "_ArkosExtensionConfig_";
  var showPrefix = true;
  var hackFun = (runtime) => {
    const hijack2 = (fn) => {
      const _orig = Function.prototype.apply;
      Function.prototype.apply = (thisArg) => thisArg;
      const result = fn();
      Function.prototype.apply = _orig;
      return result;
    };
    const getScratchVM = (runtime2) => {
      function getEvent(e) {
        return e instanceof Array ? e[e.length - 1] : e;
      }
      const { vm: vm2 } = hijack2(getEvent(runtime2._events.QUESTION)).props;
      return vm2;
    };
    const vm = getScratchVM(runtime);
    if (!runtime || vm.__ArkosADSPatched) return;
    vm.__ArkosADSPatched = true;
    const origToJSON = vm.toJSON;
    vm.toJSON = function toJSON(...args) {
      const orig = SafeObject_default.prototype.toString;
      const info = { nextId: 0, seen: /* @__PURE__ */ new Map() };
      SafeObject_default.prototype.toString = function toString() {
        return `<SafeObject> ${SafeObject_default.stringifyWithRef(this.value, info)}`;
      };
      const res = origToJSON.call(vm, ...args);
      SafeObject_default.prototype.toString = orig;
      return res;
    };
    if (!Scratch.BlockType.XML) {
      Scratch.BlockType.XML = "XML";
      const origFun = runtime._convertForScratchBlocks;
      runtime._convertForScratchBlocks = function(blockInfo, categoryInfo) {
        if (blockInfo.blockType === Scratch.BlockType.XML) {
          return {
            info: blockInfo,
            xml: blockInfo.xml
          };
        }
        return origFun.call(this, blockInfo, categoryInfo);
      };
    }
    const visualShow = (value) => {
      let v = value;
      if (showPrefix && value instanceof SafeObject_default) {
        if (Array.isArray(value.value)) v = "(list)  ";
        else v = "(object)  ";
        v += SafeObject_default.stringify(value);
      }
      return v;
    };
    const origVR = runtime.visualReport;
    runtime.visualReport = function(blockId, value) {
      return origVR.call(this, blockId, visualShow(value));
    };
    const origRUM = runtime.requestUpdateMonitor;
    runtime.requestUpdateMonitor = function(monitor) {
      const entries = monitor?._root?.entries;
      if (entries) {
        const list = entries.find((l) => l[0] === "value");
        if (list) {
          if (list[1] instanceof SafeObject_default) {
            list[1] = visualShow(list[1]);
          } else if (Array.isArray(list[1])) {
            list[1] = list[1].map((v) => visualShow(v));
          }
        }
      }
      return origRUM.call(this, monitor);
    };
  };
  var moreDataTypes = class {
    constructor(runtime) {
      if (!runtime) return;
      this.runtime = runtime;
      runtime.SafeObject = SafeObject_default;
      hackFun(runtime);
      this.tempData = new SafeObject_default();
      this.autoCreate = false;
      showPrefix = true;
      this.showMoreListBlocks = false;
      this.showMoreObjBlocks = false;
      this.inputJSONAllowed = true;
      this.idxStartsFrom1 = true;
      this.caseSensitive = true;
      runtime.on("PROJECT_LOADED", () => {
        this.parseExtConfig();
        SafeObject_default.parseAllVarInProject(runtime);
      });
      this.initFormatMessage(l10n_default);
      initExpandableBlocks(this);
    }
    /**
     * 获取“数据名”参数
     * @param {'data'|'list'|'obj'} type 类型
     * @returns
     */
    __dataNameOrObjMsg(type) {
      return this.fm(
        `defaultValue.${type}Name`
        // 'defaultValue.dataName',
      );
    }
    /**
     * 读取中英文l10n信息，并给每个信息id前加上扩展id
     * @param {{[id:string]:[string, string]}} l10n 中英文l10n信息
     */
    initFormatMessage(l10n2) {
      const res = { "zh-cn": {}, en: {} };
      Object.entries(l10n2).forEach(([id, msgs]) => {
        const ID = `${extensionId}.${id}`;
        [res["zh-cn"][ID], res.en[ID]] = msgs;
      });
      const _formatMessage = this.runtime.getFormatMessage(res);
      this.fm = (id) => {
        const ID = `${extensionId}.${id}`;
        return _formatMessage({
          id: ID,
          default: id,
          description: ID
        });
      };
    }
    getInfo() {
      const deprecatedBlocks = [
        /* ----------------------------隐藏的积木↓------------------------------------*/
        // 返回一个空数组/对象
        {
          opcode: "newEmptyObjOrArray",
          blockType: Scratch.BlockType.REPORTER,
          text: this.fm("block.newEmptyObjOrArray"),
          disableMonitor: true,
          hideFromPalette: true,
          // !this.enableNesting,
          arguments: {
            OPTION: {
              type: Scratch.ArgumentType.STRING,
              // defaultValue: this.fm("defaultValue.JSON"),
              menu: "EMPTY_LIST_OR_OBJ"
            }
          }
        },
        // 数据量
        {
          opcode: "getCountOfTempData",
          blockType: Scratch.BlockType.REPORTER,
          hideFromPalette: true,
          disableMonitor: true,
          text: this.fm("block.getCountOfTempData")
        },
        // 获取列表第一个xx的索引
        {
          opcode: "getListItemIdxByItem",
          blockType: Scratch.BlockType.REPORTER,
          disableMonitor: true,
          text: this.fm("block.getListItemIdxByItem"),
          hideFromPalette: true,
          arguments: {
            NAME_OR_OBJ: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.__dataNameOrObjMsg("list")
            },
            VALUE: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.fm("defaultValue.thing")
            }
          }
        },
        // 创建空对象
        {
          opcode: "createOrClearObject",
          blockType: Scratch.BlockType.COMMAND,
          hideFromPalette: true,
          // 积木隐藏（这个积木的用法容易让人误会）
          text: this.fm("block.createOrClearObject"),
          arguments: {
            NAME: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.__dataNameOrObjMsg("data")
            }
          }
        },
        // 创建空列表
        {
          opcode: "createOrClearList",
          blockType: Scratch.BlockType.COMMAND,
          hideFromPalette: true,
          // 积木隐藏（这个积木的用法容易让人误会）
          text: this.fm("block.createOrClearList"),
          arguments: {
            NAME: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.__dataNameOrObjMsg("list")
            }
          }
        },
        // 向列表加入(旧版，隐藏)
        {
          opcode: "addItemToList",
          blockType: Scratch.BlockType.COMMAND,
          hideFromPalette: true,
          text: this.fm("block.addItemToList"),
          arguments: {
            NAME_OR_OBJ: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.__dataNameOrObjMsg("list")
            },
            VALUE: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.fm("defaultValue.thing")
            }
          }
        },
        // 设置列表
        {
          opcode: "setItemOfList",
          hideFromPalette: true,
          blockType: Scratch.BlockType.COMMAND,
          text: this.fm("block.setItemOfList"),
          // isDynamic: true,
          arguments: {
            NAME_OR_OBJ: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.__dataNameOrObjMsg("list")
            },
            IDX: {
              type: Scratch.ArgumentType.NUMBER,
              defaultValue: 1
            },
            OP: {
              type: Scratch.ArgumentType.STRING,
              menu: "LIST_SET_OPTION"
            },
            VALUE: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.fm("defaultValue.thing")
            }
          }
        },
        // 删除列表XX项
        {
          opcode: "delItemOfList",
          blockType: Scratch.BlockType.COMMAND,
          hideFromPalette: true,
          text: this.fm("block.delItemOfList"),
          // isDynamic: true,
          arguments: {
            NAME_OR_OBJ: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.__dataNameOrObjMsg("list")
            },
            IDX: {
              type: Scratch.ArgumentType.NUMBER,
              defaultValue: 1
            }
          }
        },
        // '---',
        // 获取列表XX项
        {
          opcode: "getItemOfList",
          blockType: Scratch.BlockType.REPORTER,
          hideFromPalette: true,
          disableMonitor: true,
          text: this.fm("block.getItemOfList"),
          arguments: {
            NAME_OR_OBJ: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.__dataNameOrObjMsg("list")
            },
            IDX: {
              type: Scratch.ArgumentType.NUMBER,
              defaultValue: 1
            }
          }
        },
        // 列表长度
        {
          opcode: "lengthOfList",
          blockType: Scratch.BlockType.REPORTER,
          hideFromPalette: true,
          disableMonitor: true,
          text: this.fm("block.lengthOfList"),
          // isDynamic: true,
          arguments: {
            NAME_OR_OBJ: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.__dataNameOrObjMsg("list")
            }
          }
        },
        // 列表包含xx?
        {
          opcode: "ifListItemExist",
          blockType: Scratch.BlockType.BOOLEAN,
          hideFromPalette: true,
          text: this.fm("block.ifListItemExist"),
          // isDynamic: true,
          arguments: {
            NAME_OR_OBJ: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.__dataNameOrObjMsg("list")
            },
            VALUE: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.fm("defaultValue.thing")
            }
          }
        }
      ];
      const listBlocks = [
        `---${this.fm("tag.list")}`,
        // 列表
        // {
        //   opcode: 'setTempData',
        //   blockType: Scratch.BlockType.XML,
        //   xml: `<block type="${extensionId}_setTempData">`
        //       + '<value name="NAME">'
        //           + '<shadow type="text">'
        //               + `<field name="TEXT">${this.__dataNameOrObjMsg('list')}</field>`
        //           + '</shadow>'
        //       + '</value>'
        //       + '<value name="OP">'
        //           + `<shadow type="${extensionId}_DATA_SET_OPTION"></shadow>`
        //       + '</value>'
        //       + '<value name="VALUE">'
        //           + '<shadow type="text">'
        //               + '<field name="TEXT">100</field>'
        //           + '</shadow>'
        //           + `<block type="${extensionId}_getNewList"></block>`
        //       + '</value>'
        //   + '</block>',
        // },
        // '---',
        // 向列表加入
        {
          opcode: "addItemToList2",
          blockType: Scratch.BlockType.COMMAND,
          text: this.fm("block.addItemToList2"),
          arguments: {
            NAME_OR_OBJ: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.__dataNameOrObjMsg("list")
            },
            OP: {
              type: Scratch.ArgumentType.STRING,
              menu: "LIST_ADD_OR_REMOVE"
            },
            VALUE: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.fm("defaultValue.thing")
            }
          },
          dynamicArgsInfo: {
            defaultValues: this.fm("block.defaultProps"),
            afterArg: "NAME_OR_OBJ"
            // dynamicArgTypes: ['s', 'n'],
          }
        },
        // // 删除对象名为xx的内容
        // {
        //   opcode: 'delPropOfObject',
        //   blockType: Scratch.BlockType.COMMAND,
        //   text: this.fm('block.delPropOfObject'),
        //   // isDynamic: true,
        //   arguments: {
        //     NAME_OR_OBJ: {
        //       type: Scratch.ArgumentType.STRING,
        //       defaultValue: this.__dataNameOrObjMsg('list'),
        //     },
        //     PROP: {
        //       type: Scratch.ArgumentType.STRING,
        //       defaultValue: '1',
        //     },
        //   },
        // },
        // 向列表插入
        {
          opcode: "insertItemIntoList",
          blockType: Scratch.BlockType.COMMAND,
          text: this.fm("block.insertItemIntoList"),
          arguments: {
            NAME_OR_OBJ: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.__dataNameOrObjMsg("list")
            },
            IDX: {
              type: Scratch.ArgumentType.NUMBER,
              defaultValue: 1
            },
            VALUE: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.fm("defaultValue.thing")
            }
          }
        },
        // // 设置列表
        // {
        //   opcode: 'setPropOfObject',
        //   blockType: Scratch.BlockType.COMMAND,
        //   text: this.fm('block.setPropOfObject'),
        //   // isDynamic: true,
        //   arguments: {
        //     NAME_OR_OBJ: {
        //       type: Scratch.ArgumentType.STRING,
        //       defaultValue: this.__dataNameOrObjMsg('list'),
        //     },
        //     PROP: {
        //       type: Scratch.ArgumentType.STRING,
        //       defaultValue: '1',
        //     },
        //     OP: {
        //       type: Scratch.ArgumentType.STRING,
        //       menu: 'ITEM_SET_OPTION',
        //     },
        //     VALUE: {
        //       type: Scratch.ArgumentType.STRING,
        //       defaultValue: this.fm('defaultValue.thing'),
        //     },
        //   },
        // },
        // // 获取对象名为XX的内容
        // {
        //   opcode: 'getPropOfObject',
        //   blockType: Scratch.BlockType.REPORTER,
        //   disableMonitor: true,
        //   text: this.fm('block.getPropOfObject'),
        //   arguments: {
        //     NAME_OR_OBJ: {
        //       type: Scratch.ArgumentType.STRING,
        //       defaultValue: this.__dataNameOrObjMsg('list'),
        //     },
        //     PROP: {
        //       type: Scratch.ArgumentType.STRING,
        //       defaultValue: '1',
        //     },
        //   },
        // },
        {
          opcode: "indexOf",
          blockType: Scratch.BlockType.REPORTER,
          disableMonitor: true,
          text: this.fm("block.indexOf"),
          arguments: {
            NAME_OR_OBJ: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.__dataNameOrObjMsg("list")
            },
            VALUE: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.fm("defaultValue.thing")
            },
            N: {
              type: Scratch.ArgumentType.NUMBER,
              defaultValue: -1
            }
          }
        },
        // // 对象长度
        // {
        //   opcode: 'sizeOfObject',
        //   blockType: Scratch.BlockType.REPORTER,
        //   disableMonitor: true,
        //   text: this.fm('block.sizeOfObject'),
        //   // isDynamic: true,
        //   arguments: {
        //     NAME_OR_OBJ: {
        //       type: Scratch.ArgumentType.STRING,
        //       defaultValue: this.__dataNameOrObjMsg('list'),
        //     },
        //   },
        // },
        // // 对象属性是否存在
        // {
        //   opcode: 'ifObjectPropExist',
        //   blockType: Scratch.BlockType.BOOLEAN,
        //   text: this.fm('block.ifObjectPropExist'),
        //   // isDynamic: true,
        //   arguments: {
        //     NAME_OR_OBJ: {
        //       type: Scratch.ArgumentType.STRING,
        //       defaultValue: this.__dataNameOrObjMsg('list'),
        //     },
        //     PROP: {
        //       type: Scratch.ArgumentType.STRING,
        //       defaultValue: this.fm('defaultValue.thing'),
        //     },
        //   },
        // },
        // {
        //   blockType: Scratch.BlockType.LABEL,
        //   text: this.fm('tip'),
        // },
        {
          blockType: Scratch.BlockType.BUTTON,
          text: this.showMoreListBlocks ? this.fm("button.hideMoreList") : this.fm("button.showMoreList"),
          onClick: () => {
            this.showMoreListBlocks = !this.showMoreListBlocks;
            this.runtime.emit("TOOLBOX_EXTENSIONS_NEED_UPDATE");
          }
        },
        // 向列表加入(返回值版)
        {
          opcode: "addItemToListAndReturn",
          blockType: Scratch.BlockType.REPORTER,
          hideFromPalette: !this.showMoreListBlocks,
          text: this.fm("block.addItemToListAndReturn"),
          arguments: {
            OBJ: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: "[1,2]"
              // this.__dataNameOrObjMsg('list'),
            },
            OP: {
              type: Scratch.ArgumentType.STRING,
              menu: "LIST_ADD_OR_REMOVE"
            },
            VALUE: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.fm("defaultValue.thing")
            }
          }
        },
        // 从列表弹出
        {
          opcode: "pop",
          blockType: Scratch.BlockType.REPORTER,
          text: this.fm("block.pop"),
          hideFromPalette: !this.showMoreListBlocks,
          arguments: {
            LIST: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: "[1,2,3]"
              // this.__dataNameOrObjMsg('list'),
            },
            IDX: {
              type: Scratch.ArgumentType.NUMBER,
              defaultValue: -1
            }
          }
        },
        // 合并列表
        {
          opcode: "mergeList",
          blockType: Scratch.BlockType.REPORTER,
          hideFromPalette: !this.showMoreListBlocks,
          text: this.fm("block.mergeList"),
          arguments: {
            OP: {
              type: Scratch.ArgumentType.STRING,
              menu: "OP_LISTS"
            },
            LIST1: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: "[1,2,3]"
              // `${this.__dataNameOrObjMsg('list')}1`,
            },
            LIST2: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: "[2,3,4]"
              // `${this.__dataNameOrObjMsg('list')}2`,
            }
          }
        },
        // slice
        {
          opcode: "slice",
          blockType: Scratch.BlockType.REPORTER,
          hideFromPalette: !this.showMoreListBlocks,
          text: this.fm("block.slice"),
          arguments: {
            NAME_OR_OBJ: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: "[1,2,3,4]"
              // this.__dataNameOrObjMsg('list'),
            },
            A: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: "1"
            },
            B: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: "3"
            }
          }
        },
        // split
        {
          opcode: "split",
          blockType: Scratch.BlockType.REPORTER,
          hideFromPalette: !this.showMoreListBlocks,
          text: this.fm("block.split"),
          arguments: {
            CH: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: ","
            },
            STR: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: "a,b,c,d"
            }
          }
        },
        // join
        {
          opcode: "join",
          blockType: Scratch.BlockType.REPORTER,
          hideFromPalette: !this.showMoreListBlocks,
          text: this.fm("block.join"),
          arguments: {
            CH: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: ","
            },
            NAME_OR_OBJ: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: '["a","b","c","d"]'
              // this.__dataNameOrObjMsg('list'),
            }
          }
        },
        // 列表反转、排序等操作
        {
          opcode: "opList",
          blockType: Scratch.BlockType.COMMAND,
          hideFromPalette: !this.showMoreListBlocks,
          text: this.fm("block.opList"),
          arguments: {
            NAME_OR_OBJ: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.__dataNameOrObjMsg("list")
            },
            OP: {
              type: Scratch.ArgumentType.STRING,
              menu: "LIST_OP"
            }
          }
        },
        // 含对象的列表排序
        {
          opcode: "sortListByProp",
          blockType: Scratch.BlockType.COMMAND,
          hideFromPalette: !this.showMoreListBlocks,
          text: this.fm("block.sortListByProp"),
          arguments: {
            NAME_OR_OBJ: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: '[{"name":"a","score":100}, {"name":"b","score":90}]'
              // this.__dataNameOrObjMsg('list'),
            },
            PROP: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: "score"
              // this.fm('defaultValue.prop'),
            },
            OP: {
              type: Scratch.ArgumentType.STRING,
              menu: "SORT_ORDER"
            }
          }
        },
        // ...(this.showMoreListBlocks ? [`---${this.fm('tag.ScratchList')}`] : []), // 原版列表操作
        // 获取原版列表
        {
          opcode: "getScratchList",
          blockType: Scratch.BlockType.REPORTER,
          disableMonitor: true,
          hideFromPalette: !this.showMoreListBlocks,
          text: this.fm("block.getScratchList"),
          arguments: {
            NAME: {
              type: Scratch.ArgumentType.STRING,
              menu: "LIST_MENU"
            }
          }
        },
        // 设置原版列表
        {
          opcode: "setScratchList",
          blockType: Scratch.BlockType.COMMAND,
          text: this.fm("block.setScratchList"),
          hideFromPalette: !this.showMoreListBlocks,
          arguments: {
            NAME: {
              type: Scratch.ArgumentType.STRING,
              menu: "LIST_MENU"
            },
            OBJ: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: "[1,2,3]"
              // this.__dataNameOrObjMsg('list'),
            }
          }
        }
      ];
      const objBlocks = [
        `---${this.fm("tag.complexData")}`,
        // 返回一个空对象
        {
          opcode: "getNewObject",
          disableMonitor: true,
          blockType: Scratch.BlockType.REPORTER,
          text: this.fm("block.getNewObject"),
          dynamicArgsInfo: {
            preText: (n) => this.fm(n === 0 ? "block.getNewObject" : "block.createObj"),
            joinCh: (i) => i % 2 === 1 ? "=" : ",",
            paramsIncrement: 2,
            // 第 i 次点击时增加的参数数量
            defaultValues: (i) => {
              let v = this.fm("block.defaultObj").split(",");
              const idx = Math.floor(i / 2);
              const len = v.length;
              v = idx < len ? v[idx] : v[len - 1];
              v = v.split("=")[i % 2];
              if (idx >= len) v = `${v}${idx - len + 2}`;
              return v;
            }
          }
        },
        // 返回一个空列表
        {
          opcode: "getNewList",
          blockType: Scratch.BlockType.REPORTER,
          disableMonitor: true,
          text: this.fm("block.getNewList"),
          dynamicArgsInfo: {
            preText: (n) => this.fm(n === 0 ? "block.getNewList" : "block.createList"),
            joinCh: ",",
            defaultValues: this.fm("block.defaultList").split(",")
          }
        },
        // 返回一个N个NUM的列表
        {
          opcode: "createListWithLength",
          blockType: Scratch.BlockType.REPORTER,
          disableMonitor: true,
          text: this.fm("block.createListWithLength"),
          arguments: {
            N: {
              type: Scratch.ArgumentType.NUMBER,
              defaultValue: 5
            },
            VALUE: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: "0"
            }
          },
          dynamicArgsInfo: {
            afterArg: "N",
            joinCh: "x",
            defaultValues: (i) => Math.max(3, 4 - i),
            dynamicArgTypes: ["n"]
          }
        },
        // {
        //   opcode: 'setTempData',
        //   blockType: Scratch.BlockType.XML,
        //   xml: `<block type="${extensionId}_setTempData">`
        //       + '<value name="NAME">'
        //           + '<shadow type="text">'
        //               + `<field name="TEXT">${this.__dataNameOrObjMsg('obj')}</field>`
        //           + '</shadow>'
        //       + '</value>'
        //       + '<value name="OP">'
        //           + `<shadow type="${extensionId}_DATA_SET_OPTION"></shadow>`
        //       + '</value>'
        //       + '<value name="VALUE">'
        //           + '<shadow type="text">'
        //               + '<field name="TEXT">↑塞入上方积木</field>'
        //           + '</shadow>'
        //           // + `<block type="${extensionId}_getNewObject"></block>`
        //       + '</value>'
        //   + '</block>',
        // },
        "---",
        // 设置对象
        {
          opcode: "setPropOfObject",
          blockType: Scratch.BlockType.COMMAND,
          text: this.fm("block.setPropOfObject"),
          // isDynamic: true,
          arguments: {
            NAME_OR_OBJ: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.__dataNameOrObjMsg("obj")
            },
            PROP: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.fm("defaultValue.prop")
            },
            OP: {
              type: Scratch.ArgumentType.STRING,
              menu: "ITEM_SET_OPTION"
            },
            VALUE: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.fm("defaultValue.thing")
            }
          },
          dynamicArgsInfo: {
            defaultValues: this.fm("block.defaultProps"),
            afterArg: "PROP"
            // dynamicArgTypes: ['s', 'n'],
          }
        },
        // 获取对象名为XX的内容
        {
          opcode: "getPropOfObject",
          blockType: Scratch.BlockType.REPORTER,
          disableMonitor: true,
          text: this.fm("block.getPropOfObject"),
          arguments: {
            NAME_OR_OBJ: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.__dataNameOrObjMsg("obj")
            },
            PROP: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.fm("defaultValue.prop")
            }
          },
          dynamicArgsInfo: {
            defaultValues: this.fm("block.defaultProps"),
            afterArg: "PROP"
            // dynamicArgTypes: ['s', 'n'],
          }
        },
        // 删除对象名为xx的内容
        {
          opcode: "delPropOfObject",
          blockType: Scratch.BlockType.COMMAND,
          text: this.fm("block.delPropOfObject"),
          // isDynamic: true,
          arguments: {
            NAME_OR_OBJ: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.__dataNameOrObjMsg("obj")
            },
            PROP: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.fm("defaultValue.prop")
            }
          }
        },
        // 对象长度
        {
          opcode: "sizeOfObject",
          blockType: Scratch.BlockType.REPORTER,
          disableMonitor: true,
          text: this.fm("block.sizeOfObject"),
          // isDynamic: true,
          arguments: {
            NAME_OR_OBJ: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.__dataNameOrObjMsg("obj")
            }
          }
        },
        // 对象属性是否存在
        {
          opcode: "ifObjectPropExist",
          blockType: Scratch.BlockType.BOOLEAN,
          text: this.fm("block.ifObjectPropExist"),
          // isDynamic: true,
          arguments: {
            NAME_OR_OBJ: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.__dataNameOrObjMsg("obj")
            },
            PROP: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.fm("defaultValue.prop")
            }
          }
        },
        {
          blockType: Scratch.BlockType.BUTTON,
          text: this.showMoreObjBlocks ? this.fm("button.hideMoreObj") : this.fm("button.showMoreObj"),
          onClick: () => {
            this.showMoreObjBlocks = !this.showMoreObjBlocks;
            this.runtime.emit("TOOLBOX_EXTENSIONS_NEED_UPDATE");
          }
        },
        // '---',
        // 设置对象(并返回)
        {
          opcode: "setPropOfObjectAndReturn",
          blockType: Scratch.BlockType.REPORTER,
          text: this.fm("block.setPropOfObjectAndReturn"),
          hideFromPalette: !this.showMoreObjBlocks,
          arguments: {
            OBJ: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: '{"a":1}'
              // this.__dataNameOrObjMsg('obj'),
            },
            PROP: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.fm("defaultValue.prop")
            },
            OP: {
              type: Scratch.ArgumentType.STRING,
              menu: "ITEM_SET_OPTION"
            },
            VALUE: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.fm("defaultValue.thing")
            }
          }
        },
        // 根据键值创建列表
        {
          opcode: "createObjFromKeyValue",
          blockType: Scratch.BlockType.REPORTER,
          text: this.fm("block.createObjFromKeyValue"),
          hideFromPalette: !this.showMoreObjBlocks,
          arguments: {
            KEYS: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: '["a","b"]'
            },
            VALUES: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: "[1,2]"
            }
          }
        },
        // 获取对象所有键
        {
          opcode: "getAllProperties",
          blockType: Scratch.BlockType.REPORTER,
          hideFromPalette: !this.showMoreObjBlocks,
          disableMonitor: true,
          text: this.fm("block.getAllProperties"),
          arguments: {
            NAME_OR_OBJ: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: '{"a":1,"b":2}'
              // this.__dataNameOrObjMsg('obj'),
            },
            OPTION: {
              type: Scratch.ArgumentType.STRING,
              menu: "KEYS_OR_VALUES_OR_ENTRIES"
            }
          }
        },
        // 获取对象键对应值
        {
          opcode: "getSubObject",
          blockType: Scratch.BlockType.REPORTER,
          hideFromPalette: !this.showMoreObjBlocks,
          disableMonitor: true,
          text: this.fm("block.getSubObject"),
          arguments: {
            OBJ: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: '{"a":1,"b":2,"c":3}'
            },
            TYPE: {
              type: Scratch.ArgumentType.STRING,
              menu: "VALUES_OR_OBJ"
            },
            KEYS: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: '["a","b"]'
            }
          }
        },
        // 清空
        {
          opcode: "clear",
          blockType: Scratch.BlockType.COMMAND,
          hideFromPalette: !this.showMoreObjBlocks,
          text: this.fm("block.clear"),
          arguments: {
            NAME: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.__dataNameOrObjMsg("obj")
            }
          }
        },
        // 合并对象
        {
          opcode: "mergeObject",
          blockType: Scratch.BlockType.COMMAND,
          text: this.fm("block.mergeObject"),
          hideFromPalette: !this.showMoreObjBlocks,
          arguments: {
            NAME_OR_OBJ: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.__dataNameOrObjMsg("obj")
            },
            OBJ: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: '{"key":"value"}'
              // `${this.__dataNameOrObjMsg('obj')}2`,
            }
          }
        },
        // ...(this.showMoreObjBlocks ? [`---${this.fm('tag.object')}`] : []),
        // 获取对象第n项的xx
        {
          opcode: "getPropOfObjectByIdx",
          blockType: Scratch.BlockType.REPORTER,
          disableMonitor: true,
          text: this.fm("block.getPropOfObjectByIdx"),
          hideFromPalette: !this.showMoreObjBlocks,
          // isDynamic: true,
          arguments: {
            NAME_OR_OBJ: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.__dataNameOrObjMsg("obj")
            },
            IDX: {
              type: Scratch.ArgumentType.NUMBER,
              defaultValue: 1
            },
            OPTION: {
              type: Scratch.ArgumentType.STRING,
              menu: "OBJECT_GET_OPTION"
            }
          }
        },
        // 设置对象原型
        {
          opcode: "setProtoOfObj",
          blockType: Scratch.BlockType.COMMAND,
          text: this.fm("block.setProtoOfObj"),
          hideFromPalette: !this.showMoreObjBlocks,
          arguments: {
            NAME_OR_OBJ: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.__dataNameOrObjMsg("obj")
            },
            OBJ: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: `${this.__dataNameOrObjMsg("obj")}2`
            }
          }
        }
      ];
      const configBlocks = [
        `---${this.fm("tag.config")}`,
        // 设置
        {
          opcode: "setAutoCreate",
          blockType: Scratch.BlockType.COMMAND,
          text: this.fm("block.setAutoCreate"),
          arguments: {
            ON: {
              type: Scratch.ArgumentType.STRING,
              menu: "ON_OFF",
              defaultValue: this.autoCreate ? "on" : "off"
            }
          }
        },
        {
          opcode: "setShowPrefix",
          blockType: Scratch.BlockType.COMMAND,
          text: this.fm("block.setShowPrefix"),
          arguments: {
            ON: {
              type: Scratch.ArgumentType.STRING,
              menu: "ON_OFF",
              defaultValue: showPrefix ? "on" : "off"
            }
          }
        },
        {
          opcode: "allowInputJSON",
          blockType: Scratch.BlockType.COMMAND,
          text: this.fm("block.allowInputJSON"),
          arguments: {
            ON: {
              type: Scratch.ArgumentType.STRING,
              menu: "ON_OFF",
              defaultValue: this.inputJSONAllowed ? "on" : "off"
            }
          }
        },
        {
          opcode: "indexStart",
          blockType: Scratch.BlockType.COMMAND,
          text: this.fm("block.indexStart"),
          arguments: {
            IDX: {
              type: Scratch.ArgumentType.STRING,
              menu: "1OR0",
              defaultValue: this.idxStartsFrom1 ? "1" : "0"
            }
          }
        },
        {
          opcode: "setCase",
          blockType: Scratch.BlockType.COMMAND,
          text: this.fm("block.setCase"),
          arguments: {
            ON: {
              type: Scratch.ArgumentType.STRING,
              menu: "ON_OFF",
              defaultValue: this.caseSensitive ? "on" : "off"
            }
          }
        }
      ];
      const blocks = [
        `---${this.fm("tag.tools")}`,
        // 工具
        // 获取某内容类型
        {
          opcode: "typeOf",
          blockType: Scratch.BlockType.REPORTER,
          text: this.fm("block.typeOf"),
          arguments: {
            VALUE: {
              type: null
              // defaultValue: 'foo',
            }
          }
        },
        // 判断类型 checkType TYPE_MENU
        {
          opcode: "checkType",
          blockType: Scratch.BlockType.BOOLEAN,
          text: this.fm("block.checkType"),
          arguments: {
            VALUE: {
              type: null
            },
            TYPE: {
              type: Scratch.ArgumentType.STRING,
              menu: "TYPE_MENU"
            }
          }
        },
        // ===
        {
          opcode: "strictlyEqual",
          blockType: Scratch.BlockType.BOOLEAN,
          text: this.fm("block.strictlyEqual"),
          arguments: {
            A: {
              type: null
            },
            B: {
              type: null
            }
          }
        },
        // 由JSON返回对象
        {
          opcode: "getObjFromJson",
          blockType: Scratch.BlockType.REPORTER,
          text: this.fm("block.getObjFromJson"),
          arguments: {
            VALUE: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: `{${this.fm("defaultValue.JSON")}}`
            }
          }
        },
        // 获取某内容JSON
        {
          opcode: "JSONOf",
          blockType: Scratch.BlockType.REPORTER,
          text: this.fm("block.JSONOf"),
          arguments: {
            VALUE: {
              type: null
              // defaultValue: 'foo',
            }
          }
        },
        // 复制对象
        {
          opcode: "copyFrom",
          blockType: Scratch.BlockType.REPORTER,
          text: this.fm("block.copyFrom"),
          arguments: {
            OP: {
              type: Scratch.ArgumentType.STRING,
              menu: "COPY_MENU"
            },
            OBJ: {
              type: null
            }
          }
        },
        `---${this.fm("tag.tempVar")}`,
        // 临时变量
        // 清空所有数据
        {
          opcode: "deleteAllTempData",
          blockType: Scratch.BlockType.COMMAND,
          text: this.fm("block.deleteAllTempData")
        },
        // 已有数据名称
        {
          opcode: "listAllData",
          blockType: Scratch.BlockType.REPORTER,
          disableMonitor: true,
          text: this.fm("block.listAllData")
        },
        // 删除数据
        {
          opcode: "delTempData",
          blockType: Scratch.BlockType.COMMAND,
          text: this.fm("block.delTempData"),
          arguments: {
            NAME: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.fm("defaultValue.dataName")
            }
          }
        },
        // 判断数据存在
        {
          opcode: "ifTempDataExist",
          blockType: Scratch.BlockType.BOOLEAN,
          text: this.fm("block.ifTempDataExist"),
          arguments: {
            NAME: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.fm("defaultValue.dataName")
            }
          }
        },
        "---",
        // `---${this.fm('tag.var')}`, // 工具
        // 设置数据
        {
          opcode: "setTempData",
          blockType: Scratch.BlockType.COMMAND,
          text: this.fm("block.setTempData"),
          arguments: {
            NAME: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.fm("defaultValue.dataName")
            },
            OP: {
              type: Scratch.ArgumentType.STRING,
              menu: "DATA_SET_OPTION"
            },
            VALUE: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: "100"
            }
          }
        },
        // 获取数据
        {
          opcode: "getTempData",
          blockType: Scratch.BlockType.REPORTER,
          disableMonitor: true,
          text: this.fm("block.getTempData"),
          arguments: {
            NAME: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: this.fm("defaultValue.dataName")
            }
            // OPTION: {
            //   type: Scratch.ArgumentType.STRING,
            //   menu: 'DATA_GET_OPTION',
            // },
          }
        },
        ...objBlocks,
        ...listBlocks,
        ...configBlocks,
        ...deprecatedBlocks
      ];
      blocks.forEach((block) => {
        if (typeof block === "object") {
          block.tooltip = this.fm(`tooltip.${block.opcode}`);
        }
        if ([Scratch.BlockType.COMMAND, Scratch.BlockType.REPORTER, Scratch.BlockType.BOOLEAN].includes(block.blockType)) {
          block.text = `[IMG]${block.text}`;
          if (!block.arguments) block.arguments = {};
          block.arguments.IMG = {
            type: Scratch.ArgumentType.IMAGE,
            dataURI: icon
          };
        }
      });
      return {
        id: extensionId,
        // 拓展id
        name: this.fm("extensionName"),
        docsURI: this.fm("docsURI"),
        color1: "#DA4D16",
        menuIconURI: icon,
        // blockIconURI: icon,
        blocks,
        menus: {
          "1OR0": {
            acceptReporters: true,
            items: ["1", "0"]
          },
          ON_OFF: {
            acceptReporters: true,
            items: [
              {
                text: this.fm("menu.on"),
                value: "on"
              },
              {
                text: this.fm("menu.off"),
                value: "off"
              }
            ]
          },
          TYPE_MENU: [
            {
              text: this.fm("menu.list"),
              value: "list"
            },
            {
              text: this.fm("menu.object"),
              value: "obj"
            },
            {
              text: this.fm("menu.listOrObj"),
              value: "lOrO"
            }
          ],
          LIST_ADD_OR_REMOVE: [
            {
              text: this.fm("menu.addTo"),
              value: "add"
            },
            {
              text: this.fm("menu.removeFrom"),
              value: "remove"
            },
            {
              text: this.fm("menu.ifNotExistsaddTo"),
              value: "addIfNotExists"
            }
          ],
          LIST_MENU: {
            acceptReporters: true,
            items: "listMenu"
          },
          DATA_SET_OPTION: {
            items: "__dataSetOptionMenu"
          },
          ITEM_SET_OPTION: {
            items: "__itemSetOptionMenu"
          },
          LIST_SET_OPTION: {
            items: "__listSetOptionMenu"
          },
          INSERT_OPTION: {
            items: "__insertOptionMenu"
          },
          DATA_GET_OPTION: {
            items: "__dataGetOptionMenu"
          },
          GET_OPTION: {
            items: "__getOptionMenu"
          },
          OBJECT_GET_OPTION: {
            items: "__objectGetOptionMenu"
          },
          LIST_OP: [
            {
              text: this.fm("menu.shuffle"),
              value: "shuf"
            },
            {
              text: this.fm("menu.reverse"),
              value: "rev"
            },
            {
              text: this.fm("menu.ascSort"),
              value: "asc"
            },
            {
              text: this.fm("menu.descSort"),
              value: "desc"
            },
            {
              text: this.fm("menu.removeDuplicates"),
              value: "dedup"
            }
          ],
          OP_LISTS: [
            {
              text: this.fm("menu.merge"),
              value: "merge"
            },
            {
              text: this.fm("menu.union"),
              value: "union"
            },
            {
              text: this.fm("menu.intersection"),
              value: "intersec"
            },
            {
              text: this.fm("menu.difference"),
              value: "diff"
            }
          ],
          SORT_ORDER: [
            {
              text: this.fm("menu.ascSort"),
              value: "asc"
            },
            {
              text: this.fm("menu.descSort"),
              value: "desc"
            }
          ],
          VALUES_OR_OBJ: [
            {
              text: this.fm("menu.subObj"),
              value: "obj"
            },
            {
              text: this.fm("menu.values"),
              value: "v"
            }
          ],
          KEYS_OR_VALUES_OR_ENTRIES: [
            {
              text: this.fm("menu.keys"),
              value: "keys"
            },
            {
              text: this.fm("menu.values"),
              value: "values"
            },
            {
              text: this.fm("menu.entries"),
              value: "entries"
            }
          ],
          COPY_MENU: [
            {
              text: this.fm("menu.shallow"),
              // 空列表
              value: "shallow"
            },
            {
              text: this.fm("menu.deep"),
              // 空对象
              value: "deep"
            }
          ],
          EMPTY_LIST_OR_OBJ: [
            {
              text: this.fm("menu.emptyList"),
              // 空列表
              value: "[]"
            },
            {
              text: this.fm("menu.emptyObj"),
              // 空对象
              value: "{}"
            }
          ]
        }
      };
    }
    // ******************** ↓扩展配置读取&保存（参考了 tw 的通过注释来保存配置） ********************
    /** 查找扩展配置的注释（在舞台区） */
    findExtConfigComment() {
      const stage = this.runtime.getTargetForStage();
      if (!stage || !stage.comments) return void 0;
      return stage.comments[EXT_CONFIG_COMMENT_ID];
    }
    /**
     * 从注释获取所有扩展配置
     * @returns  {{[extensionId: string]:object}}  {扩展1:...扩展2:...}
     */
    getAllExtConfig() {
      const comment = this.findExtConfigComment();
      if (!comment) return void 0;
      const lines = comment.text.split("\n");
      if (lines.length === 0) {
        console.warn(`${extensionId}: Extension config comment does not contain valid line.`);
        return void 0;
      }
      const jsonText = lines[lines.length - 1];
      try {
        const parsed = JSON.parse(jsonText);
        if (!parsed || typeof parsed !== "object") {
          throw new Error("Invalid object");
        }
        return parsed;
      } catch (e) {
        console.warn(`${extensionId}: Config comment has invalid JSON`, e);
        return void 0;
      }
    }
    /** 从舞台注释应用扩展配置 */
    parseExtConfig() {
      let options = this.getAllExtConfig();
      if (!options) return;
      options = options[extensionId];
      if (!options) return;
      if (options.autoCreate !== void 0) this.autoCreate = Cast.toBoolean(options.autoCreate);
      if (options.showPrefix !== void 0) showPrefix = Cast.toBoolean(options.showPrefix);
      if (options.caseSensitive !== void 0) {
        this.caseSensitive = Cast.toBoolean(options.caseSensitive);
      }
      if (options.allowInputJSON !== void 0) {
        this.inputJSONAllowed = Cast.toBoolean(options.allowInputJSON);
      }
      if (options.idxFrom1 !== void 0) {
        this.idxStartsFrom1 = Cast.toBoolean(options.idxFrom1);
      }
    }
    /**
     * 生成当前扩展的配置
     * @returns {object} 配置信息
     */
    generateExtConfig() {
      const options = {};
      options.autoCreate = this.autoCreate;
      options.showPrefix = showPrefix;
      options.allowInputJSON = this.inputJSONAllowed;
      options.idxFrom1 = this.idxStartsFrom1;
      options.caseSensitive = this.caseSensitive;
      return options;
    }
    storeExtConfig() {
      let config = this.getAllExtConfig();
      if (!config) config = {};
      config[extensionId] = this.generateExtConfig();
      const existingComment = this.findExtConfigComment();
      if (existingComment) {
        const lines = existingComment.text.split("\n");
        if (lines.length === 0) {
          lines.push("");
        }
        lines[lines.length - 1] = JSON.stringify(config);
        existingComment.text = lines.join("\n");
      } else {
        const target = this.runtime.getTargetForStage();
        const text = `${this.fm("config.tip")}
${JSON.stringify(config)}`;
        target.createComment(EXT_CONFIG_COMMENT_ID, null, text, 1, 1, 400, 200, false);
      }
      this.runtime.emitProjectChanged();
    }
    // ******************** ↓动态菜单 ********************
    /**
     * Scratch列表的菜单
     * @returns {text: "列表名", value: "列表id"}[];
     */
    listMenu() {
      const menus = [];
      let { variables } = this.runtime._stageTarget;
      Object.keys(variables).forEach((variable) => {
        if (variables[variable].type === "list") {
          menus.push({
            text: variables[variable].name,
            value: variables[variable].id
          });
        }
      });
      try {
        variables = this.runtime._editingTarget.variables;
      } catch (e) {
        variables = "error";
      }
      if (variables !== "error" && this.runtime._editingTarget !== this.runtime._stageTarget) {
        Object.keys(variables).forEach((variable) => {
          if (variables[variable].type) {
            menus.push({
              text: `[PRIVATE] ${variables[variable].name}`,
              value: variables[variable].id
            });
          }
        });
      }
      if (menus.length === 0) {
        menus.push({
          text: "-",
          value: "empty"
        });
      }
      return menus;
    }
    /**
     * 返回一个写数据操作的动态菜单（设为、增加、解析JSON、浅拷贝、深拷贝）
     * @returns {Array} 菜单列表
     */
    __dataSetOptionMenu() {
      const menu = [
        {
          text: this.fm("menu.op.set"),
          // 设为
          value: "set"
        },
        {
          text: this.fm("menu.op.add"),
          // 增加
          value: "add"
        }
        // {
        //   text: this.fm('menu.op.parse'), // 解析JSON
        //   value: 'parse',
        // },
      ];
      return menu;
    }
    /**
     * 返回一个写列表操作的动态菜单（设为、增加、前插入）
     * @returns {Array} 菜单列表
     */
    __listSetOptionMenu() {
      const menu = [
        {
          text: this.fm("menu.op.set"),
          // 设为
          value: "set"
        },
        {
          text: this.fm("menu.op.add"),
          // 增加
          value: "add"
        },
        {
          text: this.fm("menu.op.insert"),
          // 增加
          value: "insert"
        }
      ];
      return menu;
    }
    /**
     * 返回一个写数据操作的动态菜单（设为、增加、解析JSON、浅拷贝、深拷贝）
     * @returns {Array} 菜单列表
     */
    __itemSetOptionMenu() {
      const menu = [
        {
          text: this.fm("menu.op.set"),
          // 设为
          value: "set"
        },
        {
          text: this.fm("menu.op.add"),
          // 增加
          value: "add"
        }
      ];
      return menu;
    }
    /**
     * 返回一个插入数据操作的动态菜单（设为、解析JSON、浅拷贝、深拷贝）
     * @returns {Array} 菜单列表
     */
    __insertOptionMenu() {
      const menu = [
        {
          text: this.fm("menu.value"),
          // 设为
          value: "set"
        }
      ];
      return menu;
    }
    /**
     * 返回一个读数据操作的动态菜单（值|运行返回对象 / 返回JSON）
     * @returns {Array} 菜单列表
     */
    __dataGetOptionMenu() {
      const menu = [
        {
          text: this.fm("menu.value"),
          // 值
          value: "value"
        }
      ];
      return menu;
    }
    /**
     * 返回一个读数据操作的动态菜单（值|运行返回对象 / 返回JSON）
     * @returns {Array} 菜单列表
     */
    __getOptionMenu() {
      const menu = [
        {
          text: this.fm("menu.value"),
          // 值
          value: "value"
        }
      ];
      return menu;
    }
    /**
     * 返回一个读对象操作的动态菜单（名称/ 内容|允许返回对象 / 返回JSON）
     * @returns {Array} 菜单列表
     */
    __objectGetOptionMenu() {
      const menu = [
        {
          text: this.fm("menu.conInfo.name"),
          // 名称
          value: "name"
        },
        {
          text: this.fm("menu.conInfo.value"),
          // 内容值
          value: "value"
        }
      ];
      return menu;
    }
    // 变量积木
    /**
     * 任意内容转Sc允许的值(开启嵌套时允许返回对象，否则对象返回JSON)
     * @param {*} value
     * @returns {string|number|object}
     */
    anythingToSCArg(value) {
      return SafeObject_default.toSafeObject(value ?? "");
    }
    /**
     * 清空所有数据
     */
    deleteAllTempData() {
      this.tempData = new SafeObject_default();
    }
    /**
     * 数据量
     * @returns {number}
     */
    getCountOfTempData() {
      return Object.keys(this.tempData.value).length;
    }
    /**
     * 列出所有已存在的变量（逗号隔开）
     * @returns {number}
     */
    listAllData() {
      return Object.keys(this.tempData.value).join(",");
    }
    /**
     * 删除数据
     * @param {SCarg} NAME
     */
    delTempData({ NAME }) {
      delete this.tempData.value[Cast.toString(NAME)];
    }
    /**
     * 判断数据存在
     * @param {SCarg} NAME
     * @returns {boolean}
     */
    ifTempDataExist({ NAME }) {
      return Object.prototype.hasOwnProperty.call(this.tempData.value, Cast.toString(NAME));
    }
    /**
     * 根据OP，修改传入的对象/数组
     * @param {Array | object} data 要修改的对象/数组
     * @param {number | string} prop 要修改的项目索引
     * @param {string} OP 操作：set/ add/ parse/ shallowCopy/ deepCopy
     * @param {*} VALUE
     * @returns {boolean} 操作是否成功
     */
    __setDataByOption(obj, prop, OP, VALUE) {
      switch (OP) {
        case "set":
          obj[prop] = VALUE;
          return true;
        case "add":
          obj[prop] = Cast.toNumber(obj[prop]) + Cast.toNumber(VALUE);
          return true;
        case "insert": {
          const list = obj;
          const idx = prop;
          list.splice(idx, 0, VALUE);
          return true;
        }
        case "parse": {
          try {
            if (typeof VALUE !== "string") return false;
            const parsed = SafeObject_default.simpleParse(VALUE);
            if (typeof parsed !== "object" || parsed === null) return false;
            obj[prop] = parsed;
          } catch (e) {
            return false;
          }
          return true;
        }
        case "shallowCopy": {
          const value = SafeObject_default.getActualObject(VALUE);
          if (typeof value !== "object" || value === null) return false;
          if (Array.isArray(value)) {
            obj[prop] = new SafeObject_default([...value]);
            return true;
          }
          obj[prop] = new SafeObject_default({ ...value });
          return true;
        }
        case "deepCopy":
          if (typeof VALUE !== "object" || VALUE === null) return false;
          try {
            obj[prop] = SafeObject_default.deepCopy(VALUE);
          } catch (e) {
            return false;
          }
          return true;
        default:
          return false;
      }
    }
    /**
     * 设置数据
     * @param {SCarg} NAME
     * @param {SCarg} OP 操作：set/ add
     * @param {*} VALUE
     */
    setTempData({ NAME, OP, VALUE }) {
      const name = Cast.toString(NAME);
      this.__setDataByOption(this.tempData.value, name, OP, VALUE);
    }
    /**
     * 从JSON解析，返回对象
     * @param {SCarg} VALUE
     * @return {* | ''} 返回对象
     */
    getObjFromJson({ VALUE }) {
      try {
        if (typeof VALUE !== "string") return "";
        const obj = SafeObject_default.simpleParse(VALUE);
        return this.anythingToSCArg(obj);
      } catch (e) {
        return "";
      }
    }
    /**
     * 创建或清空列表/对象
     * @param {string} OPTION []/{}
     * @return {SafeObject}
     */
    newEmptyObjOrArray({ OPTION }) {
      return OPTION === "[]" ? new SafeObject_default([]) : new SafeObject_default();
    }
    /**
     * 使用了 Nights 动态参数
     * 创建列表[arg1, arg2, ...]
     * @return {SafeObject}
     */
    getNewList(args) {
      return new SafeObject_default(getDynamicArgs(args));
    }
    /**
     * 使用了 Nights 动态参数
     * 创建对象{key1:value1, key2...}
     * @return {SafeObject}
     */
    getNewObject(args) {
      const obj = /* @__PURE__ */ Object.create(null);
      const dynamicArgs = getDynamicArgs(args);
      return new SafeObject_default(
        dynamicArgs.reduce((acc, cur, idx) => {
          if (idx % 2 === 0) {
            acc[cur] = dynamicArgs[idx + 1];
          }
          return acc;
        }, obj)
      );
    }
    /**
     * 创建包含 N 个 VALUE 的列表
     * @param {*} N 数量
     * @param {*} VALUE 内容
     * @return {SafeObject}
     */
    createListWithLength(args) {
      const arg = [Cast.toNumber(args.N), ...getDynamicArgs(args)];
      let res;
      if (typeof args.VALUE === "object" && args.VALUE !== null) {
        res = Array.from({ length: arg.pop() }, () => SafeObject_default.deepCopy(args.VALUE));
      } else {
        res = Array.from({ length: arg.pop() }, () => args.VALUE);
      }
      while (arg.length) {
        const arr = res;
        res = Array.from({ length: arg.pop() }, () => SafeObject_default.deepCopy(arr));
      }
      return new SafeObject_default(res);
    }
    setAutoCreate({ ON }) {
      this.autoCreate = String(ON).toLowerCase() === "on";
      this.storeExtConfig();
    }
    setShowPrefix({ ON }) {
      showPrefix = String(ON).toLowerCase() === "on";
      this.storeExtConfig();
    }
    allowInputJSON({ ON }) {
      this.inputJSONAllowed = String(ON).toLowerCase() === "on";
      this.storeExtConfig();
    }
    indexStart({ IDX }) {
      this.idxStartsFrom1 = Number(IDX) === 1;
      this.storeExtConfig();
    }
    setCase({ ON }) {
      this.caseSensitive = String(ON).toLowerCase() === "on";
      this.storeExtConfig();
    }
    /**
     * 获取xx的类型
     * @param {SCarg} VALUE
     * @return {string} 类别
     */
    typeOf({ VALUE }) {
      const value = SafeObject_default.getActualObject(VALUE);
      if (Array.isArray(value)) return "list";
      return typeof value;
    }
    /**
     * 判断xx的类型
     * @param {SCarg} VALUE
     * @param {'list'|'obj'|'lOrO'} TYPE
     * @return {boolean}
     */
    checkType({ VALUE, TYPE }) {
      const value = SafeObject_default.getActualObject(VALUE);
      const isObj = typeof value === "object" && value !== null;
      switch (TYPE) {
        case "list":
          return Array.isArray(value);
        case "obj":
          return isObj && !Array.isArray(value);
        case "lOrO":
          return isObj;
        default:
          return false;
      }
    }
    /**
     * 严格相等。主要用于判断两个对象是否为同一个
     * @param {SCarg} A
     * @param {SCarg} B
     * @return {boolean}
     */
    strictlyEqual({ A, B }) {
      return SafeObject_default.getActualObject(A) === SafeObject_default.getActualObject(B);
    }
    /**
     * 获取xx的JSON
     * @param {SCarg} VALUE
     * @return {string} JSON
     */
    JSONOf({ VALUE }) {
      if (VALUE === null || VALUE === void 0) return "";
      return SafeObject_default.stringify(VALUE);
    }
    /**
     * 浅拷贝/完全拷贝对象
     * @param {string} OP 操作
     * @param {SCarg} OBJ 要拷贝的对象
     * @return {SCarg} 拷贝结果
     */
    copyFrom({ OP, OBJ }) {
      if (OBJ === null || OBJ === void 0) return "";
      if (typeof OBJ !== "object") return OBJ;
      if (OP === "deep") {
        try {
          return SafeObject_default.deepCopy(OBJ);
        } catch (e) {
          return `error: ${e.message}`;
        }
      } else {
        const obj = SafeObject_default.getActualObject(OBJ);
        if (Array.isArray(obj)) {
          return new SafeObject_default([...obj]);
        }
        return new SafeObject_default(Object.assign(/* @__PURE__ */ Object.create(null), obj));
      }
    }
    /**
     * 根据OPTION读数据
     * @param {*} data 数据
     * @param {string} OPTION value/ json
     */
    __getDataByOption(data) {
      return SafeObject_default.toSafeObject(data ?? "");
    }
    /**
     * 根据名字获取数据
     * @param {SCarg} NAME 数据名
     * @param {string} OPTION value/ json
     * @returns {*}
     */
    getTempData({ NAME, OPTION }) {
      const data = this.tempData.value[Cast.toString(NAME)];
      return this.__getDataByOption(data, OPTION);
    }
    // /**
    //  * 创建或清空列表/对象
    //  * @param {SCarg} NAME 数据名
    //  * @param {string} OPTION []/{}
    //  */
    // createOrClearListOrObject({ NAME, OPTION }) {
    //   this.tempData.value[Cast.toString(NAME)] = OPTION === "[]" ? [] : {};
    // }
    /**
     * 创建或清空列表
     * @param {SCarg} NAME 数据名
     */
    createOrClearList({ NAME }) {
      if (typeof NAME === "object") {
        const value = SafeObject_default.getActualObject(NAME);
        if (Array.isArray(value)) {
          value.length = 0;
        }
        return;
      }
      this.tempData.value[Cast.toString(NAME)] = new SafeObject_default([]);
    }
    /**
     * 创建或清空对象
     * @param {SCarg} NAME 数据名
     */
    createOrClearObject({ NAME }) {
      if (typeof NAME === "object") {
        const value = SafeObject_default.getActualObject(NAME);
        if (value !== null && !Array.isArray(value)) {
          Object.keys(value).forEach((key) => {
            delete value[key];
          });
        }
        return;
      }
      this.tempData.value[Cast.toString(NAME)] = new SafeObject_default();
    }
    clear({ NAME }) {
      const obj = this.__getObjByNameOrObj(NAME);
      if (!obj) return;
      if (Array.isArray(obj)) {
        obj.length = 0;
        return;
      }
      Object.keys(obj).forEach((key) => {
        delete obj[key];
      });
    }
    createObjFromKeyValue({ KEYS, VALUES }) {
      const keys = this.__getListByNameOrObj(KEYS);
      const values = this.__getListByNameOrObj(VALUES);
      if (!keys || !values) return new SafeObject_default();
      const obj = /* @__PURE__ */ Object.create(null);
      for (let i = 0; i < keys.length; i += 1) {
        if (i < values.length) {
          obj[keys[i]] = values[i];
        } else {
          obj[keys[i]] = "";
        }
      }
      return new SafeObject_default(obj);
    }
    /**
     * 根据数据名or对象，获取对象
     * @param {*} NAME_OR_OBJ 数据名或传入对象
     * param {undefined|1|2} type undefined: 不做要求 1: 返回数组，2: 返回非数组对象
     * @param {0|1|2} [autoCreate=0] 是否在名字不存在时自动创建。0不创建1对象2列表
     * @returns {object | false} 返回对象或false(读取失败)
     */
    __getObjByNameOrObj(NAME_OR_OBJ, autoCreate = 0) {
      let obj;
      if (typeof NAME_OR_OBJ === "object") {
        obj = NAME_OR_OBJ;
      } else {
        const str = Cast.toString(NAME_OR_OBJ);
        obj = this.tempData.value[str];
        if (!obj) {
          if (this.inputJSONAllowed && (str[0] === "{" || str[0] === "[")) {
            try {
              obj = SafeObject_default.simpleParse(str);
            } catch (e) {
              return false;
            }
          } else if (autoCreate > 0) {
            obj = new SafeObject_default(autoCreate === 2 ? [] : void 0);
            this.tempData.value[str] = obj;
          } else return false;
        }
      }
      obj = SafeObject_default.getActualObject(obj);
      if (typeof obj === "object" && obj !== null) {
        return obj;
      }
      return false;
    }
    /**
     * 根据数据名or对象，获取数组对象
     * @param {*} NAME_OR_OBJ 数据名或传入对象
     * @param {boolean} [autoCreate=false] 列表不存在是否自动创建
     * @returns {Array | false} 返回数组对象或false(读取失败)
     */
    __getListByNameOrObj(NAME_OR_OBJ, autoCreate = false) {
      const list = this.__getObjByNameOrObj(NAME_OR_OBJ, autoCreate * 2);
      if (Array.isArray(list)) return list;
      return false;
    }
    /**
     * 根据数据名or对象，获取非数组对象
     * @param {*} NAME_OR_OBJ 数据名或传入对象
     * @returns {object | false} 返回非数组的对象或false(读取失败)
     */
    __getPureObjByNameOrObj(NAME_OR_OBJ) {
      const obj = this.__getObjByNameOrObj(NAME_OR_OBJ);
      if (!Array.isArray(obj)) {
        return obj;
      }
      return false;
    }
    /**
     * (旧版)向列表加入
     * @param {*} NAME_OR_OBJ 数据名或传入对象
     * @param {*} VALUE
     */
    addItemToList({ NAME_OR_OBJ, VALUE }) {
      const list = this.__getListByNameOrObj(NAME_OR_OBJ, this.autoCreate);
      if (!list) return;
      this.__setDataByOption(list, list.length, "set", VALUE);
    }
    /**
     * 向列表加入/移出
     * @param {*} NAME_OR_OBJ 数据名或传入对象
     * @param {'add'|'remove'|'addIfNotExists'} OP 操作
     * @param {*} VALUE
     */
    addItemToList2(args) {
      const dynamicArgs = getDynamicArgs(args);
      const hasDynamicArgs = dynamicArgs.length > 0;
      const type = (1 + !hasDynamicArgs) * this.autoCreate;
      let list = this.__getObjByNameOrObj(args.NAME_OR_OBJ, type);
      if (!list) return;
      if (hasDynamicArgs) [list] = this.__getDeepestObjAndProp(list, dynamicArgs, null, this.autoCreate, true);
      if (!Array.isArray(list)) return;
      this.__addOrRemoveFromList(list, args.OP, args.VALUE);
    }
    /**
     * 向列表加入/移出，并返回列表
     * @param {*} OBJ 传入对象
     * @param {'add'|'remove'|'addIfNotExists'} OP 操作
     * @param {*} VALUE
     */
    addItemToListAndReturn({ OBJ, OP, VALUE }) {
      const list = this.__getListByNameOrObj(OBJ);
      if (!list) return "";
      this.__addOrRemoveFromList(list, OP, VALUE);
      return this.anythingToSCArg(list);
    }
    /**
     * 判断相等（支持对象，字符串大小写）
     * @param {*} v1
     * @param {*} v2
     * @returns {boolean}
     */
    isEqual(v1, v2) {
      const aIsObj = typeof v1 === "object";
      const bIsObj = typeof v2 === "object";
      if (aIsObj && bIsObj) {
        return SafeObject_default.getActualObject(v1) === SafeObject_default.getActualObject(v2);
      }
      if (!aIsObj && !bIsObj) return this.compare(v1, v2) === 0;
      return false;
    }
    /**
     * 比大小，支持是否区分大小写
     * @param {*} v1
     * @param {*} v2
     * @returns {-1|0|1}
     */
    compare(v1, v2) {
      let n1 = Number(v1);
      let n2 = Number(v2);
      if (n1 === 0 && Cast.isWhiteSpace(v1)) {
        n1 = NaN;
      } else if (n2 === 0 && Cast.isWhiteSpace(v2)) {
        n2 = NaN;
      }
      if (Number.isNaN(n1) || Number.isNaN(n2)) {
        let s1 = String(v1);
        if (!this.caseSensitive) s1 = s1.toLowerCase();
        let s2 = String(v2);
        if (!this.caseSensitive) s2 = s2.toLowerCase();
        if (s1 < s2) return -1;
        if (s1 > s2) return 1;
        return 0;
      }
      if (n1 === Infinity && n2 === Infinity || n1 === -Infinity && n2 === -Infinity) {
        return 0;
      }
      return n1 - n2;
    }
    /**
     * 向列表加入/移出，并返回列表
     * @param {Array} list 传入列表
     * @param {'add'|'remove'|'addIfNotExists'} OP 操作
     * @param {*} VALUE 内容
     */
    __addOrRemoveFromList(list, OP, VALUE) {
      switch (OP) {
        case "add":
          list.push(VALUE);
          break;
        case "remove": {
          const index = this.__indexOf(list, VALUE);
          if (index > -1) {
            list.splice(index, 1);
          }
          break;
        }
        case "addIfNotExists":
          if (this.__indexOf(list, VALUE) === -1) {
            list.push(VALUE);
          }
          break;
        default:
          break;
      }
    }
    /**
     * 获取实际索引（从1开始）。支持负数
     * @param {SCarg} IDX
     * @returns {number}
     */
    _getActualIdx(IDX, list) {
      if (IDX === "random") return Math.floor(Math.random() * list.length);
      let idx = Cast.toNumber(IDX);
      if (idx < 0) idx += list.length;
      else if (this.idxStartsFrom1) idx -= 1;
      return idx;
    }
    /**
     * 设置列表第x项
     * @param {*} NAME_OR_OBJ 数据名或传入对象
     * @param {number} IDX 第x项
     * @param {string} OP 操作：set/ add/ parse/ shallowCopy/ deepCopy
     * @param {*} VALUE
     */
    setItemOfList({ NAME_OR_OBJ, IDX, OP, VALUE }) {
      const list = this.__getListByNameOrObj(NAME_OR_OBJ, this.autoCreate);
      if (!list) return;
      const idx = this._getActualIdx(IDX, list);
      if (idx < 0 || idx > list.length) return;
      this.__setDataByOption(list, idx, OP, VALUE);
    }
    /**
     * 插入到列表第x项前
     * @param {*} NAME_OR_OBJ 数据名或传入对象
     * @param {number} IDX 第x项
     * @param {*} VALUE
     */
    insertItemIntoList({ NAME_OR_OBJ, IDX, VALUE }) {
      const list = this.__getListByNameOrObj(NAME_OR_OBJ, this.autoCreate);
      if (!list) return;
      const idx = this._getActualIdx(IDX, list);
      if (idx < 0 || idx > list.length) return;
      list.splice(idx, 0, null);
      const success = this.__setDataByOption(list, idx, "set", VALUE);
      if (!success) {
        list.splice(idx, 1);
      }
    }
    /**
     * 删除列表XX项
     * @param {*} NAME_OR_OBJ 数据名或传入对象
     * @param {number} IDX 第x项
     */
    delItemOfList({ NAME_OR_OBJ, IDX }) {
      const list = this.__getListByNameOrObj(NAME_OR_OBJ);
      if (!list) return;
      const idx = this._getActualIdx(IDX, list);
      if (idx < 0 || idx > list.length - 1) return;
      list.splice(idx, 1);
    }
    /**
     * 获取列表XX项
     * @param {*} NAME_OR_OBJ 数据名或传入对象
     * @param {number} IDX 第x项
     * @param {string} OPTION  value/ json
     * @returns {SCarg}
     */
    getItemOfList({ NAME_OR_OBJ, IDX, OPTION }) {
      const list = this.__getListByNameOrObj(NAME_OR_OBJ);
      if (!list) return "";
      const idx = this._getActualIdx(IDX, list);
      if (idx < 0 || idx > list.length - 1) return "";
      return this.__getDataByOption(list[idx], OPTION);
    }
    // 弹出某一项并返回
    pop({ LIST, IDX }) {
      const list = this.__getListByNameOrObj(LIST);
      if (!list) return "";
      const idx = this._getActualIdx(IDX, list);
      if (idx < 0 || idx > list.length - 1) return "";
      const res = this.__getDataByOption(list[idx]);
      list.splice(idx, 1);
      return res;
    }
    /**
     * 列表长度
     * @param {*} NAME_OR_OBJ 数据名或传入对象
     * @returns {number} 长度
     */
    lengthOfList({ NAME_OR_OBJ }) {
      const list = this.__getListByNameOrObj(NAME_OR_OBJ);
      if (!list) return 0;
      return list.length;
    }
    /**
     * 列表包含xx?
     * @param {*} NAME_OR_OBJ 数据名或传入对象
     * @param {*} VALUE
     * @returns {boolean}
     */
    ifListItemExist({ NAME_OR_OBJ, VALUE }) {
      const list = this.__getListByNameOrObj(NAME_OR_OBJ);
      if (!list) return false;
      const idx = this.__indexOf(list, VALUE);
      return idx > -1;
    }
    /**
     * 获取列表第一个xx的索引
     * @param {*} NAME_OR_OBJ 数据名或传入对象
     * @param {*} VALUE
     * @returns {number}
     */
    getListItemIdxByItem({ NAME_OR_OBJ, VALUE }) {
      const list = this.__getListByNameOrObj(NAME_OR_OBJ);
      if (!list) return -1 + this.idxStartsFrom1;
      return this.__indexOf(list, VALUE) + this.idxStartsFrom1;
    }
    // 查找第几次出现的位置
    indexOf({ NAME_OR_OBJ, VALUE, N }) {
      const list = this.__getListByNameOrObj(NAME_OR_OBJ);
      if (!list) return -1 + this.idxStartsFrom1;
      const n = Cast.toNumber(N);
      const idx = this.__indexOf(list, VALUE, n);
      return idx + this.idxStartsFrom1;
    }
    /**
     * 合并两个LIST
     * @param {'merge'|'union'|'intersec'|'diff'} OP 操作
     * @param {*} LIST1 列表1
     * @param {*} LIST2 列表2
     */
    mergeList({ OP, LIST1, LIST2 }) {
      const list1 = this.__getListByNameOrObj(LIST1);
      const list2 = this.__getListByNameOrObj(LIST2);
      let res = [];
      if (list1 && list2) {
        switch (OP) {
          case "merge":
            res = list1.concat(list2);
            break;
          // 并集
          case "union":
            res = [...new Set(list1.concat(list2))];
            break;
          // 交集
          case "intersec":
            res = list1.filter((element) => list2.includes(element));
            break;
          // 差集(list1有list2没有)
          case "diff":
            res = list1.filter((element) => !list2.includes(element));
            break;
          default:
            break;
        }
      }
      return new SafeObject_default(res);
    }
    split({ CH, STR }) {
      const str = Cast.toString(STR);
      return new SafeObject_default(str.split(Cast.toString(CH)));
    }
    slice({ NAME_OR_OBJ, A, B }) {
      const list = this.__getListByNameOrObj(NAME_OR_OBJ);
      if (!list) return new SafeObject_default([]);
      let a = A === "" ? 0 : Cast.toNumber(A);
      let b = B === "" ? void 0 : Cast.toNumber(B);
      if (a > 0) a -= 1;
      if (b === -1) b = void 0;
      else if (b < 0) b += 1;
      return new SafeObject_default(list.slice(a, b));
    }
    join({ CH, NAME_OR_OBJ }) {
      const list = this.__getListByNameOrObj(NAME_OR_OBJ);
      if (!list) return "";
      return list.join(Cast.toString(CH));
    }
    /**
     * 对象assign
     * @param {*} NAME_OR_OBJ 数据名或传入对象
     * @param {*} OBJ 对象
     */
    mergeObject({ NAME_OR_OBJ, OBJ }) {
      const obj2 = this.__getObjByNameOrObj(OBJ);
      if (!obj2) return;
      const o2isArray = Array.isArray(obj2);
      const auto = this.autoCreate * (o2isArray + 1);
      const obj = this.__getObjByNameOrObj(NAME_OR_OBJ, auto);
      if (!obj) return;
      const o1isArray = Array.isArray(obj);
      if (o1isArray && o2isArray) obj.push(...obj2);
      else if (!o1isArray && !o2isArray) Object.assign(obj, obj2);
    }
    /**
     * 设置对象原型
     * @param {*} NAME_OR_OBJ 数据名或传入对象
     * @param {*} OBJ 对象
     */
    setProtoOfObj({ NAME_OR_OBJ, OBJ }) {
      const obj2 = this.__getPureObjByNameOrObj(OBJ);
      if (!obj2) return;
      const obj = this.__getPureObjByNameOrObj(NAME_OR_OBJ);
      if (!obj) return;
      try {
        Object.setPrototypeOf(obj, obj2);
      } catch (e) {
        if (e.message === "Cyclic __proto__ value") {
          this.logError(this.fm("warn.cyclicProto"));
        } else this.logError(e.message);
      }
    }
    /**
     * 操作列表
     * @param {*} NAME_OR_OBJ 数据名或传入对象
     * @param {'shuf'|'rev'|'asc'|'desc'|'dedup'} OP 操作
     */
    opList({ NAME_OR_OBJ, OP }) {
      const list = this.__getListByNameOrObj(NAME_OR_OBJ);
      if (!list) return;
      switch (OP) {
        case "shuf":
          list.sort(() => Math.random() - 0.5);
          break;
        case "rev":
          list.reverse();
          break;
        case "asc":
          list.sort((a, b) => this.compare(a, b));
          break;
        case "desc":
          list.sort((a, b) => this.compare(b, a));
          break;
        case "dedup": {
          const origList = [...list];
          list.length = 0;
          origList.forEach((item) => {
            if (!list.includes(item)) list.push(item);
          });
          break;
        }
        default:
          break;
      }
    }
    /**
     * 根据对象属性排序数组
     * @param {*} NAME_OR_OBJ 数据名或传入对象
     * @param {*} PROP 属性名
     * @param {'asc'|'desc'} OP 排序方式
     */
    sortListByProp({ NAME_OR_OBJ, PROP, OP }) {
      const list = this.__getListByNameOrObj(NAME_OR_OBJ);
      if (!list) return;
      const prop = Cast.toString(PROP);
      const asc = OP === "asc" ? 1 : -1;
      try {
        list.sort((a, b) => {
          const a1 = SafeObject_default.getActualObject(a);
          const b1 = SafeObject_default.getActualObject(b);
          return this.compare(a1[prop], b1[prop]) * asc;
        });
      } catch (e) {
        this.logError(e);
      }
    }
    /**
     * 使用 Gandi 控制台弹出报错信息
     * @param  {...any} args 报错信息
     */
    logError(...args) {
      if (this.runtime.logSystem) {
        this.runtime.logSystem.warn(`[${this.fm("extensionName")}]`, ...args);
        if (!this.runtime.isPlayerOnly) this.runtime.logSystem.show();
      } else console.error(`${this.fm("extensionName")}: `, ...args);
    }
    /**
     * 设置对象
     * @param {*} NAME_OR_OBJ 数据名或传入对象
     * @param {*} PROP 属性名
     * @param {string} OP 操作：set/ add
     * @param {*} VALUE
     */
    setPropOfObject(args) {
      const obj1 = this.__getObjByNameOrObj(args.NAME_OR_OBJ, this.autoCreate);
      if (!obj1) return;
      const dynamicArgs = getDynamicArgs(args);
      const [obj, key] = this.__getDeepestObjAndProp(obj1, dynamicArgs, args.PROP, this.autoCreate);
      if (!obj) return;
      this.__setDataByOption(obj, key, args.OP, args.VALUE);
    }
    /**
     * 从传入内容获取对象(列表返回null)
     * @param {*} OBJ 传入内容
     * @returns {object | null} 对象
     */
    __getObj(OBJ) {
      if (OBJ === null || typeof OBJ !== "object") return null;
      const obj = SafeObject_default.getActualObject(OBJ);
      if (Array.isArray(obj)) return null;
      return obj;
    }
    /**
     * 从传入内容获取列表
     * @param {*} OBJ 传入内容
     * @returns {Array | null} 列表
     */
    __getArray(OBJ) {
      if (OBJ === null || typeof OBJ !== "object") return null;
      const obj = SafeObject_default.getActualObject(OBJ);
      if (!Array.isArray(obj)) return null;
      return obj;
    }
    /**
     * 设置对象
     * @param {*} OBJ 传入对象
     * @param {*} PROP 属性名
     * @param {string} OP 操作：set/ add
     * @param {*} VALUE
     */
    setPropOfObjectAndReturn({ OBJ, PROP, OP, VALUE }) {
      const obj = this.__getObjByNameOrObj(OBJ);
      if (!obj) return "";
      this.__setDataByOption(obj, Cast.toString(PROP), OP, VALUE);
      return this.anythingToSCArg(obj);
    }
    /**
     * 删除对象名为xx的内容
     * @param {*} NAME_OR_OBJ 数据名或传入对象
     * @param {*} PROP 属性名
     */
    delPropOfObject({ NAME_OR_OBJ, PROP }) {
      const obj = this.__getObjByNameOrObj(NAME_OR_OBJ);
      if (!obj) return;
      if (Array.isArray(obj)) {
        const idx = this._getActualIdx(PROP, obj);
        if (idx < 0 || idx > obj.length - 1) {
          if (isNaN(PROP)) delete obj[PROP];
          return;
        }
        obj.splice(idx, 1);
      } else delete obj[PROP];
    }
    /**
     * 根据args读取多层对象
     * @param {*} obj 对象
     * @param {Array} dynamicArgs 动态参数列表
     * @param {*} firstArg 第一个参数key
     * @param {boolean} [autoCreate=false] 是否自动创建路径上不存在的对象，例如a.a.a=1，如果a.a不存在，自动创建为对象
     * @returns {[object, key]} [最深层对象, 属性键]
     */
    __getDeepestObjAndProp(obj, dynamicArgs, firstArg, autoCreate = false, getList = false) {
      let parent = obj;
      let key = firstArg;
      let i = 0;
      if (getList) {
        i += 1;
        key = dynamicArgs[0];
        if (key === void 0) return [null, ""];
      }
      for (; ; i += 1) {
        if (Array.isArray(parent)) {
          if (isNaN(key)) {
            if (key in Array.prototype) {
              return [null, ""];
            }
          } else {
            key = this._getActualIdx(key, parent);
            if (key < 0 || key > parent.length) return [null, ""];
          }
        }
        const nextKey = dynamicArgs[i];
        if (!getList && nextKey === void 0) return [parent, key];
        const oldP = parent;
        parent = SafeObject_default.getActualObject(parent[key]);
        if (typeof parent !== "object" || parent === null) {
          if (autoCreate && key !== "") {
            if (getList && nextKey === void 0) oldP[key] = new SafeObject_default([]);
            else oldP[key] = new SafeObject_default();
            parent = oldP[key].value;
          } else return [null, ""];
        }
        if (getList && nextKey === void 0) return [parent, ""];
        if (!Array.isArray(parent) && parent instanceof Object) {
          Object.setPrototypeOf(parent, null);
        }
        key = nextKey;
      }
    }
    /**
     * 获取对象名为XX的内容
     * @param {*} NAME_OR_OBJ 数据名或传入对象
     * @param {*} PROP 属性名
     * @param {string} OPTION  value/json
     * @returns {*}
     */
    getPropOfObject(args) {
      const res = this.__getObjByNameOrObj(args.NAME_OR_OBJ);
      if (!res) return "";
      const dynamicArgs = getDynamicArgs(args);
      const [obj, key] = this.__getDeepestObjAndProp(res, dynamicArgs, args.PROP);
      if (!obj) return "";
      return this.anythingToSCArg(obj[key]);
    }
    /**
     * 获取对象第n项的xx
     * @param {*} NAME_OR_OBJ 数据名或传入对象
     * @param {number} IDX 索引
     * @param {string} OPTION  name/ value/ json
     * @returns {*}
     */
    getPropOfObjectByIdx({ NAME_OR_OBJ, IDX, OPTION }) {
      const obj = this.__getObjByNameOrObj(NAME_OR_OBJ);
      if (!obj) return "";
      const isArray = Array.isArray(obj);
      let list = obj;
      if (!isArray) {
        list = Object.keys(obj);
      }
      const idx = this._getActualIdx(IDX, list);
      if (idx < 0 || idx > obj.length - 1) {
        return "";
      }
      if (isArray) {
        if (OPTION === "name") return idx + 1;
        return this.__getDataByOption(list[idx], OPTION);
      }
      const key = list[idx];
      if (key === void 0) return "";
      if (OPTION === "name") return key;
      return this.__getDataByOption(obj[key], OPTION);
    }
    getSubObject({ OBJ, TYPE, KEYS }) {
      let obj = this.__getObjByNameOrObj(OBJ);
      if (!obj) obj = /* @__PURE__ */ Object.create(null);
      let keys = this.__getListByNameOrObj(KEYS);
      if (!keys) keys = [];
      const isGettingObj = TYPE === "obj";
      const res = isGettingObj ? /* @__PURE__ */ Object.create(null) : [];
      keys.forEach((key) => {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
          if (isGettingObj) res[key] = obj[key];
          else res.push(obj[key]);
        }
      });
      return SafeObject_default.toSafeObject(res);
    }
    /**
     * 获取对象keys
     * @param {*} NAME_OR_OBJ 数据名或传入对象
     * @param {'keys'|'values'|'entries'} OPTION
     * @returns {*}
     */
    getAllProperties({ NAME_OR_OBJ, OPTION }) {
      const obj = this.__getObjByNameOrObj(NAME_OR_OBJ);
      if (!obj) return SafeObject_default.toSafeObject([]);
      const isArray = Array.isArray(obj);
      let res;
      switch (Cast.toString(OPTION)) {
        case "keys":
          res = Object.keys(obj);
          if (isArray && this.idxStartsFrom1) {
            res = res.map((key) => isNaN(key) ? key : String(Number(key) + 1));
          }
          break;
        case "values":
          res = Object.values(obj);
          break;
        case "entries":
          res = Object.entries(obj).map((item) => {
            if (isArray && this.idxStartsFrom1 && !isNaN(item[0])) {
              item[0] = String(Number(item[0]) + 1);
            }
            return SafeObject_default.toSafeObject(item);
          });
          break;
        default:
          res = [];
      }
      return SafeObject_default.toSafeObject(res);
    }
    /**
     * 对象长度
     * @param {*} NAME_OR_OBJ 数据名或传入对象
     * @returns {number}
     */
    sizeOfObject({ NAME_OR_OBJ }) {
      const obj = this.__getObjByNameOrObj(NAME_OR_OBJ);
      if (!obj) return 0;
      if (Array.isArray(obj)) return obj.length;
      return Object.keys(obj).length;
    }
    /**
     * 对象是否有某个属性
     * @param {*} NAME_OR_OBJ 数据名或传入对象
     * @param {*} PROP 属性名
     * @returns {boolean}
     */
    ifObjectPropExist({ NAME_OR_OBJ, PROP }) {
      const obj = this.__getObjByNameOrObj(NAME_OR_OBJ);
      if (!obj) return false;
      if (!Array.isArray(obj)) return Object.prototype.hasOwnProperty.call(obj, Cast.toString(PROP));
      const idx = this.__indexOf(obj, PROP);
      return idx > -1;
    }
    /**
     * 查找列表中是否有某个内容，返回索引。和scratch比较一致，但支持对象查找
     * @param {Array} list 数组
     * @param {*} item 要查找的内容
     * @param {number} [n=1] 第几次出现，默认1。支持负数（从后往前）
     * @returns {number} 0开始的索引，找不到返回-1
     */
    __indexOf(list, item, n = 1) {
      const findFromEnd = n < 0;
      const N = Math.round(Math.abs(n));
      const len = list.length;
      let cnt = 0;
      for (let i = 0; i < len; i += 1) {
        const idx = findFromEnd ? len - 1 - i : i;
        const it = list[idx];
        if (this.isEqual(it, item)) {
          cnt += 1;
        }
        if (cnt === N) return idx;
      }
      return -1;
    }
    /**
     * 获取原版 Scratch 原版列表
     * @param {*} NAME 列表名
     * @returns {SafeObject | ''}
     */
    getScratchList({ NAME }, util) {
      if (NAME === "empty") return "";
      let list = util.target.lookupVariableById(NAME);
      if (!list) {
        list = util.target.lookupVariableByNameAndType(NAME, "list");
        if (!list) return "";
      }
      return SafeObject_default.toSafeObject(list.value);
    }
    /**
     * 修改原版 Scratch 原版列表
     * @param {*} NAME 列表名
     * @param {*} OBJ 要设为的对象
     */
    setScratchList({ NAME, OBJ }, util) {
      const obj = this.__getListByNameOrObj(OBJ);
      if (!obj) return;
      if (NAME === "empty") return;
      let list = util.target.lookupVariableById(NAME);
      if (!list) {
        list = util.target.lookupVariableByNameAndType(NAME, "list");
        if (!list) return;
      }
      list.value = obj;
    }
  };
  window.tempExt = {
    Extension: moreDataTypes,
    info: {
      name: `${extensionId}.extensionName`,
      description: `${extensionId}.description`,
      extensionId,
      iconURL: cover,
      insetIconURL: icon,
      featured: true,
      disabled: false,
      docsURI: "https://learn.ccw.site/article/3b5fb890-b480-4157-b104-dacd53449549",
      collaborator: "Arkos @ CCW"
    },
    l10n: {
      "zh-cn": {
        [`${extensionId}.extensionName`]: "\u9AD8\u7EA7\u6570\u636E\u7ED3\u6784",
        [`${extensionId}.description`]: "\u{1F5C4}\uFE0F \u5F15\u5165\u5BF9\u8C61\u7B49\u9AD8\u7EA7\u6570\u636E\u7ED3\u6784\uFF0C\u652F\u6301\u5D4C\u5957\u5BF9\u8C61\u3002"
      },
      en: {
        [`${extensionId}.extensionName`]: "Advanced Data Structure",
        [`${extensionId}.description`]: "\u{1F5C4}\uFE0F Introducing advanced data structures like objects, with support for nested object!"
      }
    }
  };
})();
