const q=(s,r=document)=>r.querySelector(s), qa=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get(k,d=""){try{return localStorage.getItem("w11:"+k)??d}catch{return d}},set(k,v){try{localStorage.setItem("w11:"+k,v)}catch{notify("Browser storage is full or unavailable.")}}};
const apps=[
["explorer","File Explorer","📁"],["browser","Browser","🌐"],["x64vm","x86-64 VM","🖥️"],["notepad","Notepad","📝"],["calculator","Calculator","🧮"],["settings","Settings","⚙️"],["controlpanel","Control Panel","🛠️"],["terminal","Terminal","⌨️"],["paint","Paint","🎨"],["photos","Photos","🖼️"],["taskmgr","Task Manager","📊"],["calendar","Calendar","📅"],["clock","Clock","⏰"],["store","Microsoft Store","🛍️"],["media","Media Player","🎵"],["widgets","Widgets","▤"],["gamehub","Game Hub","🎮"],["devicemgr","Device Manager","🧩"],["resmon","Resource Monitor","📈"],["about","About","ⓘ"],["macdesk","Mac Emulator","🍎"]
].map(([id,name,icon])=>({id,name,icon}));
let z=30,toastTimer,activeNote="Welcome.txt",calcValue="0",calcPrev=null,calcOp=null,calcFresh=false;
const appBy=id=>apps.find(a=>a.id===id);
function notify(msg){const el=q("#toast");if(!el)return;el.textContent=msg;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2300)}
function escapeHTML(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function panel(id){["startMenu","searchPanel","quickPanel","calendarPanel"].forEach(x=>q("#"+x)?.classList.toggle("hidden",x!==id))}
function alignStartMenu(){
 const menu=q("#startMenu"),button=q("#startBtn");
 if(!menu||!button||menu.classList.contains("hidden"))return;
 if(window.innerWidth<=620){menu.style.left="";menu.style.right="";menu.style.transform="";return}
 const r=button.getBoundingClientRect();
 const width=menu.getBoundingClientRect().width||Math.min(620,window.innerWidth-24);
 const half=width/2;
 const center=Math.max(half+12,Math.min(window.innerWidth-half-12,r.left+r.width/2));
 menu.style.left=center+"px";menu.style.right="auto";menu.style.transform="translateX(-50%)";
}
function focus(w){qa(".win").forEach(x=>x.style.zIndex=++z);w.style.zIndex=++z;renderTasks()}
function openApp(id){panel(null);let w=q('.win[data-app="'+id+'"]');if(w){w.classList.remove("minimized");w.classList.remove("win-closing");w.classList.add("win-opening");setTimeout(()=>w.classList.remove("win-opening"),240);focus(w);return}
 const a=appBy(id);if(!a)return;w=document.createElement("section");w.className="win";w.dataset.app=id;w.style.zIndex=++z;w.innerHTML='<header class="titlebar"><div class="win-title"><span>'+a.icon+'</span><span>'+a.name+'</span></div><div class="win-controls"><button data-act="min" title="Minimize">—</button><button data-act="max" title="Maximize">□</button><button data-act="close" title="Close">×</button></div></header><div class="win-body '+(["notepad","paint","media"].includes(id)?"no-pad":"")+'">'+view(id)+'</div>';
 q("#windowLayer").append(w);w.classList.add("win-opening");setTimeout(()=>w.classList.remove("win-opening"),240);wire(w,id);drag(w);focus(w);renderTasks();
}
function view(id){
 if(id==="x64vm")return '<div class="vm-shell"><div class="vm-banner"><div class="vm-banner-top"><div><b>Real x86-64 virtual machine</b><span id="vmStatus">Preparing Alpine Linux 3.19 · 64-bit guest profile</span></div><span class="vm-live-tag">X86-64</span></div><p>Booting a real 64-bit guest using the v86_64 emulator. The first test is Alpine Linux, a small guest designed for a low-memory virtual machine.</p><div class="vm-actions"><button type="button" id="vmBootAlpine">↻ Boot / restart Alpine</button><button type="button" id="vmFullscreen">⛶ Fullscreen guest</button><span class="vm-touch-hint">iPad: tap inside the Linux screen to focus it. Use the iPad keyboard when the guest shows a text prompt.</span></div></div><iframe class="vm-engine-frame" title="v86_64 x86-64 virtual machine running Alpine Linux" loading="eager" fetchpriority="high" src="https://portlandhodl.github.io/v86_64/?profile=alpine-virt" allow="fullscreen; gamepad; clipboard-read; clipboard-write" referrerpolicy="no-referrer"></iframe><section class="vm-compat"><h3>Windows 11 hardware readiness</h3><p class="vm-compat-intro">This is a real compatibility checklist, not a claim that Windows 11 already works.</p><div class="vm-spec"><span>64-bit x86 CPU</span><b class="vm-yes">Present · x86-64 baseline</b></div><div class="vm-spec"><span>Firmware</span><b class="vm-no">SeaBIOS · UEFI not provided</b></div><div class="vm-spec"><span>TPM 2.0 / Secure Boot</span><b class="vm-no">Not implemented in this engine</b></div><div class="vm-spec"><span>Memory</span><b class="vm-no">4 GiB emulator ceiling · Windows target needs more practical headroom</b></div><div class="vm-spec"><span>Graphics</span><b class="vm-no">2D emulation · no 3D acceleration</b></div><p class="vm-footnote">The current engine is a useful 64-bit Linux test bed, not yet a Windows 11-compatible virtual PC. We need a different or extended machine platform for UEFI, TPM 2.0, Secure Boot and higher memory.</p></section></div>';
 if(id==="explorer")return '<div class="toolbar"><button data-path="Home">⌂ Home</button><button data-path="Desktop">Desktop</button><button data-path="Documents">Documents</button><button data-path="Downloads">Downloads</button><button id="newFolder">＋ New folder</button><span class="path-label" id="pathLabel">Home</span></div><div class="explorer-layout"><aside class="sidebar">'+["Home","Desktop","Documents","Downloads","Pictures","Music","Videos","This PC","Recycle Bin"].map((x,i)=>'<div class="side-item '+(!i?"selected":"")+'" data-path="'+x+'">'+["⌂","▣","▤","↓","▧","♫","▶","💻","🗑"][i]+'　'+x+'</div>').join("")+'</aside><div class="file-area"><div class="file-grid" id="fileGrid"></div></div></div>';
 if(id==="notepad")return '<div class="toolbar"><button id="noteNew">＋ New</button><button id="noteSave">💾 Save</button><button id="noteDownload">⇩ Download</button><span id="noteStatus" class="path-label">Saved in this browser</span></div><textarea id="noteArea" class="notepad" spellcheck="false"></textarea>';
 if(id==="calculator")return '<div class="calc"><div id="calcExpr" class="calc-expression"></div><div id="calcDisplay" class="calc-display">0</div><div class="calc-grid">'+["%","CE","C","⌫","1/x","x²","√","÷","7","8","9","×","4","5","6","−","1","2","3","+","±","0",".","="].map(k=>'<button data-key="'+k+'" class="'+(k==="="?"equals":"")+'">'+k+'</button>').join("")+'</div></div>';
 if(id==="settings")return '<div class="settings-layout"><aside class="settings-nav">'+["System","Personalization","Apps","Accounts","Time & language","Accessibility","Privacy & security","Windows Update","About"].map(x=>'<button data-setting="'+x+'">'+x+'</button>').join("")+'</aside><div class="settings-content" id="settingsContent"></div></div>';
 if(id==="browser")return '<div class="toolbar browser-toolbar"><button id="browserHome" title="Home">⌂</button><button id="browserBack" title="Back">←</button><button id="browserForward" title="Forward">→</button><button id="browserRefresh" title="Refresh">⟳</button><form id="browserForm"><input id="browserUrl" type="text" inputmode="text" enterkeyhint="go" autocapitalize="off" autocorrect="off" spellcheck="false" autocomplete="url" placeholder="Search or enter website address"><button>Go</button></form><button id="browserDownload" title="Open current file address for download">↓</button><button id="browserExternal" title="Open outside the emulator">↗</button></div><div id="browserView" class="browser-view"><div class="browser-start"><div style="font-size:48px">🌐</div><h1>Welcome to Browser</h1><form id="browserHomeForm"><input id="homeQuery" type="text" inputmode="text" enterkeyhint="go" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Search the web or enter an address"></form><p>Search Wikipedia here, or enter a website address. Some sites do not allow embedding.</p></div></div>';
 if(["gamehub","devicemgr","resmon","controlpanel"].includes(id))return window.ExtraViews?.[id]?.()||"<div class=\"simple-app\">Feature pack loading…</div>";
 if(id==="terminal")return '<div class="terminal"><div>Windows Terminal <span>Simulator shell — not a real system terminal</span></div><div id="termOut">Type <b>help</b> to see available commands.<br></div><form id="termForm"><label>PS C:\\Users\\User&gt;</label><input id="termInput" autocomplete="off" spellcheck="false"></form></div>';
 if(id==="paint")return '<div class="toolbar"><label>Color <input id="paintColor" type="color" value="#2563eb"></label><label>Brush <input id="paintSize" type="range" min="1" max="36" value="5"></label><button id="paintClear">Clear</button><button id="paintDownload">Download PNG</button></div><div class="paint-wrap"><canvas id="paintCanvas" width="1000" height="650"></canvas></div>';
 if(id==="photos")return '<div class="simple-app"><div class="app-hero">🖼️</div><h2>Photos</h2><p>Choose an image file to preview it in this window.</p><input type="file" id="photoFile" accept="image/*"><div id="photoPreview"></div></div>';
 if(id==="taskmgr")return '<div class="simple-app"><h2>Task Manager</h2><p>Apps currently open in this simulator.</p><div id="processList"></div><button class="app-button" id="refreshProcesses">Refresh</button></div>';
 if(id==="calendar")return '<div class="simple-app"><h2 id="calMonth"></h2><div class="calendar-large" id="calLarge"></div><p>Calendar dates are based on your device clock.</p>';
 if(id==="clock")return '<div class="simple-app clock-app"><div id="bigClock"></div><p id="clockDate"></p><h3>Stopwatch</h3><div id="stopwatch">00:00.0</div><button class="app-button" id="swStart">Start</button> <button class="app-button" id="swReset">Reset</button></div>';
 if(id==="store")return window.ExtraViews?.store?.()||'<div class="simple-app"><h2>Microsoft Store</h2><p>Store interface loading…</p></div>';
 if(id==="macdesk")return window.ExtraViews?.macdesk?.()||'<div class="simple-app"><h2>Mac Emulator</h2><p>Mac environment loading…</p></div>';
 if(id==="media")return '<div class="simple-app"><div class="app-hero">🎵</div><h2>Media Player</h2><p>Select an audio file from your device to play it locally.</p><input type="file" id="audioFile" accept="audio/*"><audio id="audioPlayer" controls></audio></div>';
 if(id==="widgets")return '<div class="simple-app"><h2>Widgets</h2><div class="widget-cards"><article>📅<b>Today</b><span id="widgetDate"></span></article><article>🕒<b>Local time</b><span id="widgetTime"></span></article><article>💡<b>Tip</b><span>Right-click the desktop for shortcuts.</span></article></div></div>';
 return '<div class="simple-app"><div class="app-hero">⊞</div><h2>Windows 11 Shell + x86-64 VM</h2><p>The desktop shell and its built-in apps are simulations.</p><p>Open the x86-64 VM app to use a real browser-hosted virtual PC powered by the v86_64 project. Its currently documented guests include 64-bit Linux and legacy PC operating systems; Windows 11 is not supported yet.</p><p>The VM engine is hosted by its upstream project and runs separately from this desktop shell.</p><p>Experimental VM workspace · December 2026</p>';
}
function wire(w,id){
 w.addEventListener("pointerdown",()=>focus(w));
 qa("[data-act]",w).forEach(b=>b.onclick=()=>{if(b.dataset.act==="close"){w.classList.remove("win-opening");w.classList.add("win-closing");setTimeout(()=>{w.remove();renderTasks()},180)}if(b.dataset.act==="min"){w.classList.add("win-minimizing");setTimeout(()=>{w.classList.remove("win-minimizing");w.classList.add("minimized");renderTasks()},160)}if(b.dataset.act==="max")w.classList.toggle("maximized")});
 if(id==="x64vm")setupX64VM(w);
 if(id==="explorer")setupExplorer(w);
 if(id==="notepad")setupNote(w);
 if(id==="calculator")setupCalc(w);
 if(id==="settings")setupSettings(w);
 if(id==="browser")setupBrowser(w);
 if(id==="terminal")setupTerminal(w);
 if(id==="paint")setupPaint(w);
 if(id==="photos")q("#photoFile",w).onchange=e=>{const f=e.target.files[0];if(!f)return;const u=URL.createObjectURL(f);q("#photoPreview",w).innerHTML='<img class="photo-preview" alt="Selected image preview" src="'+u+'">';};
 if(id==="media")q("#audioFile",w).onchange=e=>{const f=e.target.files[0];if(f)q("#audioPlayer",w).src=URL.createObjectURL(f)};
 if(id==="taskmgr"){const render=()=>{q("#processList",w).innerHTML=qa(".win").map(x=>'<div class="process-row"><span>'+escapeHTML(appBy(x.dataset.app)?.icon||"▣")+' '+escapeHTML(appBy(x.dataset.app)?.name||"App")+'</span><button data-end="'+x.dataset.app+'">End task</button></div>').join("")};q("#refreshProcesses",w).onclick=render;q("#processList",w).addEventListener("click",e=>{const b=e.target.closest("[data-end]");if(b){q('.win[data-app="'+b.dataset.end+'"]')?.remove();render();renderTasks()}});render()}
 if(id==="calendar")renderBigCalendar(w);
 if(id==="clock")setupClock(w);
 if(["gamehub","devicemgr","resmon","explorer","store","macdesk","controlpanel"].includes(id))window.ExtraApps?.[id]?.(w);
 if(id==="widgets"){const update=()=>{q("#widgetDate",w).textContent=new Date().toLocaleDateString();q("#widgetTime",w).textContent=new Date().toLocaleTimeString()};update();w._timer=setInterval(update,1000)}
}
function drag(w){const bar=q(".titlebar",w);let on=false,sx=0,sy=0,l=0,t=0;bar.addEventListener("pointerdown",e=>{if(e.target.closest(".win-controls")||w.classList.contains("maximized"))return;on=true;focus(w);const r=w.getBoundingClientRect();sx=e.clientX;sy=e.clientY;l=r.left;t=r.top;bar.setPointerCapture(e.pointerId)});bar.addEventListener("pointermove",e=>{if(!on)return;w.style.left=Math.max(0,Math.min(innerWidth-150,l+e.clientX-sx))+"px";w.style.top=Math.max(0,Math.min(innerHeight-100,t+e.clientY-sy))+"px";w.style.transform="none"});bar.addEventListener("pointerup",e=>{if(!on)return;on=false;const edge=24;if(e.clientY<=edge){w.classList.remove("maximized");w.style.left="8px";w.style.top="8px";w.style.width="calc(100% - 16px)";w.style.height="calc(100% - 70px)"}else if(e.clientX<=edge){w.classList.remove("maximized");w.style.left="8px";w.style.top="8px";w.style.width="calc(50% - 12px)";w.style.height="calc(100% - 70px)";w.style.transform="none"}else if(e.clientX>=innerWidth-edge){w.classList.remove("maximized");w.style.left="calc(50% + 4px)";w.style.top="8px";w.style.width="calc(50% - 12px)";w.style.height="calc(100% - 70px)";w.style.transform="none"}});bar.addEventListener("pointercancel",()=>on=false);bar.addEventListener("dblclick",()=>w.classList.toggle("maximized"))}
function renderTasks(){const host=q("#taskRunning");if(!host)return;host.innerHTML="";qa(".win").forEach(w=>{const b=document.createElement("button");b.textContent=(appBy(w.dataset.app)?.icon||"▣")+" "+(appBy(w.dataset.app)?.name||"App");b.className=w.classList.contains("minimized")?"":"active";b.onclick=()=>{w.classList.remove("minimized");focus(w)};host.append(b)})}
const virtualFiles=()=>{try{return JSON.parse(store.get("files",JSON.stringify({Home:[{name:"Desktop",type:"folder"},{name:"Documents",type:"folder"},{name:"Downloads",type:"folder"},{name:"Pictures",type:"folder"},{name:"Welcome.txt",type:"file",text:"Welcome to your simulated desktop!"}],Desktop:[],Documents:[],Downloads:[],Pictures:[],Music:[],Videos:[],"This PC":[{name:"Local Disk (C:)",type:"drive"}],"Recycle Bin":[]})))}catch{return {Home:[],Desktop:[],Documents:[]}}};
function saveFiles(fs){store.set("files",JSON.stringify(fs))}
function setupX64VM(w){
 const frame=q(".vm-engine-frame",w),status=q("#vmStatus",w),boot=q("#vmBootAlpine",w);
 boot.onclick=()=>{status.textContent="Restarting Alpine profile…";frame.src="https://portlandhodl.github.io/v86_64/?profile=alpine-virt&reload="+Date.now()};
 frame.setAttribute("tabindex","0");
 frame.addEventListener("load",()=>{status.textContent="VM page loaded · wait for Alpine to finish booting"});
 frame.addEventListener("pointerdown",()=>{status.textContent="Guest screen tapped · tap a guest text field to enter text"});
 q("#vmFullscreen",w).onclick=async()=>{try{if(frame.requestFullscreen)await frame.requestFullscreen();else notify("Fullscreen is unavailable in this browser.")}catch{notify("The browser did not allow fullscreen.")}};
}
function setupExplorer(w){
 let path="Home";
 const render=()=>{
  const fs=virtualFiles();
  q("#pathLabel",w).textContent=path;
  q("#fileGrid",w).innerHTML=(fs[path]||[]).map((f,i)=>'<button class="file-item" data-file-index="'+i+'"><span>'+(f.type==="folder"?"📁":f.type==="drive"?"💽":"📄")+'</span><span>'+escapeHTML(f.name)+'</span></button>').join("")||'<p class="empty-files">This folder is empty.</p>';
  qa("[data-path]",w).forEach(b=>b.classList.toggle("selected",b.dataset.path===path));
 };
 const openFileItem=f=>{
  const item=(virtualFiles()[path]||[])[+f.dataset.fileIndex];
  if(!item)return;
  if(item.type==="folder"||item.type==="drive"){
   if(!virtualFiles()[item.name]){const fs=virtualFiles();fs[item.name]=[];saveFiles(fs)}
   path=item.name;render();
  }else{
   activeNote=item.name;openApp("notepad");
   const nw=q('.win[data-app="notepad"]');
   if(nw)q("#noteArea",nw).value=item.text||"";
  }
 };
 w.addEventListener("click",e=>{
  const p=e.target.closest("[data-path]");
  if(p){path=p.dataset.path;render();return}
  const f=e.target.closest("[data-file-index]");
  if(f){qa(".file-item",w).forEach(x=>x.classList.remove("is-selected"));f.classList.add("is-selected")}
 });
 w.addEventListener("dblclick",e=>{
  const f=e.target.closest("[data-file-index]");
  if(f)openFileItem(f);
 });
 q("#newFolder",w).onclick=()=>{
  const name=prompt("Name the new folder:");
  if(!name)return;
  const fs=virtualFiles();fs[path]??=[];
  if(fs[path].some(x=>x.name===name)){notify("That name already exists.");return}
  fs[path].push({name,type:"folder"});saveFiles(fs);render();
 };
 render();
}
function setupNote(w){const area=q("#noteArea",w);const notes=JSON.parse(store.get("notes","{}"));area.value=notes[activeNote]??(activeNote==="Welcome.txt"?"Welcome to your desktop!\\n\\nYour notes are saved in this browser.":"");const save=()=>{const n=JSON.parse(store.get("notes","{}"));n[activeNote]=area.value;store.set("notes",JSON.stringify(n));q("#noteStatus",w).textContent="Saved · "+activeNote};area.addEventListener("input",()=>{save()});q("#noteSave",w).onclick=()=>{save();notify("Note saved")};q("#noteNew",w).onclick=()=>{if(area.value&&!confirm("Create a new note? Current text is saved."))return;save();activeNote=prompt("New note name","Untitled.txt")||activeNote;area.value=JSON.parse(store.get("notes","{}"))[activeNote]||"";save()};q("#noteDownload",w).onclick=()=>download(activeNote,area.value,"text/plain")}
function download(name,data,type){const a=document.createElement("a"),u=URL.createObjectURL(new Blob([data],{type}));a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
function setupCalc(w){let v="0",stored=null,op=null,next=true;const display=q("#calcDisplay",w),expr=q("#calcExpr",w);function show(){display.textContent=v;expr.textContent=stored!==null?stored+" "+op:""}function press(k){if("0123456789.".includes(k)){if(next){v=k==="."?"0.":k;next=false}else if(k!=="."||!v.includes("."))v=v==="0"&&k!=="."?k:v+k}else if(k==="C"||k==="CE"){v="0";stored=null;op=null;next=true}else if(k==="⌫"){v=v.length>1?v.slice(0,-1):"0"}else if(k==="±"){v=String(-Number(v))}else if(k==="%"){v=String(Number(v)/100)}else if(k==="√"){v=String(Math.sqrt(Number(v)))}else if(k==="x²"){v=String(Number(v)**2)}else if(k==="1/x"){v=String(1/Number(v))}else if(k==="="&&op){const a=stored,b=Number(v);v=String(op==="+"?a+b:op==="−"?a-b:op==="×"?a*b: b===0?"Error":a/b);stored=null;op=null;next=true}else if(["+","−","×","÷"].includes(k)){stored=Number(v);op=k;next=true}show()}qa("[data-key]",w).forEach(b=>b.onclick=()=>press(b.dataset.key))}
function setupSettings(w){const host=q("#settingsContent",w);function page(name){const pages={
"Personalization":'<h2>Personalization</h2><p>Customize the look and feel of your simulator.</p><div class="setting-card"><b>Accent color</b><div class="swatches">'+["#60a5fa","#a78bfa","#34d399","#f59e0b","#f472b6","#f87171","#22d3ee","#f8fafc"].map(c=>'<button class="swatch" data-color="'+c+'" style="background:'+c+'" aria-label="Accent '+c+'"></button>').join("")+'</div></div><div class="setting-card"><b>Wallpaper</b><p>Choose your desktop background.</p><div class="wallpaper-options"><button data-wall="blue">Ocean</button><button data-wall="purple">Aurora</button><button data-wall="dark">Midnight</button><button data-wall="sunset">Sunset</button><button data-wall="forest">Forest</button></div><label class="custom-wallpaper">Choose your own image <input id="customWallpaper" type="file" accept="image/*"></label></div><div class="setting-card"><b>Theme</b><p><select id="simTheme"><option value="dark">Dark</option><option value="light">Light</option></select></p></div><div class="setting-card"><b>Taskbar alignment</b><p><select id="taskbarAlign"><option value="center">Centered</option><option value="left">Left</option></select></p></div><div class="setting-card"><b>Interface effects</b><label><input type="checkbox" id="glassEffect"> Transparent glass panels</label><br><label><input type="checkbox" id="reduceMotion"> Reduce interface motion</label></div>',
"System":'<h2>System</h2><div class="setting-card">Display · Sound · Notifications · Power</div><div class="setting-card">Storage <p>Browser storage is used for simulator settings and notes.</p><button class="app-button" id="storageInfo">View storage info</button></div>',
"Apps":'<h2>Apps</h2><div class="setting-card">Installed simulator apps: '+apps.length+'</div>',
"Accounts":'<h2>Accounts</h2><div class="setting-card">Local User <p>This simulator does not connect to a Microsoft account.</p></div>',
"Time & language":'<h2>Time & language</h2><div class="setting-card">Date and time are taken from your device settings.</div>',
"Accessibility":'<h2>Accessibility</h2><div class="setting-card"><label><input type="checkbox" id="largeText"> Larger interface text</label></div><div class="setting-card"><label><input type="checkbox" id="highContrast"> High contrast windows</label></div>',
"Privacy & security":'<h2>Privacy & security</h2><div class="setting-card">This app stores its settings locally in your browser. It does not have access to your operating system files.</div>',
"Windows Update":'<h2>Windows Update</h2><div class="setting-card">Simulator is up to date <p>This checks no real Windows updates.</p><button class="app-button" id="checkUpdate">Check for simulator updates</button></div>',
"About":'<h2>About</h2><div class="setting-card">Windows 11 Simulator · Version 3.6<br>Web-based desktop simulation</div>'};host.innerHTML=pages[name]||pages.System;qa("[data-color]",host).forEach(b=>b.onclick=()=>{document.documentElement.style.setProperty("--accent",b.dataset.color);store.set("accent",b.dataset.color)});qa("[data-wall]",host).forEach(b=>b.onclick=()=>{const colors={blue:"radial-gradient(ellipse at 70% 40%,#27608b,#101d3a 70%)",purple:"radial-gradient(ellipse at 70% 35%,#75439b,#171332 70%)",dark:"radial-gradient(ellipse at 50% 50%,#293445,#080d19 75%)",sunset:"radial-gradient(ellipse at 75% 30%,#f97316,#7c2d68 45%,#111827 85%)",forest:"radial-gradient(ellipse at 70% 35%,#166534,#052e2b 55%,#07131b 100%)"};q(".desktop").style.background=colors[b.dataset.wall];store.set("wall",b.dataset.wall);store.set("customWall","")});q("#customWallpaper",host)?.addEventListener("change",e=>{const f=e.target.files?.[0];if(!f)return;if(f.size>1800000){notify("Choose an image smaller than 1.8 MB.");return}const reader=new FileReader();reader.onload=()=>{store.set("customWall",reader.result);q(".desktop").style.backgroundImage='url("'+reader.result+'")';q(".desktop").style.backgroundSize="cover";notify("Wallpaper saved")};reader.readAsDataURL(f)});q("#simTheme",host)&&(q("#simTheme",host).value=store.get("theme","dark"),q("#simTheme",host).onchange=e=>{document.body.classList.toggle("sim-light",e.target.value==="light");store.set("theme",e.target.value)});q("#taskbarAlign",host)&&(q("#taskbarAlign",host).value=store.get("taskbarAlign","center"),q("#taskbarAlign",host).onchange=e=>{q(".taskbar")?.classList.toggle("align-left",e.target.value==="left");store.set("taskbarAlign",e.target.value)});q("#glassEffect",host)&&(q("#glassEffect",host).checked=store.get("glass","on")==="on",q("#glassEffect",host).onchange=e=>{document.body.classList.toggle("no-glass",!e.target.checked);store.set("glass",e.target.checked?"on":"off")});q("#storageInfo",host)?.addEventListener("click",()=>notify("Data is stored by this browser for this site."));q("#checkUpdate",host)?.addEventListener("click",()=>notify("You are running the latest simulator files in this repository."));q("#reduceMotion",host)?.addEventListener("change",e=>document.body.classList.toggle("reduce-motion",e.target.checked));q("#largeText",host)?.addEventListener("change",e=>document.body.classList.toggle("large-text",e.target.checked));q("#highContrast",host)?.addEventListener("change",e=>document.body.classList.toggle("high-contrast",e.target.checked))}
 qa("[data-setting]",w).forEach(b=>b.onclick=()=>{qa("[data-setting]",w).forEach(x=>x.classList.toggle("selected",x===b));page(b.dataset.setting)});page("Personalization")}
function setupBrowser(w){
 let current={type:"home"},history=[],historyIndex=-1,requestToken=0,loadTimer=null;
 const view=q("#browserView",w),address=q("#browserUrl",w);
 q(".win-body",w)?.classList.add("browser-body");
 address.addEventListener("touchstart",()=>{if(document.activeElement!==address)address.focus({preventScroll:true})},{passive:true});
 address.addEventListener("click",()=>{if(document.activeElement!==address)address.focus()});
 const home=()=>'<section class="browser-home"><div class="browser-brand">🌐</div><h1>Browser</h1><p class="browser-subtitle">Search the web or enter a website address.</p><form id="browserHomeForm" class="browser-search-form"><input id="homeQuery" type="search" inputmode="search" enterkeyhint="search" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Search the web or enter a URL"><button type="submit">Web search</button></form><div class="browser-home-links"><span>Web search powered by Google</span><span>Some websites restrict embedded browsers</span></div><div class="browser-home-shortcuts"><button data-shortcut="https://www.wikipedia.org/">Wikipedia</button><button data-shortcut="https://www.youtube.com/">YouTube</button><button data-shortcut="https://www.google.com/">Google</button></div></section>';
 const normalize=raw=>{let u=raw.trim();if(!u)return "";if(!/^https?:\/\//i.test(u))u=u.includes(".")&&!u.includes(" ")? "https://"+u:"";if(!u)return "";const p=new URL(u);if(!["http:","https:"].includes(p.protocol))throw new Error("Only web addresses are supported.");return p.href};
 const youtubeEmbed=url=>{try{const u=new URL(url);let id="";if(u.hostname==="youtu.be")id=u.pathname.slice(1);else if(/(^|\.)youtube\.com$/i.test(u.hostname)){if(u.pathname==="/watch")id=u.searchParams.get("v")||"";else if(u.pathname.startsWith("/shorts/")||u.pathname.startsWith("/live/"))id=u.pathname.split("/")[2]||"";else if(u.pathname.startsWith("/embed/"))id=u.pathname.split("/")[2]||""}return /^[A-Za-z0-9_-]{11}$/.test(id)?"https://www.youtube-nocookie.com/embed/"+id:""}catch{return ""}};
 const setPage=(page,push=true)=>{clearTimeout(loadTimer);if(push){history=history.slice(0,historyIndex+1);history.push(page);historyIndex=history.length-1}current=page;render()};
 const showHome=()=>{clearTimeout(loadTimer);address.value="";view.innerHTML=home();const form=q("#browserHomeForm",w);form.onsubmit=e=>{e.preventDefault();go(q("#homeQuery",w).value)};qa("[data-shortcut]",view).forEach(b=>b.onclick=()=>go(b.dataset.shortcut))};
 const search=async(query,addHistory=true)=>{query=String(query||"").trim();if(!query)return;const page={type:"url",url:"https://www.google.com/search?igu=1&q="+encodeURIComponent(query)};if(addHistory)setPage(page);else{current=page;render()}};
 const openArticle=async(title)=>go("https://en.wikipedia.org/wiki/"+encodeURIComponent(title.replace(/ /g,"_")));
 const compatibilityNotice=(url)=>{const note=document.createElement("div");note.className="browser-compat-notice";note.innerHTML='<div class="browser-compat-card"><b>Page not appearing correctly?</b><p>If the page is blank or incomplete, the website may block embedded browsing. The simulator cannot override a site’s security restrictions.</p><div><button data-compat-retry>Try again</button><button data-compat-external>Open in Safari</button><button data-compat-dismiss>Dismiss</button></div></div>';view.append(note);note.querySelector("[data-compat-retry]").onclick=()=>render();note.querySelector("[data-compat-external]").onclick=()=>window.open(url,"_blank","noopener,noreferrer");note.querySelector("[data-compat-dismiss]").onclick=()=>note.remove()};
 const render=()=>{clearTimeout(loadTimer);requestToken++;if(current.type==="home"){showHome();return}if(current.type==="search"){search(current.query,false);return}if(current.type==="article"){openArticle(current.title);return}if(current.type==="url"){address.value=current.url;const embedded=youtubeEmbed(current.url);const url=embedded||current.url;const sameOrigin=new URL(url).origin===location.origin;const sandbox=sameOrigin?"allow-forms":"allow-scripts allow-forms allow-same-origin allow-downloads";view.innerHTML='<iframe class="browser-frame" title="Website" loading="eager" sandbox="'+sandbox+'" referrerpolicy="strict-origin-when-cross-origin" allow="fullscreen; autoplay; encrypted-media; picture-in-picture; clipboard-read; clipboard-write" src="'+escapeHTML(url)+'"></iframe>';loadTimer=setTimeout(()=>{if(current.type==="url")compatibilityNotice(current.url)},14000)}};
 const go=raw=>{try{const u=normalize(raw);if(u){setPage({type:"url",url:u});return}search(raw)}catch(err){notify(err.message||"Invalid website address.")}};
 q("#browserForm",w).onsubmit=e=>{e.preventDefault();go(address.value)};
 q("#browserBack",w).onclick=()=>{if(historyIndex>0){historyIndex--;current=history[historyIndex];render()}};
 q("#browserForward",w).onclick=()=>{if(historyIndex<history.length-1){historyIndex++;current=history[historyIndex];render()}};
 q("#browserRefresh",w).onclick=()=>{if(current.type==="url")render();else showHome()};
 q("#browserExternal",w).onclick=()=>{if(current.type==="url")window.open(current.url,"_blank","noopener,noreferrer");else notify("Open a website address first.")};
 q("#browserDownload",w).onclick=()=>{if(current.type!=="url")return notify("Open a direct file address first.");const link=document.createElement("a");link.href=current.url;link.target="_blank";link.rel="noopener noreferrer";link.click();notify("Your browser will handle the file download.")};
 q("#browserHome",w).onclick=()=>setPage({type:"home"});
 showHome();
}
function setupTerminal(w){const out=q("#termOut",w),input=q("#termInput",w);q("#termForm",w).onsubmit=e=>{e.preventDefault();const raw=input.value.trim();if(!raw)return;const [cmd,...args]=raw.split(" ");let result="";switch(cmd.toLowerCase()){case"help":result="help, cls, date, time, ver, whoami, apps, echo, dir, systeminfo";break;case"date":result=new Date().toDateString();break;case"time":result=new Date().toLocaleTimeString();break;case"ver":result="Windows 11 Simulator [web build 3.3]";break;case"whoami":result="desktop\\\\local-user";break;case"apps":result=apps.map(a=>a.name).join(" | ");break;case"echo":result=args.join(" ");break;case"dir":result=Object.keys(virtualFiles()).join("   ");break;case"systeminfo":result="Browser desktop simulation · Local storage · Not a real Windows OS";break;case"cls":out.innerHTML="";input.value="";return;default:result="Command not found. Type help."}out.innerHTML+='<div>PS C:\\Users\\User&gt; '+escapeHTML(raw)+'</div><div>'+escapeHTML(result)+'</div>';input.value="";out.scrollTop=out.scrollHeight}}
function setupPaint(w){const c=q("#paintCanvas",w),ctx=c.getContext("2d");ctx.fillStyle="#fff";ctx.fillRect(0,0,c.width,c.height);let down=false;const pos=e=>{const r=c.getBoundingClientRect();return{x:(e.clientX-r.left)*c.width/r.width,y:(e.clientY-r.top)*c.height/r.height}};c.onpointerdown=e=>{down=true;c.setPointerCapture(e.pointerId);const p=pos(e);ctx.beginPath();ctx.moveTo(p.x,p.y)};c.onpointermove=e=>{if(!down)return;const p=pos(e);ctx.strokeStyle=q("#paintColor",w).value;ctx.lineWidth=+q("#paintSize",w).value;ctx.lineCap="round";ctx.lineJoin="round";ctx.lineTo(p.x,p.y);ctx.stroke()};c.onpointerup=()=>down=false;c.onpointercancel=()=>down=false;q("#paintClear",w).onclick=()=>{ctx.fillStyle="#fff";ctx.fillRect(0,0,c.width,c.height)};q("#paintDownload",w).onclick=()=>c.toBlob(b=>{const u=URL.createObjectURL(b),a=document.createElement("a");a.href=u;a.download="my-painting.png";a.click();URL.revokeObjectURL(u)})}
function renderBigCalendar(w){const d=new Date(),first=new Date(d.getFullYear(),d.getMonth(),1).getDay(),days=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();q("#calMonth",w).textContent=d.toLocaleDateString([],{month:"long",year:"numeric"});q("#calLarge",w).innerHTML=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(x=>"<span>"+x+"</span>").join("")+Array(first).fill("<i></i>").join("")+Array.from({length:days},(_,i)=>'<b class="'+(i+1===d.getDate()?"today":"")+'">'+(i+1)+'</b>').join("")}
function setupClock(w){let start=0,elapsed=0,timer=null;const update=()=>{const d=new Date();q("#bigClock",w).textContent=d.toLocaleTimeString();q("#clockDate",w).textContent=d.toLocaleDateString([], {weekday:"long",month:"long",day:"numeric",year:"numeric"});if(timer)q("#stopwatch",w).textContent=((elapsed+Date.now()-start)/1000).toFixed(1)+"s"};update();w._timer=setInterval(update,500);q("#swStart",w).onclick=()=>{if(timer){elapsed+=Date.now()-start;clearInterval(timer);timer=null;q("#swStart",w).textContent="Start"}else{start=Date.now();timer=setInterval(update,100);q("#swStart",w).textContent="Pause"}};q("#swReset",w).onclick=()=>{elapsed=0;start=Date.now();q("#stopwatch",w).textContent="0.0s"}}
function renderStart(){q("#pinnedApps").innerHTML=apps.map(a=>'<button class="pin" data-open="'+a.id+'"><span>'+a.icon+'</span>'+a.name+'</button>').join("");}
function updateClock(){const d=new Date();q("#clock").textContent=d.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});q("#dateSmall").textContent=d.toLocaleDateString();q("#calendarTime").textContent=d.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});q("#calendarDate").textContent=d.toLocaleDateString([],{weekday:"long",month:"long",day:"numeric"})}
function renderCalendarPanel(){const d=new Date(),first=new Date(d.getFullYear(),d.getMonth(),1).getDay(),days=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();q("#calendarGrid").innerHTML=["S","M","T","W","T","F","S"].map(x=>"<span>"+x+"</span>").join("")+Array(first).fill("<i></i>").join("")+Array.from({length:days},(_,i)=>'<span class="'+(i+1===d.getDate()?"today":"")+'">'+(i+1)+'</span>').join("")}
document.addEventListener("pointerdown",e=>{
 if(e.button!==0)return;
 const item=e.target.closest(".desktop-icon[data-open],.pin[data-open],.file-item[data-file-index],.library-card[data-launch]");
 if(!item)return;
 const scope=item.closest(".win")||document;
 const selector=item.matches(".file-item")?".file-item":item.matches(".library-card")?".library-card":".desktop-icon,.pin";
 qa(selector,scope).forEach(x=>{x.classList.remove("is-selected","is-pressed")});
 item.classList.add("is-selected","is-pressed");
});
document.addEventListener("pointerup",()=>qa(".is-pressed").forEach(x=>x.classList.remove("is-pressed")));
document.addEventListener("pointercancel",()=>qa(".is-pressed").forEach(x=>x.classList.remove("is-pressed")));
function centerSearchPanel(){
 const el=q("#searchPanel");
 if(!el||el.classList.contains("hidden"))return;
 if(window.innerWidth<=620){
  el.style.left="10px";el.style.right="10px";el.style.transform="none";
 }else{
  el.style.right="auto";el.style.transform="none";
  el.style.left=Math.max(12,(window.innerWidth-el.getBoundingClientRect().width)/2)+"px";
 }
}
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-open]");
 if(!b)return;
 if(b.matches(".desktop-icon,.pin")&&e.detail!==0){
  qa(".desktop-icon.is-selected,.pin.is-selected").forEach(x=>x.classList.remove("is-selected"));
  b.classList.add("is-selected");
  return;
 }
 openApp(b.dataset.open);
});
document.addEventListener("dblclick",e=>{
 const b=e.target.closest(".desktop-icon[data-open],.pin[data-open]");
 if(b){e.preventDefault();openApp(b.dataset.open)}
});
q("#startBtn").onclick=()=>{const el=q("#startMenu"),show=el.classList.contains("hidden");panel(show?"startMenu":null);if(show){alignStartMenu();q("#startSearch").focus()}};
window.addEventListener("resize",()=>{alignStartMenu();centerSearchPanel()});
q("#taskSearchBtn").onclick=()=>{const show=q("#searchPanel").classList.contains("hidden");panel(show?"searchPanel":null);if(show){centerSearchPanel();q("#quickSearch").focus()}};
q("#trayBtn").onclick=()=>{const show=q("#quickPanel").classList.contains("hidden");panel(show?"quickPanel":null)};
q("#clockBtn").onclick=()=>{const show=q("#calendarPanel").classList.contains("hidden");panel(show?"calendarPanel":null)};
q("#quickSettings").onclick=()=>openApp("settings");
q("#powerBtn").onclick=()=>notify("Power options are simulated. Your device will stay on.");
q("#allAppsBtn").onclick=()=>notify("All built-in apps are pinned in this Start menu.");
q("#startSearch").addEventListener("input",e=>qa(".pin").forEach(b=>b.style.display=b.textContent.toLowerCase().includes(e.target.value.toLowerCase())?"flex":"none"));
function search(qs){const found=apps.filter(a=>a.name.toLowerCase().includes(qs.toLowerCase()));q("#searchResults").innerHTML=found.map(a=>'<button class="search-result" data-open="'+a.id+'">'+a.icon+'　'+a.name+'</button>').join("")||'<p class="muted">No apps found</p>'}
q("#quickSearch").addEventListener("input",e=>search(e.target.value));qa(".toggle").forEach(b=>b.onclick=()=>b.classList.toggle("active"));q("#brightnessRange").oninput=e=>q(".desktop").style.filter="brightness("+e.target.value/100+")";
document.addEventListener("contextmenu",e=>{if(e.target.closest(".win"))return;e.preventDefault();const m=q("#contextMenu");m.style.left=Math.min(e.clientX,innerWidth-205)+"px";m.style.top=Math.min(e.clientY,innerHeight-180)+"px";m.classList.remove("hidden")});
document.addEventListener("click",e=>{if(!e.target.closest("#contextMenu"))q("#contextMenu").classList.add("hidden");const c=e.target.closest("[data-context]");if(c){if(["personalize","display"].includes(c.dataset.context))openApp("settings");else if(c.dataset.context==="refresh")notify("Desktop refreshed");else openApp("explorer")}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){panel(null);q("#contextMenu").classList.add("hidden")}if(e.key==="Meta"&&e.type==="keydown"){}if(e.ctrlKey&&e.shiftKey&&e.key.toLowerCase()==="escape"){e.preventDefault();openApp("taskmgr")}if(e.ctrlKey&&e.altKey&&e.key.toLowerCase()==="t"){e.preventDefault();openApp("terminal")}if(e.key==="F2"&&e.target===document.body)notify("Select an item in File Explorer to rename it.")});
q("#brightnessRange").value=100;renderStart();renderCalendarPanel();updateClock();setInterval(updateClock,1000);search("");const accent=store.get("accent");if(accent)document.documentElement.style.setProperty("--accent",accent);const wall=store.get("wall");if(wall){const colors={blue:"radial-gradient(ellipse at 70% 40%,#27608b,#101d3a 70%)",purple:"radial-gradient(ellipse at 70% 35%,#75439b,#171332 70%)",dark:"radial-gradient(ellipse at 50% 50%,#293445,#080d19 75%)",sunset:"radial-gradient(ellipse at 75% 30%,#f97316,#7c2d68 45%,#111827 85%)",forest:"radial-gradient(ellipse at 70% 35%,#166534,#052e2b 55%,#07131b 100%)"};q(".desktop").style.background=colors[wall]||""}const customWall=store.get("customWall");if(customWall){q(".desktop").style.backgroundImage='url("'+customWall+'")';q(".desktop").style.backgroundSize="cover"}if(store.get("theme")==="light")document.body.classList.add("sim-light");if(store.get("taskbarAlign")==="left")q(".taskbar").classList.add("align-left");if(store.get("glass")==="off")document.body.classList.add("no-glass");
