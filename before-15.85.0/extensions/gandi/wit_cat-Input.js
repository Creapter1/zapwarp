/*! WitCat's Input - by 白猫 @ CCW - LGPL-2.1
 *  From Gandi IDE's community extensions: https://github.com/Gandi-IDE/custom-extension/tree/708f0a7/extensions/wit_cat/Input.js
 *  Put together into one file for ZapWarp; its own code is not changed.
 *  License text: LICENSE-LGPL-2.1.txt (next to this file) */
(() => {
  // ../gandi-ide/custom-extension/extensions/wit_cat/Input.js
  var witcat_input_picture = "data:image/svg+xml;base64,PHN2ZyB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHdpZHRoPSI1OTQuMzE4NyIgaGVpZ2h0PSI1MTQuNzMxNjEiIHZpZXdCb3g9IjAsMCw1OTQuMzE4Nyw1MTQuNzMxNjEiPjxkZWZzPjxsaW5lYXJHcmFkaWVudCB4MT0iMjQwLjAwMDAyIiB5MT0iLTEuNjM3MyIgeDI9IjI0MC4wMDAwMiIgeTI9IjM2MS42MzczOSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiIGlkPSJjb2xvci0xIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiM1MmJhYmEiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM0Y2FlYWUiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCB4MT0iMjU2LjE5MzU2IiB5MT0iMTM0LjQ4MzI0IiB4Mj0iMjU2LjE5MzU2IiB5Mj0iMjQ0LjkyOTA3IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgaWQ9ImNvbG9yLTIiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2FlYzdjNyIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzk2YzJjMiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IHgxPSIyNjkuMjY2NjciIHkxPSIxMzkuMDcyMDEiIHgyPSIyNjkuMjY2NjciIHkyPSIyNDMuOTcwMzYiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIiBpZD0iY29sb3ItMyI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZjFmZmZmIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjY2NmZmZmIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgeDE9IjI0MS4zODE3MSIgeTE9IjE2MC4yMTE4NSIgeDI9IjI0MS4zODE3MSIgeTI9IjIwNi4wNzQxOSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiIGlkPSJjb2xvci00Ij48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNhZmM5YzkiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNiYWQ4ZDgiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCB4MT0iMTIyLjU4Nzk3IiB5MT0iLTQxLjcwNzA4IiB4Mj0iMTIyLjU4Nzk3IiB5Mj0iNDMxLjI2NTg5IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgaWQ9ImNvbG9yLTUiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzRjYWVhZSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzQ1YTBhMCIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IHgxPSIyNy41MjYzIiB5MT0iLTI4LjQ5Mzg2IiB4Mj0iMjcuNTI2MyIgeTI9IjIxNi4yNTA4OCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiIGlkPSJjb2xvci02Ij48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiM0Y2FlYWUiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM0NWEwYTAiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCB4MT0iNDQ0LjQxNjk1IiB5MT0iLTIwLjk4NDg1IiB4Mj0iNDQ0LjQxNjk1IiB5Mj0iMTM1LjE3MTMiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIiBpZD0iY29sb3ItNyI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjNGNhZWFlIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjNDVhMGEwIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgeDE9IjExNi41ODE5NiIgeTE9Ii00OS4yMTQ1OSIgeDI9IjExNi41ODE5NiIgeTI9IjQyMy43NTgzOCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiIGlkPSJjb2xvci04Ij48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiM0Mzk4OTgiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM0Mjk1OTUiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCB4MT0iMjEuNTIwMyIgeTE9Ii0zNi4wMDEzOCIgeDI9IjIxLjUyMDMiIHkyPSIyMDguNzQzMzciIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIiBpZD0iY29sb3ItOSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjNDM5ODk4Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjNDI5NTk1Ii8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgeDE9IjQzOC40MTA5NCIgeTE9Ii0xNy45ODE4NSIgeDI9IjQzOC40MTA5NCIgeTI9IjEzOC4xNzQzIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgaWQ9ImNvbG9yLTEwIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiM0Mzk4OTgiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM0Mjk1OTUiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCB4MT0iMzA3LjI1NzgyIiB5MT0iMjI5LjgyODMiIHgyPSIzMDcuMjU3ODIiIHkyPSI0MTYuNjUyMTgiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIiBpZD0iY29sb3ItMTEiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iIzQzOTg5OCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzQyOTU5NSIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDQ4LjUzMzc2LDY3LjQ2NTcyKSI+PGcgZGF0YS1wYXBlci1kYXRhPSJ7JnF1b3Q7aXNQYWludGluZ0xheWVyJnF1b3Q7OnRydWV9IiBmaWxsLXJ1bGU9Im5vbnplcm8iIHN0cm9rZS1saW5lam9pbj0ibWl0ZXIiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgc3Ryb2tlLWRhc2hhcnJheT0iIiBzdHJva2UtZGFzaG9mZnNldD0iMCIgc3R5bGU9Im1peC1ibGVuZC1tb2RlOiBub3JtYWwiPjxwYXRoIGQ9Ik0tMS42OTc0LDM2MS42MzczOXYtMzYzLjI3NDc0aDQ4My4zOTQ4NnYzNjMuMjc0NzR6IiBmaWxsPSJ1cmwoI2NvbG9yLTEpIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMCIgc3Ryb2tlLWxpbmVjYXA9ImJ1dHQiLz48cGF0aCBkPSJNMTgzLjg0MjgzLDE5OS4zNjIxOWMwLC0xNC45MjA1MyAwLC0yNS4zOTMwMyAwLC0zNC4zMjkwNGMwLC0xNC45MjUzNCA4Ljc3Nzk2LC0zMC4wNDk3NSAzMS4wOTM4LC0zMC4wNDk3NWMxNi4xNzQ3LDAgMjY2LjY1ODcxLC0wLjUwMDE2IDI2Ni42NTg3MSwtMC41MDAxNnY3Mi45MDcyNmMwLDAgLTE1LjI3ODcyLC04Ljk2MzM2IC0yNy44ODEzNywxMi41MzU4MmMtNy44MjE5NiwxMy4zNDM2OSAtOS42OTAwNiw2MC43MzAxNCAtMTYuNzgxMzMsNjAuODg4OGMtMTUuMTQ2MjEsMC4zMzg4NyAtMTIuNDk3NTgsLTMzLjYyMDQyIC0yMy4xOTQwOSwtMzQuMDUxMmMtNS40NTEwMiwtMC4zOTY2NiAtMTcuMzU5OTcsOS43NDg5MyAtMjAuMjIxNjEsMjcuNzEwOTJjLTIuMjgzOTUsMTQuMzM1OTEgNC4yNzQ2OSw0Mi4zMDk2OCAtMy42ODkzLDQxLjg3NzMyYy0zMC4zNTE1MiwtMS42NDc3NCAtMTkuNDUwODEsLTcyLjE2MTE0IC00NC44NDIwNywtODcuOTk4MzdjLTEzLjg4NTcyLC04LjY2MDkxIC0xOS4yMjA0NSwtMjkuMjIxMzUgLTQzLjQ1MDI2LC0xNC4yOTI1Yy0xMy43NDA0NSw4LjQ2NTk3IC0xMy45MzQ4NSwtMi42NTIxNiAtMjguMDE5MjUsNS4yMjgzNGMtMTAuOTg5MzMsNi4xNDg3NSAtMTEuODEyNzQsMjUuNDg4MSAtMjAuMDM1ODksMjUuNjM4NDJjLTkuNzM0NDQsMC4xNzc5NCAtMTQuMjg3MDgsLTIzLjI1NDM2IC0yNC4wNTU4MSwtMjYuNDY5MDFjLTE0LjM0MDA2LC00LjcxODk1IC0yMi43NTc1Nyw0LjA1NDM5IC0yNi42MDgwMSw0LjE2OTIzYy0xMS41NTk5NywwLjM0NDc3IC0xOC45NzM1MSwtMTYuNjE4OTYgLTE4Ljk3MzUxLC0yMy4yNjYwOHoiIGZpbGw9InVybCgjY29sb3ItMikiIHN0cm9rZT0iI2NjZmZmZiIgc3Ryb2tlLXdpZHRoPSIwIiBzdHJva2UtbGluZWNhcD0iYnV0dCIvPjxwYXRoIGQ9Ik0xODkuODU0ODMsMjAxLjI1NTM5YzAsLTE0LjMwMDYyIDAsLTIyLjEzNTI4IDAsLTMwLjcwMDAyYzAsLTE0LjMwNTIyIDguNDEzMjUsLTI4LjgwMTI1IDI5LjgwMTkyLC0yOC44MDEyNWMxNS41MDI2OCwwIDI2MS45Mzg1OSwtMC40NzkzOCAyNjEuOTM4NTksLTAuNDc5MzhjMCwwIDAsNS40OTk0MSAwLDEwLjMzNjdjMCwyMi4zNzcxNiAwLDU3LjMzODY5IDAsNTcuMzM4NjljMCwwIC0xNC4yMDA3NiwtNy42MDYyNiAtMjYuNTc4MzUsMTIuMDgzNzZjLTYuNzM2MTIsMTAuNzE1NjkgLTkuNzY0MjUsNTEuMTYzODggLTE2Ljk1NDg3LDU1LjUzOTY1Yy0xMi4zNTEyOCw0LjgzMTYyIC0xNS40NzcyNSwtMjguMTAxNjUgLTI0LjE1NzI1LC0yOC4zNTI3Yy0yMi41NDA5MywtMS41NzMxNyAtMTIuMjUwNTIsNjAuODAwNCAtMjEuMzYxNDQsNjMuOTUxMDFjLTIzLjc5MjUzLDguMjI3NiAtMjIuNDc1MjQsLTU3LjI5NTA5IC00MS45MDgzMywtNzUuMzA0NzVjLTIxLjUyNDMxLC0xOS45NDc3IC00NS4wOTYxMywtMjMuMjk4NzIgLTQ3Ljk3NzYzLC0yMS41MjMzMmMtMTMuMTY5NTcsOC4xMTQyMiAtMTMuMzU1ODgsLTIuNTQxOTggLTI2Ljg1NTEyLDUuMDExMTJjLTEwLjUzMjc1LDUuODkzMjggLTExLjMyMTk1LDI0LjQyOTEyIC0xOS4yMDM0NSwyNC41NzMyYy05LjMyOTk5LDAuMTcwNTUgLTEzLjY5MzQ5LC0yMi4yODgxOSAtMjMuMDU2MzUsLTI1LjM2OTI5Yy0xMy43NDQyNywtNC41MjI4OSAtMjEuODEyMDYsMy44ODU5MyAtMjUuNTAyNTIsMy45OTZjLTExLjA3OTY4LDAuMzMwNDQgLTE4LjE4NTIxLC0xNS45Mjg0NyAtMTguMTg1MjEsLTIyLjI5OTQzeiIgZmlsbD0idXJsKCNjb2xvci0zKSIgc3Ryb2tlPSIjY2NmZmZmIiBzdHJva2Utd2lkdGg9IjAiIHN0cm9rZS1saW5lY2FwPSJidXR0Ii8+PGcgc3Ryb2tlLXdpZHRoPSIwIiBzdHJva2UtbGluZWNhcD0iYnV0dCI+PHBhdGggZD0iTTIzMy40MTQxOCwyMDYuMDc0MTlsMC4wNzA3OSwtNS4zODE2NGw1LjA4MzYyLDAuMDgzMzR2LTQwLjU2NDAzaDUuODYzNzJ2NDAuNjQ3MzdoNC45MTY5NHY1LjE5NjIyeiIgZmlsbD0idXJsKCNjb2xvci00KSIgc3Ryb2tlPSIjMDAwMDAwIi8+PHBhdGggZD0iTTIzMy40MTY0NywxNjUuMTg3MzJ2LTUuMjQxMjJoMTYuMTY3ODR2NS4yNDEyMnoiIGZpbGw9IiNhZmM5YzkiIHN0cm9rZT0ibm9uZSIvPjwvZz48ZyBmaWxsPSIjNDM5ODk4IiBzdHJva2Utd2lkdGg9IjAiIHN0cm9rZS1saW5lY2FwPSJidXR0Ij48cGF0aCBkPSJNMjM3LjA2ODIyLDIwMy4wNTQ3di00NS44NDM1OWg1Ljg2MzcydjQ1Ljg0MzU5eiIgc3Ryb2tlPSIjMDAwMDAwIi8+PHBhdGggZD0iTTIzMS45MTYxLDE2Mi4xODY1OXYtNS4yNDEyMmgxNi4xNjc4NHY1LjI0MTIyeiIgc3Ryb2tlPSJub25lIi8+PHBhdGggZD0iTTIzMS45MTYxLDIwMy4xMzAwMnYtNS4yNDEyM2gxNi4xNjc4NHY1LjI0MTIzeiIgc3Ryb2tlPSJub25lIi8+PC9nPjxwYXRoIGQ9Ik0xODUuOTQzNzIsLTQzLjIwNzgzYzAsMCAtNDguMzE4ODksOTEuMTgwNDggLTYxLjUwODcxLDEzMi45OTE1MWMtMy43ODI2LDExLjk5MDYyIDIwLjc2NTM1LDgxLjEzNzc0IDEwLjk2NDUxLDEyOC44NDU4M2MtNy4zMjI0NCwzNS42NDM4NSAtNjEuMjMxNjYsMjMuODM5NjIgLTY3LjYwOTEzLDM5LjM2MTU0Yy0yMy4wNTY2OSw1Ni4xMTY5MiAtMTMuMjMxNDQsMTczLjI3NDg1IC0xMy4yMzE0NCwxNzMuMjc0ODUiIGZpbGw9Im5vbmUiIHN0cm9rZT0idXJsKCNjb2xvci01KSIgc3Ryb2tlLXdpZHRoPSIzMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHBhdGggZD0iTTgxLjU4MDM1LC0yOC40OTM4NmMwLDAgLTY0LjU2ODMsNjIuMDg4MTcgLTIzLjg3NTI3LDE2MC43MTM4NWMxOS4xNTIyNiw0Ni40MTgzNyAtODQuMjMyODMsODQuMDMwOSAtODQuMjMyODMsODQuMDMwOSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ1cmwoI2NvbG9yLTYpIiBzdHJva2Utd2lkdGg9IjMyIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNNDQ3LjIwMjM2LC0yMC45ODQ4NWMwLDAgLTIwNS4xNjY3LDI5LjE1MjA2IC0yMTMuNzU1NjksODQuMjMzNjJjLTExLjg3OTIsNzYuMTgxODMgMjk2LjMzODI4LC04MC4yNTQ5OCAyOTYuMzM4MjgsLTMuMTUyNTQiIGZpbGw9Im5vbmUiIHN0cm9rZT0idXJsKCNjb2xvci03KSIgc3Ryb2tlLXdpZHRoPSIzMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHBhdGggZD0iTTE3NS40MzU0NywtNTEuNDY1NzJjMCwwIC00My44MTY2NCw5MS45MzA4NSAtNTcuMDA2NDUsMTMzLjc0MTg5Yy0zLjc4MjYsMTEuOTkwNjIgMjAuNzY1MzQsODEuMTM3NzQgMTAuOTY0NTEsMTI4Ljg0NTgzYy03LjMyMjQ0LDM1LjY0Mzg1IC02MS4yMzE2NiwyMy44Mzk2MiAtNjcuNjA5MTMsMzkuMzYxNTRjLTIzLjA1NjY5LDU2LjExNjkyIC0xMy4yMzE0NCwxNzMuMjc0ODUgLTEzLjIzMTQ0LDE3My4yNzQ4NSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ1cmwoI2NvbG9yLTgpIiBzdHJva2Utd2lkdGg9IjMyIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48cGF0aCBkPSJNNzUuNTc0MzQsLTM2LjAwMTM4YzAsMCAtNjQuNTY4Myw2Mi4wODgxNyAtMjMuODc1MjcsMTYwLjcxMzg1YzE5LjE1MjI2LDQ2LjQxODM3IC04NC4yMzI4Myw4NC4wMzA5IC04NC4yMzI4Myw4NC4wMzA5IiBmaWxsPSJub25lIiBzdHJva2U9InVybCgjY29sb3ItOSkiIHN0cm9rZS13aWR0aD0iMzIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjxwYXRoIGQ9Ik00NDEuMTk2MzUsLTI4LjQ5MjM2YzAsMCAtMjE3LjE3ODcxLDMwLjY1MzU2IC0yMjUuNzY3Nyw4NS43MzUxM2MtMTEuODc5Miw3Ni4xODE4MyAzMTQuMzU2MywtODQuNzU5NDggMzE0LjM1NjMsLTcuNjU3MDUiIGZpbGw9Im5vbmUiIHN0cm9rZT0idXJsKCNjb2xvci0xMCkiIHN0cm9rZS13aWR0aD0iMzIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjxwYXRoIGQ9Ik0xMzIuNzU2NTMsMzc2LjU1NjcyYzAsMCAyMy42NjYyOSwtNzIuOTM5NDcgNjIuNzc2MTcsLTg4LjYzNjA2YzkuMTkxNDgsLTMuNjg4OTYgMTIuNzc1Nyw1MC40NjgyOCAyMS42NzEzNyw2Ni4xNTgwNGM3LjE3NzQ3LDEyLjY1OTI4IDIwLjM5NjExLDguMjI0NjMgMjcuODY2ODgsMy4xNjUyM2MyNi43MjgyMSwtMTguMTAxMDMgNDcuNDk1MTQsLTY4Ljk2MjMyIDYzLjg1NDYsLTc5Ljk4NjY4YzE1LjYzMDY3LC0xMC41MzMyMyAzLjg1MDc3LDExNi4xNDYyNCAyOS41NjUwMiwxNDYuNjYyNWMzLjU1ODkyLDQuMjIzNTMgNTcuMjY3NTEsLTcuNTM0OTMgMTAwLjQwOTksLTU3LjgxNDFjMzguMzI2NzQsLTQ0LjY2NjkgODQuNzQxOCwtODIuNTAzMDggODYuMTg3NTgsLTgyLjk5Njk3IiBmaWxsPSJub25lIiBzdHJva2U9IiM0NjlmOWYiIHN0cm9rZS13aWR0aD0iMzIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjxwYXRoIGQ9Ik0xMjkuNDc1MTYsMzY2LjEyODQ3YzkuODIxNzQsLTQ3LjU1NjQgNzEuODI5NTcsLTEwMS44NzM4NSA3NS4zNzUxLC04Ny40MTA2NGM5LjYxNzEzLDM5LjIzMDg5IC0zLjEzNjcyLDk0LjMwOTI0IDM2Ljc1ODY4LDY3LjMwNzhjMjkuNjg0OTUsLTIwLjA5MDk1IDUxLjg1OTE2LC03MC42NjA1NyA2OS4xMDAwMiwtODIuMjc4ODhjMTUuNjMwNjcsLTEwLjUzMzIzIC01LjE1Mzc0LDEyMi4xNDkyNCAyMC41NjA1MSwxNTIuNjY1NWM0LjcwMjMyLDUuNTgwNDUgNjEuMzQzNDMsLTEzLjk0MjM3IDEwOS41MTI3NSwtNzAuNjk4OTVjMjAuNjc0NiwtMjQuMzYwMzIgODIuMTY0ODIsLTc2LjU1MDIxIDgzLjA4Nzc0LC03Ni44NjU0OSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ1cmwoI2NvbG9yLTExKSIgc3Ryb2tlLXdpZHRoPSIzMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PC9nPjwvZz48L3N2Zz48IS0tcm90YXRpb25DZW50ZXI6Mjg4LjUzMzc2MDAwMDAwMDAzOjI0Ny40NjU3Mi0tPg==";
  var witcat_input_icon = "data:image/svg+xml;base64,PHN2ZyB2ZXJzaW9uPSIxLjEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHdpZHRoPSIxNzcuMDg4NTUiIGhlaWdodD0iMTc3LjA4ODU1IiB2aWV3Qm94PSIwLDAsMTc3LjA4ODU1LDE3Ny4wODg1NSI+PGRlZnM+PGxpbmVhckdyYWRpZW50IHgxPSIyNTYuMTkzNTYiIHkxPSIxMzcuNDg0NzQiIHgyPSIyNTYuMTkzNTYiIHkyPSIyNDcuOTMwNTciIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIiBpZD0iY29sb3ItMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjYWVjN2M3Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjOTZjMmMyIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgeDE9IjI2OS4yNjY2NyIgeTE9IjE0Mi4wNzM1MSIgeDI9IjI2OS4yNjY2NyIgeTI9IjI0Ni45NzE4NiIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiIGlkPSJjb2xvci0yIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNmMWZmZmYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNjY2ZmZmYiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCB4MT0iMjQxLjM4MTcxIiB5MT0iMTYwLjIxMTg0IiB4Mj0iMjQxLjM4MTcxIiB5Mj0iMjA2LjA3NDE5IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgaWQ9ImNvbG9yLTMiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2FmYzljOSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2JhZDhkOCIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0xNTEuNDU1NzYsLTkxLjQ1NTc0KSI+PGcgZGF0YS1wYXBlci1kYXRhPSJ7JnF1b3Q7aXNQYWludGluZ0xheWVyJnF1b3Q7OnRydWV9IiBmaWxsLXJ1bGU9Im5vbnplcm8iIHN0cm9rZS13aWR0aD0iMCIgc3Ryb2tlLWxpbmVjYXA9ImJ1dHQiIHN0cm9rZS1saW5lam9pbj0ibWl0ZXIiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgc3Ryb2tlLWRhc2hhcnJheT0iIiBzdHJva2UtZGFzaG9mZnNldD0iMCIgc3R5bGU9Im1peC1ibGVuZC1tb2RlOiBub3JtYWwiPjxwYXRoIGQ9Ik0xNTEuNDU1NzYsMjY4LjU0NDI5di0xNzcuMDg4NTVoMTc3LjA4ODU1djE3Ny4wODg1NXoiIGZpbGw9IiM1MmJhYmEiIHN0cm9rZT0ibm9uZSIvPjxwYXRoIGQ9Ik0xODMuODQyODMsMjAyLjM2MzY5YzAsLTE0LjkyMDUzIDAsLTI1LjM5MzAzIDAsLTM0LjMyOTA0YzAsLTE0LjkyNTM0IDguNzc3OTYsLTMwLjA0OTc1IDMxLjA5MzgsLTMwLjA0OTc1YzE2LjE3NDcsMCAxMTMuNjA3NjgsLTAuNTAwMTYgMTEzLjYwNzY4LC0wLjUwMDE2djcyLjkwNzI2YzAsMCAtMTguMDI5MzEsMS4xMzgxIC0yNy4wMDksNi42NzA4Yy0xMy43NDA0NSw4LjQ2NTk3IC0xMy45MzQ4NSwtMi42NTIxNiAtMjguMDE5MjUsNS4yMjgzNGMtMTAuOTg5MzMsNi4xNDg3NSAtMTEuODEyNzQsMjUuNDg4MSAtMjAuMDM1ODksMjUuNjM4NDJjLTkuNzM0NDQsMC4xNzc5NCAtMTQuMjg3MDgsLTIzLjI1NDM2IC0yNC4wNTU4MSwtMjYuNDY5MDFjLTE0LjM0MDA2LC00LjcxODk1IC0yMi43NTc1Nyw0LjA1NDM5IC0yNi42MDgwMSw0LjE2OTIzYy0xMS41NTk5NywwLjM0NDc3IC0xOC45NzM1MSwtMTYuNjE4OTYgLTE4Ljk3MzUxLC0yMy4yNjYwOHoiIGZpbGw9InVybCgjY29sb3ItMSkiIHN0cm9rZT0iI2NjZmZmZiIvPjxwYXRoIGQ9Ik0xODkuODU0ODMsMjA0LjI1NjljMCwtMTQuMzAwNjIgMCwtMjIuMTM1MjggMCwtMzAuNzAwMDJjMCwtMTQuMzA1MjIgOC40MTMyNSwtMjguODAxMjUgMjkuODAxOTIsLTI4LjgwMTI1YzE1LjUwMjY4LDAgMTA4Ljg4NzU2LC0wLjQ3OTM4IDEwOC44ODc1NiwtMC40NzkzOGMwLDAgMCw1LjQ5OTQxIDAsMTAuMzM2N2MwLDExLjM5MjkxIDAsNTcuMzM4NjkgMCw1Ny4zMzg2OWMwLDAgLTE3LjI4MDI0LDEuMDkwODEgLTI1Ljg4Njg0LDYuMzkzNjVjLTEzLjE2OTU3LDguMTE0MjIgLTEzLjM1NTg4LC0yLjU0MTk4IC0yNi44NTUxMiw1LjAxMTEyYy0xMC41MzI3NSw1Ljg5MzI4IC0xMS4zMjE5NSwyNC40MjkxMiAtMTkuMjAzNDUsMjQuNTczMmMtOS4zMjk5OSwwLjE3MDU1IC0xMy42OTM0OSwtMjIuMjg4MTkgLTIzLjA1NjM1LC0yNS4zNjkyOWMtMTMuNzQ0MjcsLTQuNTIyODkgLTIxLjgxMjA2LDMuODg1OTMgLTI1LjUwMjUyLDMuOTk2Yy0xMS4wNzk2OCwwLjMzMDQ0IC0xOC4xODUyMSwtMTUuOTI4NDcgLTE4LjE4NTIxLC0yMi4yOTk0M3oiIGZpbGw9InVybCgjY29sb3ItMikiIHN0cm9rZT0iI2NjZmZmZiIvPjxnPjxwYXRoIGQ9Ik0yMzMuNDE0MTgsMjA2LjA3NDE5bDAuMDcwNzksLTUuMzgxNjRsNS4wODM2MiwwLjA4MzM0di00MC41NjQwM2g1Ljg2MzcydjQwLjY0NzM3aDQuOTE2OTR2NS4xOTYyMnoiIGZpbGw9InVybCgjY29sb3ItMykiIHN0cm9rZT0iIzAwMDAwMCIvPjxwYXRoIGQ9Ik0yMzMuNDE2NDcsMTY1LjE4NzMydi01LjI0MTIyaDE2LjE2Nzg0djUuMjQxMjJ6IiBmaWxsPSIjYWZjOWM5IiBzdHJva2U9Im5vbmUiLz48L2c+PGcgZmlsbD0iIzQ5YTdhNyI+PHBhdGggZD0iTTIzNy4wNjgyMiwyMDMuMDU0Njl2LTQ1Ljg0MzU5aDUuODYzNzJ2NDUuODQzNTl6IiBzdHJva2U9IiMwMDAwMDAiLz48cGF0aCBkPSJNMjMxLjkxNjEsMTYyLjE4NjU4di01LjI0MTIyaDE2LjE2Nzg0djUuMjQxMjJ6IiBzdHJva2U9Im5vbmUiLz48cGF0aCBkPSJNMjMxLjkxNjEsMjAzLjEzMDAydi01LjI0MTIzaDE2LjE2Nzg0djUuMjQxMjN6IiBzdHJva2U9Im5vbmUiLz48L2c+PC9nPjwvZz48L3N2Zz48IS0tcm90YXRpb25DZW50ZXI6ODguNTQ0MjQ0OTk5OTk5OTk6ODguNTQ0MjU1MDAwMDAwMDItLT4=";
  var witcat_input_extensionId = "WitCatInput";
  var WitCatInput = class {
    constructor(runtime) {
      this.keypresslist = {};
      this.lastKey = "";
      this.MouseWheel = 0;
      this.InputListen = [];
      this.InputEnter = false;
      this.timer = void 0;
      this.inputFontSize = {};
      this.adaptive = false;
      this.observer = null;
      this.runtime = runtime;
      this.canvas = () => {
        try {
          const { canvas } = this.runtime.renderer;
          if (canvas instanceof HTMLCanvasElement) {
            return canvas;
          }
        } catch (err) {
          return null;
        }
        return null;
      };
      this.inputParent = () => {
        try {
          const { canvas } = this.runtime.renderer;
          if (canvas instanceof HTMLCanvasElement) {
            return canvas.parentElement;
          }
        } catch (err) {
          console.error(err);
          return null;
        }
        return null;
      };
      if (this.canvas() === null || this.inputParent() === null) {
        console.warn("\u5F53\u524D\u9875\u9762\u4E0D\u652F\u6301\u6587\u672C\u6846\uFF0C\u8BF7\u524D\u5F80\u4F5C\u54C1\u8BE6\u60C5\u9875\u4F53\u9A8C\u5B8C\u6574\u4F5C\u54C1\uFF01");
      }
      this._addevent();
      this._formatMessage = runtime.getFormatMessage({
        "zh-cn": {
          "WitCatInput.name": "\u767D\u732B\u7684\u8F93\u5165\u6846",
          "WitCatInput.createinput": "\u521B\u5EFA\u6216\u4FEE\u6539[type]\u6587\u672C\u6846\u5E76\u547D\u540D\u4E3A[id]\uFF0CX[x]Y[y]\u5BBD[width]\u9AD8[height]\u5185\u5BB9[text]\u989C\u8272[color]\u63D0\u793A[texts]\u5B57\u4F53\u5927\u5C0F[size]",
          "WitCatInput.deleteinput": "\u5220\u9664\u6587\u672C\u6846[id]",
          "WitCatInput.getinput": "\u83B7\u5F97\u6587\u672C\u6846[id]\u7684[type]",
          "WitCatInput.isinput": "\u7126\u70B9\u662F\u5426\u5728\u6587\u672C\u6846[id]\u4E0A",
          "WitCatInput.whatinput": "\u7126\u70B9\u4F4D\u7F6E",
          "WitCatInput.nowinput": "\u5C06\u7126\u70B9\u805A\u7126\u5728\u6587\u672C\u6846[id]\u4E0A",
          "WitCatInput.deleteallinput": "\u5220\u9664\u6240\u6709\u6587\u672C\u6846",
          "WitCatInput.compute": "\u5F53\u524D\u5206\u8FA8\u7387\u4E0B\u9AD8[size]\u7684\u5B57\u4F53\u5927\u5C0F",
          "WitCatInput.type.1": "\u5355\u884C",
          "WitCatInput.type.2": "\u591A\u884C",
          "WitCatInput.number": "\u7B2C[num]\u4E2A\u6587\u672C\u6846\u7684[type]",
          "WitCatInput.numbers": "\u6587\u672C\u6846\u7684\u6570\u91CF",
          "WitCatInput.number.1": "X",
          "WitCatInput.number.2": "Y",
          "WitCatInput.number.3": "\u5BBD",
          "WitCatInput.number.4": "\u9AD8",
          "WitCatInput.number.5": "\u5185\u5BB9",
          "WitCatInput.number.6": "\u989C\u8272",
          "WitCatInput.number.7": "\u63D0\u793A",
          "WitCatInput.number.8": "\u5B57\u4F53\u5927\u5C0F",
          "WitCatInput.number.9": "\u6240\u6709(json)",
          "WitCatInput.number.10": "ID",
          "WitCatInput.number.11": "\u6EDA\u52A8\u4F4D\u7F6E",
          "WitCatInput.number.12": "\u6587\u672C\u9AD8\u5EA6",
          "WitCatInput.number.13": "\u5149\u6807\u4F4D\u7F6E",
          "WitCatInput.number.14": "\u900F\u660E\u5EA6",
          "WitCatInput.number.15": "\u80CC\u666F\u56FE\u7247",
          "WitCatInput.number.16": "\u5B57\u4F53",
          "WitCatInput.number.17": "\u884C\u9AD8",
          "WitCatInput.number.18": "\u5B57\u4F53\u7C97\u7EC6",
          "WitCatInput.number.19": "\u9634\u5F71",
          "WitCatInput.number.20": "\u5B57\u4F53",
          "WitCatInput.fontweight": "\u8BBE\u7F6E\u6587\u672C\u6846[id]\u7684\u5B57\u4F53\u7C97\u7EC6\u4E3A[text]",
          // 在文档中提示用户字体兼容性问题，并推荐合适的字体
          "WitCatInput.normal": "\u5E38\u89C4",
          "WitCatInput.bold": "\u7C97\u4F53",
          "WitCatInput.thin": "\u7EC6\u4F53",
          "WitCatInput.key": "\u6309\u4E0B\u6309\u952E[type]?",
          "WitCatInput.keys": "\u5F53\u6309\u4E0B\u6309\u952E[type]\u65F6",
          "WitCatInput.keypress": "\u6309\u4E0B\u7684\u6309\u952E",
          "WitCatInput.lastkey": "\u4E0A\u6B21\u6309\u4E0B\u7684\u952E",
          "WitCatInput.mousewheel": "\u9F20\u6807\u6EDA\u8F6E\u901F\u5EA6",
          // 这个积木应该在 More_Mouse 里？
          "WitCatInput.setinput": "\u8BBE\u7F6E\u6587\u672C\u6846[id]\u7684[type]\u4E3A[text]",
          "WitCatInput.setread": "\u8BBE\u7F6E\u6587\u672C\u6846[id]\u4E3A[read]",
          // 重复使用三次？
          "WitCatInput.setfontfamily": "\u8BBE\u7F6E\u6587\u672C\u6846[id]\u5B57\u4F53\u4ECE[text]\u52A0\u8F7D\u5B57\u4F53\u540D[name]",
          // 分成“加载”和“使用”
          "WitCatInput.read.1": "\u53EF\u7F16\u8F91",
          "WitCatInput.read.2": "\u4E0D\u53EF\u7F16\u8F91",
          "WitCatInput.password.1": "\u6587\u672C\u6846",
          "WitCatInput.password.2": "\u5BC6\u7801\u6846",
          "WitCatInput.textalign.1": "\u5DE6\u5BF9\u9F50",
          "WitCatInput.textalign.2": "\u4E2D\u5BF9\u9F50",
          "WitCatInput.textalign.3": "\u53F3\u5BF9\u9F50",
          "WitCatInput.docs": "\u{1F4D6}\u62D3\u5C55\u6559\u7A0B",
          "WitCatInput.input": "\u8F93\u5165\u6846",
          "WitCatInput.assist": "\u8F85\u52A9",
          "WitCatInput.focal": "\u7126\u70B9",
          "WitCatInput.keyboard": "\u952E\u76D8",
          "WitCatInput.shadow": "\u9634\u5F71x[x]y[y]\u5BBD[width]\u989C\u8272[color]",
          "WitCatInput.shadows": "\u5408\u5E76\u9634\u5F71[first]\u548C[last]",
          "WitCatInput.fontadaptive": "\u5B57\u4F53\u5927\u5C0F\u81EA\u9002\u5E94[type]",
          "WitCatInput.set.1": "\u542F\u7528",
          "WitCatInput.set.2": "\u7981\u7528",
          "WitCatInput.color": "\u6E10\u53D8\u989C\u8272[color]\u548C\u989C\u8272[colors]\u89D2\u5EA6[deg]",
          "WitCatInput.ok": "\u7528\u6237\u786E\u8BA4\u8F93\u5165?",
          "WitCatInput.setenter": "\u8BBE\u7F6E\u6587\u672C\u6846[id]\u5FEB\u6377\u952E\u786E\u8BA4\u4E3A[enter]\u6362\u884C\u4E3A[more]"
        },
        en: {
          "WitCatInput.name": "WitCat\u2018s Input",
          "WitCatInput.createinput": "Create or modify [type]input ID[id]X[x]Y[y]width[width]height[height]content[text]color[color]prompt[texts]fontSize[size]",
          "WitCatInput.deleteinput": "Delete input[id]",
          "WitCatInput.getinput": "[type] of input [id]",
          "WitCatInput.isinput": "input [id] received focus?",
          "WitCatInput.whatinput": "focused input id",
          "WitCatInput.nowinput": "Focus on input [id]",
          "WitCatInput.deleteallinput": "Delete all inputs",
          "WitCatInput.compute": "Font size of now screen[size]",
          "WitCatInput.type.1": "single-line",
          "WitCatInput.type.2": "multi-line",
          "WitCatInput.number": "[type]of input[num]",
          "WitCatInput.numbers": "input count",
          "WitCatInput.number.1": "X",
          "WitCatInput.number.2": "Y",
          "WitCatInput.number.3": "width",
          "WitCatInput.number.4": "height",
          "WitCatInput.number.5": "content",
          "WitCatInput.number.6": "color",
          "WitCatInput.number.7": "prompt",
          "WitCatInput.number.8": "font size",
          "WitCatInput.number.9": "all(json)",
          "WitCatInput.number.10": "ID",
          "WitCatInput.number.11": "scroll position",
          "WitCatInput.number.12": "text height",
          "WitCatInput.number.13": "cursor position ",
          "WitCatInput.number.14": "transparency",
          "WitCatInput.number.15": "background",
          "WitCatInput.number.16": "font family",
          "WitCatInput.number.17": "line height",
          "WitCatInput.number.18": "font weight",
          "WitCatInput.number.19": "shadow",
          "WitCatInput.number.20": "font",
          "WitCatInput.fontweight": "Set fontweight of input[id] to[text]",
          "WitCatInput.normal": "normal",
          "WitCatInput.bold": "bold",
          "WitCatInput.thin": "thin",
          "WitCatInput.key": "key[type]pressed?",
          "WitCatInput.keys": "When key [type] pressed",
          "WitCatInput.keypress": "pressed keys",
          "WitCatInput.lastkey": "last key pressed",
          "WitCatInput.mousewheel": "mouse wheel speed",
          "WitCatInput.setinput": "Set[type]of input[id]to[text]",
          "WitCatInput.setread": "Set input[id]to[read]",
          "WitCatInput.setfontfamily": "ID[id]`s font family url[text] name [name]",
          "WitCatInput.read.1": "editable",
          "WitCatInput.read.2": "uneditable",
          "WitCatInput.password.1": "text",
          "WitCatInput.password.2": "password",
          "WitCatInput.textalign.1": "left",
          "WitCatInput.textalign.2": "center",
          "WitCatInput.textalign.3": "right",
          "WitCatInput.docs": "\u{1F4D6}Tutorials",
          "WitCatInput.input": "text area",
          "WitCatInput.assist": "assist",
          "WitCatInput.focal": "focal",
          "WitCatInput.keyboard": "keyboard",
          "WitCatInput.shadow": "shadow x[x]y[y]weight[width]color[color]",
          "WitCatInput.shadows": "Merge shadows[first]with[last]",
          "WitCatInput.fontadaptive": "[type]font size adaptation",
          "WitCatInput.set.1": "Enable",
          "WitCatInput.set.2": "Disable",
          "WitCatInput.color": "Gradient color [color] and color [colors] angle [deg]",
          "WitCatInput.ok": "confirms input?",
          "WitCatInput.setenter": "Set text box [id] shortcut key Confirm [enter] line feed [more]"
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
        id: witcat_input_extensionId,
        // 拓展id
        name: this.formatMessage("WitCatInput.name"),
        // 拓展名
        blockIconURI: witcat_input_icon,
        menuIconURI: witcat_input_icon,
        color1: "#52baba",
        color2: "#459c9c",
        blocks: [
          {
            blockType: "button",
            text: this.formatMessage("WitCatInput.docs"),
            onClick: this.docs
          },
          `---${this.formatMessage("WitCatInput.input")}`,
          {
            opcode: "createinput",
            blockType: "command",
            text: this.formatMessage("WitCatInput.createinput"),
            arguments: {
              id: {
                type: "string",
                defaultValue: "i"
              },
              type: {
                type: "string",
                menu: "type"
              },
              x: {
                type: "number",
                defaultValue: "0"
              },
              y: {
                type: "number",
                defaultValue: "0"
              },
              width: {
                type: "number",
                defaultValue: "100"
              },
              height: {
                type: "number",
                defaultValue: "20"
              },
              text: {
                type: "string",
                defaultValue: "hello world!"
              },
              color: {
                type: "string",
                defaultValue: "#000000"
              },
              texts: {
                type: "string",
                defaultValue: "hello world!"
              },
              size: {
                type: "number",
                defaultValue: "16"
              }
            }
          },
          {
            opcode: "setinput",
            blockType: "command",
            text: this.formatMessage("WitCatInput.setinput"),
            arguments: {
              id: {
                type: "string",
                defaultValue: "i"
              },
              type: {
                type: "string",
                menu: "typess"
              },
              text: {
                type: "string",
                defaultValue: "10"
              }
            }
          },
          {
            opcode: "fontweight",
            blockType: "command",
            text: this.formatMessage("WitCatInput.fontweight"),
            arguments: {
              id: {
                type: "string",
                defaultValue: "i"
              },
              text: {
                type: "string",
                menu: "fontweight"
              }
            }
          },
          {
            opcode: "setread",
            blockType: "command",
            text: this.formatMessage("WitCatInput.setread"),
            arguments: {
              id: {
                type: "string",
                defaultValue: "i"
              },
              read: {
                type: "string",
                menu: "read"
              }
            }
          },
          {
            opcode: "password",
            blockType: "command",
            text: this.formatMessage("WitCatInput.setread"),
            arguments: {
              id: {
                type: "string",
                defaultValue: "i"
              },
              read: {
                type: "string",
                menu: "password"
              }
            }
          },
          {
            opcode: "textalign",
            blockType: "command",
            text: this.formatMessage("WitCatInput.setread"),
            arguments: {
              id: {
                type: "string",
                defaultValue: "i"
              },
              read: {
                type: "string",
                menu: "textalign"
              }
            }
          },
          {
            opcode: "setfont",
            blockType: "command",
            text: this.formatMessage("WitCatInput.setfontfamily"),
            arguments: {
              id: {
                type: "string",
                defaultValue: "i"
              },
              text: {
                type: "string",
                defaultValue: "url"
              },
              name: {
                type: "string",
                defaultValue: "arial"
              }
            }
          },
          {
            opcode: "setenter",
            blockType: "command",
            text: this.formatMessage("WitCatInput.setenter"),
            arguments: {
              id: {
                type: "string",
                defaultValue: "i"
              },
              enter: {
                type: "string",
                defaultValue: "Enter"
              },
              more: {
                type: "string",
                defaultValue: ",Enter"
              }
            }
          },
          {
            opcode: "getinput",
            blockType: "reporter",
            text: this.formatMessage("WitCatInput.getinput"),
            arguments: {
              id: {
                type: "string",
                defaultValue: "i"
              },
              type: {
                type: "string",
                menu: "types"
              }
            }
          },
          {
            opcode: "number",
            blockType: "reporter",
            text: this.formatMessage("WitCatInput.number"),
            arguments: {
              num: {
                type: "number",
                defaultValue: "1"
              },
              type: {
                type: "string",
                menu: "types"
              }
            }
          },
          {
            opcode: "numbers",
            blockType: "reporter",
            text: this.formatMessage("WitCatInput.numbers"),
            arguments: {}
          },
          {
            opcode: "deleteinput",
            blockType: "command",
            text: this.formatMessage("WitCatInput.deleteinput"),
            arguments: {
              id: {
                type: "string",
                defaultValue: "i"
              }
            }
          },
          {
            opcode: "deleteallinput",
            blockType: "command",
            text: this.formatMessage("WitCatInput.deleteallinput"),
            arguments: {}
          },
          {
            opcode: "fontadaptive",
            blockType: "command",
            text: this.formatMessage("WitCatInput.fontadaptive"),
            arguments: {
              type: {
                type: "Boolean",
                menu: "set"
              }
            }
          },
          `---${this.formatMessage("WitCatInput.assist")}`,
          {
            opcode: "ok",
            blockType: "hat",
            text: this.formatMessage("WitCatInput.ok"),
            arguments: {}
          },
          {
            opcode: "oks",
            blockType: "Boolean",
            text: this.formatMessage("WitCatInput.ok"),
            arguments: {}
          },
          {
            opcode: "compute",
            blockType: "reporter",
            text: this.formatMessage("WitCatInput.compute"),
            arguments: {
              size: {
                type: "number",
                defaultValue: "16"
              }
            }
          },
          {
            opcode: "shadow",
            blockType: "reporter",
            text: this.formatMessage("WitCatInput.shadow"),
            arguments: {
              x: {
                type: "number",
                defaultValue: "0"
              },
              y: {
                type: "number",
                defaultValue: "0"
              },
              width: {
                type: "number",
                defaultValue: "3"
              },
              color: {
                type: "string",
                defaultValue: "#000000"
              }
            }
          },
          {
            opcode: "shadows",
            blockType: "reporter",
            text: this.formatMessage("WitCatInput.shadows"),
            arguments: {
              first: {
                type: "string",
                defaultValue: "0px 0px 3px #000000"
              },
              last: {
                type: "string",
                defaultValue: "0px 0px 3px #000000"
              }
            }
          },
          {
            opcode: "color",
            blockType: "reporter",
            text: this.formatMessage("WitCatInput.color"),
            arguments: {
              color: {
                type: "color",
                defaultValue: "#ffff00"
              },
              colors: {
                type: "color",
                defaultValue: "#ff0000"
              },
              deg: {
                type: "number",
                defaultValue: "0"
              }
            }
          },
          `---${this.formatMessage("WitCatInput.focal")}`,
          {
            opcode: "isinput",
            blockType: "Boolean",
            text: this.formatMessage("WitCatInput.isinput"),
            arguments: {
              id: {
                type: "string",
                defaultValue: "i"
              }
            }
          },
          {
            opcode: "whatinput",
            blockType: "reporter",
            text: this.formatMessage("WitCatInput.whatinput"),
            arguments: {}
          },
          {
            opcode: "nowinput",
            blockType: "command",
            text: this.formatMessage("WitCatInput.nowinput"),
            arguments: {
              id: {
                type: "string",
                defaultValue: "i"
              }
            }
          },
          `---${this.formatMessage("WitCatInput.keyboard")}`,
          {
            opcode: "key",
            blockType: "Boolean",
            text: this.formatMessage("WitCatInput.key"),
            arguments: {
              type: {
                type: "string",
                defaultValue: "KeyA"
              }
            }
          },
          {
            opcode: "mousewheel",
            blockType: "reporter",
            text: this.formatMessage("WitCatInput.mousewheel"),
            arguments: {}
          },
          {
            opcode: "keys",
            blockType: "hat",
            text: this.formatMessage("WitCatInput.keys"),
            func: false,
            arguments: {
              type: {
                type: "string",
                defaultValue: "KeyA"
              }
            }
          },
          {
            opcode: "lastkey",
            blockType: "reporter",
            text: this.formatMessage("WitCatInput.lastkey"),
            func: false,
            arguments: {}
          },
          {
            opcode: "keypress",
            blockType: "reporter",
            text: this.formatMessage("WitCatInput.keypress"),
            func: false,
            arguments: {}
          }
        ],
        menus: {
          type: [
            {
              text: this.formatMessage("WitCatInput.type.1"),
              value: "input"
            },
            {
              text: this.formatMessage("WitCatInput.type.2"),
              value: "Textarea"
            }
          ],
          types: [
            {
              text: this.formatMessage("WitCatInput.number.10"),
              value: "ID"
            },
            {
              text: this.formatMessage("WitCatInput.number.1"),
              value: "X"
            },
            {
              text: this.formatMessage("WitCatInput.number.2"),
              value: "Y"
            },
            {
              text: this.formatMessage("WitCatInput.number.3"),
              value: "width"
            },
            {
              text: this.formatMessage("WitCatInput.number.4"),
              value: "height"
            },
            {
              text: this.formatMessage("WitCatInput.number.5"),
              value: "content"
            },
            {
              text: this.formatMessage("WitCatInput.number.6"),
              value: "color"
            },
            {
              text: this.formatMessage("WitCatInput.number.7"),
              value: "prompt"
            },
            {
              text: this.formatMessage("WitCatInput.number.8"),
              value: "font-size"
            },
            {
              text: this.formatMessage("WitCatInput.number.20"),
              value: "font"
            },
            {
              text: this.formatMessage("WitCatInput.number.11"),
              value: "rp"
            },
            {
              text: this.formatMessage("WitCatInput.number.12"),
              value: "th"
            },
            {
              text: this.formatMessage("WitCatInput.number.13"),
              value: "cp"
            },
            {
              text: this.formatMessage("WitCatInput.number.14"),
              value: "op"
            },
            {
              text: this.formatMessage("WitCatInput.number.15"),
              value: "bg"
            },
            {
              text: this.formatMessage("WitCatInput.number.16"),
              value: "ff"
            },
            {
              text: this.formatMessage("WitCatInput.number.17"),
              value: "lh"
            },
            {
              text: this.formatMessage("WitCatInput.number.18"),
              value: "fw"
            },
            {
              text: this.formatMessage("WitCatInput.number.19"),
              value: "ts"
            },
            {
              text: this.formatMessage("WitCatInput.number.9"),
              value: "json"
            }
          ],
          typess: [
            {
              text: this.formatMessage("WitCatInput.number.1"),
              value: "X"
            },
            {
              text: this.formatMessage("WitCatInput.number.2"),
              value: "Y"
            },
            {
              text: this.formatMessage("WitCatInput.number.3"),
              value: "width"
            },
            {
              text: this.formatMessage("WitCatInput.number.4"),
              value: "height"
            },
            {
              text: this.formatMessage("WitCatInput.number.5"),
              value: "content"
            },
            {
              text: this.formatMessage("WitCatInput.number.6"),
              value: "color"
            },
            {
              text: this.formatMessage("WitCatInput.number.7"),
              value: "prompt"
            },
            {
              text: this.formatMessage("WitCatInput.number.8"),
              value: "font-size"
            },
            {
              text: this.formatMessage("WitCatInput.number.20"),
              value: "font"
            },
            {
              text: this.formatMessage("WitCatInput.number.11"),
              value: "rp"
            },
            {
              text: this.formatMessage("WitCatInput.number.13"),
              value: "cp"
            },
            {
              text: this.formatMessage("WitCatInput.number.14"),
              value: "op"
            },
            {
              text: this.formatMessage("WitCatInput.number.15"),
              value: "bg"
            },
            {
              text: this.formatMessage("WitCatInput.number.17"),
              value: "lh"
            },
            {
              text: this.formatMessage("WitCatInput.number.19"),
              value: "ts"
            },
            {
              text: "\u26A0css",
              value: "css"
            }
          ],
          read: [
            {
              text: this.formatMessage("WitCatInput.read.1"),
              value: "eb"
            },
            {
              text: this.formatMessage("WitCatInput.read.2"),
              value: "ue"
            }
          ],
          password: [
            {
              text: this.formatMessage("WitCatInput.password.1"),
              value: "text"
            },
            {
              text: this.formatMessage("WitCatInput.password.2"),
              value: "password"
            }
          ],
          textalign: [
            {
              text: this.formatMessage("WitCatInput.textalign.1"),
              value: "left"
            },
            {
              text: this.formatMessage("WitCatInput.textalign.2"),
              value: "center"
            },
            {
              text: this.formatMessage("WitCatInput.textalign.3"),
              value: "right"
            }
          ],
          fontweight: {
            acceptReporters: true,
            items: [
              {
                text: `100(${this.formatMessage("WitCatInput.thin")})`,
                value: "100"
              },
              {
                text: "200",
                value: "200"
              },
              {
                text: "300",
                value: "300"
              },
              {
                text: `400(${this.formatMessage("WitCatInput.normal")})`,
                value: "400"
              },
              {
                text: "500",
                value: "500"
              },
              {
                text: "600",
                value: "600"
              },
              {
                text: `700(${this.formatMessage("WitCatInput.bold")})`,
                value: "700"
              },
              {
                text: "800",
                value: "800"
              },
              {
                text: "900",
                value: "900"
              }
            ]
          },
          set: [
            {
              text: this.formatMessage("WitCatInput.set.1"),
              value: "true"
            },
            {
              text: this.formatMessage("WitCatInput.set.2"),
              value: "false"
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
      a.href = "https://www.ccw.site/post/6153a7a6-05fb-462e-b785-b97700b12bc2";
      a.rel = "noopener noreferrer";
      a.target = "_blank";
      a.click();
    }
    /**
     * 限制值的范围，如果值是NaN，返回最小值
     * @param {number} x 数值
     * @param {number} min 最小值
     * @param {number} max 最大值
     * @return {number}
     */
    _clamp(x, min, max) {
      return Number.isNaN(x) ? min : Math.min(max, Math.max(min, x));
    }
    /**
     * 设置或创建文本框
     * @param {object} args
     * @param {SCarg} args.id 文本框 ID
     * @param {SCarg} args.type 文本框类型 "input"|"textarea"
     * @param {SCarg} args.x 左上角x
     * @param {SCarg} args.y 左上角y
     * @param {SCarg} args.width 宽度
     * @param {SCarg} args.height 高度
     * @param {SCarg} args.text 初始文本
     * @param {SCarg} args.color 文字颜色
     * @param {SCarg} args.texts 提示文本
     * @param {SCarg} args.size 文字大小
     */
    createinput(args) {
      if (this.canvas() === null || this.inputParent() === null) {
        return;
      }
      let x = Number(args.x);
      let y = Number(args.y);
      let width = Number(args.width);
      let height = Number(args.height);
      x = this._clamp(x, 0, this.runtime.stageWidth);
      y = this._clamp(y, 0, this.runtime.stageHeight);
      width = this._clamp(width, 0, this.runtime.stageWidth - x);
      height = this._clamp(height, 0, this.runtime.stageHeight - y);
      x = x / this.runtime.stageWidth * 100;
      y = y / this.runtime.stageHeight * 100;
      width = width / this.runtime.stageWidth * 100;
      height = height / this.runtime.stageHeight * 100;
      let search = null;
      const tempSearch = document.getElementById(`WitCatInput${args.id}`);
      if (tempSearch instanceof HTMLInputElement || tempSearch instanceof HTMLTextAreaElement) {
        search = tempSearch;
      }
      if (search !== null && search.tagName !== args.type) {
        this.inputParent().removeChild(search);
        search = null;
      }
      if (search === null) {
        const argstype = String(args.type).toLowerCase();
        if (argstype !== "input" && argstype !== "textarea") {
          console.warn("Input.js: \u7C7B\u578B\u5E94\u8BE5\u662F input \u6216\u8005 textarea");
          return;
        }
        search = document.createElement(argstype);
        let s = {};
        if (search instanceof HTMLInputElement) {
          search.type = "text";
          s.id = args.id;
          s.enter = "Enter";
          s.more = ",Enter";
        } else {
          s.id = args.id;
          s.enter = ",Enter";
          s.more = "Enter";
        }
        s.input = true;
        search.addEventListener("compositionstart", (e) => {
          this.InputListen.find((event) => event.id === e.target.id.split("WitCatInput")[1]).input = false;
        });
        search.addEventListener("compositionend", (e) => {
          setTimeout(() => {
            this.InputListen.find((event) => event.id === e.target.id.split("WitCatInput")[1]).input = true;
          }, 100);
        });
        this.InputListen = this.InputListen.filter(function(item) {
          return item.id !== args.id;
        });
        this.InputListen.push(s);
        search.onkeydown = (e) => {
          if (e.code === "Enter") e.preventDefault();
        };
        search.onkeyup = (e) => {
          if (e.code === "Enter") e.preventDefault();
        };
        search.id = `WitCatInput${args.id}`;
        search.value = String(args.text);
        search.className = "WitCatInput";
        search.name = String(args.type);
        search.placeholder = String(args.texts);
        this.inputParent().appendChild(search);
      }
      const sstyle = search.style;
      sstyle.backgroundColor = "transparent";
      sstyle.border = "0px";
      sstyle.textShadow = "0 0 0 #000";
      sstyle.outline = "none";
      sstyle.position = "absolute";
      sstyle.left = `${x}%`;
      sstyle.top = `${y}%`;
      sstyle.width = `${width}%`;
      sstyle.height = `${height}%`;
      sstyle.fontSize = `${this.adaptive ? parseFloat(this.canvas().style.width) / 360 * Number(args.size) : Number(args.size)}px`;
      sstyle.resize = "none";
      sstyle.color = String(args.color);
      sstyle.opacity = "1";
      sstyle.backgroundSize = "100% 100%";
      search.value = String(args.text);
      search.placeholder = String(args.texts);
      this.inputFontSize[String(args.id)] = Number(args.size);
    }
    /**
     * 删除文本框
     * @param {object} args
     * @param {SCarg} args.id 文本框id
     */
    deleteinput(args) {
      if (this.inputParent() === null) {
        return;
      }
      this.InputListen = this.InputListen.filter(function(item) {
        return item.id !== args.id;
      });
      const search = document.getElementById(`WitCatInput${args.id}`);
      if (search !== null) {
        this.inputParent().removeChild(search);
      }
    }
    /**
     * 获取文本框内容
     * @param {object} args
     * @param {SCarg} args.id 文本框id
     * @param {SCarg} args.type 内容类型
     * @return {SCarg}
     */
    getinput(args) {
      const search = document.getElementById(`WitCatInput${args.id}`);
      return search === null ? "" : this._getattrib(search, String(args.type));
    }
    /**
     * 焦点判断
     * @param {object} args
     * @param {SCarg} args.id 文本框 ID
     * @returns {boolean}
     */
    isinput(args) {
      const search = document.getElementById(`WitCatInput${args.id}`);
      if (search !== null) {
        if (search === document.activeElement) {
          return true;
        }
        return false;
      }
      return false;
    }
    /**
     * 焦点位置
     * @returns {string} 文本框 ID
     */
    whatinput() {
      if (document.activeElement !== null && document.activeElement.className === "WitCatInput") {
        return this._getWitCatID(document.activeElement);
      }
      return "";
    }
    /**
     * 焦点获取
     * @param {object} args
     * @param {SCarg} args.id 文本框 ID
     */
    nowinput(args) {
      const search = document.getElementById(`WitCatInput${args.id}`);
      if (search !== null) {
        search.focus();
      } else {
        const active = document.activeElement;
        if (active !== null && active.className === "WitCatInput") {
          if (active instanceof HTMLInputElement || active instanceof HTMLTextAreaElement) {
            active.blur();
          }
        }
      }
    }
    /**
     * 删除所有文本框
     */
    deleteallinput() {
      if (this.inputParent() === null) {
        return;
      }
      Array.from(document.querySelectorAll(".WitCatInput")).forEach((element) => element.remove());
      this.InputListen = [];
    }
    ok() {
      let s = this.InputEnter;
      return s !== false;
    }
    oks() {
      let s = this.InputEnter;
      return s !== false;
    }
    /**
     * 计算文字大小
     * @param {object} args
     * @param {SCarg} args.size Scratch 文字大小
     * @returns {number}
     */
    compute(args) {
      if (this.canvas() === null) {
        return 0;
      }
      return parseFloat(this.canvas().style.width) / 360 * Number(args.size);
    }
    /**
     * 获取指定编号的文本框属性
     * @param {object} args
     * @param {SCarg} args.num 文本框序号
     * @param {SCarg} args.type 属性类型
     * @returns {SCarg}
     */
    number(args) {
      const searchall = document.getElementsByClassName("WitCatInput");
      const index = Number(args.num);
      const search = searchall[index - 1];
      if (search !== void 0) {
        return this._getattrib(search, String(args.type));
      }
      return "";
    }
    setenter(args) {
      if (this.InputListen.find((e) => {
        return e.id === args.id;
      }) !== void 0) {
        this.InputListen.find((e) => {
          return e.id === args.id;
        }).enter = args.enter;
        this.InputListen.find((e) => {
          return e.id === args.id;
        }).more = args.more;
      }
    }
    /**
     * 获取文本框的属性
     * @param {Element} element 文本框元素
     * @param {string} type 属性类型
     * @returns {number|string}
     */
    _getattrib(element, type) {
      if (!(element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement)) {
        console.warn("Input.js: \u83B7\u53D6\u5230\u7684\u5143\u7D20\u7684\u7C7B\u578B\u4E0D\u6B63\u786E: ", element);
        return "";
      }
      switch (type) {
        case "X":
          return parseFloat(element.style.left) / 100 * this.runtime.stageWidth;
        // 理论上需要加break;，但是前面已经return了
        case "Y":
          return parseFloat(element.style.top) / 100 * this.runtime.stageHeight;
        case "width":
          return parseFloat(element.style.width) / 100 * this.runtime.stageWidth;
        case "height":
          return parseFloat(element.style.height) / 100 * this.runtime.stageHeight;
        case "content":
          return element.value;
        case "color":
          return string_colorHex(element.style.color);
        case "prompt":
          return element.placeholder;
        case "font-size":
          return parseFloat(element.style.fontSize);
        case "ID": {
          const match = /^WitCatInput(.*)$/.exec(element.id);
          return match === null || match[1] === void 0 ? "" : match[1];
        }
        case "rp":
          return element.scrollTop;
        case "th":
          return element.scrollHeight;
        case "cp":
          return JSON.stringify([element.selectionStart, element.selectionEnd]);
        case "op":
          return 100 - Number(element.style.opacity) * 100;
        case "bg": {
          const match = /^url\("(.*)"\)$/.exec(element.style.backgroundImage);
          if (match !== null && match[1] !== void 0) {
            return decodeURI(match[1]);
          }
          return "";
        }
        case "ff":
          return element.style.fontFamily;
        case "lh":
          return parseFloat(element.style.lineHeight);
        case "fw":
          return element.style.fontWeight;
        case "ts":
          return element.style.textShadow;
        case "font":
          return element.style.fontFamily;
        case "json":
          return JSON.stringify({
            X: this._getattrib(element, "X"),
            Y: this._getattrib(element, "Y"),
            width: this._getattrib(element, "width"),
            height: this._getattrib(element, "height"),
            content: this._getattrib(element, "content"),
            color: this._getattrib(element, "color"),
            prompt: this._getattrib(element, "prompt"),
            "font-size": this._getattrib(element, "font-size"),
            ID: this._getattrib(element, "ID"),
            "Rolling position": this._getattrib(element, "rp"),
            "Text height": this._getattrib(element, "th"),
            "cursor position": JSON.parse(String(this._getattrib(element, "cp")))
            // 这里看起来缺了一些东西，如果没有合并复制粘贴的代码以及进
            // 行优化，将需要修改两次大段内容，现在修改就简单了。
          });
        default:
          return "";
      }
    }
    /**
     * 文本框数量
     * @returns {number}
     */
    numbers() {
      const search = document.getElementsByClassName("WitCatInput");
      return search.length;
    }
    /**
     * 按键检测
     * @param {object} args
     * @param {SCarg} args.type 按键类型，用逗号分隔
     * @returns {boolean}
     */
    key(args) {
      const key = String(args.type).split(",");
      return key.every((item) => Object.keys(this.keypresslist).includes(item));
    }
    /**
     * 支持组合键的按键检测
     * @param {array} keydown 按下的按键
     * @param {array} press 需要按下的按键
     * @returns {boolean} 是否按下
     */
    keypresss(keydown, press) {
      return press.every((item) => Object.keys(keydown).includes(item)) && Object.keys(keydown).every((item) => press.includes(item));
    }
    /**
     * 按键检测(帽子积木)
     * @param {object} args
     * @param {SCarg} args.type 按键类型，用逗号分隔
     * @returns {boolean}
     */
    keys(args) {
      const key = String(args.type).split(",");
      return key.every((item) => Object.keys(this.keypresslist).includes(item));
    }
    /**
     * 上次按下的键
     * @returns {string}
     */
    lastkey() {
      return this.lastKey;
    }
    /**
     * 鼠标滚轮速度
     * @returns {number}
     */
    mousewheel() {
      return this.MouseWheel;
    }
    /**
     * 设置文本框
     * @param {object} args
     * @param {SCarg} args.id 文本框 ID
     * @param {SCarg} args.type 属性类型
     * @param {SCarg} args.text 属性值
     */
    setinput(args) {
      const search = this._findWitCatInput(String(args.id));
      if (search !== null) {
        const sstyle = search.style;
        let x;
        let y;
        let width;
        let height;
        let opacity;
        switch (args.type) {
          case "X":
            x = this._clamp(Number(args.text), 0, this.runtime.stageWidth);
            x = x / this.runtime.stageWidth * 100;
            sstyle.left = `${x}%`;
            break;
          case "Y":
            y = this._clamp(Number(args.text), 0, this.runtime.stageHeight);
            y = y / this.runtime.stageHeight * 100;
            sstyle.top = `${y}%`;
            break;
          case "width":
            x = parseFloat(sstyle.left) / 100 * this.runtime.stageWidth;
            width = this._clamp(Number(args.text), 0, this.runtime.stageWidth - x);
            width = width / this.runtime.stageWidth * 100;
            sstyle.width = `${Number(width)}%`;
            break;
          case "height":
            y = parseFloat(sstyle.top) / 100 * this.runtime.stageHeight;
            height = this._clamp(Number(args.text), 0, this.runtime.stageHeight - y);
            height = height / this.runtime.stageHeight * 100;
            sstyle.height = `${Number(height)}%`;
            break;
          case "content":
            search.value = String(args.text);
            break;
          case "prompt":
            search.placeholder = String(args.text);
            break;
          case "color":
            sstyle.color = String(args.text);
            break;
          case "font-size":
            sstyle.fontSize = `${Number(args.text)}px`;
            this.inputFontSize[String(args.id)] = Number(args.text);
            break;
          case "rp":
            search.scrollTop = Number(args.text);
            break;
          case "op":
            opacity = this._clamp(Number(args.text), 0, 100);
            opacity = 1 - opacity / 100;
            sstyle.opacity = String(opacity);
            break;
          case "cp":
            try {
              const selection = JSON.parse(String(args.text));
              if (selection instanceof Array && selection.length === 2) {
                search.setSelectionRange(selection[0], selection[1]);
              } else if (typeof selection === "number") {
                search.setSelectionRange(selection, selection);
              }
            } catch (err) {
              console.error(err);
            }
            break;
          case "bg":
            if (String(args.text).indexOf("ccw") !== -1 || String(args.text).indexOf("xiguacity") !== -1 || String(args.text).startsWith("linear-gradient")) {
              sstyle.backgroundImage = `url("${encodeURI(String(args.text))}")`;
              sstyle.backgroundSize = "100% 100%";
            } else {
              console.warn("\u7981\u6B62\u7684\u94FE\u63A5/\u56FE\u7247\nBanned links/pictures");
            }
            break;
          case "lh":
            sstyle.lineHeight = `${Number(args.text)}px`;
            break;
          case "ts":
            sstyle.textShadow = String(args.text);
            break;
          case "css":
            search.setAttribute("style", String(args.text));
            break;
          case "font":
            search.style.fontFamily = `"${args.text}"`;
            break;
          default:
            break;
        }
      }
    }
    /**
     * 设置是否可修改
     * @param {object} args
     * @param {SCarg} args.id 文本框 ID
     * @param {SCarg} args.read 能否修改
     */
    setread(args) {
      const search = this._findWitCatInput(String(args.id));
      if (search !== null) {
        if (args.read === "eb") {
          search.disabled = false;
        } else {
          search.disabled = true;
        }
      }
    }
    /**
     * 设置文本框是否为密码框
     * @param {object} args
     * @param {SCarg} args.id 文本框 ID
     * @param {SCarg} args.read 是密码框 "test"|"password"
     */
    password(args) {
      const search = this._findWitCatInput(String(args.id));
      if (search !== null) {
        if (search instanceof HTMLTextAreaElement) {
          console.warn("Input.js: \u591A\u884C\u6587\u672C\u6846\u65E0\u6CD5\u8BBE\u4E3A\u5BC6\u7801\u6846");
          return;
        }
        search.type = String(args.read);
      }
    }
    /**
     * 获取按下的按键
     * @returns {string}
     */
    keypress() {
      return JSON.stringify(Object.keys(this.keypresslist));
    }
    /**
     * 设置字体
     * @param {object} args
     * @param {SCarg} args.id 文本框 ID
     * @param {SCarg} args.name 字体名
     * @param {SCarg} args.text 字体链接
     */
    setfont(args) {
      const search = document.getElementById(`WitCatInput${args.id}`);
      if (search !== null) {
        const xhr = new XMLHttpRequest();
        xhr.open("GET", String(args.text), true);
        xhr.responseType = "arraybuffer";
        xhr.onload = function() {
          if (typeof FontFace !== "undefined") {
            document.fonts.add(new FontFace(String(args.name), this.response));
            search.style.fontFamily = `"${args.name}"`;
          } else {
            search.innerHTML = `@font-face{font-family:"${args.name}";src:url("${args.text}") `;
          }
        };
        xhr.send();
      }
    }
    /**
     * 设置对齐方式
     * @param {object} args
     * @param {SCarg} args.id 文本框 ID
     * @param {SCarg} args.read 对齐方式 "left"|"center"|"right"
     */
    textalign(args) {
      const search = document.getElementById(`WitCatInput${args.id}`);
      if (search !== null) {
        search.style.textAlign = String(args.read);
      }
    }
    /**
     * 设置文本框字体粗细
     * @param {object} args
     * @param {SCarg} args.id 文本框 ID
     * @param {SCarg} args.text 字体粗细
     */
    fontweight(args) {
      const search = document.getElementById(`WitCatInput${args.id}`);
      if (search !== null) {
        search.style.fontWeight = String(args.text);
      }
    }
    /**
     * 创建阴影
     * @param {object} args
     * @param {SCarg} args.x 偏移x
     * @param {SCarg} args.y 偏移y
     * @param {SCarg} args.width 宽度
     * @param {SCarg} args.color 颜色
     * @returns {string}
     */
    shadow(args) {
      return `${args.x}px ${args.y}px ${args.width}px ${args.color}`;
    }
    /**
     * 合并阴影
     * @param {object} args
     * @param {SCarg} args.first 第一个阴影
     * @param {SCarg} args.last 第二个阴影
     * @returns {string}
     */
    shadows(args) {
      return `${args.first},${args.last}`;
    }
    /**
     * 设置字体自适应
     * @param {object} args
     * @param {SCarg} args.type
     */
    fontadaptive(args) {
      if (this.canvas() === null) {
        return;
      }
      if (args.type === "true") {
        if (!this.adaptive) {
          const search = document.getElementsByClassName("WitCatInput");
          const config = {
            attributes: true,
            childList: true,
            subtree: true,
            attributeFilter: ["style"]
          };
          const callback = () => {
            if (this.canvas() === null) {
              return;
            }
            Array.prototype.map.call(search, (item) => {
              const searchId = this._getWitCatID(item);
              const fontsize = this.inputFontSize[searchId];
              if (fontsize) {
                item.style.fontSize = `${parseFloat(this.canvas().offsetWidth) / 360 * fontsize}px`;
              }
            });
          };
          this.observer = new MutationObserver(callback);
          this.observer.observe(this.canvas(), config);
          this.adaptive = true;
        }
      } else if (this.adaptive) {
        if (this.observer !== null) {
          this.observer.disconnect();
        }
        this.adaptive = false;
      }
    }
    color(args) {
      return `linear-gradient(${args.deg}deg, ${args.color}, ${args.colors});`;
    }
    /**
     * 添加键盘鼠标事件
     */
    _addevent() {
      if (this.canvas() === null || this.inputParent() === null) {
        return;
      }
      document.addEventListener("keydown", (event) => {
        this.keypresslist[event.code] = true;
        this.lastKey = event.code;
        if ((event.target instanceof HTMLTextAreaElement || event.target instanceof HTMLInputElement) && event.target.id.startsWith("WitCatInput")) {
          if (this.InputListen.find((e) => e.id === event.target.id.split("WitCatInput")[1]).input) {
            if (this.keypresss(
              this.keypresslist,
              this.InputListen.find((e) => e.id === event.target.id.split("WitCatInput")[1]).more.split(",")
            )) {
              if (event.target instanceof HTMLTextAreaElement) {
                let start = event.target.selectionStart;
                let end = event.target.selectionEnd;
                var newDope = event.target.value.substring(0, start) + "\n" + event.target.value.substring(end, event.target.value.length);
                event.target.value = newDope;
                event.target.selectionStart = start + 1;
                event.target.selectionEnd = start + 1;
              }
            }
            if (this.keypresss(
              this.keypresslist,
              this.InputListen.find((e) => e.id === event.target.id.split("WitCatInput")[1]).enter.split(",")
            )) {
              clearTimeout(this.InputEnter);
              this.InputEnter = setTimeout(() => {
                this.InputEnter = false;
              }, 300);
            }
          }
        }
      });
      document.addEventListener("keyup", (event) => {
        delete this.keypresslist[event.code];
      });
      this.canvas().addEventListener(
        "wheel",
        (e) => {
          clearTimeout(this.timer);
          this.MouseWheel = e.deltaY * -3;
          this.timer = setTimeout(() => {
            this.MouseWheel = 0;
          }, 30);
        },
        { capture: true }
      );
    }
    /**
     * 获取指定元素的 WitCatInput ID
     * @param {Element} element 元素
     * @returns {string} 元素 ID 去掉 WitCatInput 后的部分，如果没有，返回 ""
     */
    _getWitCatID(element) {
      const match = /^WitCatInput(.*)$/.exec(element.id);
      if (match === null || match[1] === void 0) {
        console.warn("Input.js: \u65E0\u6CD5\u83B7\u53D6 WitCatInput ID: ", element);
        return "";
      }
      return match[1];
    }
    /**
     * 获取指定 WitCatInput ID 的元素
     * @param {string} witcatID 元素
     * @returns {HTMLInputElement | HTMLTextAreaElement | null} 获取的元素，或者 null
     */
    _findWitCatInput(witcatID) {
      const search = document.getElementById(`WitCatInput${witcatID}`);
      if (search === null) {
        console.warn("Input.js: \u627E\u4E0D\u5230 ID", witcatID);
        return null;
      }
      if (search instanceof HTMLInputElement || search instanceof HTMLTextAreaElement) {
        return search;
      }
      console.warn("Input.js: \u5143\u7D20\u4E0D\u662F <input> \u6216\u8005 <textarea>");
      return null;
    }
  };
  function string_colorHex(color) {
    const reg = /^(rgb|RGB)/;
    if (reg.test(color)) {
      let strHex = "#";
      const colorArr = color.replace(/(?:\(|\)|rgb|RGB)*/g, "").split(",");
      for (let i = 0; i < colorArr.length; i++) {
        let hex = Number(colorArr[i]).toString(16);
        if (hex === "0") {
          hex += hex;
        }
        strHex += hex;
      }
      return strHex;
    }
    return String(color);
  }
  window.tempExt = {
    Extension: WitCatInput,
    info: {
      name: "WitCatInput.name",
      description: "WitCatInput.descp",
      extensionId: witcat_input_extensionId,
      iconURL: witcat_input_picture,
      insetIconURL: witcat_input_icon,
      featured: true,
      disabled: false,
      collaborator: "\u767D\u732B @ CCW"
    },
    l10n: {
      "zh-cn": {
        "WitCatInput.name": "\u767D\u732B\u7684\u8F93\u5165\u6846 V2.8",
        "WitCatInput.descp": "\u5168\u65B0\u7684\u8F93\u5165\u6846\uFF01"
      },
      en: {
        "WitCatInput.name": "WitCat\u2018s Input V2.8",
        "WitCatInput.descp": "what a nice input!"
      }
    }
  };
})();
