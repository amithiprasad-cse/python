'use strict';
/* NUMBER NINJA expansion: levels 21-50, 10 worlds, bosses, rarity rewards, chests, wheel, cosmetics. Loaded after script.js. */
const X={ct:'a',hw:null},RN=['Common','Rare','Epic','Legendary','Mythic'],RC=['#9ca3af','#38bdf8','#a855f7','#fbbf24','#f43f5e'];
const W=[['Learning Zone','#052e2b','#0c2a5c','#34d399','+'],['Mystery Zone','#2a1160','#0a0820','#a855f7','?'],['Danger Zone','#4a0d14','#150508','#f43f5e','!'],['Cyber Zone','#04202e','#0b0830','#22d3ee','01'],['Shadow Realm','#1b0a30','#05030d','#c084fc','~'],['Time Dimension','#2b2410','#0a1424','#fbbf24','0:'],['Chaos Universe','#3a0d3a','#0d2a3a','#f472b6','%'],['Treasure Kingdom','#3a2c05','#150f02','#facc15','$'],['Nightmare Arena','#1a0000','#000','#ef4444','x'],['Legendary Dimension','#3a2a00','#10062e','#fde047','*']];
Z.splice(0,Z.length,...W.map(w=>w[0]));
const B=[['Pixel Slime','Bounces between easy guesses.','Timer rush'],['Phantom Oracle','Speaks in riddles.','Limited hints, 60s'],['Crimson Warden','Guards the danger zone.','Limited hints, 90s'],['Cipher Overlord','Hides three codes.','3 secrets, new rules each phase'],['Shadow King','Rules from the dark.','3 phases; the secret shifts once (announced)'],['Time Lord','Bends the clock.','Time freezes and speeds up; 3 stages'],['Chaos Lord','Rules are a rumour.','3 phases, shuffled rules'],['Treasure Guardian','Sleeps on gold.','Each phase opens a chest (+300 coins)'],['Nightmare King','Fear made number.','Traps, moving target, closeness-only finale'],['Ultimate Number Ninja','The final master.','5 phases, new rules each, one emergency shield']];
L.push(
['Shadow Numbers',10000,16,0,'dh','shadow lim',{c:500,b:'Shadow Hunter Badge'}],
['The Twin Shadows',10000,28,0,'hl','double',{b:'Twin Hunter Avatar',g:'a:16'}],
['The Silent Game',20000,17,0,'hl','silent',{b:'Silent Assassin Title',g:'i:10'}],
['The Forgotten Number',50000,18,0,'hl','pre3 nohint',{c:300,b:'Memory Master Badge',g:'p:cryst,i:11'}],
['Shadow King',100000,18,90,'hl','boss lim shift pm:hl,dh,hl',{c:2000,b:'Shadow King Trophy',g:'a:17'}],
['Time Traveler',10000,16,60,'hl','tclue',{b:'Time Traveler Badge',g:'t:2'}],
['Time Freeze Trap',50000,18,90,'hl','twarp',{b:'Time Freeze Upgrade',g:'p:freeze,p:freeze,p:freeze'}],
['Past and Future',20000,16,0,'hl','past',{b:'Future Vision Power-up',g:'p:fv,p:fv'}],
['Countdown Mystery',100000,18,150,'hl','shrink',{b:'Countdown Master Title',g:'i:12'}],
['Time Lord',1000000,22,120,'hl','boss lim twarp pm:hl,dh,math',{c:3000,b:'Time Lord Trophy',g:'a:18'}],
['Random Rules',10000,16,0,'hl','chaos',{b:'Chaos Beginner Badge'}],
['Number Shuffle',10000,16,0,'hl','shuffle',{b:'Shuffle Master',g:'p:scan,p:scan'}],
['Reverse Clues',10000,16,0,'hl','rev',{b:'Reverse Master Badge'}],
['Double or Nothing',50000,18,0,'hl','wager',{b:'Risk Master Title',g:'i:13'}],
['Chaos Lord',1000000,22,0,'hl','boss lim rpm pm:hl,dh,oe,math',{c:5000,b:'Chaos Lord Trophy',g:'a:19'}],
['Hidden Treasure',20000,17,0,'hl','puzzle',{c:1000,b:'Treasure Hunter Badge'}],
['Golden Numbers',50000,18,0,'hl','gold',{b:'Golden Guess Avatar',g:'a:20'}],
['The Treasure Maze',5000,18,0,'hl','maze',{b:'Maze Master Badge'}],
['Jackpot Mystery',100000,19,0,'hl','jack',{b:'Jackpot Hunter Title',g:'i:14'}],
['Treasure Guardian',1000000,22,120,'hl','boss lim pm:hl,dh,math chest',{c:10000,b:'Treasure Guardian Trophy',g:'a:21'}],
['One Strike Challenge',100000,19,0,'hl','strike',{b:'One Shot Master Badge',g:'p:scan,p:prec'}],
['No Hint Nightmare',1000000,36,0,'band','nohint',{b:'Nightmare Survivor Badge',g:'i:8'}],
['Moving Chaos',100000,24,120,'hl','move',{b:'Chaos Survivor Title',g:'i:15'}],
['The Curse',1000000,34,150,'hl','curse',{b:'Curse Breaker Badge',g:'i:16'}],
['Nightmare King',10000000,26,120,'hl','boss lim trap move pm:hl,dh,band',{c:15000,b:'Nightmare King Trophy',g:'a:22'}],
['The Master Code',10000000,26,0,'enc','',{b:'Master Code Badge'}],
['The Final Algorithm',10000000,28,0,'hl','pm:hl,dh,oe,math,enc',{b:'Algorithm Master Title',g:'i:17'}],
['Reality Breaker',100000000,56,0,'enc','double pre3 gear',{c:20000,b:'Reality Breaker Badge',g:'i:18'}],
['The Last Guardian',1000000000,31,180,'hl','boss lim shield pm:hl,dh,math',{c:25000,b:'Guardian Trophy',g:'a:23,i:19'}],
['Ultimate Number Ninja',1000000000,34,180,'hl','boss lim shield gear pm:hl,dh,oe,math,band',{c:50000,b:'Ultimate Number Ninja Trophy',g:'a:24,i:21,f:19,h:14,x:1,c:0'}]);
Object.assign(M,{band:'Closeness bands only',enc:'High / Low + encoded clues'});
Object.assign(P,{cryst:{n:'Hint Crystal',c:200,d:'Rare: reveals a window (2% of range) holding the number.'},gscan:{n:'Golden Scanner',c:400,d:'Epic: reveals a window (0.5% of range) holding the number.'},fv:{n:'Future Vision',c:150,d:'Reveals the last digit of the secret number.'}});
Object.assign(G,{cryst:'M12 2l7 7-7 13L5 9zM5 9h14',gscan:'M12 3v5M12 16v5M3 12h5M16 12h5M12 8a4 4 0 100 8 4 4 0 000-8',fv:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6'});
/* cosmetics */
const AVN='Ninja,Cyber,Ronin,Fox,Panda,Wolf,Learning Cadet,Mystery Seer,Danger Tamer,Cyber Ghost,Shadow Hunter,Time Traveler,Chaos Jester,Treasure Hunter,Nightmare Walker,Legend Ascendant,Twin Hunter,Shadow King,Time Master,Chaos Armor,Golden Guess,Golden Armor,Dark Knight,Guardian,Legendary Ninja,Streak Phoenix,Lucky Cat,Comet,Hacker,Dragon,Void Walker,Aurora'.split(','),AR='000000'+'1111111111'+'222222'+'3333'+'112234';
const FRN='Ember,Frost,Jade,Neon,Royal,Crimson,Aurora,Void,Solar,Lunar,Storm,Plasma,Ruby,Sapphire,Emerald,Obsidian,Prism,Phoenix,Cosmic,Mythic Gold'.split(','),THN=[...W.map(w=>w[0]),'Neon Classic','Midnight','Sunset','Ocean','Golden Interface'];
const TI='Beginner Ninja,Lucky Legend,Speed Demon,Number Hacker,Shadow Hunter,Time Master,Chaos Lord,Treasure King,Nightmare Survivor,Ultimate Number Ninja,Silent Assassin,Memory Master,Countdown Master,Risk Master,Jackpot Hunter,Chaos Survivor,Curse Breaker,Algorithm Master,Reality Breaker,Guardian,Streak Legend,Level 50 Champion,Mystery Seer,Cyber Ghost'.split(','),WT=[2,22,1,23,4,5,6,7,8,9];
const TC=[...W.map(w=>[w[1],w[2]]),['#1a0a3a','#0a0820'],['#000010','#001030'],['#401a05','#150a20'],['#02303a','#041020'],['#4a3600','#1a0a40']];
for(let i=AV.length;i<32;i++)AV.push((i*37)%360);
document.head.insertAdjacentHTML('beforeend','<style>'+FRN.map((n,i)=>{const h=i*18;return`.f${i}{box-shadow:0 0 0 3px hsl(${h},90%,60%),0 0 ${6+i}px hsl(${h+40},90%,60%)!important;${i>=10?'animation:fpulse 2s infinite':''}}`}).join('')+'</style>');
const rar=(t,i)=>t==='a'?+AR[i]:Math.min(4,Math.floor(i*5/{f:20,h:15,i:24}[t]));
const ds=n=>[...''+n].reduce((a,b)=>a+ +b,0),enc=(s,i)=>['Digit sum in binary: '+ds(s).toString(2),'Secret mod 7 in hex: 0x'+(s%7).toString(16),'Last digit in binary: '+(s%10).toString(2),'Secret mod 16 in hex: 0x'+(s%16).toString(16)][i%4];
const bossI=id=>id>0&&id%5===0?id/5:0;
const bossSvg=(i,s=56)=>{const h=i*36;return`<svg width=${s} height=${s} viewBox="0 0 64 64"><path d="M12 24L${6+i%3*5} 4l12 12M52 24l${6-i%3*5} -20-12 12" fill="hsl(${h},80%,60%)"/><circle cx=32 cy=36 r=22 fill="hsl(${h},70%,35%)" stroke="hsl(${h},90%,70%)" stroke-width=2 /><ellipse cx=23 cy=32 rx=5 ry=${3+i%3} fill="#fbbf24"/><ellipse cx=41 cy=32 rx=5 ry=${3+i%3} fill="#fbbf24"/><path d="M20 46${Array.from({length:i%4+2},(_,k)=>`l${12/(i%4+2)} ${k%2?-6:6}`).join('')}" stroke="#fff" fill=none stroke-width=2 /></svg>`};
function ux(){if(!U)return;U.avs=U.avs||[0,1,2,3,4,5];U.frs=U.frs||[];U.ths=U.ths||[];U.tis=U.tis||[0];U.wd=U.wd||[];U.ti=U.ti||0;U.tk=U.tk||0;U.ch=U.ch||0;U.lt=U.lt||0;U.dxp=U.dxp||0}
function give(s){const[k,v]=s.split(':'),n=+v,own=(l,i)=>{if(U[l].includes(i)){U.coins+=100;return 0}U[l].push(i);return 1};let t='',r=0;
 if(k==='c'){U.coins+=n;t=fmt(n)+' coins'}
 else if(k==='p'){U.inv[v]=(U.inv[v]||0)+1;t=P[v].n;r=v==='cryst'?1:v==='gscan'||v==='fv'?2:0}
 else if(k==='t'){U.inv.token=(U.inv.token||0)+n;t=n+' Hint Tokens'}
 else if(k==='a'){t=(own('avs',n)?'Avatar: ':'Duplicate (+100 coins): ')+AVN[n];r=+AR[n]}
 else if(k==='f'){t=(own('frs',n)?'Frame: ':'Duplicate (+100 coins): ')+FRN[n];r=rar('f',n)}
 else if(k==='h'){t=(own('ths',n)?'Theme: ':'Duplicate (+100 coins): ')+THN[n];r=rar('h',n)}
 else if(k==='i'){own('tis',n);t='Title: '+TI[n];r=rar('i',n)}
 else if(k==='x'){U.dxp+=3;t='Double XP for 3 wins';r=2;if(n===1&&R&&R.cfg.id===50){U.champ=1;r=4}}
 else if(k==='l'){U.lt+=n;t='Extra Life Token';r=1}
 else if(k==='b'){if(!U.badges.includes(v))U.badges.push(v);t='Badge: '+v;r=1}
 else if(k==='k'){U.tk+=n;t=n+' Wheel Ticket';r=1}
 return{t,r}}
/* hooks called from script.js */
function xStart(){ux();const c=R.cfg,sp=R.sp,m=c.max;R.br=[1,m];R.pu=0;R.gc=0;R.pre=null;const s=R.s[0];
 const pm=sp.match(/pm:(\S+)/);if(pm){R.pm=pm[1].split(',');if(sp.includes('rpm'))R.pm.sort(()=>Math.random()-.5);R.pi=0;R.mode=R.pm[0]}
 if(sp.includes('nohint'))R.lim=0;R.silent=sp.includes('silent');
 if(sp.includes('pre3'))R.pre=['Clues before you start:',...[1,2,3].map(i=>clue(s,i))];
 if(sp.includes('past')){const p=rnd(1,m);R.pre=[`Last round's number was ${fmt(p)}`,`The secret is ${s>p?'greater':'smaller'} than it`,`The gap between them has digit sum ${ds(Math.abs(s-p))}`]}
 if(sp.includes('puzzle')){const a=rnd(2,6),b=rnd(2,6),d=ds(s)-a*b;R.pre=[`Puzzle: the secret's digit sum = ${a}×${b} ${d>=0?'+ '+d:'− '+(-d)}`]}
 if(/\brev\b/.test(sp))R.pre=['High/Low hints are REVERSED on guesses 1–3, normal on 4–6, and so on.'];
 if(sp.includes('gear'))R.free={...R.free,scan:1,prec:1,cryst:1};
 if(sp.includes('strike'))R.strikes=0;
 if(sp.includes('shuffle'))shuf();
 if(sp.includes('maze')){R.mz={lo:1,hi:m,st:0};R.pre=['Pick the right door 3 times. A wrong door costs 1 attempt.']}
 if(sp.includes('jack')){do R.jp=rnd(1,m);while(R.jp===s);R.pre=['A hidden jackpot number (+1000 coins) lurks in this range.']}
 if(sp.includes('wager')){const mx=Math.min(U.coins,500),w=mx>0?Math.max(0,Math.min(mx,Math.floor(+prompt(`Wager 0–${mx} coins? Win doubles it, loss forfeits it.`,'0')||0))):0;R.wg=w;U.coins-=w;save();R.pre=['Wager: '+w+' coins']}
 if(sp.includes('boss')){R.intro=true;R.paused=true;R.rem=c.time*1000}}
function shuf(){const m=R.cfg.max,s=R.s[0],w=Math.ceil(m*rnd(20,60)/100),lo=Math.max(1,s-rnd(0,w));R.dsp=[lo,Math.min(m,lo+w)]}
function rr(){const e=$('#gi'),v=e&&e.value;render();const n=$('#gi');if(n&&v)n.value=v}
function xGuess(v,hit){const sp=R.sp,c=R.cfg;if(R.silent&&!hit)R.info='';
 if(R.pm){const n=R.pm.length,p=Math.min(n-1,Math.floor(R.n/Math.ceil(R.tot/n)));if(p!==R.pi){R.pi=p;R.mode=R.pm[p];R.info=`PHASE ${p+1}/${n}${p===n-1&&sp.includes('boss')?' · BOSS RAGE':''}! Rules: ${M[R.mode]}`;
  if(sp.includes('shift')&&p===2){R.s=[rnd(R.br[0],R.br[1])];R.info+=' · The secret SHIFTED (still inside your known range).'}
  if(sp.includes('chest')){U.coins+=300;R.gc+=300;R.info+=' · Chest opened: +300 coins'}}}
 if(!hit){
  if(sp.includes('strike')&&R.pb&&(v<R.pb[0]||v>R.pb[1])){R.strikes++;R.info='STRIKE! That number was already ruled out.';if(R.strikes>=2)return finish(false,'Two strikes: you guessed a ruled-out number twice')}
  if(sp.includes('curse')){const k=rnd(0,2);if(k===0&&R.dl){R.dl-=5000;R.info='CURSE: lost 5 seconds'}else if(k===1&&U.inv.token>0){U.inv.token--;R.info='CURSE: lost a Hint Token'}else{R.att--;R.info='CURSE: lost an attempt'}}
  if(sp.includes('shrink')&&R.dl){R.dl-=3000;R.info='Countdown: -3 seconds'}
  if(sp.includes('gold')&&Math.random()<.3){const g=rnd(10,50)*(1+R.n);U.coins+=g;R.gc+=g;R.info='Golden guess! +'+g+' coins'}
  if(v===R.jp&&!R.jh){R.jh=1;U.coins+=1000;R.gc+=1000;R.info='JACKPOT! +1000 coins'}
  if(!R.silent&&c.id>0&&R.n>1&&Math.random()<.1){const e=rnd(0,3),s=R.s[0];if(e===0){R.info+=' · LUCKY EVENT: '+clue(s,R.n)}else if(e===1){U.coins+=40;R.gc+=40;R.info+=' · TREASURE EVENT: +40 coins'}else if(e===2){R.info+=` · MYSTERY EVENT: the secret ends in an ${s%2?'odd':'even'} digit`}else if(R.dl){R.dl-=3000;R.info+=' · TRAP EVENT: -3 seconds'}}}
 if(sp.includes('shuffle')){shuf()}
 R.pb=null;if(R.att<=0&&sp.includes('shield')&&!R.sh){R.sh=1;R.att=3;R.tot+=3;R.info='EMERGENCY SHIELD: +3 attempts!'}save()}
function xTick(){if(!R||R.done||R.paused||!R.dl)return;const el=Date.now()-R.t0,sp=R.sp;
 if(sp.includes('tclue')){const k=Math.floor(el/15000);if(k>(R.tcs||0)){R.tcs=k;R.info='NEW TIME CLUE: '+clue(R.s[0],k+1);rr()}}
 if(sp.includes('twarp')){const k=Math.floor(el/12000);if(k>(R.tws||0)){R.tws=k;if(Math.random()<.5||R.dl-Date.now()<12000){R.dl+=4000;R.info='TIME FREEZE: +4 seconds'}else{R.dl-=4000;R.info='TIME SPEEDS UP: -4 seconds'}rr()}}}
/* wrappers */
const fb0=fb;fb=function(v,s,m){R.pb=R.br.slice();if(m!=='dist'&&m!=='band'){v<s?R.br[0]=Math.max(R.br[0],v+1):R.br[1]=Math.min(R.br[1],v-1)}
 if(m==='band'){const d=Math.abs(v-s)/R.cfg.max,Bd=[.5,.25,.125,.0625,.03,.015,.007,.003,.001,.0005],b=Bd.filter(x=>d<=x).pop();return[b?'Within '+b*100+'%':'More than 50% away',!b?'cold':Bd.indexOf(b)>5?'hot':'warm']}
 const r=fb0(v,s,m==='enc'?'hl':m);if(m==='enc')r[0]+=' · '+enc(s,R.n);
 if(/\brev\b/.test(R.sp)&&Math.floor((R.n-1)/3)%2===0)r[0]='(REVERSED) '+r[0].replace('Too low: aim higher','T').replace('Too high: aim lower','Too low: aim higher').replace('T','Too high: aim lower');return r};
const tick0=tick;tick=function(){tick0();xTick()};
const guess0=guess;guess=function(){if(R&&R.mz&&R.mz.st<3)return toast('Choose a door first.');guess0()};acts.guess=guess;
const pu0=usePU,tot=()=>Object.values(U.inv).reduce((a,b)=>a+b,0)+Object.values(R.free).reduce((a,b)=>a+b,0);
usePU=function(k){if(!R||R.done||R.paused||R.rev)return;if(['cryst','gscan','fv'].includes(k)){if(!((R.free[k]||0)+(U.inv[k]||0)))return toast('You do not own this power-up.');const s=R.s[actv()],m=R.cfg.max;
  if(k==='fv')R.info='Future Vision: the last digit is '+s%10;else{const w=Math.max(2,Math.ceil(m*(k==='cryst'?.02:.005))),lo=Math.max(1,s-rnd(0,w-1));R.info=`${P[k].n}: the number is between ${lo} and ${Math.min(m,lo+w-1)}`}
  if(R.free[k]>0)R.free[k]--;else U.inv[k]--;R.pu++;save();SND.unlock();return render()}
 const b=tot();pu0(k);if(tot()<b)R.pu++};acts.pu=usePU;
const rs0=acts.resume;acts.resume=()=>{if(R.intro){R.intro=false;R.t0=Date.now()}rs0()};
const fin0=finish;finish=function(win,why){if(!R||R.done)return;const c=R.cfg,first=win&&c.id>0&&!U.lv[c.id],cs0=U.cs;fin0(win,why);const o=R.out;o.xr=[];const add=s=>{const g=give(s);o.xr.push(g);if(g.r>=3)fx()};
 if(R.wg){if(win){U.coins+=R.wg*2;o.b.push(['Wager won',R.wg*2])}else o.b.push(['Wager lost',-R.wg])}if(R.gc)o.b.push(['Treasure coins found',R.gc]);
 if(win){const bonus=(n,t,k)=>{U.coins+=k;o.coins+=k;o.b.push([t,k])};
  if(R.n===1&&!R.rev)bonus(1,'Perfect: one attempt',150);if(!R.hints)bonus(1,'Perfect: no hints',50);if(!R.pu)bonus(1,'Perfect: no power-ups',75);if(c.sp.includes('boss')&&!R.hints&&!R.pu)bonus(1,'Flawless boss',200);
  if(U.dxp>0){U.xp+=o.xp;o.xp*=2;U.dxp--;o.b.push(['Double XP active',''])}
  if(first){if(c.rw.g)c.rw.g.split(',').forEach(add);if(c.id%5===0||c.id%4===0||c.sp.includes('chest')){U.ch++;o.chest=1}if(bossI(c.id))U.tk++;
   const wi=Math.floor((c.id-1)/5);if([1,2,3,4,5].every(j=>U.lv[wi*5+j])&&!U.wd.includes(wi)){U.wd.push(wi);U.coins+=500*(wi+1);o.xr.push({t:`WORLD COMPLETE: ${W[wi][0]}! +${fmt(500*(wi+1))} coins`,r:3});['a:'+(6+wi),'f:'+wi,'h:'+wi,'i:'+WT[wi],'b:'+W[wi][0]+' Trophy'].forEach(add);fx()}}
  if(cs0+1===3)add('c:200');if(cs0+1===5)add('p:cryst');if(cs0+1===10)add('a:25');if(cs0+1===20)add('i:20'),add('b:Legendary Streak Badge');
  A.forEach(a=>{if(!U.ach.includes(a[0])&&a[3]()){U.ach.push(a[0]);o.unl.push(a[1])}})}
 save();render()};
/* achievements */
A.push(['c50','Ultimate Number Ninja','Complete all 50 levels',()=>dn()>=50,'#fde047']);W.forEach((w,i)=>A.push(['w'+i,w[0]+' Conqueror','Complete every level in '+w[0],()=>U.wd&&U.wd.includes(i),w[3]]));
/* actions */
Object.assign(acts,{ctab:v=>{X.ct=v;render()},
 eq:v=>{const[k,n]=[v[0],+v.slice(2)],l={a:'avs',f:'frs',h:'ths',i:'tis'}[k];if(n>=0&&!U[l].includes(n))return toast('Locked');const f={a:'av',f:'fr',h:'th',i:'ti'}[k];if(n<0)delete U[f];else U[f]=n;save();render()},
 door:v=>{const z=R.mz,mid=Math.floor((z.lo+z.hi)/2),s=R.s[0];if((v==='h')!==(s>mid)){R.att--;R.info='Wrong door! The way was '+(s>mid?'upper':'lower')+'. -1 attempt.';if(R.att<=0)return finish(false,'You got lost in the maze')}else R.info='Correct door!';if(s>mid)z.lo=mid+1;else z.hi=mid;z.st++;R.br=[z.lo,z.hi];R.mc=z.st>=3?'good':'';render()},
 lifetok:()=>{if(!(U.lt>0)||U.lives>=5)return toast(U.lives>=5?'Lives already full.':'No Life Tokens.');U.lt--;U.lives++;U.rechargeAt=0;save();SND.unlock();show(scr==='out'?'dash':scr)},
 chest:()=>{X.cr=null;show('chest')},
 open:()=>{if(!(U.ch>0))return;U.ch--;const r=Math.random()*100,g=r<45?'c:'+rnd(100,400):r<65?'p:'+Object.keys(P)[rnd(0,7)]:r<77?'t:3':r<85?'a:'+rnd(26,31):r<92?'x:1':'b:Treasure Badge';X.cr=give(g);if(X.cr.r>=2)fx();SND.win();save();render()},
 wheel:()=>show('wheel'),
 spin:()=>{if(X.sp)return;if(U.tk>0)U.tk--;else if(U.coins>=150)U.coins-=150;else return toast('You need a ticket or 150 coins.');let r=Math.random()*100,i=0;for(;i<WH.length-1&&r>=WH[i][2];i++)r-=WH[i][2];X.sp=1;X.wr=null;render();
  const el=$('#wh');requestAnimationFrame(()=>{el.style.transform=`rotate(${360*5-(i+.5)*360/WH.length}deg)`});
  setTimeout(()=>{const g=WH[i][1]==='rare'?'p:'+['cryst','gscan','fv'][rnd(0,2)]:WH[i][1];X.wr=give(g);X.sp=0;if(X.wr.r>=2)fx();SND.win();save();render()},3200)}});
const WH=[['100 coins','c:100',30],['500 coins','c:500',15],['1000 coins','c:1000',8],['Extra Life Token','l:1',10],['Rare power-up','rare',17],['Double XP (3 wins)','x:0',17],['JACKPOT 5000','c:5000',3]];
const rl=g=>g?`<p class=rar style="border-color:${RC[g.r]};padding:10px;color:${RC[g.r]}"><b>${RN[g.r]}</b>: ${g.t}</p>`:'';
/* views */
const rn0=render;render=function(){ux();rn0();theme()};
function theme(){if(!U)return;const wi=R&&(scr==='game'||scr==='res')&&R.cfg.id>0?Math.floor((R.cfg.id-1)/5):-1,t=typeof U.th==='number'?U.th:wi,c=TC[t]||['#2a1160','#0a0820'];document.body.style.background=`radial-gradient(circle at 20% 0,${c[0]},${c[1]} 60%) fixed`;const sy=wi>=0?W[wi][4]:'';if(X.sy!==sy){X.sy=sy;document.querySelectorAll('#bg span').forEach(e=>e.textContent=sy?sy+rnd(1,9):rnd(1,99))}}
V.levels=()=>`<main class=wrap><h2>World map</h2>${W.map((w,wi)=>{const cl=[1,2,3,4,5].filter(j=>U.lv[wi*5+j]).length;return`<h3 class=zone style="color:${w[3]}">World ${wi+1}: ${w[0]} ${U.wd.includes(wi)?'(Complete)':''}</h3><div class=bar title="World progress"><div class=fill style="width:${cl*20}%;background:${w[3]}"></div></div><small>${cl}/5 cleared · reward: trophy, avatar, frame, theme, title, ${fmt(500*(wi+1))} coins</small><div class=grid>${L.slice(wi*5,wi*5+5).map((a,j)=>{const i=wi*5+j+1,p=U.lv[i],lk=i>U.max,b=bossI(i);return`<button class="glass card lv ${lk?'locked':''}" style="border-color:${w[3]}" data-a=play data-v=${i}><div class=row><b>${b?'BOSS ':''}Level ${i}</b>${lk?`<span class=lock>${ico('lock',24)}</span>`:p?cup('#fbbf24',26):b?bossSvg(b,32):''}</div><h3>${a[0]}</h3>1–${fmt(a[1])} · ${a[2]} attempts${a[3]?' · '+a[3]+'s':''}<br>${p?`<span class=done>${'★'.repeat(p.stars)}${'☆'.repeat(3-p.stars)}</span> Best ${p.best} · ${p.att} tries`:lk?'Locked':'Ready'}<br><small>Reward: ${a[6].b}${a[6].c?' + '+fmt(a[6].c)+' coins':''}</small></button>`}).join('')}</div>`}).join('')}${back()}</main>`;
const g0=V.game;V.game=()=>{let h=g0();const c=R.cfg,sp=R.sp,b=sp.includes('boss')?bossI(c.id):0;let x='';
 if(b){const hp=R.seq?R.f.filter(q=>!q).length/R.s.length*100:Math.max(3,(R.br[1]-R.br[0]+1)/c.max*100);x+=`<div class=row>${bossSvg(b,56)}<div style="flex:1;min-width:180px"><b>${B[b-1][0]}</b> <small>${B[b-1][2]}</small><div class=bar title="Boss HP"><div class=fill style="width:${hp}%;background:var(--r)"></div></div>${R.pm?`<small>Phase ${R.pi+1}/${R.pm.length}</small>`:''}</div></div>`}
 if(R.pre)x+=`<p class=chip>${R.pre.join(' · ')}</p>`;
 if(R.mz&&R.mz.st<3){const z=R.mz,mid=Math.floor((z.lo+z.hi)/2),s=R.s[0];x+=`<div class=glass><b>Door ${z.st+1}/3</b> · Clue: the secret is ${s>mid?'above':'at or below'} ${fmt(mid)}.<br><button data-a=door data-v=l>Door A: ${fmt(z.lo)}–${fmt(mid)}</button> <button data-a=door data-v=h>Door B: ${fmt(mid+1)}–${fmt(z.hi)}</button></div>`}
 h=h.replace('<div class="fb ',x+'<div class="fb ');
 if(R.dsp)h=h.replace(/<b>1–[\d,]+<\/b>Range/,`<b>${fmt(R.dsp[0])}–${fmt(R.dsp[1])}</b>Range (secret inside; edges shift)`);
 if(sp.includes('shadow'))h=h.replace('<b>1–','<b id=rng>1–').replace('<div class=glass>','<div class="glass shadowfx">');
 if(R.intro&&b)h=h.replace('<h2>Paused</h2><button data-a=resume>Resume</button>',`<h2>BOSS BATTLE</h2>${bossSvg(b,96)}<h3>${B[b-1][0]}</h3><p>${B[b-1][1]}<br><b>Mechanic:</b> ${B[b-1][2]}</p><button class=gold data-a=resume>Fight!</button>`).replace('class="glass big"','class="glass big pulse"');
 if(R.silent)h=h.replace(/<p class=ctr style="color:var\(--g\)">.*?<\/p>/,'');return h};
const r0=V.res;V.res=()=>{let h=r0();const o=R.out,k=h.lastIndexOf('<p><button');const e=(o.xr||[]).map(rl).join('')+(o.chest&&U.ch>0?'<p><button class=gold data-a=chest>Open mystery chest ('+U.ch+')</button></p>':'');return k<0?h:h.slice(0,k)+e+h.slice(k)};
const d0=V.dash;V.dash=()=>d0().replace('<button class="glass card" data-a=logout>',`<button class="glass card" data-a=go data-v=custom><h3>Customize</h3>Avatars, frames, themes, titles</button><button class="glass card" data-a=chest><h3>Mystery chests</h3>${U.ch} waiting</button><button class="glass card" data-a=wheel><h3>Lucky Wheel</h3>${U.tk} tickets · 150 coins per spin</button>${U.lt?`<button class="glass card" data-a=lifetok><h3>Life Token</h3>Use one (${U.lt}) for +1 life</button>`:''}<button class="glass card" data-a=logout>`);
const o0=V.out;V.out=()=>o0().replace('Or skip the wait:<br>','Or skip the wait:<br>'+(U.lt?`<button data-a=lifetok>Use Life Token (${U.lt})</button><br>`:''));
const s0=V.shop;V.shop=()=>s0().replace('<p><button class=ghost data-a=go data-v=dash>Back',`<h3 class=zone>Reward inventory</h3><span class=chip>Life Tokens ${U.lt}</span><span class=chip>Wheel tickets ${U.tk}</span><span class=chip>Chests ${U.ch}</span><span class=chip>Double XP wins ${U.dxp}</span><span class=chip>Hint Tokens ${U.inv.token||0}</span><p><button class=ghost data-a=go data-v=dash>Back`);
V.chest=()=>`<main class="wrap center"><div class="glass big"><h2>Mystery chest</h2>${X.cr?`<div class=pulse>${rl(X.cr)}</div>`:`<div class=chest>${ico('cup',80)}</div>`}<p>Chests waiting: <b>${U.ch}</b></p>${U.ch>0?'<button class=gold data-a=open>Open chest</button>':'<p>Win boss levels and every 4th level to earn chests.</p>'}<p><small>Odds: coins 45%, power-up 20%, hint tokens 12%, avatar 8%, Double XP 7%, badge 8%.</small></p>${back()}</div></main>`;
V.wheel=()=>`<main class="wrap center"><div class="glass big"><h2>Lucky Wheel</h2><div class=ptr></div><div id=wh style="background:conic-gradient(${WH.map((w,i)=>`hsl(${i*51},80%,45%) ${i*100/WH.length}% ${(i+1)*100/WH.length}%`).join(',')})"></div><p>${U.tk} tickets · ${fmt(U.coins)} coins</p>${rl(X.wr)}<button class=gold data-a=spin ${X.sp?'disabled':''}>Spin (ticket or 150 coins)</button><table>${WH.map(w=>`<tr><td>${w[0]}</td><td>${w[2]}%</td></tr>`).join('')}</table><small>Odds are fixed and shown above. Tickets come from first-clearing boss levels.</small>${back()}</div></main>`;
V.custom=()=>{const T4={a:['Avatars',AVN,'avs'],f:['Frames',FRN,'frs'],h:['Themes',THN,'ths'],i:['Titles',TI,'tis']},k=X.ct,[nm,ar,l]=T4[k],cur={a:U.av,f:U.fr,h:U.th,i:U.ti}[k];
 return`<main class=wrap><h2>Customize</h2><div class=tabs>${Object.entries(T4).map(([q,t])=>`<button class="${q===k?'on':''}" data-a=ctab data-v=${q}>${t[0]}</button>`).join('')}</div><p><small>Cosmetics never change gameplay. Earn them from worlds, bosses, streaks, chests and the wheel.</small></p><div class=grid>${k==='f'||k==='h'?`<button class="glass card" data-a=eq data-v=${k}:-1><h3>${k==='f'?'No frame':'Auto (world theme)'}</h3>${cur===undefined?'Equipped':'Equip'}</button>`:''}${ar.map((n,i)=>{const own=U[l].includes(i),r=rar(k,i);return`<div class="glass card rar" style="border-color:${RC[r]}">${k==='a'?avatar({av:i,name:n}):k==='f'?avatar({av:U.av,name:U.name,fr:i}):k==='h'?`<div style="height:28px;border-radius:8px;background:linear-gradient(90deg,${TC[i][0]},${TC[i][1]})"></div>`:''}<h3>${n}</h3><small style="color:${RC[r]}">${RN[r]}</small><br>${own?`<button class=sm data-a=eq data-v=${k}:${i}>${cur===i?'Equipped':'Equip'}</button>`:'<small>Locked</small>'}</div>`}).join('')}</div>${back()}</main>`};
ux();render();