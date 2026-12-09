/* Windows-style startup and session manager.
   This is a simulated boot environment, not a real Windows bootloader or kernel. */
(()=>{
  const $=(s,r=document)=>r.querySelector(s);
  const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  const style=document.createElement("style");
  style.textContent=`
  #osBoot{position:fixed;inset:0;z-index:99999;background:#070b14;color:#f4f7fc;display:grid;place-items:center;font-family:"Segoe UI",system-ui,sans-serif}
  #osBoot .boot-card{width:min(520px,90vw);text-align:center;animation:osCardIn .55s cubic-bezier(.2,.8,.2,1) both}
  @keyframes osCardIn{from{opacity:0;transform:translateY(16px) scale(.98)}to{opacity:1;transform:translateY(0) scale(1)}}
  #osBoot .boot-logo{animation:osLogoGlow 2.8s ease-in-out infinite alternate}
  @keyframes osLogoGlow{from{transform:scale(.97);filter:drop-shadow(0 0 0 #338de800)}to{transform:scale(1.04);filter:drop-shadow(0 0 18px #338de899)}}
  #osBoot .login-time{animation:osCardIn .45s ease both}
  #osBoot .user-avatar{animation:osAvatarIn .5s .08s both}
  @keyframes osAvatarIn{from{opacity:0;transform:scale(.82)}to{opacity:1;transform:scale(1)}}
  #osBoot .login-btn,#osBoot .power-choice{transition:transform .16s ease,background .16s ease}
  #osBoot .login-btn:active,#osBoot .power-choice:active{transform:scale(.96)}
  #osBoot .boot-logo{font-size:68px;color:#78baff;line-height:1;margin-bottom:28px;text-shadow:0 0 35px #338de877}
  #osBoot .boot-title{font-size:20px;font-weight:500;letter-spacing:.2px}
  #osBoot .boot-sub{color:#aebbd0;font-size:13px;margin-top:12px;min-height:20px}
  #osBoot .boot-track{height:3px;background:#263449;border-radius:8px;margin:28px auto 0;max-width:250px;overflow:hidden}
  #osBoot .boot-fill{height:100%;width:0;background:#75baff;transition:width .25s}
  #osBoot .boot-dots{display:flex;justify-content:center;gap:7px;margin-top:22px}
  #osBoot .boot-dots i{width:6px;height:6px;border-radius:50%;background:#dceaff;opacity:.2;animation:osdot 1.1s infinite}
  #osBoot .boot-dots i:nth-child(2){animation-delay:.15s}#osBoot .boot-dots i:nth-child(3){animation-delay:.3s}#osBoot .boot-dots i:nth-child(4){animation-delay:.45s}#osBoot .boot-dots i:nth-child(5){animation-delay:.6s}
  @keyframes osdot{50%{opacity:1;transform:translateY(-4px)}}
  #osBoot .boot-foot{position:absolute;bottom:22px;left:0;right:0;text-align:center;color:#718096;font-size:11px}
  #osBoot .login-time{font-size:64px;font-weight:300;letter-spacing:-2px}
  #osBoot .login-date{font-size:19px;color:#dce5f3;margin-bottom:38px}
  #osBoot .user-avatar{width:86px;height:86px;border-radius:50%;margin:0 auto 14px;background:#dcecff;color:#2464a5;display:grid;place-items:center;font-size:38px}
  #osBoot .login-name{font-size:20px;margin-bottom:18px}
  #osBoot .login-btn,#osBoot .power-choice{border:1px solid #ffffff35;background:#ffffff16;color:#fff;border-radius:6px;padding:10px 22px;cursor:pointer}
  #osBoot .login-btn:hover,#osBoot .power-choice:hover{background:#ffffff2a}
  #osBoot .login-hint{font-size:12px;color:#aebbd0;margin-top:15px}
  #osBoot .login-power{position:absolute;right:26px;bottom:24px;border:1px solid #ffffff30;background:#ffffff12;color:white;border-radius:6px;padding:9px 12px;cursor:pointer}
  #osBoot .power-options{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:24px}
  #osBoot .os-version{position:absolute;left:22px;bottom:26px;color:#8190a5;font-size:11px}
  #osBoot .security-grid{display:grid;grid-template-columns:repeat(2,minmax(110px,1fr));gap:12px;margin-top:24px}
  #osBoot .security-grid button{padding:20px 10px;border:1px solid #ffffff24;background:#ffffff12;color:white;border-radius:8px;cursor:pointer}
  #osBoot .security-grid button:hover{background:#ffffff24}
  .os-session-hidden{visibility:hidden!important}
  `;
  document.head.append(style);
  const root=document.createElement("div");root.id="osBoot";document.body.append(root);
  let stage="boot",startedAt=Date.now(),booted=false;
  const setScreen=html=>{root.innerHTML=html};
  const foot='<div class="boot-foot">Windows 11 Simulator · Virtual startup environment</div>';
  const logo='<div class="boot-logo">⊞</div>';
  function showBoot(){stage="boot";setScreen('<div class="boot-card">'+logo+'<div class="boot-title">Starting Windows 11 Simulator</div><div class="boot-sub" id="bootStatus">Initializing virtual firmware...</div><div class="boot-track"><div class="boot-fill" id="bootFill"></div></div><div class="boot-dots"><i></i><i></i><i></i><i></i><i></i></div></div>'+foot);const steps=[["Initializing virtual firmware...",12],["Loading simulated boot manager...",28],["Starting virtual kernel services...",49],["Mounting browser-based virtual disk...",68],["Starting system shell and applications...",86],["Preparing sign-in...",100]];(async()=>{for(const [label,pct] of steps){if(stage!=="boot")return;$("#bootStatus",root).textContent=label;$("#bootFill",root).style.width=pct+"%";await sleep(420)}if(stage==="boot")showLogin()})()}
  function showLogin(){stage="login";const d=new Date();setScreen('<div class="boot-card"><div class="login-time" id="loginTime">'+d.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})+'</div><div class="login-date">'+d.toLocaleDateString([],{weekday:"long",month:"long",day:"numeric"})+'</div><div class="user-avatar">👤</div><div class="login-name">Local User</div><button class="login-btn" id="signIn">Sign in　→</button><div class="login-hint">This is a local simulator profile. No Microsoft account is used.</div></div><button class="login-power" id="loginPower">⏻</button><div class="os-version">Windows 11 Simulator · Build 2.1</div>');$("#signIn",root).onclick=enterSession;$("#loginPower",root).onclick=showPower;const time=$("#loginTime",root);const timer=setInterval(()=>{if(stage!=="login"){clearInterval(timer);return}time.textContent=new Date().toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})},1000)}
  function enterSession(){stage="session";booted=true;root.style.transition="opacity .45s";root.style.opacity="0";setTimeout(()=>{root.remove();document.querySelector(".desktop")?.classList.add("os-desktop-enter");document.dispatchEvent(new CustomEvent("os:ready"))},460)}
  function showPower(){stage="power";setScreen('<div class="boot-card">'+logo+'<div class="boot-title">Power</div><div class="boot-sub">Choose what the simulated computer should do.</div><div class="power-options"><button class="power-choice" data-power="sleep">☾ Sleep</button><button class="power-choice" data-power="restart">⟳ Restart</button><button class="power-choice" data-power="shutdown">⏻ Shut down</button><button class="power-choice" data-power="back">Cancel</button></div></div>'+foot);root.querySelectorAll("[data-power]").forEach(b=>b.onclick=()=>{if(b.dataset.power==="back")showLogin();if(b.dataset.power==="restart")showBoot();if(b.dataset.power==="sleep")showSleep();if(b.dataset.power==="shutdown")showShutdown()})}
  function showSleep(){stage="sleep";setScreen('<div class="boot-card">'+logo+'<div class="boot-title">Sleeping</div><div class="boot-sub">The simulated computer is asleep.</div><div class="login-hint">Click or press any key to wake it.</div></div>'+foot);const wake=()=>{if(stage!=="sleep")return;removeEventListener("keydown",wake);root.removeEventListener("click",wake);showLogin()};addEventListener("keydown",wake,{once:true});root.addEventListener("click",wake,{once:true})}
  function showShutdown(){stage="shutdown";setScreen('<div class="boot-card">'+logo+'<div class="boot-title">Shutting down</div><div class="boot-sub">The simulated session has ended.</div><div class="power-options"><button class="power-choice" id="powerOn">⏻ Start again</button></div></div>'+foot);$("#powerOn",root).onclick=showBoot}
  function showSecurity(){if(stage!=="session")return;stage="security";root.style.opacity="1";setScreen('<div class="boot-card">'+logo+'<div class="boot-title">Security options</div><div class="boot-sub">Choose an action for this simulated session.</div><div class="security-grid"><button data-sec="lock">🔒<br>Lock</button><button data-sec="task">▤<br>Task Manager</button><button data-sec="signout">↪<br>Sign out</button><button data-sec="cancel">×<br>Cancel</button></div></div>'+foot);root.querySelectorAll("[data-sec]").forEach(b=>b.onclick=()=>{if(b.dataset.sec==="lock")showLock();if(b.dataset.sec==="task"){closeOverlay();document.querySelector('[data-open="taskmgr"]')?.click()}if(b.dataset.sec==="signout")showLogin();if(b.dataset.sec==="cancel")closeOverlay()})}
  function showLock(){stage="lock";const d=new Date();setScreen('<div class="boot-card"><div class="login-time">'+d.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})+'</div><div class="login-date">'+d.toLocaleDateString([],{weekday:"long",month:"long",day:"numeric"})+'</div><div class="user-avatar">👤</div><div class="login-name">Local User</div><button class="login-btn" id="unlock">Unlock</button></div>'+foot);$("#unlock",root).onclick=enterSession}
  function closeOverlay(){root.style.opacity="0";setTimeout(()=>root.remove(),250);stage="session"}
  document.addEventListener("keydown",e=>{if(e.metaKey&&e.key.toLowerCase()==="l"){e.preventDefault();if(stage==="session")showLock()}if(e.ctrlKey&&e.altKey&&e.key==="Delete"){e.preventDefault();showSecurity()}});
  document.addEventListener("click",e=>{if(e.target.closest("#powerBtn")){e.preventDefault();e.stopImmediatePropagation();showPower()}},true);
  document.addEventListener("os:ready",()=>{document.documentElement.classList.remove("os-session-hidden")});
  showBoot();
})();