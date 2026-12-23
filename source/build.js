const fs=require('fs'),nm='node_modules/';
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const inl=s=>esc(s.trim()).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
let fits={};try{fits=JSON.parse(fs.readFileSync('fits.json'))}catch{}
function fig(j){const o=JSON.parse(j),W=430,H=400,[x0,x1]=o.x,[y0,y1]=o.y,m=16;
 const X=v=>+(m+(v-x0)/(x1-x0)*(W-2*m)).toFixed(1),Y=v=>+(H-m-(v-y0)/(y1-y0)*(H-2*m)).toFixed(1);
 const ev=e=>new Function('x','with(Math){return '+e+'}'),C={p:'#de5c8e',k:'#141214',g:'#a3969c'};
 const path=(f,a,b)=>{let d='',pen=0;for(let i=0;i<=120;i++){const x=a+(b-a)*i/120,y=f(x);if(!isFinite(y)||y>y1+(y1-y0)*.02||y<y0-(y1-y0)*.02){pen=0;continue}d+=(pen?'L':'M')+X(x)+' '+Y(y);pen=1}return d};
 let s=o.an=='riemann'||o.an=='sweep'?'<g class="an"></g>':'';for(const [f,g,a,b,c] of o.sh||[]){const F=ev(f),G=ev(g);let p=[];for(let i=0;i<=60;i++){const x=a+(b-a)*i/60;p.push(X(x)+','+Y(F(x)))}for(let i=60;i>=0;i--){const x=a+(b-a)*i/60;p.push(X(x)+','+Y(G(x)))}s+=`<polygon class="sh" points="${p.join(' ')}" fill="${c?'#ddd3d8':'#f8c9da'}"/>`}
 if(o.bar){const [f,a,b,n]=o.bar,F=ev(f),w=(b-a)/n;for(let i=0;i<n;i++){const x=a+i*w,y=F(x+w);s+=`<rect x="${X(x)}" y="${Y(y)}" width="${(X(x+w)-X(x)).toFixed(1)}" height="${(Y(0)-Y(y)).toFixed(1)}" fill="#f8c9da" stroke="#fff" stroke-width="2"/>`}}
 const ax=Math.min(Math.max(0,x0),x1),ay=Math.min(Math.max(0,y0),y1);
 s+=`<path d="M${m} ${Y(ay)}H${W-m}M${X(ax)} ${H-m}V${m}" stroke="#141214" stroke-width="1.5"/>`;
 if(!o.nt){const st=(x1-x0)>14?2:1;for(let i=Math.ceil(x0);i<=x1;i+=st)if(i)s+=`<path d="M${X(i)} ${Y(ay)-4}v8" stroke="#141214"/><text x="${X(i)}" y="${Math.min(H-1,Y(ay)+20)}" font-size="14" text-anchor="middle">${String(i).replace('-','−')}</text>`;
  const sy=(y1-y0)>14?5:(y1-y0)>7?2:1;for(let i=Math.ceil(y0/sy)*sy;i<=y1;i+=sy)if(i)s+=`<path d="M${X(ax)-4} ${Y(i)}h8" stroke="#141214"/><text x="${X(ax)-(ax==x0?-9:8)}" y="${Y(i)+5}" font-size="14" text-anchor="${ax==x0?'start':'end'}">${String(i).replace('-','−')}</text>`}
 s+=`<text x="${W-m}" y="${Y(ay)-8}" font-size="17" font-style="italic" text-anchor="end">${o.xl||'x'}</text><text x="${X(ax)+8}" y="${m+8}" font-size="17" font-style="italic">${o.yl||'y'}</text>`;
 for(const [a,b,c,d] of o.dash||[])s+=`<path d="M${X(a)} ${Y(b)}L${X(c)} ${Y(d)}" stroke="#6b5f65" stroke-width="1.5" stroke-dasharray="6 5"/>`;
 for(const [f,c,a,b] of o.f||[])s+=`<path class="c" pathLength="1" d="${path(ev(f),a??x0,b??x1)}" fill="none" stroke="${C[c||'p']}" stroke-width="${c=='g'?2:3.5}" stroke-linejoin="round"/>`;
 if(o.pl)s+=`<polyline class="c" pathLength="1" points="${o.pl.map(([a,b])=>X(a)+','+Y(b)).join(' ')}" fill="none" stroke="${C.p}" stroke-width="3"/>`+o.pl.map(([a,b])=>`<circle cx="${X(a)}" cy="${Y(b)}" r="5" fill="${C.k}"/>`).join('');
 if(o.an)s+=o.an=='riemann'||o.an=='sweep'?'':'<g class="an"></g>';
 for(const [a,b,t] of o.p||[])s+=`<circle class="pt" cx="${X(a)}" cy="${Y(b)}" r="6" fill="#141214"/>`+(t?`<text x="${X(a)+10}" y="${Y(b)-8}" font-size="17">${t}</text>`:'');
 for(const [a,b,t] of o.o||[])s+=`<circle cx="${X(a)}" cy="${Y(b)}" r="6" fill="#fff" stroke="${C.p}" stroke-width="3"/>`+(t?`<text x="${X(a)+10}" y="${Y(b)+22}" font-size="17">${t}</text>`:'');
 for(const [a,b,t] of o.t||[])s+=`<text x="${X(a)}" y="${Y(b)}" font-size="17" stroke="#fff" stroke-width="4" paint-order="stroke">${t}</text>`;
 return `<div class="fig"><svg viewBox="0 0 ${W} ${H}"${o.an?` data-an="${o.an}" data-r="${[x0,x1,y0,y1]}"`:''} role="img" aria-label="กราฟประกอบ" fill="#141214" font-family="Plex Looped">${s}</svg>${o.an?'<div class="rp">คลิกกราฟเพื่อเล่นซ้ำ</div>':''}</div>`}
const T=[];let t,h,sl,hn=0;
for(const l of ['a','b','c'].map(f=>fs.readFileSync(`src/${f}.txt`,'utf8')).join('\n').split('\n')){
 if(!l.trim()||l.startsWith('%%'))continue;
 if(l.startsWith('#T')){const [n,name,obj,src]=l.slice(2).split(' | ').map(s=>s.trim());t={n,name,obj,src,H:[]};T.push(t)}
 else if(l.startsWith('#H')){h={n:++hn,name:l.slice(2).trim(),S:[]};t.H.push(h)}
 else if(/^[=?!] /.test(l)){sl={k:l[0],title:l.slice(2),L:[]};h.S.push(sl)}
 else sl.L.push(l)}
function render(L,step){let o='',i=0,n=0;while(i<L.length){const l=L[i];
 if(l.startsWith('- ')){o+='<ul>';while(i<L.length&&L[i].startsWith('- ')){const x=L[i++].slice(2);o+=`<li${/^\(\d\)/.test(x)?' class="n"':''}>${inl(x)}</li>`}o+='</ul>';continue}
 if(l.startsWith('| ')){const R=[];while(i<L.length&&L[i].startsWith('| ')){R.push(L[i].trim().replace(/^\|/,' ').replace(/\|$/,' ').replace(/ \| \| /g,' |  | ').split(/ \| /));i++}
  const hd=/[ก-๙]/.test(R[0].join('').replace(/\$[^$]*\$/g,''))||!R[0][0].trim();
  o+='<table>'+R.map((r,j)=>'<tr>'+r.map(c=>hd&&!j?`<th>${inl(c)}</th>`:`<td>${inl(c)}</td>`).join('')+'</tr>').join('')+'</table>';continue}
 if(l.startsWith('D: ')){const k=l.indexOf(' | ');o+=`<div class="d"><b class="t">${inl(l.slice(3,k))}</b><div>${inl(l.slice(k+3))}</div></div>`}
 else if(l.startsWith('N: '))o+=`<p class="note"><b>ข้อควรระวัง</b> ${inl(l.slice(3))}</p>`.replace('<b>ข้อควรระวัง</b> ',/^N: (อย่า|ระวัง|ใช้ .*ทันที|ไม่มี|หาอนุพันธ์ของเศษ|ฝาก|ถ้า|เมื่อ|\$x\^x|\$\+|\$f\x27)/.test(l)?'<b>ระวัง</b> ':'<b>สังเกต</b> ');
 else if(l.startsWith('> '))o+=`<div class="st f" data-n="${++n}">${inl(l.slice(2))}</div>`;
 else o+=`<p>${inl(l)}</p>`;
 i++}return o}
let out='',pg=0;const sec=(c,id,b)=>{pg++;out+=`<section class="s ${c}${fits[id]?' fit'+fits[id]:''}" id="${id}">${b}</section>\n`};
let cv='';{const f=x=>470-210*Math.sin((x-430)/250)-(x-430)*.12;let d='',a='';for(let x=560;x<=1280;x+=10){d+=(d?'L':'M')+x+' '+f(x).toFixed(1)}
 cv+='<g id="cvb" fill="#de5c8e"></g>';cv+=`<path class="c" pathLength="1" d="${d}" fill="none" stroke="#fff" stroke-width="7"/>`}
sec('cv','start',`<svg viewBox="0 0 1280 720" aria-hidden="true">${cv}</svg><div class="in"><h1>Calculus<br>for Business<br>(2301119)</h1><p style="font-size:30px">16 หัวข้อ 50 ชั่วโมง</p><small>เรียบเรียงจากเอกสารของ รศ.ทิพวัลย์ และ ผศ.ดร.รตินันท์</small></div>`);
const by={};for(const t of T)(by[t.n]??=[]).push(t);
const rng=t=>t.H.length>1?`${t.H[0].n}–${t.H.at(-1).n}`:`${t.H[0].n}`;
sec('pl','plan',`<div class="top"><span>วิชา 2301119</span></div><div class="head"><h2>แผนการสอน 50 ชั่วโมง</h2></div><div class="body" style="flex-direction:column;gap:12px"><div class="g">${T.map(t=>`<a href="#t${t.n}-${t.H[0].n}"><b>${t.n}</b><span>${inl(t.name)}</span><span>${t.H.length} ชม.</span></a>`).join('')}</div><p class="note">เรียงตามลำดับที่สอน: กฎลูกโซ่ (6) มาก่อนอนุพันธ์โดยปริยาย (5) และอินทิกรัลส่วนของหัวข้อ 8 อยู่หลังหัวข้อ 10 เพราะต้องใช้ความรู้ก่อนหน้า</p></div>`);
let toc='';
for(const t of T){
 sec('dv',`t${t.n}-${t.H[0].n}`,`<div class="in"><h2>${inl(t.name).replace("ค่ารายปี","<span style=\"white-space:nowrap\">ค่ารายปี</span>")}</h2><p>${inl(t.obj)}</p><div class="hrs">${t.H.map(h=>`<span>ชั่วโมงที่ ${h.n}&ensp;${inl(h.name)}</span>`).join('')}</div></div><div class="big${t.n>9?" two":""}" aria-hidden="true">${t.n}</div>`);
 toc+=`<section><h3>${t.n}. ${inl(t.name)}</h3>`;
 for(const h of t.H){toc+=`<a href="#h${h.n}-1"><span>${h.n}</span>${inl(h.name)}</a>`;
  h.S.forEach((s,i)=>{const top=`<div class="top"><span>${t.n}. ${inl(t.name)}</span><span>ชั่วโมงที่ ${h.n}</span></div>`,id=`h${h.n}-${i+1}`;
   const fl=s.L.filter(l=>l.startsWith('@fig')).map(l=>fig(l.slice(5))).join(''),L=s.L.filter(l=>!l.startsWith('@fig')),pn=`<div class="pg">${pg+1}</div>`;
   if(s.k==='=')sec('co',id,`${top}<div class="head"><h2>${inl(s.title)}</h2></div><div class="body"><div class="txt">${render(L)}</div>${fl}</div>${pn}`);
   else if(s.k==='?'){const a=L.findIndex(l=>l.startsWith('> '));sec('ex',id,`<div class="prob">${top}<div class="head"><h2>ตัวอย่าง: ${inl(s.title)}</h2></div><div class="q">${render(L.slice(0,a))}</div></div><div class="body"><div class="txt">${render(L.slice(a))}</div>${fl}</div>${pn}`)}
   else sec('pr',id,`${top}<div class="head"><h2>ลองทำ: ${inl(s.title)}</h2></div><div class="body"><div class="txt">${L.map(l=>{const [q,a]=l.split(' || ');if(!a)throw l;return `<div class="it"><div class="q">${inl(q)}</div><div class="a f">${inl(a)}</div></div>`}).join('')}</div></div><div class="hint">คลิกที่ข้อเพื่อเปิดหรือปิดเฉลย</div>`)})}
 toc+='</section>'}
const b64=f=>fs.readFileSync(f).toString('base64');let ff='';
for(const [fam,p,ws] of [['Plex Thai','ibm-plex-sans-thai',[600,700]],['Plex Looped','ibm-plex-sans-thai-looped',[400,600]]])for(const w of ws)for(const [sub,ur] of [['thai','U+02D7,U+0303,U+0331,U+0E01-0E5B,U+200C-200D,U+25CC'],['latin','U+0000-00FF,U+2000-206F,U+2190-2193,U+2212,U+2215']])
 ff+=`@font-face{font-family:"${fam}";font-weight:${w};src:url(data:font/woff2;base64,${b64(`${nm}@fontsource/${p}/files/${p}-${sub}-${w}-normal.woff2`)}) format("woff2");unicode-range:${ur}}\n`;
let kc=fs.readFileSync(nm+'katex/dist/katex.min.css','utf8').replace(/@font-face\{[^}]*\}/g,m=>{const f=m.match(/fonts\/([\w-]+\.woff2)/)[1];return /Fraktur|SansSerif|Typewriter|Main-BoldItalic|Math-BoldItalic/.test(f)?'':m.replace(/src:[^}]*/,`src:url(data:font/woff2;base64,${b64(nm+'katex/dist/fonts/'+f)}) format("woff2")`)});
const R=(s,k,v)=>s.replace(k,()=>v);
let p=fs.readFileSync('tpl.html','utf8');p=R(p,'/*FONTS*/',ff);p=R(p,'/*KATEXCSS*/',kc);p=R(p,'<!--SLIDES-->',out);p=R(p,'<!--TOC-->',toc);p=R(p,'/*KATEXJS*/',fs.readFileSync(nm+'katex/dist/katex.min.js','utf8').replace(/<\/script/g,'<\\/script'));
fs.writeFileSync('index.html',p);console.log(pg,'slides',hn,'hours',(p.length/1e6).toFixed(2)+'MB',T.map(t=>t.n+':'+t.H.length).join(' '))
