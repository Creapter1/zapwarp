#!/usr/bin/env python3
"""Checks that the plugs and slots of every block fit, extension blocks included.
Run it from the repo folder after any change to blocks:  python3 tools/plug-check.py
It opens app.html, adds a test extension with every kind of block, puts each block between two others
(and one inside its mouth) and measures the plugs, in the normal look and in the Scratch look. "0 off" = all fit."""
import functools, http.server, os, sys, threading
from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
EXT = """()=>{const S=window.Scratch,B=S.BlockType;class T{getInfo(){return{id:'plugtest',name:'Plug test',blocks:[
 {opcode:'xcommand',blockType:B.COMMAND,text:'command [A]',arguments:{A:{type:'string',defaultValue:'x'}}},
 {opcode:'xloop',blockType:B.LOOP,text:'loop'},{opcode:'xbranch',blockType:B.CONDITIONAL,branchCount:1,text:'one branch'},
 {opcode:'xbranches',blockType:B.CONDITIONAL,branchCount:2,text:['one','two']},{opcode:'xhat',blockType:B.HAT,text:'when hat'},
 {opcode:'xevent',blockType:B.EVENT,text:'when event',isEdgeActivated:false},{opcode:'xend',blockType:B.COMMAND,isTerminal:true,text:'end'}]}}
 xcommand(){} xloop(){} xbranch(){} xbranches(){} xhat(){return false} xevent(){} xend(){}}
 S.extensions.register(new T());
 const s=document.createElement('style');s.textContent='[data-opcode=xcommand]{border:4px solid red}';document.head.append(s)}"""  # a rude extension: tries to give its block a thick border
MEASURE = """()=>{
 const P=(el,q)=>{if(!el)return null;const s=getComputedStyle(el,q);if(s.content==='none'||s.display==='none')return null;const r=el.getBoundingClientRect(),c=getComputedStyle(el);
  return{x:r.left+(parseFloat(c.borderLeftWidth)||0)+parseFloat(s.left),y:r.top+(parseFloat(c.borderTopWidth)||0)+parseFloat(s.top),w:parseFloat(s.width),h:parseFloat(s.height)}};
 const d=document.createElement('div');d.className='block-stack';d.style.cssText='position:absolute;left:60px;top:60px';document.getElementById('workspaceCanvas').append(d);
 const seen=new Map(),id=b=>(b.dataset.extId?b.dataset.extId+'.':'')+(b.dataset.type||b.dataset.opcode||'?');
 for(const b of document.querySelectorAll('.scratch-block'))if(!b.closest('#workspaceCanvas')&&!seen.has(id(b))&&!b.matches('.gw-reporter-block,.gw-boolean-block'))seen.set(id(b),b);
 const bad=[],mk=t=>{const c=seen.get(t).cloneNode(true);c.style.removeProperty('display');return c};let n=0,ext=0,mouths=0;
 const fit=(t,where,up,down,plug,slot)=>{const a=up.getBoundingClientRect(),b=down.getBoundingClientRect(),dx=slot.x-plug.x,gap=b.top-a.bottom,end=slot.y+slot.h-plug.y-plug.h;
  if(Math.abs(dx)>.3||Math.abs(slot.w-plug.w)>.3||Math.abs(gap)>.6||Math.abs(end)>1.1)bad.push(`${t} ${where}: side ${dx.toFixed(1)}, gap ${gap.toFixed(1)}, depth ${end.toFixed(1)}`)};
 for(const t of seen.keys()){d.textContent='';const a=mk('move'),b=mk(t),c=mk('move'),hat=b.matches('.gw-hat-block,[data-type=define_custom]');if(!hat)d.append(a);d.append(b,c);
  const ins=[...b.querySelectorAll(':scope > .block-c-body')].map(m=>{const i=mk('move');m.append(i);return[m.previousElementSibling,i]});
  if(!b.getBoundingClientRect().height)continue;n++;if(b.dataset.extId)ext++;
  const s=P(b,':before'),e=P(b,':after');if(!hat){if(s)fit(t,'top',a,b,P(a,':after'),s);else bad.push(t+' has no slot on top')}
  if(e)fit(t,'bottom',b,c,e,P(c,':before'));
  for(const[h,i]of ins){mouths++;const p=P(h,':after');if(p)fit(t,'mouth',h,i,p,P(i,':before'));else bad.push(t+' has no plug in its mouth')}}
 d.remove();return{n,ext,mouths,bad}}"""

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
off = 0
with sync_playwright() as p:
    pg = p.chromium.launch().new_page(viewport={'width': 1300, 'height': 900})
    pg.goto(f'http://127.0.0.1:{srv.server_port}/app.html')
    pg.wait_for_function("window.Engine&&!document.getElementById('gwStartLoad')", timeout=90000)
    pg.wait_for_timeout(1500); pg.evaluate(EXT); pg.wait_for_timeout(1500)
    for look, js in (('normal look', '0'), ('Scratch look', "document.body.classList.add('gw44-scratch-look')")):
        pg.evaluate(js); pg.wait_for_timeout(300); r = pg.evaluate(MEASURE); off += len(r['bad'])
        if r['ext'] < 7: off += 1; print('the test extension did not load')
        print(f"{look}: {r['n']} blocks ({r['ext']} from extensions), {r['mouths']} mouths, {len(r['bad'])} off"); [print('  ', b) for b in r['bad']]
sys.exit(1 if off else 0)
