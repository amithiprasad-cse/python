'use strict';
/* NUMBER NINJA — vanilla JS. Data layer (db/hash) is isolated so a real backend can replace it later. */
const $=s=>document.querySelector(s),K='nn_users',S='nn_session',rnd=(a,b)=>Math.floor(Math.random()*(b-a+1))+a,fmt=n=>n.toLocaleString();
const db={get:()=>JSON.parse(localStorage.getItem(K)||'{}'),set:u=>localStorage.setItem(K,JSON.stringify(u))};
let U=null,R=null,scr='auth',tab='login',timerId=null,muted=false,ac;
async function hash(p,salt){ // demo only: use server-side bcrypt/argon2 in production
 if(!crypto.subtle)return btoa(salt+p);
 const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(salt+p));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
const save=()=>{const d=db.get();d[U.name]=U;db.set(d)};
const today=()=>new Date().toLocaleDateString('en-CA');
/* ---------- config ---------- */
const Z=['Learning Zone – Easy','Mystery Zone – Medium','Danger Zone – Hard','Legend Zone – Expert'];
const L=[ // name,max,attempts,time,hintMode,flags,reward
['Warm Up',10,5,0,'hl','',{c:100,b:'Beginner Badge'}],
['Speed Starter',30,6,30,'hl','',{p:'freeze',b:'Speed Starter'}],
['Hot or Cold',50,7,0,'dh','',{p:'lucky',b:'Distance Hint'}],
['Odd or Even',75,6,0,'oe','',{t:1,b:'Hint Token'}],
['Mini Boss',100,7,45,'hl','boss',{c:200,b:'Bronze Trophy'}],
['Blind Guess',150,7,0,'dist','',{b:'Blindfold Badge'}],
['Lucky Number',200,8,0,'hl','lucky',{p:'lucky',b:'Lucky Charm'}],
['Number Trap',250,7,0,'hl','trap',{p:'trap',b:'Trap Detector'}],
['Double Trouble',300,10,0,'hl','double',{b:'Double Score Badge'}],
['Mystery Boss',500,8,60,'hl','boss lim',{c:500,b:'Silver Trophy'}],
['Moving Target',500,10,0,'hl','move',{p:'stab',b:'Stabilizer'}],
['Reverse Mode',1000,9,0,'hl','reverse',{b:'AI Master'}],
['Limited Vision',1000,8,0,'hl','lim',{t:2,b:'2 Hint Tokens'}],
['Risk or Reward',2000,10,0,'hl','risk',{b:'Double or Nothing'}],
['Shadow Boss',5000,10,90,'hl','boss lim',{c:1000,b:'Gold Trophy'}],
['The Hacker',10000,12,0,'hl','lim',{p:'scan',b:'Hacker Avatar'}],
['Chaos Mode',5000,10,0,'hl','chaos',{p:'extra',b:'Chaos Shield'}],
['The Impossible',50000,12,0,'math','',{b:'Impossible Conqueror'}],
['Final Countdown',100000,15,90,'hl','lim',{b:'Diamond Trophy'}],
['Ultimate Number Master',1000000,20,120,'hl','boss lim phases',{c:2000,b:'Legendary Trophy'}]];
const PH=['hl','dist','math'],M={hl:'High / Low',dist:'Hot / Cold only',dh:'High / Low + Hot / Cold',oe:'Odd / Even clues',math:'Math clues'};
const G={scan:'M12 3v5M12 16v5M3 12h5M16 12h5M12 9a3 3 0 100 6 3 3 0 000-6',freeze:'M12 3v18M4 7.5l16 9M4 16.5l16-9',lucky:'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.400 2.900 1-6.100L3.200 9.500l6.100-.900z',extra:'M12 20s-8-5-8-11a4.500 4.500 0 018-2.500A4.500 4.500 0 0120 9c0 6-8 11-8 11z',dbl:'M5 7l6 10M11 7L5 17M14 10a3 3 0 016 0c0 3-6 4-6 7h6',prec:'M3 12h18M7 7v10M17 7v10',trap:'M12 3l10 18H2zM12 10v5M12 18v.1',stab:'M6 11h12v9H6zM8 11V7a4 4 0 018 0v4',token:'M12 3a9 9 0 100 18 9 9 0 000-18zM12 8v4M12 15v.1',lock:'M6 11h12v9H6zM8 11V7a4 4 0 018 0v4',cup:'M7 4h10v5a5 5 0 01-10 0zM7 6H4v2a3 3 0 003 3M17 6h3v2a3 3 0 01-3 3M12 14v4M8 20h8'};
const P={scan:{n:'Range Scanner',c:60,d:'Reveals a smaller interval containing the number.'},freeze:{n:'Time Freeze',c:50,d:'Adds 10 seconds frozen onto the timer.'},lucky:{n:'Lucky Hint',c:40,d:'Reveals one extra clue.'},extra:{n:'Extra Life',c:80,d:'Protects you from one mistake: +1 attempt.'},dbl:{n:'Double Score',c:90,d:'Doubles this round\'s points.'},prec:{n:'Precision Strike',c:70,d:'Check if the number is inside an interval you choose.'},trap:{n:'Trap Detector',c:60,d:'Reveals dangerous numbers (trap levels).'},stab:{n:'Stabilizer',c:70,d:'Stops the target moving for 2 shifts (Moving Target).'}};
const T={n:'Hint Token',c:40,d:'Spent by the Hint button to reveal a clue.'};
const A=[['first','First Victory','Win any round',()=>U.wins>=1,'#34d399'],['boss','First Boss Defeated','Beat a boss level',()=>[5,10,15,20].some(i=>U.lv[i]),'#cd7f32'],['one','Guess in One Attempt','Win on your first guess',()=>U.one,'#fbbf24'],['c5','Complete 5 Levels','Clear 5 different levels',()=>dn()>=5,'#38bdf8'],['c10','Complete 10 Levels','Clear 10 different levels',()=>dn()>=10,'#c0c0c0'],['c20','Complete All 20 Levels','Clear every level',()=>dn()>=20,'#f0abfc'],['nh','No Hint Master','Win 5 rounds without hints',()=>U.nh>=5,'#a855f7'],['sp','Speed Ninja','Win in under 10 seconds',()=>U.fast,'#f97316'],['lk','Lucky Legend','Beat Lucky Number',()=>!!U.lv[7],'#34d399'],['hk','Number Hacker','Beat The Hacker',()=>!!U.lv[16],'#22d3ee'],['um','Ultimate Number Master','Beat level 20',()=>!!U.lv[20],'#fbbf24'],['e5','Endless Wave 5','Reach wave 5 in Endless',()=>U.es.best>=5,'#38bdf8'],['e10','Endless Wave 10','Reach wave 10 in Endless',()=>U.es.best>=10,'#f43f5e']];
const AV=[270,200,140,40,340,10],RK=['Rookie','Genin','Chunin','Jonin','Shadow','Grandmaster','Legend'];
const dn=()=>Object.keys(U.lv).length,pl=()=>1+Math.floor(U.xp/500),rank=()=>RK[Math.min(6,Math.floor((pl()-1)/3))];
const lvCfg=i=>{const a=L[i-1];return{id:i,name:a[0],max:a[1],att:a[2],time:a[3],hint:a[4],sp:a[5],rw:a[6]}};
const newUser=(name,h,salt,av)=>({name,hash:h,salt,av,xp:0,coins:200,lives:5,rechargeAt:0,max:1,lv:{},inv:{token:3},badges:[],ach:[],games:0,wins:0,high:0,tot:0,cs:0,nh:0,daily:{},streak:0,es:{wave:1,best:0,score:0}});
/* ---------- helpers ---------- */
const ico=(k,s=36)=>`<svg class=ic viewBox="0 0 24 24" width=${s} height=${s} fill=none stroke=currentColor stroke-width=1.8 stroke-linecap=round stroke-linejoin=round><path d="${G[k]}"/></svg>`;
const cup=(c,s=30)=>`<span style="color:${c}">${ico('cup',s)}</span>`;
const bcol=n=>/Bronze/.test(n)?'#cd7f32':/Silver/.test(n)?'#c0c0c0':/Gold/.test(n)?'#fbbf24':/Diamond/.test(n)?'#7dd3fc':/Legend/.test(n)?'#f0abfc':'#a855f7';
const logo=s=>`<svg width=${s} height=${s} viewBox="0 0 48 48"><defs><linearGradient id=lg><stop offset=0 stop-color="#a855f7"/><stop offset=1 stop-color="#38bdf8"/></linearGradient></defs><circle cx=24 cy=24 r=20 fill=none stroke="url(#lg)" stroke-width=3 /><circle cx=24 cy=24 r=12 fill=none stroke="url(#lg)" stroke-width=2 /><text x=24 y=30 text-anchor=middle font-size=16 font-weight=900 fill="#fbbf24">7</text><path d="M30 1l-6 9h6l-6 9" stroke="#fbbf24" fill=none stroke-width=2 /></svg>`;
const avatar=u=>`<span class="av ${typeof u.fr==='number'?'f'+u.fr:''}" style="background:linear-gradient(135deg,hsl(${AV[u.av]},90%,55%),hsl(${AV[u.av]+60},90%,40%))">${u.name[0].toUpperCase()}</span>`;
const hearts=()=>`<span class=hearts aria-label="Lives ${U.lives} of 5">${[0,1,2,3,4].map(i=>`<svg width=22 height=22 viewBox="0 0 24 24"><path d="${G.extra}" fill="${i<U.lives?'#f43f5e':'none'}" stroke="${i<U.lives?'#fb7185':'#666'}" stroke-width=2 /></svg>`).join('')} Lives: ${U.lives}/5</span>`;
const toast=m=>{const t=$('#toast');t.textContent=m;t.className='show';clearTimeout(t.k);t.k=setTimeout(()=>t.className='',2600)};
function snd(f,d=.12,t='sine'){if(muted||(R&&R.silent&&!R.done))return;try{ac=ac||new AudioContext();const o=ac.createOscillator(),v=ac.createGain();o.type=t;o.frequency.value=f;v.gain.value=.06;o.connect(v);v.connect(ac.destination);o.start();v.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);o.stop(ac.currentTime+d)}catch(e){}}
const seq=(a,d,t)=>a.forEach((f,i)=>setTimeout(()=>snd(f,.2,t),i*d));
const SND={guess:()=>snd(440),win:()=>seq([523,659,784,1047],120),lose:()=>seq([300,220,160],150,'sawtooth'),life:()=>snd(150,.3,'square'),unlock:()=>seq([660,880],100)};
function fx(){for(let i=0;i<60;i++){const e=document.createElement('i');e.className='cf';e.style.cssText=`left:${Math.random()*100}vw;background:hsl(${Math.random()*360},90%,60%);animation-duration:${1.5+Math.random()*2}s`;document.body.appendChild(e);setTimeout(()=>e.remove(),3600)}}
for(let i=0;i<14;i++){const s=document.createElement('span');s.textContent=rnd(1,99);s.style.cssText=`left:${rnd(0,95)}vw;animation-duration:${rnd(14,30)}s;animation-delay:-${rnd(0,20)}s`;$('#bg').appendChild(s)}
/* ---------- lives ---------- */
function refill(){if(U&&U.lives<=0&&Date.now()>=U.rechargeAt){U.lives=5;U.rechargeAt=0;save();toast('Your 5 lives have been restored!');SND.unlock();fx();return true}return false}
function lifeLost(){U.lives--;if(U.lives<=0)U.rechargeAt=Date.now()+300000;SND.life()}
const cd=()=>{const s=Math.max(0,Math.ceil((U.rechargeAt-Date.now())/1000));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
setInterval(()=>{if(!U||U.lives>0)return;if(refill()){if(scr==='out')show('dash')}else{const e=$('#cd');if(e)e.textContent=cd()}},500);
/* ---------- navigation / render ---------- */
function show(s){scr=s;render();scrollTo(0,0)}
function render(){const a=$('#app');if(!U){a.innerHTML=authView();return}refill();a.innerHTML=hud()+V[scr]();const i=$('#gi')||$('#rs');if(i)i.focus()}
const hud=()=>`<header class="glass hud"><b class=logo data-a=go data-v=dash>${logo(30)} NUMBER NINJA</b><span class=chip>${avatar(U)} ${U.name} · ${TI[U.ti||0]}${U.champ?' ★':''} · Lv ${pl()} ${rank()}</span>${hearts()}<span class=chip>Coins ${fmt(U.coins)}</span></header>`;
const back=()=>`<p><button class=ghost data-a=go data-v=dash>Back to dashboard</button></p>`;
/* ---------- auth ---------- */
function authView(){const r=tab==='reg';return`<main class="wrap center"><div class="glass auth"><div class=ctr>${logo(90)}<h1 class=title>NUMBER NINJA</h1><p class=tag>Guess Smart. Survive Every Level. Become the Ultimate Number Master.</p></div>
<div class=tabs><button class="${r?'':'on'}" data-a=tab data-v=login>Login</button><button class="${r?'on':''}" data-a=tab data-v=reg>Create account</button></div>
<label>Player ID<input id=u maxlength=16 autocomplete=username value="${r?'':localStorage.nn_rem||''}"></label>
<label>Password<span class=pw><input id=p type=password data-enter=${r?'reg':'login'}><button type=button class=sm data-a=eye>Show</button></span></label>
${r?`<label>Confirm password<input id=p2 type=password data-enter=reg></label><div class=avs>${AV.slice(0,6).map((c,i)=>`<label><input type=radio name=av value=${i} ${i?'':'checked'}>${avatar({av:i,name:'?'})}</label>`).join('')}</div>`:`<label><input type=checkbox id=rm style="width:auto" ${localStorage.nn_rem?'checked':''}> Remember me</label>`}
<div class=err id=er role=alert></div><button style="width:100%" data-a=${r?'reg':'login'}>${r?'Create account':'Login'}</button>
${r?'':'<p class=ctr><a href="#" data-a=forgot style="color:var(--b)">Forgot password?</a></p>'}</div></main>`}
const err=m=>{$('#er').textContent=m;SND.lose()};
function enter(u,rem){U=u;sessionStorage.setItem(S,u.name);if(rem){localStorage.setItem(S,u.name);localStorage.nn_rem=u.name}else{localStorage.removeItem(S);localStorage.removeItem('nn_rem')}scr='dash';render()}
/* ---------- actions ---------- */
const acts={
go:v=>{if(R&&scr==='game'&&!R.done&&R.n>0)return acts.exit();show(v)},tab:v=>{tab=v;render()},
eye:(v,b)=>{const i=$('#p');i.type=i.type==='password'?'text':'password';b.textContent=i.type==='password'?'Show':'Hide'},
login:async()=>{const n=$('#u').value.trim(),d=db.get(),k=Object.keys(d).find(x=>x.toLowerCase()===n.toLowerCase());if(!n||!$('#p').value)return err('Enter your Player ID and password.');if(!k||await hash($('#p').value,d[k].salt)!==d[k].hash)return err('Invalid Player ID or password.');enter(d[k],$('#rm').checked)},
reg:async()=>{const n=$('#u').value.trim(),p=$('#p').value,d=db.get();if(!/^\w{3,16}$/.test(n))return err('Player ID: 3–16 letters, numbers or underscore.');if(Object.keys(d).some(x=>x.toLowerCase()===n.toLowerCase()))return err('That Player ID is already taken.');if(p.length<6)return err('Password must be at least 6 characters.');if(p!==$('#p2').value)return err('Passwords do not match.');const salt=Math.random().toString(36).slice(2),av=+(document.querySelector('[name=av]:checked')||{value:0}).value;U=newUser(n,await hash(p,salt),salt,av);save();enter(U,false);fx();SND.win();toast('Account created. Welcome, '+n+'!')},
forgot:async()=>{const d=db.get(),n=prompt('Player ID to reset:'),k=Object.keys(d).find(x=>x.toLowerCase()===(n||'').toLowerCase());if(!k)return toast('No such Player ID.');const p=prompt('New password (min 6 characters). Demo only: a real app emails a reset link.');if(!p||p.length<6)return toast('Password too short.');d[k].hash=await hash(p,d[k].salt);db.set(d);toast('Password updated. Please log in.')},
logout:()=>{U=R=null;sessionStorage.removeItem(S);localStorage.removeItem(S);scr='auth';tab='login';render()},
mute:()=>{muted=!muted;render()},
play:v=>{v=+v;if(v>U.max)return toast('Level locked. Clear the previous level first.');startRound(lvCfg(v))},
rand:()=>acts.play(rnd(1,Math.min(50,U.max))),cont:()=>acts.play(Math.min(50,U.max)),
daily:()=>{if(U.daily.done&&U.daily.date===today())return toast('Daily challenge done. Come back tomorrow!');startRound(dailyCfg())},
endless:()=>startRound(endCfg()),
buylife:()=>{if(U.lives>=5)return toast('Your lives are already full.');if(U.coins<100)return toast('You need 100 coins to buy a life.');U.coins-=100;U.lives++;U.rechargeAt=0;save();SND.unlock();toast('Life purchased for 100 coins!');show(scr==='out'?'dash':scr)},
buy:k=>{const p=k==='token'?T:P[k];if(U.coins<p.c)return toast('Not enough coins.');U.coins-=p.c;U.inv[k]=(U.inv[k]||0)+1;save();SND.unlock();render()},
guess,hint,pu:usePU,
pause:()=>{if(R.done)return;R.paused=true;R.rem=R.dl?R.dl-Date.now():0;render()},
resume:()=>{R.paused=false;if(R.dl)R.dl=Date.now()+R.rem;render()},
restart:()=>{if(R.n>0)return toast('Round already started. Finish it to continue.');startRound(R.cfg)},
exit:()=>{if(R&&!R.done&&R.n>0){if(!confirm('Leaving now forfeits this round and costs 1 life. Leave?'))return;finish(false,'You forfeited the round');return}clearInterval(timerId);show('dash')},
rs:()=>{const v=+$('#rs').value;if(!Number.isInteger(v)||v<1||v>R.cfg.max)return toast('Pick a number from 1 to '+R.cfg.max);R.rev.sec=v;aiGuess();render()},
rv:v=>{const r=R.rev,s=r.sec;if(v==='c'){if(r.g!==s)return toast('That is not your number!');return finish(false,`The AI cracked ${s} in ${R.n} guesses`)}
 if(v==='h'){if(s<=r.g)return toast('Untrue: your number is not higher.');r.lo=r.g+1}else{if(s>=r.g)return toast('Untrue: your number is not lower.');r.hi=r.g-1}
 if(R.n>=R.cfg.att)return finish(true);aiGuess();SND.guess();render()},
next:()=>R.cfg.id>0&&R.cfg.id<50?acts.play(R.cfg.id+1):show('dash'),
replay:()=>R.cfg.tag==='daily'?acts.daily():R.cfg.tag==='endless'?acts.endless():acts.play(R.cfg.id)};
document.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(a&&acts[a.dataset.a]){e.preventDefault();acts[a.dataset.a](a.dataset.v,a)}});
document.addEventListener('keydown',e=>{const t=e.target;if(e.key==='Enter'&&t.dataset&&t.dataset.enter)acts[t.dataset.enter]();else if(e.key==='Enter'&&t.id==='gi')guess()});
/* ---------- round setup ---------- */
const dailyCfg=()=>{const d=+today().replace(/-/g,''),m=[50,100,250,500,1000,3000][d%6];return{id:0,tag:'daily',name:'Daily Challenge',max:m,att:Math.ceil(Math.log2(m))+2+(d%5===1?4:0),time:d%3===0?60:0,hint:['hl','dh','oe','math'][d%4],sp:['','double','move','chaos','lim'][d%5],rw:{}}};
const endCfg=()=>{const w=U.es.wave,m=Math.min(5e6,Math.round(100*Math.pow(1.4,w))),sp=['','move','chaos','double','lim'][rnd(0,4)];return{id:-1,tag:'endless',name:'Endless · Wave '+w,max:m,att:Math.ceil(Math.log2(m))+(sp==='double'?5:2),time:w>3?Math.max(25,90-w*4):0,hint:['hl','dh','oe','math'][rnd(0,3)],sp,rw:{}}};
function startRound(c){refill();if(U.lives<=0)return show('out');const sp=c.sp,n=sp.includes('double')?2:sp.includes('phases')?3:1,s=[];
 if(!sp.includes('reverse'))while(s.length<n){const x=rnd(1,c.max);if(!s.includes(x))s.push(x)}
 R={cfg:c,sp,s,f:s.map(()=>0),att:c.att,tot:c.att,n:0,hist:[],hints:0,hc:0,mode:sp.includes('phases')?PH[0]:c.hint,mult:1,done:false,paused:false,free:c.id===19?{freeze:1}:{},stab:0,traps:[],showTraps:false,msg:'Make your guess!',mc:'',info:'',t0:Date.now(),lim:sp.includes('lim')?2:99,seq:sp.includes('phases'),ph:0,rem:0,dl:c.time?Date.now()+c.time*1000:0};
 if(sp.includes('risk')&&confirm('Double-points mode? You get only 6 attempts but score x2.')){R.att=R.tot=6;R.mult=2}
 if(sp.includes('trap'))while(R.traps.length<3){const x=rnd(1,c.max);if(!s.includes(x))R.traps.push(x)}
 if(sp.includes('reverse')){R.rev={sec:0,lo:1,hi:c.max,g:0};R.msg='Pick a secret number. Can you stump the AI?'}
 xStart();clearInterval(timerId);timerId=setInterval(tick,250);show('game')}
function tick(){if(!R||R.done||R.paused||!R.dl)return;const l=R.dl-Date.now(),e=$('#tm');if(e)e.textContent=Math.max(0,Math.ceil(l/1000))+'s';if(l<=0)finish(false,'Time ran out')}
const prime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true};
const clue=(s,i)=>[`It is ${s%2?'odd':'even'}`,`Digit sum is ${[...''+s].reduce((a,b)=>a+ +b,0)}`,`It is ${s<2?'neither prime nor composite':prime(s)?'prime':'composite'}`,`Divisible by 3: ${s%3?'no':'yes'}`,`Divisible by 5: ${s%5?'no':'yes'}`][i%5];
function fb(v,s,m){const hl=v<s?'Too low: aim higher':'Too high: aim lower',d=Math.abs(v-s)/R.cfg.max,t=d<.02?'Very close!':d<.08?'Warm':'Cold',c=v<s?'lo':'hi';
 if(m==='dist')return[t,d<.02?'hot':d<.08?'warm':'cold'];if(m==='dh')return[hl+' · '+t,c];if(m==='oe')return[hl+' · '+clue(s,0),c];if(m==='math')return[hl+' · '+clue(s,R.n),c];return[hl,c]}
function actv(v){const u=R.s.map((x,i)=>i).filter(i=>!R.f[i]);return R.seq||v==null?u[0]:u.sort((a,b)=>Math.abs(R.s[a]-v)-Math.abs(R.s[b]-v))[0]}
function guess(){if(!R||R.done||R.paused||R.rev)return;const v=+$('#gi').value,m=R.cfg.max;
 if(!Number.isInteger(v)||v<1||v>m){R.msg=`Enter a whole number from 1 to ${fmt(m)}`;R.mc='bad';return render()}
 if(R.hist.some(x=>x.g===v)){R.msg='You already tried that number';R.mc='bad';return render()}
 R.att--;R.n++;R.info='';const idx=actv(v);let hit=false;
 R.s.forEach((x,i)=>{if(!R.f[i]&&x===v&&(!R.seq||i===idx)){R.f[i]=1;hit=true}});
 if(hit){const left=R.f.filter(x=>!x).length;R.hist.push({g:v,t:'Correct'});if(!left)return finish(true);
  R.msg=`Target found! ${left} to go`;R.mc='good';if(R.seq){R.ph++;R.mode=PH[R.ph];R.info='New phase! Rules: '+M[R.mode]}SND.win()}
 else{const[t,c]=fb(v,R.s[idx],R.mode);R.msg=t;R.mc=c;R.hist.push({g:v,t});SND.guess();
  if(R.traps.includes(v)){if(U.inv.token>0){U.inv.token--;R.info='TRAP! You lost a Hint Token.'}else{R.att--;R.info='TRAP! You lost an extra attempt.'}save();SND.life()}
  if(R.sp.includes('lucky')&&R.n===3)R.info='Lucky hint: '+clue(R.s[idx],R.n);
  if(R.sp.includes('move')&&R.n%3===0){if(R.stab>0){R.stab--;R.info='Stabilizer held the target in place.'}else{R.s=R.s.map(()=>R.br?rnd(R.br[0],R.br[1]):rnd(1,m));R.info='WARNING: the target has moved!'}}
  if(R.sp.includes('chaos')&&R.n%3===0){R.mode=['hl','dist','oe','math'][rnd(0,3)];R.info='CHAOS! New rules: '+M[R.mode]}}
 xGuess(v,hit);if(R.done)return;if(R.att<=0)return finish(false,'You ran out of attempts');render()}
function hint(){if(!R||R.done||R.paused||R.rev)return;if(R.hints>=R.lim)return toast('Hint limit reached on this level.');if(!(U.inv.token>0))return toast('No Hint Tokens. Buy more in the shop.');
 U.inv.token--;R.hints++;save();const s=R.s[actv()];R.info=`Hint: ${clue(s,R.hc++)}; it lies in the ${s>R.cfg.max/2?'upper':'lower'} half`;render()}
function usePU(k){if(!R||R.done||R.paused||R.rev)return;if(!((R.free[k]||0)+(U.inv[k]||0)))return toast('You do not own this power-up.');
 const s=R.s[actv()],m=R.cfg.max;
 if(k==='scan'){if(R.scanned)return toast('Scanner already used this round.');const w=Math.max(2,Math.ceil(m/5)),lo=Math.max(1,s-rnd(0,w-1));R.info=`Scanner: the number is between ${lo} and ${Math.min(m,lo+w-1)}`;R.scanned=1}
 else if(k==='freeze'){if(!R.dl)return toast('This level has no timer.');R.dl+=10000;R.info='Time frozen: +10 seconds!'}
 else if(k==='lucky')R.info='Lucky clue: '+clue(s,R.hc++);
 else if(k==='extra'){R.att++;R.tot++;R.info='Extra Life: +1 attempt!'}
 else if(k==='dbl'){if(R.dbl)return toast('Already doubled.');R.dbl=1;R.mult*=2;R.info='Double Score active (x'+R.mult+')'}
 else if(k==='prec'){const x=prompt(`Check an interval (e.g. 20-40) between 1 and ${m}:`);const q=(x||'').split('-').map(Number);if(q.length!==2||q.some(isNaN)||q[0]>q[1])return toast('Use the format low-high.');R.info=`Precision Strike ${q[0]}–${q[1]}: ${R.s.some((t,i)=>!R.f[i]&&t>=q[0]&&t<=q[1])?'YES, it is inside!':'No, it is outside.'}`}
 else if(k==='trap'){if(!R.traps.length)return toast('No traps on this level.');R.info='Danger numbers: '+R.traps.join(', ')}
 else if(k==='stab'){if(!R.sp.includes('move'))return toast('The target is not moving here.');R.stab=2;R.info='Stabilizer active for 2 shifts.'}
 if(R.free[k]>0)R.free[k]--;else U.inv[k]--;save();SND.unlock();render()}
function aiGuess(){const r=R.rev;r.g=Math.floor((r.lo+r.hi)/2);R.n++;R.att=R.cfg.att-R.n}
/* ---------- finish ---------- */
function finish(win,why){if(!R||R.done)return;R.done=true;clearInterval(timerId);const c=R.cfg;lifeLost();U.games++;const o={win,why,b:[],t:Math.round((Date.now()-R.t0)/1000),coins:0,xp:0,stars:0,sc:0,unl:[]};
 if(win){U.wins++;U.cs++;const b=[['Level complete',100]];if(R.n===1)b.push(['First attempt',100]);if(R.att>=3)b.push(['3+ attempts left',50]);
  if(c.time&&R.dl-Date.now()>c.time*500)b.push(['Beat half the timer',50]);if(!R.hints)b.push(['No hints used',75]);if(c.sp.includes('boss'))b.push(['Boss victory',250]);if(U.cs%5===0)b.push(['5 wins in a row',500]);
  const sc=b.reduce((a,x)=>a+x[1],0)*R.mult,first=c.id>0&&!U.lv[c.id],rep=first||c.tag?1:.2;o.b=b;o.sc=sc;o.coins=Math.round(sc*rep)+(first&&c.rw.c||0);o.xp=Math.round(sc*rep);o.stars=1+(R.att>=Math.ceil(R.tot/3)?1:0)+(R.hints?0:1);
  if(R.mult>1)o.b.push(['Multiplier x'+R.mult,'']);if(!R.hints)U.nh++;if(R.n===1&&!R.rev)U.one=1;if(o.t<10)U.fast=1;
  if(c.id>0){const p=U.lv[c.id]||{};U.lv[c.id]={stars:Math.max(p.stars||0,o.stars),best:Math.max(p.best||0,sc),att:p.att?Math.min(p.att,R.n):R.n};
   if(first){const w=c.rw;if(w.p)U.inv[w.p]=(U.inv[w.p]||0)+1;if(w.t)U.inv.token=(U.inv.token||0)+w.t;if(w.b&&!U.badges.includes(w.b))U.badges.push(w.b);o.rw=w.b}
   if(c.id===U.max&&c.id<50)U.max++}
  if(c.tag==='daily'){const y=new Date(Date.now()-864e5).toLocaleDateString('en-CA');U.streak=U.daily.last===y?U.streak+1:1;U.daily={date:today(),last:today(),done:1};o.coins+=150+50*U.streak;const k=Object.keys(P)[rnd(0,7)];U.inv[k]=(U.inv[k]||0)+1;o.rw=`Daily streak ${U.streak} + free ${P[k].n}`}
  if(c.tag==='endless'){U.es.wave++;U.es.best=Math.max(U.es.best,U.es.wave-1);U.es.score+=sc}
  U.coins+=o.coins;U.xp+=o.xp;U.tot+=sc;U.high=Math.max(U.high,sc);SND.win();fx()}
 else{U.cs=0;if(c.tag==='endless'){U.es.best=Math.max(U.es.best,U.es.wave-1);U.es.wave=1}SND.lose()}
 A.forEach(a=>{if(!U.ach.includes(a[0])&&a[3]()){U.ach.push(a[0]);o.unl.push(a[1]);SND.unlock()}});save();R.out=o;show('res')}
/* ---------- views ---------- */
const V={
dash:()=>{const nx=pl()*500,pr=(U.xp%500)/5;return`<main class=wrap><div class=glass><div class=row><div><h1 class=title>Welcome, ${U.name}</h1><p class=tag>${avatar(U)} ID: ${U.name} · ${rank()} · Level ${pl()}</p></div><div class=stat><b>${fmt(U.coins)}</b>Coins</div></div>
<div class=bar title="XP"><div class=fill style="width:${pr}%"></div></div><small>${fmt(U.xp)} / ${fmt(nx)} XP</small>
<p>${U.lives>0?`<button class=gold data-a=rand>Play now</button> <button data-a=cont>Continue (Level ${Math.min(50,U.max)})</button>`:`<button data-a=go data-v=out class=gold>Recharging: see timer</button>`} <button data-a=go data-v=levels>Level selection</button>${U.lives<5?` <button class=ghost data-a=buylife ${U.coins<100?'disabled':''}>Buy a life · 100 coins</button>`:''}</p></div>
<div class=grid style="margin-top:12px">
<button class="glass card" data-a=daily><h3>Daily Challenge</h3>Streak: ${U.streak} · ${U.daily.done&&U.daily.date===today()?'Completed today':'Available'}</button>
<button class="glass card" data-a=go data-v=shop><h3>Power-ups and shop</h3>${Object.keys(P).reduce((a,k)=>a+(U.inv[k]||0),0)} power-ups · ${U.inv.token||0} tokens</button>
<button class="glass card" data-a=go data-v=ach><h3>Achievements</h3>${U.ach.length}/${A.length} unlocked</button>
<button class="glass card" data-a=go data-v=board><h3>Leaderboard</h3>Local rankings</button>
<button class="glass card" data-a=go data-v=stats><h3>Statistics and settings</h3>${U.wins}/${U.games} wins</button>
${U.lv[20]?`<button class="glass card" data-a=endless><h3>Endless mode</h3>Wave ${U.es.wave} · Best ${U.es.best}</button>`:`<div class="glass card lv locked"><h3>Endless mode</h3><span class=lock>${ico('lock',20)}</span> Beat level 20 to unlock</div>`}
<button class="glass card" data-a=logout><h3>Logout</h3>Progress is saved</button></div></main>`},
levels:()=>`<main class=wrap><h2>Select level</h2>${Z.map((z,zi)=>`<h3 class=zone>${z}</h3><div class=grid>${L.slice(zi*5,zi*5+5).map((a,j)=>{const i=zi*5+j+1,p=U.lv[i],lk=i>U.max;return`<button class="glass card lv ${lk?'locked':''}" data-a=play data-v=${i} ${lk?'aria-disabled=true':''}><div class=row><b>Level ${i}</b>${lk?`<span class=lock>${ico('lock',24)}</span>`:p?cup('#fbbf24',26):''}</div><h3>${a[0]}</h3>1–${fmt(a[1])} · ${a[2]} attempts${a[3]?' · '+a[3]+'s':''}<br>${p?`<span class=done>${'★'.repeat(p.stars)}${'☆'.repeat(3-p.stars)}</span> Best ${p.best} · ${p.att} tries`:lk?'Locked':'Ready to play'}<br><small>Reward: ${a[6].b}${a[6].c?' + '+a[6].c+' coins':''}</small></button>`}).join('')}</div>`).join('')}${back()}</main>`,
game:()=>{const c=R.cfg,z=c.id>0?Z[Math.floor((c.id-1)/5)].split(' ')[0]+' · ':'';
 return`<main class=wrap><div class=glass><div class=row><div><span class=chip>${z}${c.sp.includes('boss')?'Boss':c.tag?c.tag:'Level '+c.id}</span><h2>${c.name}</h2><small>Rules: ${M[R.mode]}${R.seq?' · Phase '+(R.ph+1)+'/3':''}${R.s.length>1&&!R.seq?' · Find both numbers':''}</small></div>
 <div class=row><div class=stat><b>1–${fmt(c.max)}</b>Range</div><div class=stat><b>${R.att}</b>Attempts</div><div class=stat><b id=tm>${c.time?Math.max(0,Math.ceil(((R.paused?R.rem:R.dl-Date.now()))/1000))+'s':'–'}</b>Timer</div></div></div>
 <div class=bar><div class=fill style="width:${(R.tot-R.att)/R.tot*100}%"></div></div>
 <div class="fb ${R.mc}" aria-live=polite>${R.msg}</div>${R.info?`<p class=ctr style="color:var(--g)">${R.info}</p>`:''}
 ${R.rev?revView():`<div class=gin><input id=gi type=number inputmode=numeric min=1 max=${c.max} placeholder="Your guess" aria-label="Your guess"><button data-a=guess>Guess</button><button class=gold data-a=hint>Hint (${U.inv.token||0})</button></div>
 <div class=pus>${Object.keys(P).map(k=>`<button data-a=pu data-v=${k} title="${P[k].d}" ${(R.free[k]||0)+(U.inv[k]||0)?'':'disabled'}>${ico(k,28)}${P[k].n} x${(R.free[k]||0)+(U.inv[k]||0)}</button>`).join('')}</div>
 <div>${R.hist.map(h=>`<span class=chip><b>${fmt(h.g)}</b> ${h.t}</span>`).join('')}</div>`}
 <p><button class=ghost data-a=pause>Pause</button> <button class=ghost data-a=restart>Restart</button> <button class=ghost data-a=exit>Exit</button></p></div>
 ${R.paused?'<div class=modal><div class="glass big"><h2>Paused</h2><button data-a=resume>Resume</button></div></div>':''}</main>`},
res:()=>{const o=R.out,c=R.cfg,sec=R.rev?R.rev.sec:R.s.join(' & ');return`<main class="wrap center"><div class="glass big ${o.win?'win':''}"><h1 class="${o.win?'':'lose'}">${o.win?'VICTORY!':'DEFEATED'}</h1><h3>${c.name}</h3>
 <p>Secret number: <b>${fmt(+R.s[0]||0)?sec:sec}</b><br>${o.win?`Attempts used: ${R.n} · Time: ${o.t}s`:o.why}</p>
 ${o.win?`<p><span class=done style="font-size:2em">${'★'.repeat(o.stars)}${'☆'.repeat(3-o.stars)}</span></p><table>${o.b.map(x=>`<tr><td>${x[0]}</td><td>${x[1]}</td></tr>`).join('')}</table><p>Score <b>${o.sc}</b> · Coins <b>+${o.coins}</b> · XP <b>+${o.xp}</b>${o.rw?`<br>Unlocked: ${cup(bcol(o.rw),20)} ${o.rw}`:''}</p>`:`<p>You lost 1 life. Lives left: ${U.lives}/5<br><i>${['Every ninja falls before rising.','So close. Try a smarter split next time!','Use hints and power-ups wisely.'][rnd(0,2)]}</i></p>`}
 ${o.unl.map(x=>`<p class=chip>Achievement unlocked: ${x}</p>`).join('')}
 <p>${U.lives<=0?`<button data-a=go data-v=out>Continue</button>`:`${o.win&&c.id>0&&c.id<50?'<button class=gold data-a=next>Next level</button> ':''}<button data-a=replay>${o.win?'Replay':'Retry'}</button> <button class=ghost data-a=go data-v=dash>Dashboard</button>`}</p></div></main>`},
out:()=>`<main class="wrap center"><div class="glass big dead"><h1 class=lose>OUT OF LIVES</h1><div class=bar><div class=fill></div></div><p>You have used all your energy!</p><p>Next 5 lives available in:</p><div class=clock id=cd>${cd()}</div><p>Take a short break. Your next adventure is waiting.</p><p>Or skip the wait:<br><button class=gold data-a=buylife ${U.coins<100?'disabled':''}>Buy 1 life · 100 coins</button><br><small>You have ${fmt(U.coins)} coins${U.coins<100?'. Not enough yet, so wait for the free recharge.':''}</small></p><button class=ghost data-a=go data-v=dash>Dashboard</button></div></main>`,
shop:()=>`<main class=wrap><h2>Power-up shop and inventory</h2><div class=grid>${Object.entries({...P,token:T}).map(([k,p])=>`<div class="glass card">${ico(k,44)}<h3>${p.n}</h3><p>${p.d}</p><p>Owned: <b>${U.inv[k]||0}</b></p><button data-a=buy data-v=${k}>Buy · ${p.c} coins</button></div>`).join('')}</div>${back()}</main>`,
ach:()=>`<main class=wrap><h2>Achievements</h2><div class=grid>${A.map(a=>{const u=U.ach.includes(a[0]);return`<div class="glass card ${u?'':'lv locked'}">${cup(a[4],40)}<h3>${a[1]}</h3>${a[2]}<br><b>${u?'Unlocked':'Locked'}</b></div>`}).join('')}</div><h3 class=zone>Trophy and badge collection</h3>${U.badges.map(b=>`<span class=chip>${cup(bcol(b),22)} ${b}</span>`).join('')||'<p>Clear levels to collect badges.</p>'}${back()}</main>`,
board:()=>{const us=Object.values(db.get());const t=(t,f,h)=>`<h3 class=zone>${t}</h3><div class=glass><table><tr><th>#</th><th>Player</th>${h}</tr>${us.sort(f).map((u,i)=>`<tr><td>${i+1}</td><td>${avatar(u)} ${u.name}</td>${t==='Overall'?`<td>${fmt(u.xp)}</td><td>${Math.min(50,u.max)}</td><td>${fmt(u.tot)}</td>`:`<td>${u.es.best}</td><td>${fmt(u.es.score)}</td>`}</tr>`).join('')}</table></div>`;
 return`<main class=wrap><h2>Leaderboard</h2>${t('Overall',(a,b)=>b.xp-a.xp,'<th>XP</th><th>Highest level</th><th>Total score</th>')}${t('Endless',(a,b)=>b.es.best-a.es.best,'<th>Best wave</th><th>Endless score</th>')}<p><small>Local players only. Replace db.get() with an API call for an online board.</small></p>${back()}</main>`},
stats:()=>`<main class=wrap><h2>Statistics and settings</h2><div class="glass grid">${[['Level',pl()],['Rank',rank()],['Total XP',fmt(U.xp)],['Coins',fmt(U.coins)],['Highest score',fmt(U.high)],['Games played',U.games],['Games won',U.wins],['Levels cleared',dn()+'/50'],['Lives',U.lives+'/5']].map(x=>`<div class=stat><b>${x[1]}</b>${x[0]}</div>`).join('')}</div><p><button data-a=mute>Sound: ${muted?'off':'on'}</button> <button class=ghost data-a=logout>Logout</button></p>${back()}</main>`};
const revView=()=>{const r=R.rev;return r.sec?`<div class=ctr><p>Your secret number: <b>${fmt(r.sec)}</b></p><h2>AI guesses: ${fmt(r.g)}</h2><button data-a=rv data-v=h>My number is higher</button> <button data-a=rv data-v=l>My number is lower</button> <button class=gold data-a=rv data-v=c>Correct</button><p><small>Beat the AI: survive ${R.cfg.att} guesses. Be honest, it checks!</small></p></div>`:`<div class=gin><input id=rs type=number min=1 max=${R.cfg.max} placeholder="Secret number 1–${R.cfg.max}" data-enter=rs><button data-a=rs>Lock it in</button></div>`};
/* ---------- boot ---------- */
(()=>{const n=sessionStorage.getItem(S)||localStorage.getItem(S),u=n&&db.get()[n];if(u){U=u;scr='dash'}render()})();