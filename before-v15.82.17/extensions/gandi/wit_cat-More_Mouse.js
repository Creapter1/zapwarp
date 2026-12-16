/*! WitCat's Mouse - by 白猫 @ CCW - LGPL-2.1
 *  From Gandi IDE's community extensions: https://github.com/Gandi-IDE/custom-extension/tree/708f0a7/extensions/wit_cat/More_Mouse.js
 *  Put together into one file for ZapWarp; its own code is not changed.
 *  License text: LICENSE-LGPL-2.1.txt (next to this file) */
(() => {
  // ../gandi-ide/custom-extension/extensions/wit_cat/More_Mouse.js
  var witcat_more_mouse_picture = "data:image/svg+xml;base64,PHN2ZyB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHdpZHRoPSI0NzkuMzg5MDciIGhlaWdodD0iMzU5LjU4OTg0IiB2aWV3Qm94PSIwLDAsNDc5LjM4OTA3LDM1OS41ODk4NCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IHgxPSIyNDAuMDAwMDMiIHkxPSIwLjM2NDIxIiB4Mj0iMjQwLjAwMDAzIiB5Mj0iMzU5LjYzNTgzIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgaWQ9ImNvbG9yLTEiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzhlYWNlMSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzg5YTdkYSIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IHgxPSIyNDYuNzM1MTkiIHkxPSIxMTguMDc2NSIgeDI9IjI0OC4yNzY2OCIgeTI9IjIyMC45OTIxNCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiIGlkPSJjb2xvci0yIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNmZmZmZmYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNlNWVhZjMiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMC4zMDU0OSwtMC4zNjQyMSkiPjxnIGRhdGEtcGFwZXItZGF0YT0ieyZxdW90O2lzUGFpbnRpbmdMYXllciZxdW90Ozp0cnVlfSIgZmlsbC1ydWxlPSJub256ZXJvIiBzdHJva2Utd2lkdGg9IjAiIHN0cm9rZS1saW5lam9pbj0ibWl0ZXIiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgc3Ryb2tlLWRhc2hhcnJheT0iIiBzdHJva2UtZGFzaG9mZnNldD0iMCIgc3R5bGU9Im1peC1ibGVuZC1tb2RlOiBub3JtYWwiPjxwYXRoIGQ9Ik0wLjMwNTQ5LDM1OS42MzU4M3YtMzU5LjI3MTYyaDQ3OS4zODkwN3YzNTkuMjcxNjJ6IiBmaWxsPSJ1cmwoI2NvbG9yLTEpIiBzdHJva2U9Im5vbmUiIHN0cm9rZS1saW5lY2FwPSJidXR0Ii8+PHBhdGggZD0iTTIwMC45OTA5NiwzNTkuMzM3MDlsMTAuMjI3NzYsLTI0MC4xNDk0OGwxOTMuMDc4NTQsMjQwLjc2NjQ0eiIgZmlsbD0iIzcyOGJiNSIgc3Ryb2tlPSIjMDAwMDAwIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNMjQ3LjA3OTk5LDIyMS4wMTAwNmwtMTIuNDI0LC0zMC4zMzY0M2wtMjAuMDM5MDcsMjAuNjQ4NWwtMS4zODkxNCwtOTIuNzQzNzNsNjguMDE4NTksNjYuMDExMDZsLTI5LjMxODk4LDAuNDM5MTVsMTEuMDk3NTIsMjkuNjk3NDN6IiBmaWxsPSJ1cmwoI2NvbG9yLTIpIiBzdHJva2U9IiMwMDAwMDAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjwvZz48L2c+PC9zdmc+PCEtLXJvdGF0aW9uQ2VudGVyOjIzOS42OTQ1MDYzMjc4NzM5OjE3OS42MzU3OTEwMDI3Mjk3Ny0tPg==";
  var witcat_more_mouse_icon = "data:image/svg+xml;base64,PHN2ZyB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHdpZHRoPSIxNzcuMDg4NTUiIGhlaWdodD0iMTc3LjA4ODU1IiB2aWV3Qm94PSIwLDAsMTc3LjA4ODU1LDE3Ny4wODg1NSI+PGRlZnM+PGxpbmVhckdyYWRpZW50IHgxPSIyNDcuMDc3MyIgeTE9IjExOS4xNDIzMSIgeDI9IjI0Ny4wNzczIiB5Mj0iMjIyLjA2OTQ4IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgaWQ9ImNvbG9yLTEiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2ZmZmZmZiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2U1ZWFmMyIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0xNTEuNDU1NzYsLTkxLjQ1NTc0KSI+PGcgZGF0YS1wYXBlci1kYXRhPSJ7JnF1b3Q7aXNQYWludGluZ0xheWVyJnF1b3Q7OnRydWV9IiBmaWxsLXJ1bGU9Im5vbnplcm8iIHN0cm9rZS13aWR0aD0iMCIgc3Ryb2tlLWxpbmVqb2luPSJtaXRlciIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtZGFzaGFycmF5PSIiIHN0cm9rZS1kYXNob2Zmc2V0PSIwIiBzdHlsZT0ibWl4LWJsZW5kLW1vZGU6IG5vcm1hbCI+PHBhdGggZD0iTTE1MS40NTU3NiwyNjguNTQ0Mjl2LTE3Ny4wODg1NWgxNzcuMDg4NTV2MTc3LjA4ODU1eiIgZmlsbD0iIzhlYWNlMSIgc3Ryb2tlPSJub25lIiBzdHJva2UtbGluZWNhcD0iYnV0dCIvPjxwYXRoIGQ9Ik0yMzguMjAwNywyNDAuODU3NjlsLTEwLjQ4NDQxLC0zNS4xNjgwMmwtMjEuMzAyNDQsMjEuOTAwNjJsNC40Njc1OCwtMTA0Ljg5OTUxbDYzLjcxNjM3LDc5LjQ1MzQ5bC0yOS4yODgyNCwtMS41OTkxMmw5LjIwMDkxLDM0LjM1MTE1eiIgZmlsbD0iIzcyOGJiNSIgc3Ryb2tlPSIjMDAwMDAwIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNMjQ1Ljg4MDQ3LDIyMi4wNjk0OGwtMTEuOTY4MjcsLTMwLjUxOTFsLTIwLjM0NjA3LDIwLjM0NjA3di05Mi43NTQxM2w2Ny4wMjIzNCw2Ny4wMjIzNGgtMjkuMzIyMjdsMTAuNjUxNTEsMjkuODYwM3oiIGZpbGw9InVybCgjY29sb3ItMSkiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PC9nPjwvZz48L3N2Zz48IS0tcm90YXRpb25DZW50ZXI6ODguNTQ0MjQ0OTk5OTk5OTk6ODguNTQ0MjU1LS0+";
  var witcat_more_mouse_extensionId = "WitCatMouse";
  var WitCatMouse = class {
    constructor(runtime) {
      this.button = ["up", "up", "up", "up", "up"];
      this.xMouse = 0;
      this.yMouse = 0;
      this.MouseX = 0;
      this.MouseY = 0;
      this.MouseWheel = 0;
      this.LastSet = 0;
      this.timer = null;
      this.touchtimer = null;
      this.touch = [];
      this.click = false;
      this.dclick = false;
      this.mousetdlist = ["", "", "", "", ""];
      this.Gyroscope = {};
      this.MouseTitle = null;
      this.titleDiv = null;
      this.runtime = runtime;
      this.canvas = () => {
        try {
          const { canvas } = this.runtime.renderer;
          if (canvas instanceof HTMLCanvasElement) {
            return canvas.parentElement;
          }
          return null;
        } catch (err) {
          return null;
        }
      };
      this.canvasSelf = () => {
        try {
          const { canvas } = this.runtime.renderer;
          if (canvas instanceof HTMLCanvasElement) {
            return canvas;
          }
          return null;
        } catch (err) {
          return null;
        }
      };
      if (this.canvas() === null) {
        console.error("\u5F53\u524D\u9875\u9762\u4E0D\u652F\u6301\u591A\u6307\u89E6\u63A7/\u5168\u5C4F\uFF0C\u8BF7\u524D\u5F80\u4F5C\u54C1\u8BE6\u60C5\u9875\u4F53\u9A8C\u5B8C\u6574\u4F5C\u54C1\uFF01");
      }
      this._addevent();
      this._formatMessage = runtime.getFormatMessage({
        "zh-cn": {
          "WitCatMouse.copythis": "\u590D\u5236\u4EE5\u4E0B\u5185\u5BB9\uFF1A",
          "WitCatMouse.name": "\u767D\u732B\u7684\u9AD8\u7EA7\u9F20\u6807",
          "WitCatMouse.name.1": "\u9AD8\u7EA7\u9F20\u6807",
          "WitCatMouse.name.2": "\u624B\u673A\u7AEF",
          "WitCatMouse.set": "[set]\u53F3\u952E\u83DC\u5355",
          "WitCatMouse.set.1": "\u542F\u7528",
          "WitCatMouse.set.2": "\u7981\u7528",
          "WitCatMouse.when": "\u9F20\u6807[key]\u88AB\u6309\u4E0B",
          "WitCatMouse.key.1": "\u5DE6\u952E",
          "WitCatMouse.key.2": "\u4E2D\u952E",
          "WitCatMouse.key.3": "\u53F3\u952E",
          "WitCatMouse.key.4": "\u524D\u4FA7\u952E",
          "WitCatMouse.key.5": "\u540E\u4FA7\u952E",
          "WitCatMouse.mouseuse": "[mouseuse]\u9F20\u6807",
          "WitCatMouse.mouseuse.1": "\u9501\u5B9A",
          "WitCatMouse.mouseuse.2": "\u91CA\u653E",
          "WitCatMouse.acceleration": "\u9F20\u6807[way]\u901F\u5EA6",
          // 速度和加速度的区别
          "WitCatMouse.way.1": "X",
          "WitCatMouse.way.2": "Y",
          "WitCatMouse.way.3": "Z",
          "WitCatMouse.way.4": "\u8DDD\u79BB",
          "WitCatTouch.down": "\u6309\u4E0B\u7684\u624B\u6307\u6570\u91CF",
          "WitCatTouch.istouch": "\u78B0\u5230\u624B\u6307[num]?",
          "WitCatTouch.touchs": "\u78B0\u5230\u7684\u624B\u6307",
          "WitCatTouch.num": "\u7B2C[num]\u4E2A\u624B\u6307\u7684[type]",
          "WitCatTouch.info": "\u624B\u6307[num]\u7684[type]",
          "WitCatMouse.touchacceleration": "\u624B\u6307[num]\u7684[way]\u901F\u5EA6",
          "WitCatTouch.type.1": "X",
          "WitCatTouch.type.2": "Y",
          "WitCatTouch.type.3": "ID",
          "WitCatTouch.type.4": "\u6309\u4E0B?",
          "WitCatMouse.fill": "[set]\u6C89\u6D78\u5F0F\u5168\u5C4F",
          "WitCatMouse.whenoutfill": "\u5F53\u9000\u51FA\u5168\u5C4F",
          "WitCatMouse.isfill": "\u5168\u5C4F?",
          "WitCatMouse.fillask.1": "\u4F5C\u54C1\u8BF7\u6C42\u6C89\u6D78\u5F0F\u5168\u5C4F\uFF0C\u662F\u5426\u540C\u610F\uFF1F\n",
          "WitCatMouse.fillask.2": "/3\u6B21\u8FDE\u7EED\u62D2\u7EDD\u540E\u5C06\u4E0D\u518D\u63D0\u793A\n\u60A8\u4ECD\u53EF\u4EE5\u4F7F\u7528 esc \u5207\u6362\u6C89\u6D78\u5F0F\u5168\u5C4F\u72B6\u6001",
          "WitCatMouse.setfill": "\u26A0\uFE0F(\u5371)\u8BBE\u7F6E\u5206\u8FA8\u7387\u9AD8\u8BBE\u4E3A[num]",
          "WitCatMouse.resolution": "\u5F53\u524D\u5206\u8FA8\u7387\u9AD8",
          "WitCatMouse.cantouch": "\u8BBE\u5907\u652F\u6301[type]?",
          "WitCatMouse.types.1": "\u89E6\u5C4F",
          "WitCatMouse.types.2": "\u9F20\u6807",
          "WitCatMouse.IsMobile": "\u79FB\u52A8\u8BBE\u5907?",
          "WitCatMouse.cursor": "\u66F4\u6539\u9F20\u6807\u7684\u6837\u5F0F\u4E3A[cursor]",
          "WitCatMouse.cursor.1": "\u9ED8\u8BA4",
          "WitCatMouse.cursor.2": "\u6587\u672C",
          "WitCatMouse.cursor.3": "\u5341\u5B57\u79FB\u52A8",
          "WitCatMouse.cursor.4": "\u4E0A\u4E0B\u79FB\u52A8",
          "WitCatMouse.cursor.5": "\u5DE6\u53F3\u79FB\u52A8",
          "WitCatMouse.cursor.6": "\u7981\u6B62",
          "WitCatMouse.cursor.7": "\u624B\u6307",
          "WitCatMouse.cursor.8": "\u52A0\u8F7D",
          "WitCatMouse.cursor.9": "\u7B49\u5F85",
          "WitCatMouse.cursor.10": "\u5E2E\u52A9",
          "WitCatMouse.cursor.11": "\u7AD6\u5411\u6587\u672C",
          "WitCatMouse.cursor.12": "\u5341\u5B57\u51C6\u661F",
          "WitCatMouse.cursorurl": "\u66F4\u6539\u9F20\u6807\u7684\u6837\u5F0F\u4E3AX[x]Y[y]data url[text]",
          "WitCatMouse.cursorstyle": "\u66F4\u6539\u9F20\u6807\u7684\u6837\u5F0F\u4E3AX[x]Y[y]\u5927\u5C0F[size]\u89D2\u8272[s]\u7684\u7B2C[shape]\u9020\u578B",
          "WitCatMouse.url": "\u4E0A\u4F20ico\u5E76\u83B7\u5F97data url",
          "WitCatMouse.click": "\u70B9\u51FB",
          "WitCatMouse.dclick": "\u53CC\u51FB",
          "WitCatMouse.mouse": "\u9F20\u6807\u88AB[way]?",
          "WitCatMouse.mousetd": "\u5F53\u9F20\u6807[key]\u6309\u4F4F[time]\u79D2",
          "WitCatMouse.mouset": "\u9F20\u6807[key]\u6309\u4E0B\u65F6\u957F(\u79D2)",
          "WitCatMouse.docs": "\u{1F4D6}\u62D3\u5C55\u6559\u7A0B",
          "WitCatMouse.mousewheel": "\u9F20\u6807\u6EDA\u8F6E\u901F\u5EA6",
          "WitCatMouse.gyroscope": "\u5F53\u524D[p]\u8F74\u89D2\u5EA6",
          "WitCatMouse.title": "\u8BBE\u7F6E\u9F20\u6807\u63D0\u793A[text]",
          "WitCatMouse.titlenow": "[show]\u9F20\u6807\u63D0\u793A[text]",
          "WitCatMouse.show.1": "\u663E\u793A",
          "WitCatMouse.show.2": "\u9690\u85CF"
        },
        en: {
          "WitCatMouse.copythis": "Copy the following text:",
          "WitCatMouse.name": "WitCat\u2019s Mouse",
          "WitCatMouse.name.1": "more mouse",
          "WitCatMouse.name.2": "Mobile terminal",
          "WitCatMouse.set": "[set]right-click menu",
          "WitCatMouse.set.1": "Enable",
          "WitCatMouse.set.2": "Disable",
          "WitCatMouse.when": "mouse[key]down?",
          "WitCatMouse.key.1": "left button",
          "WitCatMouse.key.2": "middle button",
          "WitCatMouse.key.3": "right button",
          "WitCatMouse.key.4": "first side button",
          "WitCatMouse.key.5": "second side button",
          "WitCatMouse.mouseuse": "[mouseuse]mouse",
          "WitCatMouse.mouseuse.1": "Lock",
          "WitCatMouse.mouseuse.2": "Release",
          "WitCatMouse.acceleration": "mouse[way]speed",
          "WitCatMouse.way.1": "X",
          "WitCatMouse.way.2": "Y",
          "WitCatMouse.way.3": "Z",
          "WitCatMouse.way.4": "distance",
          "WitCatTouch.name": "Touch",
          "WitCatTouch.down": "Finger count",
          "WitCatTouch.istouch": "Touch finger[num]?",
          "WitCatTouch.touchs": "Touching fingers",
          "WitCatTouch.num": "[type]of finger[num]",
          "WitCatTouch.info": "[type] of finger [num]",
          "WitCatMouse.touchacceleration": "[way]speed of[num]finger",
          "WitCatTouch.type.1": "X",
          "WitCatTouch.type.2": "Y",
          "WitCatTouch.type.3": "ID",
          "WitCatTouch.type.4": "press?",
          "WitCatMouse.fill": "[set]immersive full-screen",
          "WitCatMouse.whenoutfill": "When exiting full screen",
          "WitCatMouse.isfill": "full screen?",
          "WitCatMouse.fillask.1": "The project requests to turn on immersive full-screen, agree or not?\nWill stop asking if you keep on to reject for ",
          "WitCatMouse.fillask.2": "/3 times\nYou can also use esc to toggle immersive full-screen later.",
          "WitCatMouse.setfill": "\u26A0\uFE0F(danger)Set resolution height to[num]",
          "WitCatMouse.resolution": "Current high resolution",
          "WitCatMouse.cantouch": "Device support[type]?",
          "WitCatMouse.types.1": "touch screen",
          "WitCatMouse.types.2": "mouse",
          "WitCatMouse.IsMobile": "Mobile device?",
          "WitCatMouse.cursor": "Change cursor style to[cursor]",
          "WitCatMouse.cursor.1": "default",
          "WitCatMouse.cursor.2": "text",
          "WitCatMouse.cursor.3": "cross move",
          "WitCatMouse.cursor.4": "move up and down",
          "WitCatMouse.cursor.5": "move left and right",
          "WitCatMouse.cursor.6": "not allowed",
          "WitCatMouse.cursor.7": "pointer",
          "WitCatMouse.cursor.8": "progress",
          "WitCatMouse.cursor.9": "wait",
          "WitCatMouse.cursor.10": "help",
          "WitCatMouse.cursor.11": "vertical text",
          "WitCatMouse.cursor.12": "crosshair",
          "WitCatMouse.cursorurl": "Change the style of the mouse to X[x]Y[y]base64[text]",
          "WitCatMouse.cursorstyle": "Change the mouse style to X[x]Y[y] size [size] character [s] shape[shape]",
          "WitCatMouse.url": "upload ico and get base64",
          "WitCatMouse.click": "click",
          "WitCatMouse.dclick": "double-click",
          "WitCatMouse.mouse": "mouse[way]?",
          "WitCatMouse.mousetd": "When mouse[key]pressed[time]seconds",
          "WitCatMouse.mouset": "mouse[key]hold time(sec)",
          "WitCatMouse.docs": "\u{1F4D6}Tutorials",
          "WitCatInput.mousewheel": "mouse wheel speed",
          "WitCatMouse.gyroscope": "Current [p] axis Angle",
          "WitCatMouse.title": "Set mouse prompts[text]",
          "WitCatMouse.titlenow": "Let mouse prompts[text][show]",
          "WitCatMouse.show.1": "show",
          "WitCatMouse.show.2": "hide"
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
        id: witcat_more_mouse_extensionId,
        // 拓展id
        name: this.formatMessage("WitCatMouse.name"),
        // 拓展名
        blockIconURI: witcat_more_mouse_icon,
        menuIconURI: witcat_more_mouse_icon,
        color1: "#8eace1",
        color2: "#86a2d4",
        blocks: [
          {
            blockType: "button",
            text: this.formatMessage("WitCatMouse.docs"),
            onClick: this.docs
          },
          {
            opcode: "setfill",
            blockType: "command",
            text: this.formatMessage("WitCatMouse.setfill"),
            arguments: {
              num: {
                type: "number",
                defaultValue: "360"
              }
            }
          },
          {
            opcode: "whenOutFill",
            blockType: "hat",
            text: this.formatMessage("WitCatMouse.whenoutfill"),
            isEdgeActivated: false,
            arguments: {}
          },
          {
            opcode: "isfill",
            blockType: "Boolean",
            text: this.formatMessage("WitCatMouse.isfill"),
            arguments: {}
          },
          {
            opcode: "fill",
            blockType: "command",
            text: this.formatMessage("WitCatMouse.fill"),
            hideFromPalette: true,
            arguments: {
              set: {
                type: "bool",
                menu: "set"
              }
            }
          },
          {
            opcode: "resolution",
            blockType: "reporter",
            text: this.formatMessage("WitCatMouse.resolution"),
            arguments: {}
          },
          `---${this.formatMessage("WitCatMouse.name.1")}`,
          {
            opcode: "title",
            blockType: "command",
            text: this.formatMessage("WitCatMouse.title"),
            arguments: {
              text: {
                type: "string",
                defaultValue: "wit_cat!!!"
              }
            }
          },
          {
            opcode: "titlenow",
            blockType: "command",
            text: this.formatMessage("WitCatMouse.titlenow"),
            arguments: {
              text: {
                type: "string",
                defaultValue: "wit_cat!!!"
              },
              show: {
                type: "string",
                menu: "show"
              }
            }
          },
          {
            opcode: "set",
            blockType: "command",
            text: this.formatMessage("WitCatMouse.set"),
            arguments: {
              set: {
                type: "bool",
                menu: "set"
              }
            }
          },
          {
            opcode: "when",
            blockType: "Boolean",
            text: this.formatMessage("WitCatMouse.when"),
            arguments: {
              key: {
                type: "string",
                menu: "key"
              }
            }
          },
          {
            opcode: "mouses",
            blockType: "Boolean",
            text: this.formatMessage("WitCatMouse.mouse"),
            arguments: {
              way: {
                type: "string",
                menu: "ways"
              }
            }
          },
          {
            opcode: "mousewheel",
            blockType: "reporter",
            text: this.formatMessage("WitCatMouse.mousewheel"),
            arguments: {}
          },
          {
            opcode: "mouse",
            blockType: "hat",
            text: this.formatMessage("WitCatMouse.mouse"),
            arguments: {
              way: {
                type: "string",
                menu: "ways"
              }
            }
          },
          {
            opcode: "mousetd",
            blockType: "Boolean",
            text: this.formatMessage("WitCatMouse.mousetd"),
            arguments: {
              key: {
                type: "number",
                menu: "key"
              },
              time: {
                type: "number",
                defaultValue: "1"
              }
            }
          },
          {
            opcode: "mousetds",
            blockType: "hat",
            text: this.formatMessage("WitCatMouse.mousetd"),
            arguments: {
              key: {
                type: "number",
                menu: "key"
              },
              time: {
                type: "number",
                defaultValue: "1"
              }
            }
          },
          {
            opcode: "mouset",
            blockType: "reporter",
            text: this.formatMessage("WitCatMouse.mouset"),
            arguments: {
              key: {
                type: "number",
                menu: "key"
              }
            }
          },
          {
            blockType: "button",
            text: this.formatMessage("WitCatMouse.url"),
            // 这里的 bind 必须，因为 this.url 里面引用了 this
            onClick: this.url.bind(this)
          },
          {
            opcode: "cursor",
            blockType: "command",
            text: this.formatMessage("WitCatMouse.cursor"),
            arguments: {
              cursor: {
                type: "string",
                menu: "cursor"
              }
            }
          },
          {
            opcode: "cursorurl",
            blockType: "command",
            text: this.formatMessage("WitCatMouse.cursorurl"),
            arguments: {
              x: {
                type: "number",
                defaultValue: "0"
              },
              y: {
                type: "number",
                defaultValue: "0"
              },
              text: {
                type: "string",
                defaultValue: "base64:ico"
              }
            }
          },
          {
            opcode: "cursorStyle",
            blockType: "command",
            text: this.formatMessage("WitCatMouse.cursorstyle"),
            arguments: {
              x: {
                type: "number",
                defaultValue: "0"
              },
              y: {
                type: "number",
                defaultValue: "0"
              },
              size: {
                type: "number",
                defaultValue: "64"
              },
              s: {
                type: "string",
                menu: "targetListMenu"
              },
              shape: {
                type: "number",
                defaultValue: "1"
              }
            }
          },
          {
            opcode: "mouseuse",
            blockType: "command",
            text: this.formatMessage("WitCatMouse.mouseuse"),
            arguments: {
              mouseuse: {
                type: "string",
                menu: "mouseuse"
              }
            }
          },
          {
            opcode: "acceleration",
            blockType: "reporter",
            text: this.formatMessage("WitCatMouse.acceleration"),
            arguments: {
              way: {
                type: "string",
                menu: "way"
              }
            }
          },
          `---${this.formatMessage("WitCatMouse.name.2")}`,
          {
            opcode: "down",
            blockType: "reporter",
            text: this.formatMessage("WitCatTouch.down"),
            arguments: {}
          },
          {
            opcode: "num",
            blockType: "reporter",
            text: this.formatMessage("WitCatTouch.num"),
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
            opcode: "info",
            blockType: "reporter",
            text: this.formatMessage("WitCatTouch.info"),
            arguments: {
              num: {
                type: "string",
                defaultValue: "0"
              },
              type: {
                type: "string",
                menu: "type"
              }
            }
          },
          {
            opcode: "isTouch",
            blockType: "Boolean",
            text: this.formatMessage("WitCatTouch.istouch"),
            arguments: {
              num: {
                type: "string",
                defaultValue: "0"
              }
            }
          },
          {
            opcode: "touchacceleration",
            blockType: "reporter",
            text: this.formatMessage("WitCatMouse.touchacceleration"),
            arguments: {
              num: {
                type: "string",
                defaultValue: "0"
              },
              way: {
                type: "string",
                menu: "wayss"
              }
            }
          },
          {
            opcode: "touchs",
            blockType: "reporter",
            text: this.formatMessage("WitCatTouch.touchs"),
            arguments: {}
          },
          {
            opcode: "cantouch",
            blockType: "Boolean",
            text: this.formatMessage("WitCatMouse.cantouch"),
            arguments: {
              type: {
                type: "string",
                menu: "types"
              }
            }
          },
          {
            opcode: "IsMobile",
            blockType: "Boolean",
            text: this.formatMessage("WitCatMouse.IsMobile"),
            arguments: {}
          },
          {
            opcode: "gyroscope",
            blockType: "reporter",
            text: this.formatMessage("WitCatMouse.gyroscope"),
            hideFromPalette: true,
            arguments: {
              p: {
                type: "string",
                menu: "rot"
              }
            }
          }
        ],
        menus: {
          key: [
            {
              text: this.formatMessage("WitCatMouse.key.1"),
              value: "0"
            },
            {
              text: this.formatMessage("WitCatMouse.key.2"),
              value: "1"
            },
            {
              text: this.formatMessage("WitCatMouse.key.3"),
              value: "2"
            },
            {
              text: this.formatMessage("WitCatMouse.key.4"),
              value: "3"
            },
            {
              text: this.formatMessage("WitCatMouse.key.5"),
              value: "4"
            }
          ],
          cursor: {
            acceptReporters: true,
            items: [
              {
                text: this.formatMessage("WitCatMouse.cursor.1"),
                value: "default"
              },
              {
                text: this.formatMessage("WitCatMouse.cursor.2"),
                value: "text"
              },
              {
                text: this.formatMessage("WitCatMouse.cursor.3"),
                value: "move"
              },
              {
                text: this.formatMessage("WitCatMouse.cursor.4"),
                value: "n-resize"
              },
              {
                text: this.formatMessage("WitCatMouse.cursor.5"),
                value: "e-resize"
              },
              {
                text: this.formatMessage("WitCatMouse.cursor.6"),
                value: "not-allowed"
              },
              {
                text: this.formatMessage("WitCatMouse.cursor.7"),
                value: "pointer"
              },
              {
                text: this.formatMessage("WitCatMouse.cursor.8"),
                value: "progress"
              },
              {
                text: this.formatMessage("WitCatMouse.cursor.9"),
                value: "wait"
              },
              {
                text: this.formatMessage("WitCatMouse.cursor.10"),
                value: "help"
              },
              {
                text: this.formatMessage("WitCatMouse.cursor.11"),
                value: "vertical-text"
              },
              {
                text: this.formatMessage("WitCatMouse.cursor.12"),
                value: "crosshair"
              }
            ]
          },
          set: [
            {
              text: this.formatMessage("WitCatMouse.set.1"),
              value: "true"
            },
            {
              text: this.formatMessage("WitCatMouse.set.2"),
              value: "false"
            }
          ],
          way: [
            {
              text: this.formatMessage("WitCatMouse.way.1"),
              value: "x"
            },
            {
              text: this.formatMessage("WitCatMouse.way.2"),
              value: "y"
            }
          ],
          wayss: [
            {
              text: this.formatMessage("WitCatMouse.way.1"),
              value: "x"
            },
            {
              text: this.formatMessage("WitCatMouse.way.2"),
              value: "y"
            },
            {
              text: this.formatMessage("WitCatMouse.way.4"),
              value: "s"
            }
          ],
          rot: [
            {
              text: this.formatMessage("WitCatMouse.way.1"),
              value: "x"
            },
            {
              text: this.formatMessage("WitCatMouse.way.2"),
              value: "y"
            },
            {
              text: this.formatMessage("WitCatMouse.way.3"),
              value: "z"
            }
          ],
          ways: [
            {
              text: this.formatMessage("WitCatMouse.click"),
              value: "click"
            },
            {
              text: this.formatMessage("WitCatMouse.dclick"),
              value: "dclick"
            }
          ],
          type: [
            {
              text: this.formatMessage("WitCatTouch.type.1"),
              value: "x"
            },
            {
              text: this.formatMessage("WitCatTouch.type.2"),
              value: "y"
            },
            {
              text: this.formatMessage("WitCatTouch.type.3"),
              value: "ID"
            },
            {
              text: this.formatMessage("WitCatTouch.type.4"),
              value: "press"
            }
          ],
          types: [
            {
              text: this.formatMessage("WitCatMouse.types.1"),
              value: "ontouchstart"
            },
            {
              text: this.formatMessage("WitCatMouse.types.2"),
              value: "onmousedown"
            }
          ],
          mouseuse: [
            {
              text: this.formatMessage("WitCatMouse.mouseuse.1"),
              value: "lock"
            },
            {
              text: this.formatMessage("WitCatMouse.mouseuse.2"),
              value: "release"
            }
          ],
          show: [
            {
              text: this.formatMessage("WitCatMouse.show.1"),
              value: "true"
            },
            {
              text: this.formatMessage("WitCatMouse.show.2"),
              value: "false"
            }
          ],
          targetListMenu: {
            items: "buildTargetListMenu"
          }
        }
      };
    }
    /**
     * buildTargetListMenu菜单
     * @returns 菜单
     */
    buildTargetListMenu() {
      return this._spriteMenu();
    }
    /**
     * 从runtime获取菜单
     * @returns 菜单
     */
    _spriteMenu() {
      let e = [];
      return this.runtime.targets.forEach(function(t) {
        t.isOriginal && !t.isStage && e.push({
          text: t.sprite.name,
          value: t.sprite.name
        });
      }), 0 === e.length && e.push({
        text: this.formatMessage({
          id: "GandiAsyncAssetManager.noneSprite",
          default: "none sprite"
        }),
        value: ""
      }), e;
    }
    /**
     * 启用右键菜单？
     * @param {object} args
     * @param {SCarg} args.set
     */
    set(args) {
      const canvas = this.canvas();
      if (canvas === null) {
        return;
      }
      if (args.set === "false") {
        canvas.addEventListener("contextmenu", this._nocontextmenu);
      } else {
        canvas.removeEventListener("contextmenu", this._nocontextmenu);
      }
    }
    /**
     * 禁用右键菜单用的事件捕获函数
     * @param {Event} event
     */
    _nocontextmenu(event) {
      event.preventDefault();
    }
    /**
     * 按下判断
     * @param {object} args
     * @param {SCarg} args.key
     */
    when(args) {
      return this.button[Number(args.key)] === "down";
    }
    /**
     * 控制鼠标
     * @param {object} args
     * @param {SCarg} args.mouseuse
     */
    mouseuse(args) {
      if (args.mouseuse === "release") {
        document.exitPointerLock();
      } else {
        document.body.requestPointerLock();
      }
    }
    /**
     * 鼠标移动量
     * @param {object} args
     * @param {SCarg} args.way
     * @returns {number}
     */
    acceleration(args) {
      if (args.way === "x") {
        return this.xMouse;
      }
      return -this.yMouse;
    }
    /**
     * 手指数量
     * @returns {number}
     */
    down() {
      return this.touch.length;
    }
    /**
     * 坐标
     * @param {object} args
     * @param {SCarg} args.num 手指编号
     * @param {SCarg} args.type 数据类型 "x"|"y"|"identifier"
     * @returns {number|string}
     */
    num(args) {
      const canvas = this.canvas();
      if (canvas === null) {
        return 0;
      }
      const touch12 = this.touch[Number(args.num) - 1];
      if (touch12 !== void 0) {
        if (args.type === "x") {
          return this.runtime.stageWidth * ((touch12.clientX - canvas.getBoundingClientRect().left) / canvas.offsetWidth);
        }
        if (args.type === "y") {
          return this.runtime.stageHeight * ((touch12.clientY - canvas.getBoundingClientRect().top) / canvas.offsetHeight);
        }
        if (args.type === "press") {
          return "true";
        }
        return touch12.identifier;
      }
      if (args.type === "press") {
        return "false";
      }
      return 0;
    }
    /**
     * 坐标
     * @param {object} args
     * @param {SCarg} args.num 手指ID
     * @param {SCarg} args.type 数据类型 "x"|"y"|"identifier"
     * @returns {number|string}
     */
    info(args) {
      const canvas = this.canvas();
      if (canvas === null) {
        return 0;
      }
      for (let i = 0; i < this.touch.length; i++) {
        if (String(this.touch[i]["identifier"]) === String(args.num)) {
          if (this.touch[i] !== void 0) {
            if (args.type === "x") {
              return this.runtime.stageWidth * ((this.touch[i].clientX - canvas.getBoundingClientRect().left) / canvas.offsetWidth);
            }
            if (args.type === "y") {
              return this.runtime.stageHeight * ((this.touch[i].clientY - canvas.getBoundingClientRect().top) / canvas.offsetHeight);
            }
            if (args.type === "press") {
              return "true";
            }
            return touch1.identifier;
          }
        }
      }
      if (args.type === "press") {
        return "false";
      }
      return 0;
    }
    /**
     * 全屏
     * @deprecated
     */
    fill(args) {
      console.warn("\u5168\u5C4F\u56E0\u6D4F\u89C8\u5668\u517C\u5BB9\u95EE\u9898\u5DF2\u4E0B\u7EBF\uFF0C\u5E76\u4E0D\u4F1A\u518D\u4E0A\u7EBF\nFull screen has been taken offline due to browser compatibility issues. And never back online.");
    }
    whenOutFill() {
      return true;
    }
    isfill() {
      return Boolean(document.fullscreenElement);
    }
    /**
     * 设置分辨率
     * @deprecated
     */
    setfill(args) {
      if (Date.now() - this.LastSet > 1e3) {
        this.LastSet = Date.now();
        const canvas = this.canvasSelf();
        if (canvas === null) {
          return 0;
        }
        if (Number(args.num) < window.screen.height) {
          this.runtime.renderer.resize(Number(args.num) * this.runtime.stageWidth / this.runtime.stageHeight, Number(args.num));
        } else {
          console.warn("\u5206\u8FA8\u7387\u8D85\u8FC7\u5C4F\u5E55\uFF0C\u5C06\u4EA7\u751F\u989D\u5916\u6027\u80FD\u6D88\u8017\nResolution exceeding the screen will incur additional performance costs");
        }
      } else {
        console.warn("\u8BBE\u7F6E\u5206\u8FA8\u7387\u592A\u8FC7\u9891\u7E41\nSetting the resolution too often");
      }
    }
    /**
     * 当前分辨率
     * @returns {number}
     */
    resolution() {
      const canvas = this.canvasSelf();
      if (canvas === null) {
        return 0;
      }
      return canvas.height;
    }
    /**
     * 设备是否支持触屏/鼠标
     * @param {object} args
     * @param {SCarg} args.type
     * @returns {boolean}
     */
    cantouch(args) {
      return args.type in document.documentElement;
    }
    /**
     * 是否是手机
     * @returns {boolean}
     */
    IsMobile() {
      return /Android|iPhone|iPad|iPod|BlackBerry|webOS|Windows Phone|SymbianOS|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      );
    }
    /**
     * 设置光标样式
     * @param {object} args
     * @param {SCarg} args.cursor 样式
     */
    cursor(args) {
      const canvasParent = this.canvas()?.parentNode?.parentNode?.parentNode;
      if (canvasParent === null || canvasParent === void 0) {
        return;
      }
      canvasParent.style.cursor = String(args.cursor);
    }
    /**
     * 设置光标为url
     * @param {object} args
     * @param {SCarg} args.text 样式
     * @param {SCarg} args.x x偏移
     * @param {SCarg} args.y y偏移
     */
    cursorurl(args) {
      const canvasParent = this.canvas()?.parentNode?.parentNode?.parentNode;
      if (canvasParent === null || canvasParent === void 0) {
        return;
      }
      let url = String(args.text);
      const x = Number(args.x);
      const y = Number(args.y);
      url = url.replace(/"/g, "%22").replace(/\n/g, "%0D").replace(/\r/g, "%0A").replace(/\0/g, "%00");
      canvasParent.style.cursor = `url("${url}") ${x} ${y}, auto`;
    }
    /**
     * 设置光标为造型
     * @param {object} args
     * @param {SCarg} args.s 目标角色
     * @param {SCarg} args.size 大小
     * @param {SCarg} args.x x偏移
     * @param {SCarg} args.y y偏移
     */
    cursorStyle(args) {
      const canvasParent = this.canvas()?.parentNode?.parentNode?.parentNode;
      if (canvasParent === null || canvasParent === void 0) {
        return;
      }
      const targetRoleName = String(args.s);
      const x = Number(args.x);
      const y = Number(args.y);
      const size = Number(args.size);
      const targetCostumeIndex = Number(args.shape - 1);
      const targetSprite = this.runtime.targets.find((v) => {
        return v.sprite.name === targetRoleName;
      });
      if (targetSprite) {
        try {
          const targetCostume = targetSprite.sprite.costumes_[targetCostumeIndex];
          const costumeURL = this.Uint8ArrayToString(targetCostume.asset.data);
          const width = targetCostume.size[0];
          const height = targetCostume.size[1];
          let sizes = 0;
          if (width < height) {
            sizes = size / height;
          } else {
            sizes = size / width;
          }
          const svgDataUri = (targetCostume.asset.assetType.contentType === "image/png" ? "data:image/png;base64," : "data:image/svg+xml;base64,") + btoa(costumeURL);
          const canvas = document.createElement("canvas");
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext("2d");
          const svgImage = new Image();
          svgImage.src = svgDataUri;
          svgImage.onload = function() {
            ctx.drawImage(svgImage, 0, 0, width * sizes, height * sizes);
            const icoDataUri = canvas.toDataURL("image/x-icon");
            canvasParent.style.cursor = `url("data:image/x-icon;${icoDataUri.split(";")[1]}") ${x} ${y}, auto`;
          };
        } catch (e) {
          console.error("Target modeling does not exist: " + targetCostumeIndex + "\nmore info\uFF1A\n" + e);
        }
      } else {
        console.error("Target role not found: " + targetRoleName);
      }
    }
    /**
     * 鼠标提示文案
     * @param {Object} args 
     */
    title(args) {
      const canvasParent = this.canvas()?.parentNode?.parentNode?.parentNode;
      if (canvasParent === null || canvasParent === void 0) {
        return;
      }
      canvasParent.title = String(args.text);
    }
    titlenow(args) {
      const canvas = this.canvas();
      if (canvas === null) {
        return;
      }
      if (args.show === "true") {
        if (this.titleDiv == null) {
          this.titleDiv = document.createElement("div");
          this.titleDiv.innerText = String(args.text);
          this.titleDiv.style = `transition: transform 0.2s ease-in-out;transform: scale(0, 0);z-index: 10000;border:1px solid #000000 ;transform-origin:0px 0px;border-radius:10px;background-color:#ffffff;padding:5px;position:fixed;top:${this.MouseY + 10}px;left:${this.MouseX + 10}px`;
          this.MouseTitle = setInterval(() => {
            this.titleDiv.style.top = this.MouseY + 10 + "px";
            this.titleDiv.style.left = this.MouseX + 10 + "px";
          }, 1);
          canvas.append(this.titleDiv);
          setTimeout(() => {
            this.titleDiv.style.transform = "scale(1, 1)";
          }, 10);
        } else if (String(args.text) !== this.titleDiv.innerText) {
          setTimeout(() => {
            this.titleDiv.style.transform = "scale(0, 0)";
            setTimeout(() => {
              this.titleDiv.innerText = String(args.text);
              this.titleDiv.style.transform = "scale(1, 1)";
            }, 200);
          }, 200);
        }
      } else {
        if (this.MouseTitle !== null) {
          clearInterval(this.MouseTitle);
          this.MouseTitle = null;
          this.titleDiv.style.transform = "scale(0, 0)";
          setTimeout(() => {
            document.body.removeChild(this.titleDiv);
            this.titleDiv = null;
          }, 200);
        }
      }
    }
    /**
     * 将Uint8Array编码的文本转换为string
     * @param {Uint8Array} fileData 需要转换的文件
     * @returns {string} 转换后的文本
     */
    Uint8ArrayToString(fileData) {
      let dataString = "";
      for (let i = 0; i < fileData.length; i++) {
        dataString += String.fromCharCode(fileData[i]);
      }
      return dataString;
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
          default:
            reject(new Error("mode \u9519\u8BEF: \u5E94\u8BE5\u662F arraybuffer, dataurl \u6216\u8005 text"));
        }
      });
    }
    /**
     * 获取移动端设备角度
     * @param {JSON} args 
     */
    gyroscope(args) {
      try {
        switch (args.p) {
          case "x":
            return this.Gyroscope.beta;
          case "y":
            return this.Gyroscope.gamma;
          case "z":
            return this.Gyroscope.alpha;
        }
        return "";
      } catch (e) {
        return "";
      }
    }
    /**
     * 打开ico文件
     */
    async url() {
      const file = (await this._inputfileclick(".ico", false))[0];
      if (file !== void 0) {
        const dataurl = String(await this._readerasync(file, "dataurl"));
        let div = document.createElement("div");
        div.style.position = "fixed";
        div.style.top = "0px";
        div.style.left = "0px";
        div.style.width = "100%";
        div.style.height = "100%";
        div.style.zIndex = "9999";
        div.style.transition = "all 0.2s ease-out";
        div.style.backgroundColor = "#00000000";
        div.innerHTML = `
<div id="myModal" class="modal">
<div class="modals">
  <span class="close">
      &times;
  </span>
  <h5>${this.formatMessage("WitCatMouse.copythis")}</h5>
  <div class="modal-content">
  <p>${dataurl}</p>
  </div>
</div>
</div>
<style>
.modal{
	height:0%;
	transition:all 0.2s ease-out;
}

.modal-content {
	margin-top:16px;
	height:calc(100% - 16px);
	overflow: scroll;
}
.modals{
    background-color: #00000000;
    margin: 15% auto; 
    padding: 20px;
	border-radius:20px;
    width: 50%; 
    height:50%;
    position:relative;
}
 
.modal-content::-webkit-scrollbar-corner {
  background-color: transparent;
}

.modal-content p,.modals h5 {
    color: var(--theme-text-primary);
}

.modals h5 {
	font-size: 20px;
}

.close {
  cursor: pointer;
  position:absolute;
  top:0;
  right:10px;
  color:#aaa;
  font-size:28px;
  font-weight:bold;
}

//\u5173\u95ED\u7279\u6548
.close:hover,
.close:focus {
    color: black;
    text-decoration: none;
}

</style>
`;
        document.body.appendChild(div);
        let modal = document.getElementById("myModal");
        let span = document.querySelector(".close");
        span.onclick = function() {
          div.style.backgroundColor = "#00000000";
          modal.style.height = "0%";
          document.getElementsByClassName("modals")[0].style.backgroundColor = "#00000000";
          setTimeout(() => {
            div.remove();
          }, 180);
        };
        document.addEventListener("click", function(event) {
          if (event.target == modal) {
            div.style.backgroundColor = "#00000000";
            modal.style.height = "0%";
            document.getElementsByClassName("modals")[0].style.backgroundColor = "#00000000";
            setTimeout(() => {
              div.remove();
            }, 180);
          }
        });
        setTimeout(() => {
          div.style.backgroundColor = "var(--theme-scrollbar-color)";
          modal.style.height = "80%";
          document.getElementsByClassName("modals")[0].style.backgroundColor = "var(--theme-color-300)";
        }, 100);
      }
    }
    /**
     * 打开教程
     */
    docs() {
      const a = document.createElement("a");
      a.href = "https://www.ccw.site/post/c36aa805-b29d-48da-aba1-468a6cf80bfa";
      a.rel = "noopener noreferrer";
      a.target = "_blank";
      a.click();
    }
    /**
     * 鼠标点击/双击
     * @param {object} args
     * @param {SCarg} args.way 点击/双击
     * @returns {boolean}
     */
    mouse(args) {
      if (args.way === "click") {
        return this.click !== false;
      }
      if (args.way === "dclick") {
        return this.dclick !== false;
      }
      return false;
    }
    /**
     * 鼠标滚轮速度
     * @returns {number}
     */
    mousewheel() {
      return this.MouseWheel;
    }
    /**
     * 鼠标点击/双击(帽子积木)
     * @param {object} args
     * @param {SCarg} args.way 点击/双击
     * @returns {boolean}
     */
    mouses(args) {
      return this.mouse(args);
    }
    /**
     * 判断鼠标键按下时长
     * @param {object} args
     * @param {SCarg} args.key 按键编号
     * @param {SCarg} args.time 按键时长
     * @returns {boolean}
     */
    mousetd(args) {
      const mousetdkey = this.mousetdlist[Number(args.key)];
      if (mousetdkey !== void 0 && mousetdkey !== "") {
        const time = Date.now() - (Number(args.time) * 1e3 + mousetdkey);
        if (time >= -50 && time <= 50) {
          return true;
        }
      }
      return false;
    }
    touchacceleration(args) {
      for (let i = 0; i < this.touch.length; i++) {
        if (String(this.touch[i]["identifier"]) === String(args.num)) {
          if (this.touch[i] !== void 0) {
            if (args.way === "x") {
              return this.touch[i].Xspeed;
            } else if (args.way === "y") {
              return this.touch[i].Yspeed;
            } else {
              return this.touch[i].speed;
            }
          }
        }
      }
      return 0;
    }
    /**
     * 判断是否碰到某个手指
     * @param {*} args 
     * @param {*} util 
     * @returns 
     */
    isTouch(args, util) {
      const canvas = this.canvas();
      for (let i = 0; i < this.touch.length; i++) {
        if (String(this.touch[i]["identifier"]) === String(args.num)) {
          if (this.touch[i] !== void 0) {
            let x = this.touch[i].clientX - canvas.getBoundingClientRect().left;
            let y = this.touch[i].clientY - canvas.getBoundingClientRect().top;
            return util.target.isTouchingPoint(x, y);
          }
        }
      }
      return false;
    }
    /**
     * 返回碰到的手指ID列表
     * @param {Object} args 
     * @param {Object} util 
     * @returns 
     */
    touchs(args, util) {
      const canvas = this.canvas();
      let s = [];
      for (let i = 0; i < this.touch.length; i++) {
        let x = this.touch[i].clientX - canvas.getBoundingClientRect().left;
        let y = this.touch[i].clientY - canvas.getBoundingClientRect().top;
        if (util.target.isTouchingPoint(x, y)) {
          s.push(this.touch[i]["identifier"]);
        }
      }
      return JSON.stringify(s);
    }
    /**
     * 判断鼠标键按下时长(帽子积木)
     * @param {object} args
     * @param {SCarg} args.key 按键编号
     * @param {SCarg} args.time 按键时长
     * @returns {boolean}
     */
    mousetds(args) {
      return this.mousetd(args);
    }
    /**
     * 鼠标被按下的时间
     * @param {object} args
     * @param {SCarg} args.key 按键编号
     * @returns {number}
     */
    mouset(args) {
      const mousetdkey = this.mousetdlist[Number(args.key)];
      if (mousetdkey !== void 0 && mousetdkey !== "") {
        return (Date.now() - mousetdkey) / 1e3;
      }
      return 0;
    }
    /**
     * 复制触摸点数
     * @param {TouchList} touches
     */
    _copytouch(touches) {
      let x, y;
      this.touch = Array.from(touches).map((touch) => {
        for (let i = 0; i < this.touch.length; i++) {
          if (String(this.touch[i]["identifier"]) === String(touch.identifier)) {
            if (this.touch[i] !== void 0) {
              x = this.touch[i].clientX;
              y = this.touch[i].clientY;
              break;
            }
          }
        }
        return {
          clientX: touch.clientX,
          clientY: touch.clientY,
          Xspeed: touch.clientX - x,
          Yspeed: touch.clientY - y,
          speed: Math.sqrt((touch.clientX - x) * (touch.clientX - x) + (touch.clientY - y) * (touch.clientY - y)),
          identifier: touch.identifier
        };
      });
    }
    /** 添加事件触发器 */
    _addevent() {
      const canvas = this.canvas();
      if (canvas === null) {
        return;
      }
      document.addEventListener("mousedown", (e) => {
        this.button[e.button] = "down";
        this.mousetdlist[e.button] = Date.now();
        if (this.button[0] === "down") {
          this.touch = [
            {
              clientX: e.clientX,
              clientY: e.clientY,
              identifier: "mouse"
            }
          ];
        }
      });
      document.addEventListener("mouseup", (e) => {
        this.button[e.button] = "up";
        this.mousetdlist[e.button] = "";
        this.touch = [];
      });
      document.addEventListener("mousemove", (ev) => {
        if (this.button[0] === "down") {
          this.touch = [
            {
              clientX: ev.clientX,
              clientY: ev.clientY,
              identifier: "mouse"
            }
          ];
        } else {
          this.touch = [];
        }
        this.MouseX = ev.clientX;
        this.MouseY = ev.clientY;
        this.xMouse = ev.movementX;
        this.yMouse = ev.movementY;
        if (this.timer !== null) {
          clearTimeout(this.timer);
        }
        this.timer = setTimeout(() => {
          this.xMouse = 0;
          this.yMouse = 0;
        }, 30);
      });
      canvas.addEventListener("touchstart", (e) => {
        this._copytouch(e.targetTouches);
        this.button[0] = "down";
        this.mousetdlist[0] = Date.now();
      });
      canvas.addEventListener("touchmove", (e) => {
        if (e.targetTouches[0] !== void 0 && this.touch[0] !== void 0) {
          this.xMouse = e.targetTouches[0].clientX - this.touch[0].clientX;
          this.yMouse = e.targetTouches[0].clientY - this.touch[0].clientY;
        }
        if (this.timer !== null) {
          clearTimeout(this.timer);
        }
        this.timer = setTimeout(() => {
          this.xMouse = 0;
          this.yMouse = 0;
        }, 30);
        if (this.timer !== null) {
          clearTimeout(this.touchtimer);
        }
        this.touchtimer = setTimeout(() => {
          for (let i = 0; i < this.touch.length; i++) {
            this.touch[i].Xspeed = 0;
            this.touch[i].Yspeed = 0;
            this.touch[i].speed = 0;
          }
        }, 30);
        this._copytouch(e.targetTouches);
      });
      canvas.addEventListener("touchend", (e) => {
        this._copytouch(e.targetTouches);
        this.mousetdlist[0] = "";
        this.button[0] = "up";
      });
      document.addEventListener("click", () => {
        if (this.click !== false) {
          clearTimeout(this.click);
        }
        this.click = setTimeout(() => {
          this.click = false;
        }, 50);
      });
      document.addEventListener("dblclick", () => {
        if (this.dclick !== false) {
          clearTimeout(this.dclick);
        }
        this.dclick = setTimeout(() => {
          this.dclick = false;
        }, 50);
      });
      document.addEventListener("wheel", (e) => {
        clearTimeout(this.timer);
        this.MouseWheel = e.deltaY;
        this.timer = setTimeout(() => {
          this.MouseWheel = 0;
        }, 30);
      }, { capture: true });
      window.addEventListener("deviceorientation", (e) => {
        this.Gyroscope = e;
      });
    }
  };
  window.tempExt = {
    Extension: WitCatMouse,
    info: {
      name: "WitCatMouse.name",
      description: "WitCatMouse.descp",
      extensionId: witcat_more_mouse_extensionId,
      iconURL: witcat_more_mouse_picture,
      insetIconURL: witcat_more_mouse_icon,
      featured: true,
      disabled: false,
      collaborator: "\u767D\u732B @ CCW"
    },
    l10n: {
      "zh-cn": {
        "WitCatMouse.name": "\u767D\u732B\u7684\u9AD8\u7EA7\u9F20\u6807 V3.3",
        "WitCatMouse.descp": "\u66F4\u7CBE\u51C6\u7684\u63A7\u5236\u9F20\u6807/\u89E6\u5C4F/\u5168\u5C4F\uFF01"
      },
      en: {
        "WitCatMouse.name": "WitCat\u2019s Mouse V3.3",
        "WitCatMouse.descp": "More precise mouse/touch/full screen control!"
      }
    }
  };
})();
