/* Extra features for the browser desktop. These are local simulations, not host OS controls. */
(() => {
"use strict";
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const toast=m=>{const t=$("#toast");if(t){t.textContent=m;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}};

window.ExtraViews={
 gamehub:()=>'<div class="simple-app game-hub"><div class="game-hub-head"><div><h2>Game Hub</h2><p>Small games that run locally inside this desktop.</p></div><span class="game-hub-tag">OFFLINE</span></div><div class="game-picker"><button data-game="ttt" class="selected">⭕ Tic-Tac-Toe</button><button data-game="memory">🧠 Memory Match</button><button data-game="reaction">⚡ Reaction Test</button></div><div id="gameStage" class="game-stage"></div><p class="game-note">Lightweight browser games — not Windows or Steam games.</p></div>',
 devicemgr:()=>'<div class="simple-app"><h2>Device Manager</h2><p>This reports information the browser makes available. It cannot inspect or change the iPad, Mac, or host operating system hardware.</p><div class="device-grid"><article><b>🖥️ Display</b><span id="deviceDisplay">Reading…</span></article><article><b>🌐 Browser</b><span id="deviceBrowser">Reading…</span></article><article><b>⚙️ Platform</b><span id="devicePlatform">Reading…</span></article><article><b>🧠 Memory API</b><span id="deviceMemory">Checking…</span></article><article><b>🎮 Graphics</b><strong id="deviceGraphics">Checking…</strong></article><article><b>🔊 Audio</b><strong id="deviceAudio">Checking…</strong></article></div><button class="app-button" id="deviceRefresh">Refresh information</button></div>',
 resmon:()=>'<div class="simple-app"><h2>Resource Monitor</h2><p>Live measurements available to this browser session. These are not full device diagnostics.</p><div class="resource-grid"><article><span>Open app windows</span><b id="resWindows">—</b></article><article><span>Viewport</span><b id="resViewport">—</b></article><article><span>Browser storage used by this site</span><b id="resStorage">—</b></article><article><span>JS heap (if exposed)</span><b id="resHeap">—</b></article></div><div class="resource-bar"><span id="resBar"></span></div><small id="resUpdated">Waiting for first sample…</small></div>'
};

function gameHub(w){
 const host=$("#gameStage",w);let game="ttt",board=[],turn="X",cards=[],open=[],pairs=[],locked=false,reactionTimer=null,reactionStart=0,reactionReady=false;
 const wins=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
 const choose=name=>{if(reactionTimer){clearTimeout(reactionTimer);reactionTimer=null}reactionReady=false;game=name;qa("[data-game]",w).forEach(b=>b.classList.toggle("selected",b.dataset.game===game));if(game==="ttt")drawTtt();if(game==="memory")drawMemory();if(game==="reaction")drawReaction()};
 const qa=(s,r)=>Array.from((r||w).querySelectorAll(s));
 function drawTtt(){
  if(!board.length)board=Array(9).fill("");
  let result="";for(const line of wins){const [a,b,c]=line;if(board[a]&&board[a]===board[b]&&board[a]===board[c])result=board[a]}
  if(!result&&board.every(Boolean))result="Draw";
  host.innerHTML='<div class="game-title-row"><h3>Tic-Tac-Toe</h3><span>'+(result?(result==="Draw"?"Draw game":result+" wins"):"Turn: "+turn)+'</span></div><div class="ttt-grid">'+board.map((v,i)=>'<button data-cell="'+i+'" '+(v||result?"disabled":"")+'>'+v+'</button>').join("")+'</div><button class="app-button" id="gameReset">New round</button>';
  qa("[data-cell]",host).forEach(b=>b.onclick=()=>{const i=Number(b.dataset.cell);if(board[i]||result)return;board[i]=turn;turn=turn==="X"?"O":"X";drawTtt()});
  $("#gameReset",host).onclick=()=>{board=Array(9).fill("");turn="X";drawTtt()};
 }
 function drawMemory(){
  if(!cards.length)cards=["🚗","🌙","🎮","🌈","⚽","⭐","🎧","🍀","🚗","🌙","🎮","🌈","⚽","⭐","🎧","🍀"].sort(()=>Math.random()-.5);
  host.innerHTML='<div class="game-title-row"><h3>Memory Match</h3><span>'+pairs.length/2+' / 8 pairs</span></div><div class="memory-grid">'+cards.map((v,i)=>'<button data-card="'+i+'" '+(pairs.includes(i)||open.includes(i)?"disabled":"")+'>'+(pairs.includes(i)||open.includes(i)?v:"?")+'</button>').join("")+'</div><button class="app-button" id="memoryReset">Shuffle cards</button>';
  qa("[data-card]",host).forEach(b=>b.onclick=()=>{if(locked)return;open.push(Number(b.dataset.card));if(open.length===2){locked=true;const pair=open.slice();setTimeout(()=>{if(cards[pair[0]]===cards[pair[1]])pairs.push(pair[0],pair[1]);open=[];locked=false;drawMemory()},650)}drawMemory()});
  $("#memoryReset",host).onclick=()=>{cards=[];open=[];pairs=[];locked=false;drawMemory()};
 }
 function drawReaction(){
  host.innerHTML='<div class="game-title-row"><h3>Reaction Test</h3><span id="reactionResult">Tap start when ready.</span></div><button class="reaction-pad" id="reactionPad">Start test</button><p class="game-note">Wait until the pad turns green, then tap it as quickly as you can.</p>';
  const pad=$("#reactionPad",host),label=$("#reactionResult",host);
  pad.onclick=()=>{
   if(!reactionReady){
    if(reactionTimer){clearTimeout(reactionTimer);reactionTimer=null;pad.classList.remove("waiting");pad.textContent="Try again";label.textContent="Too soon — wait for green.";return}
    pad.classList.remove("ready");pad.classList.add("waiting");pad.textContent="Wait…";label.textContent="Get ready";
    reactionTimer=setTimeout(()=>{reactionTimer=null;reactionReady=true;reactionStart=performance.now();pad.classList.remove("waiting");pad.classList.add("ready");pad.textContent="TAP NOW"},900+Math.random()*2200);
   }else{reactionReady=false;const ms=Math.round(performance.now()-reactionStart);pad.classList.remove("ready");pad.textContent="Play again";label.textContent="Your time: "+ms+" ms"}
  };
 }
 qa("[data-game]",w).forEach(b=>b.addEventListener("click",()=>choose(b.dataset.game)));
 choose("ttt");
 w.addEventListener("DOMNodeRemoved",()=>{if(reactionTimer)clearTimeout(reactionTimer)},{once:true});
}

function deviceManager(w){
 const refresh=()=>{
  $("#deviceDisplay",w).textContent=screen.width+" × "+screen.height+" · "+(devicePixelRatio||1)+"×";
  $("#deviceBrowser",w).textContent=navigator.userAgent;
  $("#devicePlatform",w).textContent=navigator.platform||"Not reported";
  $("#deviceMemory",w).textContent=navigator.deviceMemory?navigator.deviceMemory+" GB reported":"Not exposed by this browser";
  let gl=null;try{const c=document.createElement("canvas");gl=c.getContext("webgl")||c.getContext("experimental-webgl")}catch{}
  $("#deviceGraphics",w).textContent=gl?"WebGL available":"WebGL unavailable";
  $("#deviceAudio",w).textContent=(typeof AudioContext!=="undefined"||typeof webkitAudioContext!=="undefined")?"Web Audio available":"Web Audio unavailable";
 };
 $("#deviceRefresh",w).onclick=refresh;refresh();
}

function resourceMonitor(w){
 const sample=()=>{
  let used=0;try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i)||"";if(k.startsWith("w11:"))used+=(k.length+String(localStorage.getItem(k)||"").length)*2}}catch{}
  const mem=performance.memory;
  $("#resWindows",w).textContent=String(document.querySelectorAll(".win").length);
  $("#resViewport",w).textContent=innerWidth+" × "+innerHeight;
  $("#resStorage",w).textContent=used<1024?used+" B":(used/1024).toFixed(1)+" KB";
  $("#resHeap",w).textContent=mem?(mem.usedJSHeapSize/1048576).toFixed(1)+" MB":"Not exposed";
  $("#resBar",w).style.width=Math.min(100,used/5242880*100)+"%";
  $("#resUpdated",w).textContent="Updated "+new Date().toLocaleTimeString();
 };
 sample();w._extraTimer=setInterval(sample,2500);
}

function explorerExtras(w){
 const toolbar=$(".toolbar",w);if(!toolbar)return;
 const extras=document.createElement("div");extras.className="explorer-extra-toolbar";
 extras.innerHTML='<button type="button" id="extraNewText">＋ Text file</button><button type="button" id="extraRename">Rename selected</button><button type="button" id="extraDelete">Move to Recycle Bin</button><label>⇧ Upload files<input id="extraUpload" type="file" multiple></label>';
 toolbar.insertAdjacentElement("afterend",extras);
 let selected=-1;
 const path=()=>$("#pathLabel",w)?.textContent||"Home";
 const readFs=()=>{const fallback={Home:[{name:"Desktop",type:"folder"},{name:"Documents",type:"folder"},{name:"Downloads",type:"folder"},{name:"Pictures",type:"folder"},{name:"Welcome.txt",type:"file",text:"Welcome to your simulated desktop!"}],Desktop:[],Documents:[],Downloads:[],Pictures:[],Music:[],Videos:[],"This PC":[{name:"Local Disk (C:)",type:"drive"}],"Recycle Bin":[]};try{return JSON.parse(localStorage.getItem("w11:files")||JSON.stringify(fallback))}catch{return fallback}};
 const writeFs=fs=>{try{localStorage.setItem("w11:files",JSON.stringify(fs));return true}catch{toast("Browser storage is full; the file was not saved.");return false}};
 const draw=()=>{
  const fs=readFs(),items=fs[path()]||[];
  $("#fileGrid",w).innerHTML=items.map((f,i)=>'<button class="file-item" data-file-index="'+i+'"><span>'+(f.type==="folder"?"📁":f.type==="drive"?"💽":"📄")+'</span><span>'+esc(f.name)+'</span></button>').join("")||'<p class="empty-files">This folder is empty.</p>';
  selected=-1;
 };
 w.addEventListener("click",e=>{
  const item=e.target.closest(".file-item");if(item){selected=Number(item.dataset.fileIndex);return}
  if(e.target.closest("[data-path]")){selected=-1;setTimeout(draw,0)}
 });
 $("#extraNewText",extras).onclick=()=>{
  const name=prompt("Name the new text file:","New document.txt");if(!name||!name.trim())return;
  const fs=readFs(),items=fs[path()]||[];if(items.some(x=>x.name.toLowerCase()===name.trim().toLowerCase()))return toast("That name already exists.");
  items.push({name:name.trim(),type:"file",text:""});fs[path()]=items;if(writeFs(fs))draw();
 };
 $("#extraRename",extras).onclick=()=>{
  const fs=readFs(),items=fs[path()]||[],item=items[selected];if(!item)return toast("Select an item first.");
  const name=prompt("Rename item:",item.name);if(!name||!name.trim())return;
  if(items.some((x,i)=>i!==selected&&x.name.toLowerCase()===name.trim().toLowerCase()))return toast("That name already exists.");
  item.name=name.trim();if(writeFs(fs))draw();
 };
 $("#extraDelete",extras).onclick=()=>{
  const fs=readFs(),items=fs[path()]||[],item=items[selected];if(!item)return toast("Select an item first.");
  if(!confirm("Move "+item.name+" to Recycle Bin?"))return;
  fs["Recycle Bin"]=fs["Recycle Bin"]||[];fs["Recycle Bin"].push(item);items.splice(selected,1);fs[path()]=items;if(writeFs(fs))draw();
 };
 $("#extraUpload",extras).onchange=async e=>{
  const files=Array.from(e.target.files||[]);if(!files.length)return;
  const fs=readFs(),items=fs[path()]||[];
  for(const file of files){
   if(file.size>450000){toast(file.name+" is over the 450 KB limit.");continue}
   try{const text=await file.text();items.push({name:file.name,type:"file",text:text,uploaded:true})}catch{toast("Could not read "+file.name)}
  }
  fs[path()]=items;if(writeFs(fs))draw();e.target.value="";
 };
}

window.ExtraApps={
 gamehub:gameHub,
 devicemgr:deviceManager,
 resmon:resourceMonitor,
 explorer:explorerExtras
};
})();