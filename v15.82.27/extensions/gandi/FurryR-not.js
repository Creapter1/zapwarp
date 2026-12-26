/*! Not.js - by FurryR @ Simplicity Studio - MIT
 *  From Gandi IDE's community extensions: https://github.com/Gandi-IDE/custom-extension/tree/708f0a7/extensions/FurryR/not.js.js
 *  Put together into one file for ZapWarp; its own code is not changed.
 *  License text: https://opensource.org/license/mit */
(() => {
  // ../gandi-ide/custom-extension/extensions/FurryR/not.js.js
  var iconURL = "data:image/svg+xml;base64,PHN2ZyB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHdpZHRoPSIyOTIiIGhlaWdodD0iMTg1IiB2aWV3Qm94PSIwLDAsMjkyLDE4NSI+IDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0xNzMsLTg3KSI+IDxnIGRhdGEtcGFwZXItZGF0YT0neyJpc1BhaW50aW5nTGF5ZXIiOnRydWV9JyBmaWxsLXJ1bGU9Im5vbnplcm8iIHN0cm9rZS1saW5lam9pbj0ibWl0ZXIiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgc3Ryb2tlLWRhc2hhcnJheT0iIiBzdHJva2UtZGFzaG9mZnNldD0iMCIgc3R5bGU9Im1peC1ibGVuZC1tb2RlOiBub3JtYWwiID4gPHBhdGggZD0iTTE3MywyNzJ2LTE4NWgyOTJ2MTg1eiIgZmlsbD0iIzkwOTA5MCIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjAiIHN0cm9rZS1saW5lY2FwPSJidXR0Ii8+IDxwYXRoIGQ9Ik0xNzMsMjcydi0xODVoMjkydjE4NXoiIGZpbGw9IiM5MDkwOTAiIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIwIiBzdHJva2UtbGluZWNhcD0iYnV0dCIvPiA8dGV4dCB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyNjksMTg3KSBzY2FsZSgwLjksMC45KSIgZm9udC1zaXplPSI0MCIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgZmlsbD0iI2UzZTNlMyIgZmlsbC1ydWxlPSJub256ZXJvIiBzdHJva2U9IiNlM2UzZTMiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9ImJ1dHQiIHN0cm9rZS1saW5lam9pbj0ibWl0ZXIiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgc3Ryb2tlLWRhc2hhcnJheT0iIiBzdHJva2UtZGFzaG9mZnNldD0iMCIgZm9udC1mYW1pbHk9IlNhbnMgU2VyaWYiIGZvbnQtd2VpZ2h0PSJub3JtYWwiIHRleHQtYW5jaG9yPSJzdGFydCIgc3R5bGU9Im1peC1ibGVuZC1tb2RlOiBub3JtYWwiID4gPHRzcGFuIHg9IjAiIGR5PSIwIj5Ob3QuanM8L3RzcGFuPiA8L3RleHQ+IDx0ZXh0IHRyYW5zZm9ybT0idHJhbnNsYXRlKDIwNywxMjIpIHNjYWxlKDAuNSwwLjUpIiBmb250LXNpemU9IjQwIiB4bWw6c3BhY2U9InByZXNlcnZlIiBmaWxsPSIjYWRhZGFkIiBmaWxsLXJ1bGU9Im5vbnplcm8iIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBzdHJva2UtbGluZWNhcD0iYnV0dCIgc3Ryb2tlLWxpbmVqb2luPSJtaXRlciIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtZGFzaGFycmF5PSIiIHN0cm9rZS1kYXNob2Zmc2V0PSIwIiBmb250LWZhbWlseT0iSmV0YnJhaW5zIE1vbm8iIGZvbnQtd2VpZ2h0PSJub3JtYWwiIHRleHQtYW5jaG9yPSJzdGFydCIgc3R5bGU9Im1peC1ibGVuZC1tb2RlOiBub3JtYWwiID4gPHRzcGFuIHg9IjAiIGR5PSIwIj57fTwvdHNwYW4+IDwvdGV4dD4gPHRleHQgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNDE4LDIzNykgc2NhbGUoMC41LDAuNSkiIGZvbnQtc2l6ZT0iNDAiIHhtbDpzcGFjZT0icHJlc2VydmUiIGZpbGw9IiNhZGFkYWQiIGZpbGwtcnVsZT0ibm9uemVybyIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIHN0cm9rZS1saW5lY2FwPSJidXR0IiBzdHJva2UtbGluZWpvaW49Im1pdGVyIiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiIHN0cm9rZS1kYXNoYXJyYXk9IiIgc3Ryb2tlLWRhc2hvZmZzZXQ9IjAiIGZvbnQtZmFtaWx5PSJKZXRicmFpbnMgTW9ubyIgZm9udC13ZWlnaHQ9Im5vcm1hbCIgdGV4dC1hbmNob3I9InN0YXJ0IiBzdHlsZT0ibWl4LWJsZW5kLW1vZGU6IG5vcm1hbCIgPiA8dHNwYW4geD0iMCIgZHk9IjAiPltdPC90c3Bhbj4gPC90ZXh0PiA8dGV4dCB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxNzUsMjM4KSBzY2FsZSgwLjQsMC40KSIgZm9udC1zaXplPSI0MCIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgZmlsbD0iI2FkYWRhZCIgZmlsbC1ydWxlPSJub256ZXJvIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgc3Ryb2tlLWxpbmVjYXA9ImJ1dHQiIHN0cm9rZS1saW5lam9pbj0ibWl0ZXIiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgc3Ryb2tlLWRhc2hhcnJheT0iIiBzdHJva2UtZGFzaG9mZnNldD0iMCIgZm9udC1mYW1pbHk9IkpldGJyYWlucyBNb25vIiBmb250LXdlaWdodD0ibm9ybWFsIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHN0eWxlPSJtaXgtYmxlbmQtbW9kZTogbm9ybWFsIiA+IDx0c3BhbiB4PSIwIiBkeT0iMCI+eyJrZXkiOiJ2YWx1ZSJ9PC90c3Bhbj4gPHRzcGFuIHg9IjAiIGR5PSI0OHB4Ij57Ik5vdC5qcyI6WyJDQ1ciLCAiSlNPTiJdfTwvdHNwYW4+IDwvdGV4dD4gPHRleHQgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNDIxLDI1OCkgc2NhbGUoMC42LDAuNSkiIGZvbnQtc2l6ZT0iNDAiIHhtbDpzcGFjZT0icHJlc2VydmUiIGZpbGw9IiNkOWQ5ZDkiIGZpbGwtcnVsZT0ibm9uemVybyIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIHN0cm9rZS1saW5lY2FwPSJidXR0IiBzdHJva2UtbGluZWpvaW49Im1pdGVyIiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiIHN0cm9rZS1kYXNoYXJyYXk9IiIgc3Ryb2tlLWRhc2hvZmZzZXQ9IjAiIGZvbnQtZmFtaWx5PSJTYW5zIFNlcmlmIiBmb250LXdlaWdodD0ibm9ybWFsIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHN0eWxlPSJtaXgtYmxlbmQtbW9kZTogbm9ybWFsIiA+IDx0c3BhbiB4PSIwIiBkeT0iMCI+fDwvdHNwYW4+IDwvdGV4dD4gPHRleHQgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNDE5LDE1Nikgc2NhbGUoMC41LDAuNSkiIGZvbnQtc2l6ZT0iNDAiIHhtbDpzcGFjZT0icHJlc2VydmUiIGZpbGw9IiNhZGFkYWQiIGZpbGwtcnVsZT0ibm9uemVybyIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIHN0cm9rZS1saW5lY2FwPSJidXR0IiBzdHJva2UtbGluZWpvaW49Im1pdGVyIiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiIHN0cm9rZS1kYXNoYXJyYXk9IiIgc3Ryb2tlLWRhc2hvZmZzZXQ9IjAiIGZvbnQtZmFtaWx5PSJKZXRicmFpbnMgTW9ubyIgZm9udC13ZWlnaHQ9Im5vcm1hbCIgdGV4dC1hbmNob3I9InN0YXJ0IiBzdHlsZT0ibWl4LWJsZW5kLW1vZGU6IG5vcm1hbCIgPiA8dHNwYW4geD0iMCIgZHk9IjAiPiIgIjwvdHNwYW4+IDwvdGV4dD4gPHRleHQgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTkxLDE5MCkgc2NhbGUoMC41LDAuNSkiIGZvbnQtc2l6ZT0iNDAiIHhtbDpzcGFjZT0icHJlc2VydmUiIGZpbGw9IiNhZGFkYWQiIGZpbGwtcnVsZT0ibm9uemVybyIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIHN0cm9rZS1saW5lY2FwPSJidXR0IiBzdHJva2UtbGluZWpvaW49Im1pdGVyIiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiIHN0cm9rZS1kYXNoYXJyYXk9IiIgc3Ryb2tlLWRhc2hvZmZzZXQ9IjAiIGZvbnQtZmFtaWx5PSJKZXRicmFpbnMgTW9ubyIgZm9udC13ZWlnaHQ9Im5vcm1hbCIgdGV4dC1hbmNob3I9InN0YXJ0IiBzdHlsZT0ibWl4LWJsZW5kLW1vZGU6IG5vcm1hbCIgPiA8dHNwYW4geD0iMCIgZHk9IjAiPicgJzwvdHNwYW4+IDwvdGV4dD4gPHBhdGggZD0iTTI1MywxOTloMTM0IiBmaWxsPSJub25lIiBzdHJva2U9IiNkNWQ1ZDUiIHN0cm9rZS13aWR0aD0iMi41IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4gPHRleHQgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjkwLDIyMCkgc2NhbGUoMC41LDAuNSkiIGZvbnQtc2l6ZT0iNDAiIHhtbDpzcGFjZT0icHJlc2VydmUiIGZpbGw9IiNiZGJkYmQiIGZpbGwtcnVsZT0ibm9uemVybyIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIHN0cm9rZS1saW5lY2FwPSJidXR0IiBzdHJva2UtbGluZWpvaW49Im1pdGVyIiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiIHN0cm9rZS1kYXNoYXJyYXk9IiIgc3Ryb2tlLWRhc2hvZmZzZXQ9IjAiIGZvbnQtZmFtaWx5PSJKZXRicmFpbnMgTW9ubyIgZm9udC13ZWlnaHQ9Im5vcm1hbCIgdGV4dC1hbmNob3I9InN0YXJ0IiBzdHlsZT0ibWl4LWJsZW5kLW1vZGU6IG5vcm1hbCIgPiA8dHNwYW4geD0iMCIgZHk9IjAiPnsmIzE2MDsmIzE2MDsmIzE2MDt9PC90c3Bhbj4gPC90ZXh0PiA8dGV4dCB0cmFuc2Zvcm09InRyYW5zbGF0ZSgzMDEsMjE4KSBzY2FsZSgwLjQsMC40KSIgZm9udC1zaXplPSI0MCIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgZmlsbD0iI2NiY2JjYiIgZmlsbC1ydWxlPSJub256ZXJvIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgc3Ryb2tlLWxpbmVjYXA9ImJ1dHQiIHN0cm9rZS1saW5lam9pbj0ibWl0ZXIiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgc3Ryb2tlLWRhc2hhcnJheT0iIiBzdHJva2UtZGFzaG9mZnNldD0iMCIgZm9udC1mYW1pbHk9IkpldGJyYWlucyBNb25vIiBmb250LXdlaWdodD0ibm9ybWFsIiB0ZXh0LWFuY2hvcj0ic3RhcnQiIHN0eWxlPSJtaXgtYmxlbmQtbW9kZTogbm9ybWFsIiA+IDx0c3BhbiB4PSIwIiBkeT0iMCI+anNvbjwvdHNwYW4+IDwvdGV4dD4gPC9nPiA8L2c+PC9zdmc+";
  var insetIconURL = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz48c3ZnIHZlcnNpb249IjEuMSIgaGVpZ2h0PSI1MCIgd2lkdGg9IjUwIiB2aWV3Qm94PSIwIDAgNTAgNTAiIHhtbDpzcGFjZT0icHJlc2VydmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+IDxnIHRyYW5zZm9ybT0ibWF0cml4KC45Mzc1IDAgMCAxLjAzMjQgMTMuNSAxMy45OTkpIiBzdHlsZT0iIj4gPHRleHQgZmlsbD0icmdiKDI1NSwgMjU1LCAyNTUpIiBmb250LWZhbWlseT0iJ0pldEJyYWlucyBNb25vJywnRmlyYSBDb2RlJyxDb25zb2xhcywnQ2FzY2FkaWEgQ29kZScsbW9ub3NwYWNlIiBmb250LXNpemU9IjMwIiBzdHJva2U9InJnYigwLCAwLCAwKSIgc3Ryb2tlLXdpZHRoPSIwIiBzdHlsZT0iZm9udC1maWxlLXVybDpub25lO2lzLWN1c3RvbS1mb250Om5vbmU7d2hpdGUtc3BhY2U6cHJlIiB4bWw6c3BhY2U9InByZXNlcnZlIj4gPHRzcGFuIHg9Ii0xMCUiIHk9IjQ1JSI+SlM8L3RzcGFuPiA8L3RleHQ+IDwvZz48L3N2Zz4=";
  var NotJS = class {
    constructor(runtime) {
      const fmt = runtime.getFormatMessage({
        "zh-cn": {
          "notjs.extensionName": "Not.js",
          "notjs.getHelp": "\u6253\u5F00\u5E2E\u52A9\u6587\u6863",
          "notjs.title.parse": "\u89E3\u6790",
          "notjs.parseJSON": "\u89E3\u6790 [json]",
          "notjs.fromString": "\u89E3\u6790\u5B57\u7B26\u4E32 [str] \u4E3A JSON",
          "notjs.fromBoolean": "\u89E3\u6790\u5E03\u5C14\u503C [bool] \u4E3A JSON",
          "notjs.title.type": "\u7C7B\u578B",
          "notjs.asString": "[json] \u4F5C\u4E3A\u5B57\u7B26\u4E32",
          "notjs.asBoolean": "[json] \u4F5C\u4E3A\u5E03\u5C14\u503C",
          "notjs.getType": "[json] \u7684\u7C7B\u578B",
          "notjs.title.member": "\u6210\u5458",
          "notjs.getMember": "[json] \u7684\u6210\u5458 [member]",
          "notjs.setMember": "\u8BBE\u5B9A [json] \u7684\u6210\u5458 [member] \u4E3A [value]",
          "notjs.removeMember": "\u5220\u9664 [json] \u7684\u6210\u5458 [member]",
          "notjs.exists": "[json] \u5B58\u5728\u6210\u5458 [member]?",
          "notjs.length": "[json] \u7684\u957F\u5EA6",
          "notjs.keys": "[json] \u7684\u5168\u90E8\u952E",
          "notjs.values": "[json] \u7684\u5168\u90E8\u503C"
        },
        en: {
          "notjs.extensionName": "Not.js",
          "notjs.getHelp": "Open Documentation",
          "notjs.title.parse": "Parse",
          "notjs.parseJSON": "parse [json]",
          "notjs.fromString": "parse string [str] as JSON",
          "notjs.fromBoolean": "parse boolean [bool] as JSON",
          "notjs.title.type": "Type",
          "notjs.asString": "[json] as string",
          "notjs.asBoolean": "[json] as boolean",
          "notjs.getType": "type of [json]",
          "notjs.title.member": "Member",
          "notjs.getMember": "get member [member] of [json]",
          "notjs.setMember": "set member [member] of [json] to [value]",
          "notjs.removeMember": "remove member [member] of [json]",
          "notjs.exists": "member [member] exists in [json]?",
          "notjs.length": "length of [json]",
          "notjs.keys": "keys of [json]",
          "notjs.values": "values of [json]"
        }
      });
      this.formatMessage = (id) => fmt({ id, default: id, description: id });
    }
    getInfo() {
      return {
        id: "FurryR.NotJS",
        name: this.formatMessage("notjs.extensionName"),
        color1: "#8A8A8A",
        menuIconURI: insetIconURL,
        blockIconURI: insetIconURL,
        blocks: [
          {
            blockType: "button",
            text: this.formatMessage("notjs.getHelp"),
            onClick: this.getHelp
          },
          `---${this.formatMessage("notjs.title.parse")}`,
          {
            opcode: "parseJSON",
            blockType: "reporter",
            text: this.formatMessage("notjs.parseJSON"),
            arguments: {
              json: {
                type: "string",
                defaultValue: "{}"
              }
            }
          },
          {
            opcode: "fromString",
            blockType: "reporter",
            text: this.formatMessage("notjs.fromString"),
            arguments: {
              str: {
                type: "string",
                defaultValue: "Hello World"
              }
            }
          },
          {
            opcode: "fromBoolean",
            blockType: "reporter",
            text: this.formatMessage("notjs.fromBoolean"),
            arguments: {
              bool: {
                type: "Boolean"
              }
            }
          },
          `---${this.formatMessage("notjs.title.type")}`,
          {
            opcode: "asString",
            blockType: "reporter",
            text: this.formatMessage("notjs.asString"),
            arguments: {
              json: {
                type: "string",
                defaultValue: '""'
              }
            }
          },
          {
            opcode: "asBoolean",
            blockType: "Boolean",
            text: this.formatMessage("notjs.asBoolean"),
            arguments: {
              json: {
                type: "string",
                defaultValue: "true"
              }
            }
          },
          {
            opcode: "getType",
            blockType: "reporter",
            text: this.formatMessage("notjs.getType"),
            arguments: {
              json: {
                type: "string",
                defaultValue: "{}"
              }
            }
          },
          `---${this.formatMessage("notjs.title.member")}`,
          {
            opcode: "getMember",
            blockType: "reporter",
            text: this.formatMessage("notjs.getMember"),
            arguments: {
              json: {
                type: "string",
                defaultValue: "{}"
              },
              member: {
                type: "string",
                defaultValue: "a"
              }
            }
          },
          {
            opcode: "setMember",
            blockType: "reporter",
            text: this.formatMessage("notjs.setMember"),
            arguments: {
              json: {
                type: "string",
                defaultValue: "{}"
              },
              member: {
                type: "string",
                defaultValue: "a"
              },
              value: {
                type: "string",
                defaultValue: "{}"
              }
            }
          },
          {
            opcode: "removeMember",
            blockType: "reporter",
            text: this.formatMessage("notjs.removeMember"),
            arguments: {
              json: {
                type: "string",
                defaultValue: "{}"
              },
              member: {
                type: "string",
                defaultValue: "a"
              }
            }
          },
          {
            opcode: "exists",
            blockType: "Boolean",
            text: this.formatMessage("notjs.exists"),
            arguments: {
              json: {
                type: "string",
                defaultValue: "{}"
              },
              member: {
                type: "string",
                defaultValue: "a"
              }
            }
          },
          {
            opcode: "length",
            blockType: "reporter",
            text: this.formatMessage("notjs.length"),
            arguments: {
              json: {
                type: "string",
                defaultValue: "{}"
              }
            }
          },
          {
            opcode: "keys",
            blockType: "reporter",
            text: this.formatMessage("notjs.keys"),
            arguments: {
              json: {
                type: "string",
                defaultValue: "{}"
              }
            }
          },
          {
            opcode: "values",
            blockType: "reporter",
            text: this.formatMessage("notjs.values"),
            arguments: {
              json: {
                type: "string",
                defaultValue: "{}"
              }
            }
          }
        ]
      };
    }
    _parseJSON(json) {
      try {
        return JSON.parse(json);
      } catch (_) {
        return void 0;
      }
    }
    getHelp() {
      window.open("https://www.ccw.site/post/9cb88c31-c4eb-4244-a412-625e33ca6882");
    }
    parseJSON({ json }) {
      const v = this._parseJSON(json);
      if (v === void 0)
        return;
      return JSON.stringify(v);
    }
    fromString({ str }) {
      return JSON.stringify(str);
    }
    fromBoolean({ bool }) {
      return bool == void 0 ? void 0 : JSON.stringify(bool);
    }
    asString({ json }) {
      const v = this._parseJSON(json);
      if (v === void 0)
        return;
      if (v == null || typeof v == "string" || typeof v == "boolean" || typeof v == "number") {
        return String(v);
      } else
        return JSON.stringify(v);
    }
    asBoolean({ json }) {
      const v = this._parseJSON(json);
      if (v === void 0)
        return;
      if (typeof v == "boolean" || typeof v == "number") {
        return Boolean(v);
      } else if (v == null) {
        return false;
      } else if (typeof v == "string" || v instanceof Array)
        return v.length != 0;
      else
        return Object.keys(v).length != 0;
    }
    getType({ json }) {
      const v = this._parseJSON(json);
      if (v === void 0)
        return;
      if (v == null) {
        return "null";
      } else if (typeof v == "string" || typeof v == "boolean" || typeof v == "number") {
        return typeof v;
      } else if (v instanceof Array) {
        return "array";
      } else
        return "object";
    }
    getMember({ json, member }) {
      const v = this._parseJSON(json);
      if (v === void 0)
        return;
      if (v instanceof Array || typeof v == "string") {
        const idx = parseInt(member);
        if (v[idx] === void 0)
          return "null";
        return JSON.stringify(v[idx]);
      } else if (v instanceof Object) {
        const x = v;
        if (x[member] === void 0)
          return "null";
        return JSON.stringify(x[member]);
      } else {
        return "null";
      }
    }
    setMember({ json, member, value }) {
      const v = this._parseJSON(json);
      if (v === void 0)
        return;
      if (v instanceof Array) {
        const idx = parseInt(member);
        if (isNaN(idx) || idx < 0)
          return JSON.stringify(v);
        const c = this._parseJSON(value);
        if (c === void 0)
          return;
        v[idx] = c;
      } else if (v instanceof Object) {
        const c = this._parseJSON(value);
        if (c === void 0)
          return;
        v[member] = c;
      } else {
        return JSON.stringify(v);
      }
      return JSON.stringify(v);
    }
    removeMember({ json, member }) {
      let v = this._parseJSON(json);
      if (v === void 0)
        return;
      if (v instanceof Array) {
        const idx = parseInt(member);
        if (v[idx] !== void 0) {
          if (idx == v.length - 1) {
            v = v.slice(0, -1);
          } else if (idx == 0) {
            v = v.slice(1);
          } else {
            v[idx] = null;
          }
        }
      } else if (v instanceof Object) {
        delete v[member];
      } else {
        return JSON.stringify(v);
      }
      return JSON.stringify(v);
    }
    exists({ json, member }) {
      const v = this._parseJSON(json);
      if (v === void 0)
        return;
      if (v instanceof Array) {
        return v[parseInt(member)] !== void 0;
      } else if (v instanceof Object) {
        return v[member] !== void 0;
      }
      return false;
    }
    length({ json }) {
      const v = this._parseJSON(json);
      if (v === void 0)
        return;
      if (v instanceof Array || typeof v == "string") {
        return v.length;
      } else if (v instanceof Object) {
        return Object.keys(v).length;
      }
      return;
    }
    keys({ json }) {
      const v = this._parseJSON(json);
      if (v === void 0)
        return;
      if (typeof v == "string" || v instanceof Object) {
        return JSON.stringify(Object.keys(v));
      }
      return "[]";
    }
    values({ json }) {
      const v = this._parseJSON(json);
      if (v === void 0)
        return;
      if (v instanceof Object || typeof v == "string") {
        return JSON.stringify(Object.values(v));
      }
      return "[]";
    }
  };
  void (window.tempExt = {
    Extension: NotJS,
    info: {
      name: "notjs.extensionName",
      description: "notjs.description",
      extensionId: "FurryR.NotJS",
      iconURL,
      insetIconURL,
      featured: true,
      disabled: false,
      collaborator: "FurryR @ Simplicity Studio",
      doc: "https://www.ccw.site/post/9cb88c31-c4eb-4244-a412-625e33ca6882"
    },
    l10n: {
      "zh-cn": {
        "notjs.extensionName": "Not.js",
        "notjs.description": "\u6B21\u4E16\u4EE3\u7684 Gandi JSON \u5904\u7406\u5668\u3002"
      },
      en: {
        "notjs.extensionName": "Not.js",
        "notjs.description": "Next-generation JSON processor for Gandi IDE."
      }
    }
  });
})();
