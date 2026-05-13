const DATA = {
  work: {
    persona:'Work', battery:82, mode:'Aggressive',
    seg:{sys:15,ai:15,hot:25,warm:20,free:25},
    apps:[
      {n:'Slack',    e:'💬', color:'#00c9a7', state:'hot',  ram:320, pct:82},
      {n:'Chrome',   e:'🌐', color:'#60a5fa', state:'hot',  ram:480, pct:90},
      {n:'Gmail',    e:'📧', color:'#f87171', state:'hot',  ram:210, pct:75},
      {n:'Meet',     e:'📹', color:'#a78bfa', state:'warm', ram:180, pct:50},
      {n:'Calendar', e:'📅', color:'#fbbf24', state:'warm', ram:90,  pct:40},
      {n:'YouTube',  e:'▶️',  color:'#6b6b72', state:'cold', ram:0,   pct:10},
    ],
    agents:[
      {n:'Galaxy AI',   pct:75, status:'active'},
      {n:'Bixby',       pct:43, status:'active'},
      {n:'Gemini Nano', pct:33, status:'active'},
    ],
    pred:{app:'Meet', conf:87},
    cache:{hit:'91%',evict:'2',load:'38ms'},
    kpi:{used:'7.2 GB',reserved:'1.8 GB',preloaded:'3 apps'},
    graphNodes:[
      {id:'Slack',x:70,y:80},{id:'Chrome',x:170,y:45},{id:'Gmail',x:265,y:85},
      {id:'Meet',x:235,y:160},{id:'Calendar',x:110,y:165},
    ],
    graphEdges:[[0,1],[1,2],[2,3],[3,4],[4,0],[1,3]],
    logs:[
      {type:'info',   sys:'graph',  msg:'Work persona detected — reloading workflow cluster: Slack→Chrome→Gmail'},
      {type:'success',sys:'cache',  msg:'Pre-loaded Meet (180 MB) — predicted next with 87% confidence'},
      {type:'info',   sys:'energy', msg:'Battery 82% · Aggressive mode — threshold 70%'},
      {type:'success',sys:'agent',  msg:'Galaxy AI allocated 900 MB reserved budget'},
    ]
  },
  commute: {
    persona:'Commute', battery:61, mode:'Balanced',
    seg:{sys:15,ai:10,hot:22,warm:18,free:35},
    apps:[
      {n:'Maps',     e:'🗺️',  color:'#00c9a7', state:'hot',  ram:310, pct:85},
      {n:'Spotify',  e:'🎵', color:'#60a5fa', state:'hot',  ram:220, pct:72},
      {n:'WhatsApp', e:'💚', color:'#34d399', state:'hot',  ram:190, pct:68},
      {n:'Chrome',   e:'🌐', color:'#a78bfa', state:'warm', ram:120, pct:35},
      {n:'Slack',    e:'💼', color:'#6b6b72', state:'cold', ram:0,   pct:8},
      {n:'Meet',     e:'📹', color:'#6b6b72', state:'cold', ram:0,   pct:5},
    ],
    agents:[
      {n:'Galaxy AI',   pct:50, status:'active'},
      {n:'Bixby',       pct:43, status:'throttle'},
      {n:'Gemini Nano', pct:16, status:'throttle'},
    ],
    pred:{app:'Spotify', conf:92},
    cache:{hit:'88%',evict:'4',load:'42ms'},
    kpi:{used:'5.8 GB',reserved:'1.3 GB',preloaded:'3 apps'},
    graphNodes:[
      {id:'Maps',x:90,y:70},{id:'Spotify',x:210,y:60},{id:'WhatsApp',x:155,y:155},
      {id:'Chrome',x:275,y:130},{id:'Podcast',x:55,y:165},
    ],
    graphEdges:[[0,1],[1,2],[0,2],[2,4],[1,3]],
    logs:[
      {type:'info', sys:'graph',  msg:'Persona shift: Work → Commute — rewiring intent graph'},
      {type:'success',sys:'cache',msg:'Pre-loaded Maps + Spotify (530 MB) for commute cluster'},
      {type:'warn', sys:'energy', msg:'Battery 61% · Balanced mode — threshold raised to 80%'},
      {type:'warn', sys:'agent',  msg:'Bixby throttled to 512 MB — energy budget conserved'},
    ]
  },
  call: {
    persona:'Work', battery:75, mode:'Balanced',
    seg:{sys:15,ai:12,hot:22,warm:20,free:31},
    apps:[
      {n:'Phone',   e:'📞', color:'#34d399', state:'hot',  ram:80,  pct:95},
      {n:'Chrome',  e:'🌐', color:'#60a5fa', state:'hot',  ram:480, pct:90},
      {n:'Slack',   e:'💬', color:'#00c9a7', state:'hot',  ram:320, pct:82},
      {n:'Gmail',   e:'📧', color:'#fbbf24', state:'warm', ram:210, pct:55},
      {n:'Meet',    e:'📹', color:'#a78bfa', state:'warm', ram:180, pct:50},
      {n:'Spotify', e:'🎵', color:'#6b6b72', state:'cold', ram:0,   pct:10},
    ],
    agents:[
      {n:'Galaxy AI',   pct:58, status:'throttle'},
      {n:'Bixby',       pct:33, status:'active'},
      {n:'Gemini Nano', pct:25, status:'active'},
    ],
    pred:{app:'Chrome', conf:83},
    cache:{hit:'89%',evict:'3',load:'44ms'},
    kpi:{used:'6.4 GB',reserved:'1.4 GB',preloaded:'2 apps'},
    graphNodes:[
      {id:'Phone',x:155,y:55},{id:'Chrome',x:75,y:135},{id:'Slack',x:250,y:115},
      {id:'Gmail',x:185,y:190},{id:'Meet',x:285,y:190},
    ],
    graphEdges:[[0,1],[0,2],[1,3],[2,3],[3,4]],
    logs:[
      {type:'warn',   sys:'graph', msg:'INTERRUPTION — incoming call detected'},
      {type:'success',sys:'cache', msg:'Working set FROZEN: Chrome + Slack + Gmail preserved'},
      {type:'info',   sys:'agent', msg:'Galaxy AI throttled — mic/audio priority active'},
      {type:'success',sys:'cache', msg:'Will auto-restore working set on call end'},
    ]
  },
  weekend: {
    persona:'Weekend', battery:94, mode:'Aggressive',
    seg:{sys:15,ai:18,hot:28,warm:18,free:21},
    apps:[
      {n:'YouTube',   e:'▶️',  color:'#f87171', state:'hot',  ram:420, pct:95},
      {n:'Instagram', e:'📸', color:'#a78bfa', state:'hot',  ram:350, pct:88},
      {n:'Netflix',   e:'🎬', color:'#60a5fa', state:'hot',  ram:380, pct:82},
      {n:'WhatsApp',  e:'💚', color:'#34d399', state:'warm', ram:150, pct:45},
      {n:'Spotify',   e:'🎵', color:'#fbbf24', state:'warm', ram:180, pct:50},
      {n:'Slack',     e:'💼', color:'#6b6b72', state:'cold', ram:0,   pct:3},
    ],
    agents:[
      {n:'Galaxy AI',   pct:91, status:'active'},
      {n:'Bixby',       pct:43, status:'active'},
      {n:'Gemini Nano', pct:43, status:'active'},
    ],
    pred:{app:'Netflix', conf:79},
    cache:{hit:'94%',evict:'1',load:'29ms'},
    kpi:{used:'8.1 GB',reserved:'2.1 GB',preloaded:'3 apps'},
    graphNodes:[
      {id:'YouTube',x:85,y:70},{id:'Instagram',x:210,y:55},{id:'Netflix',x:270,y:145},
      {id:'WhatsApp',x:125,y:170},{id:'Spotify',x:230,y:205},
    ],
    graphEdges:[[0,1],[1,2],[2,4],[0,3],[3,4]],
    logs:[
      {type:'success',sys:'graph',  msg:'Weekend leisure persona — media cluster activated'},
      {type:'success',sys:'cache',  msg:'Pre-loaded YouTube + Netflix (800 MB) — high confidence'},
      {type:'info',   sys:'energy', msg:'Battery 94% · Full Aggressive — all pre-loads enabled'},
      {type:'success',sys:'agent',  msg:'Galaxy AI expanded to 1.1 GB — inference fully unlocked'},
    ]
  },
  battery: {
    persona:'Low Battery', battery:12, mode:'Conservative',
    seg:{sys:15,ai:2,hot:10,warm:8,free:65},
    apps:[
      {n:'Phone',     e:'📞', color:'#34d399', state:'hot',  ram:80,  pct:90},
      {n:'WhatsApp',  e:'💚', color:'#00c9a7', state:'hot',  ram:120, pct:60},
      {n:'Maps',      e:'🗺️',  color:'#fbbf24', state:'warm', ram:80,  pct:30},
      {n:'Chrome',    e:'🌐', color:'#6b6b72', state:'cold', ram:0,   pct:5},
      {n:'Instagram', e:'📸', color:'#6b6b72', state:'cold', ram:0,   pct:3},
      {n:'Netflix',   e:'🎬', color:'#6b6b72', state:'cold', ram:0,   pct:2},
    ],
    agents:[
      {n:'Galaxy AI',   pct:0,  status:'paused'},
      {n:'Bixby',       pct:11, status:'paused'},
      {n:'Gemini Nano', pct:0,  status:'paused'},
    ],
    pred:{app:'Phone', conf:60},
    cache:{hit:'72%',evict:'9',load:'88ms'},
    kpi:{used:'3.2 GB',reserved:'0.1 GB',preloaded:'0 apps'},
    graphNodes:[
      {id:'Phone',x:140,y:90},{id:'WhatsApp',x:230,y:150},
      {id:'Maps',x:100,y:180},{id:'Messages',x:255,y:80},
    ],
    graphEdges:[[0,1],[0,2],[0,3]],
    logs:[
      {type:'alert',sys:'energy',msg:'CRITICAL: Battery 12% — Emergency Conservative mode'},
      {type:'alert',sys:'agent', msg:'Galaxy AI paused — 900 MB freed immediately'},
      {type:'alert',sys:'agent', msg:'Gemini Nano paused — 400 MB freed'},
      {type:'warn', sys:'cache', msg:'Pre-loading DISABLED — speculative loads cancelled'},
    ]
  },
  newdevice: {
    persona:'Bootstrap', battery:100, mode:'Aggressive',
    seg:{sys:15,ai:13,hot:10,warm:15,free:47},
    apps:[
      {n:'Phone',    e:'📞', color:'#34d399', state:'hot',  ram:80,  pct:80},
      {n:'Messages', e:'💬', color:'#60a5fa', state:'hot',  ram:90,  pct:75},
      {n:'Camera',   e:'📷', color:'#a78bfa', state:'hot',  ram:150, pct:70},
      {n:'Chrome',   e:'🌐', color:'#fbbf24', state:'warm', ram:120, pct:40},
      {n:'WhatsApp', e:'💚', color:'#00c9a7', state:'warm', ram:100, pct:35},
      {n:'Maps',     e:'🗺️',  color:'#fb923c', state:'warm', ram:80,  pct:30},
    ],
    agents:[
      {n:'Galaxy AI',   pct:66, status:'active'},
      {n:'Bixby',       pct:43, status:'active'},
      {n:'Gemini Nano', pct:25, status:'active'},
    ],
    pred:{app:'Camera', conf:65},
    cache:{hit:'65%',evict:'6',load:'72ms'},
    kpi:{used:'4.5 GB',reserved:'1.6 GB',preloaded:'3 apps'},
    graphNodes:[
      {id:'Phone',x:120,y:80},{id:'Camera',x:240,y:70},{id:'Chrome',x:178,y:160},
      {id:'WhatsApp',x:285,y:170},{id:'Messages',x:65,y:182},
    ],
    graphEdges:[[0,1],[0,2],[2,3],[0,4],[1,2]],
    logs:[
      {type:'info',   sys:'graph', msg:'Cold-start bootstrap — no usage history detected'},
      {type:'info',   sys:'graph', msg:'Demographic prior: Young Adult · Mid-tier · India'},
      {type:'success',sys:'cache', msg:'Bootstrap cluster applied: Phone+Camera+Chrome+WhatsApp'},
      {type:'info',   sys:'agent', msg:'Personalisation active — model converges in ~3 days'},
    ]
  }
};

const STEPS = ['work','commute','call','weekend','battery','newdevice','work'];
let stepIdx = 0, logTs = 0, simSeconds = 0, current = 'work', pulseTime = 0;
const ph = {b:[],c:[],r:[]};

// Graph
const gc=document.getElementById('graphCanvas'), gx=gc.getContext('2d');
const SCOL = {hot:'#f97316', warm:'#eab308', cold:'#374151'};

function drawGraph(key) {
  const d=DATA[key], W=gc.width, H=gc.height;
  gx.clearRect(0,0,W,H);
  pulseTime += 0.05;

  d.graphEdges.forEach(([a,b])=>{
    const na=d.graphNodes[a], nb=d.graphNodes[b];
    gx.beginPath(); gx.moveTo(na.x,na.y); gx.lineTo(nb.x,nb.y);
    gx.strokeStyle='rgba(0,201,167,0.15)'; gx.lineWidth=1.5; gx.stroke();
  });

  d.graphNodes.forEach((n,i)=>{
    const app=d.apps[i]; const col=app?SCOL[app.state]:'#374151';
    const baseR=app?.state==='hot'?14:app?.state==='warm'?10:7;
    const r = baseR + Math.sin(pulseTime + i) * 1.5; // Pulsing effect

    // Glow
    gx.shadowBlur = 15;
    gx.shadowColor = col + '55';
    
    gx.beginPath(); gx.arc(n.x,n.y,r,0,Math.PI*2);
    gx.fillStyle=col; gx.fill();
    
    gx.shadowBlur = 0; // Reset shadow
    gx.strokeStyle='rgba(255,255,255,0.1)'; gx.lineWidth=1; gx.stroke();
    gx.font='9px Inter'; gx.fillStyle='rgba(255,255,255,0.6)';
    gx.textAlign='center'; gx.fillText(n.id,n.x,n.y+baseR+13);
  });
}

function animate() {
  drawGraph(current);
  requestAnimationFrame(animate);
}

// Pareto
const pc=document.getElementById('paretoCanvas'), px=pc.getContext('2d');

function pushPareto(bat, mode) {
  const b=bat/100;
  ph.b.push(Math.min(1,0.5+Math.random()*0.3+b*0.2));
  ph.c.push(Math.min(1,b>0.5?0.3+Math.random()*0.2:0.1+Math.random()*0.1));
  ph.r.push(Math.max(0,ph.b.at(-1)-ph.c.at(-1)*(mode==='Conservative'?1.5:mode==='Balanced'?1:0.5)));
  if(ph.b.length>18){['b','c','r'].forEach(k=>ph[k].shift());}
}

function drawPareto() {
  const W=pc.width, H=pc.height;
  px.clearRect(0,0,W,H);
  const line=(data,col)=>{
    if(data.length<2) return;
    const sw=W/(data.length-1);
    px.beginPath();
    data.forEach((v,i)=>{const x=i*sw,y=H-(v*(H-4)+2);i===0?px.moveTo(x,y):px.lineTo(x,y);});
    px.strokeStyle=col; px.lineWidth=1.5; px.stroke();
  };
  line(ph.b,'#a78bfa'); line(ph.c,'#f59e0b'); line(ph.r,'#00c9a7');
}

// Render
function render(key) {
  const d=DATA[key]; current=key;

  document.getElementById('kpiUsed').textContent      = d.kpi.used;
  document.getElementById('kpiReserved').textContent  = d.kpi.reserved;
  document.getElementById('kpiPreloaded').textContent = d.kpi.preloaded;
  document.getElementById('kpiPersona').textContent   = d.persona;
  document.getElementById('kpiBattery').textContent   = d.battery+'%';
  document.getElementById('kpiBattery').style.color   = d.battery<20?'#f87171':d.battery<50?'#fbbf24':'#00c9a7';
  document.getElementById('kpiMode').textContent      = d.mode;
  document.getElementById('kpiMode').style.color      = d.mode==='Conservative'?'#f87171':d.mode==='Balanced'?'#fbbf24':'#a78bfa';

  document.getElementById('battFill').style.width      = d.battery+'%';
  document.getElementById('battFill').style.background = d.battery<20?'#f87171':d.battery<50?'#fbbf24':'#00c9a7';
  document.getElementById('battMode').textContent      = d.mode+' Pre-loading';

  document.getElementById('predApp').textContent  = d.pred.app;
  document.getElementById('predBar').style.width  = d.pred.conf+'%';
  document.getElementById('predConf').textContent = d.pred.conf+'% confidence';

  ['sys','ai','hot','warm','free'].forEach(k=>{ document.getElementById('rb-'+k).style.width=d.seg[k]+'%'; });

  document.getElementById('appList').innerHTML = d.apps.map(a=>`
    <div class="list-item ${a.state==='cold'?'cold':''}">
      <div class="li-dot" style="background:${a.color}"></div>
      <div class="li-icon" style="background:${a.color}22">${a.e}</div>
      <div class="li-body">
        <div class="li-name">${a.n}</div>
        <div class="li-meta">${a.state==='cold'?'Evicted · not in RAM':a.state==='warm'?'Warm cache · '+a.ram+'MB':'Hot · '+a.ram+'MB pre-loaded'}</div>
      </div>
      <div class="li-right">
        <span class="li-state s-${a.state}">${a.state.toUpperCase()}</span>
        <span class="li-ram">${a.ram?a.ram+'MB':'—'}</span>
      </div>
      <span class="li-arrow">›</span>
    </div>`).join('');

  document.getElementById('cacheHitBadge').textContent = 'Hit '+d.cache.hit;
  document.getElementById('cacheHit').textContent  = d.cache.hit;
  document.getElementById('evictions').textContent = d.cache.evict;
  document.getElementById('loadTime').textContent  = d.cache.load;

  document.getElementById('agentList').innerHTML = d.agents.map(a=>`
    <div class="agent-item ${a.status==='paused'?'paused':''}">
      <div class="agent-header">
        <span class="agent-name">${a.n}</span>
        <span class="agent-status as-${a.status}">${a.status.toUpperCase()}</span>
      </div>
      <div class="agent-bar-wrap"><div class="agent-bar" style="width:${a.pct}%;${a.status==='paused'?'background:#374151':''}"></div></div>
      <div class="agent-meta"><span>${a.pct}% of budget</span><span>${a.pct?a.pct*12+'MB':'paused'}</span></div>
    </div>`).join('');

  drawGraph(key);
  pushPareto(d.battery, d.mode);
  drawPareto();
  addLogs(d.logs);

  document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  const el=document.getElementById('tab-'+key); if(el) el.classList.add('active');
}

function addLogs(entries) {
  const box=document.getElementById('logBox');
  entries.forEach((e,i)=>{
    setTimeout(()=>{
      logTs+=Math.floor(Math.random()*600+200);
      const div=document.createElement('div');
      div.className=`log-entry ${e.type}`;
      div.innerHTML=`<span class="log-ts">+${(logTs/1000).toFixed(1)}s</span><span class="log-sys ${e.sys}">[${e.sys}]</span><span>${e.msg}</span>`;
      box.prepend(div);
      if(box.children.length>20) box.lastChild.remove();
    },i*250);
  });
}

function nextStep(){stepIdx=(stepIdx+1)%STEPS.length;render(STEPS[stepIdx]);document.getElementById('stepIndicator').textContent=(stepIdx+1)+' / '+STEPS.length;}
function jumpTo(key){stepIdx=STEPS.indexOf(key);if(stepIdx<0)stepIdx=0;render(key);document.getElementById('stepIndicator').textContent=(stepIdx+1)+' / '+STEPS.length;}
function resetSim(){stepIdx=0;logTs=0;simSeconds=0;['b','c','r'].forEach(k=>ph[k]=[]);document.getElementById('logBox').innerHTML='';render('work');document.getElementById('stepIndicator').textContent='1 / 7';document.getElementById('simTime').textContent='T+0s';}

setInterval(()=>{simSeconds++;document.getElementById('simTime').textContent='T+'+simSeconds+'s';if(simSeconds%8===0){pushPareto(DATA[current].battery,DATA[current].mode);drawPareto();}},1000);

for(let i=0;i<10;i++) pushPareto(82,'Aggressive');
render('work');
animate();
