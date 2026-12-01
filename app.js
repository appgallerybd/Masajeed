(()=>{
'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RL={imam:'ইমাম',muazzin:'মুয়াজ্জিন',khadem:'খাদেম',other:'অন্যান্য'};
const FIELDS=['mis','name','father','mother','role','instId','inst','nid','status','mobile','bank','acc','union','ward','verify','branch','routing'];
// header matching (order matters)
const RX=[['verify',/ভ্যারিফিকেশন|ভেরিফিকেশন|verif/],['father',/পিতা|father/],['mother',/মাতা|mother/],['instId',/প্রতিষ্ঠান.*(আইডি|id)/],['inst',/প্রতিষ্ঠান|institution/],['nid',/জাতীয়|nid/],['status',/স্ট্যাটাস|status/],['mis',/এমআইএস|মআইএস|mis/],['mobile',/মোবাইল|ফোন|mobile/],['bank',/ব্যাংক|ব্যাঙ্ক|এমএফএস|bank/],['acc',/কাউন্ট|account|হিসাব/],['union',/ইউনিয়ন|থানা|পৌর|union/],['ward',/ওয়ার্ড|ward/],['branch',/শাখা|branch/],['routing',/রাউটিং|routing/],['role',/পদবী|পদবি|designation/],['name',/^নাম|^name/]];
const SEC=[['ব্যক্তিগত তথ্য',[['name','নাম'],['father','পিতার নাম'],['mother','মাতার নাম'],['nid','জাতীয় পরিচয়পত্র নম্বর'],['mobile','মোবাইল']]],['প্রতিষ্ঠান ও পদবী',[['role','পদবী'],['inst','প্রতিষ্ঠানের নাম'],['instId','প্রতিষ্ঠানের আইডি'],['union','ইউনিয়ন/থানা/পৌরসভা'],['ward','ওয়ার্ড'],['mis','এম আই এস নম্বর'],['status','স্ট্যাটাস'],['verify','ভেরিফিকেশন স্ট্যাটাস']]],['ব্যাংক তথ্য',[['bank','ব্যাংক/এমএফএস'],['acc','অ্যাকাউন্ট নম্বর'],['branch','শাখার নাম'],['routing','রাউটিং নম্বর']]]];
const P={
settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
plus:'<path d="M12 5v14"/><path d="M5 12h14"/>',
download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/>',
back:'<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',

grid:'<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',
search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5"/><path d="M12 3v12"/>',
info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
undo:'<path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/>',
redo:'<path d="M21 7v6h-6"/><path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3L21 13"/>',
history:'<path d="M3 3v5h5"/><path d="M3.05 13A9 9 0 1 0 6 5.3L3 8"/><path d="M12 7v5l4 2"/>',
pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
landmark:'<path d="M3 22h18"/><path d="M6 18v-7"/><path d="M10 18v-7"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M12 2 20 7H4z"/>',
trash:'<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>'};
const ic=(n,s=22)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${P[n]}</svg>`;
const bn=n=>Number(n).toLocaleString('bn-BD');
const en=s=>String(s).replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d));
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ld=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{toast('স্টোরেজ পূর্ণ — ডেটা শুধু এই সেশনে থাকবে')}};
const S={data:ld('bd',[]),progs:ld('bp',[]),calls:ld('bpc',{}),hist:ld('bph',[]),redo:[],pid:null,np:null,tab:'dashboard',
 f:{beneficiaries:{q:'',u:'',x:'all'},programme:{q:'',u:'',x:'all'}},lim:{beneficiaries:40,programme:40}};
let tt;
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),3200)}
function cv(v){if(typeof v==='number')return Number.isInteger(v)?BigInt(v).toString():String(v);return String(v??'').normalize('NFC').trim()}
const norm=s=>cv(s).toLowerCase().replace(/[\s\/\\()\-_.\u200c\u200d]/g,'');
function mob(v){let d=en(v).replace(/\D/g,'');if(d.startsWith('880'))d=d.slice(2);if(d.length===10&&d[0]==='1')d='0'+d;return d.length>=10&&d.length<=11?d:v}
function roleOf(r){if(/ইমাম/.test(r))return'imam';if(/জ্জ[িেী]|জ্জ্/.test(r))return'muazzin';if(/খাদ/.test(r))return'khadem';return'other'}
function parse(wb){
 const out=[];
 wb.SheetNames.forEach(sn=>{
  const rows=XLSX.utils.sheet_to_json(wb.Sheets[sn],{header:1,defval:'',raw:true});
  let hi=-1,map={};
  for(let i=0;i<Math.min(rows.length,15)&&hi<0;i++){
   const m={},used=new Set();
   rows[i].forEach((h,c)=>{const n=norm(h);if(!n)return;const r=RX.find(([f,re])=>!used.has(f)&&re.test(n));if(r){m[c]=r[0];used.add(r[0])}});
   if(Object.keys(m).length>=4){hi=i;map=m}
  }
  if(hi<0)return;
  for(let i=hi+1;i<rows.length;i++){
   const o={};FIELDS.forEach(f=>o[f]='');
   Object.entries(map).forEach(([c,f])=>o[f]=cv(rows[i][c]));
   if(!o.name&&!o.mobile&&!o.nid)continue;
   o.mobile=mob(o.mobile);o.role_=o.role;o.role=roleOf(o.role);
   out.push(o);
  }
 });
 const seen={};
 out.forEach(o=>{o.title=o.role_;delete o.role_;let k=o.mis||o.nid||(o.name+'|'+o.instId);seen[k]=(seen[k]||0)+1;if(seen[k]>1)k+='#'+seen[k];o.key=k;
  o._s=en([o.inst,o.name,o.mobile,o.nid].join(' ')).toLowerCase()});
 return out;
}
function save(){sv('bd',S.data);sv('bp',S.progs);sv('bpc',S.calls);sv('bph',S.hist.slice(-100))}
// ---------- Dashboard ----------
function dash(){
 const el=$('#dashboard'),d=S.data;
 $('#sub').textContent=d.length?`মোট ${bn(d.length)} জনের তথ্য`:'কোনো ডেটা নেই';
 if(!d.length){el.innerHTML=`<div class="empty">${ic('upload',46)}<h2>এক্সেল ফাইল আপলোড করুন</h2><p>নির্ধারিত কলামের এক্সেল (.xlsx) আপলোড করলেই সব ডেটা পুরো অ্যাপে যুক্ত হয়ে যাবে।</p><button class="btn" data-up>${ic('upload',18)} ফাইল নির্বাচন করুন</button></div>`;return}
 const c={imam:0,muazzin:0,khadem:0,other:0},U={},M=new Set();
 d.forEach(x=>{c[x.role]++;if(x.instId||x.inst)M.add(x.instId||x.inst);const u=x.union||'অনির্ধারিত';(U[u]=U[u]||{imam:0,muazzin:0,khadem:0,other:0,t:0})[x.role]++;U[u].t++});
 const st=[['pin','মোট ইউনিয়ন ও পৌরসভা',Object.keys(U).length,'u'],['landmark','মোট মসজিদ',M.size,'m'],['user','মোট ইমাম',c.imam,'imam'],['user','মোট মুয়াজ্জিন',c.muazzin,'muazzin'],['user','মোট খাদেম',c.khadem,'khadem']];
 const T=d.length,ks=Object.keys(RL).filter(k=>c[k]);let acc=0;
 const seg=ks.map(k=>{const p=c[k]/T*100,s=`<circle r="15.9155" cx="21" cy="21" fill="none" class="s-${k}" stroke-width="5" stroke-dasharray="${p} ${100-p}" stroke-dashoffset="${-acc}"/>`;acc+=p;return s}).join('');
 const mx=Math.max(...Object.values(U).map(u=>u.t));
 const bars=Object.entries(U).sort((a,b)=>b[1].t-a[1].t).map(([n,u])=>`<div class="br"><div class="bl"><span>${esc(n)}</span><b>${bn(u.t)}</b></div><div class="bt" style="width:${Math.max(u.t/mx*100,4)}%">${ks.filter(k=>u[k]).map(k=>`<i class="b-${k}" style="flex:${u[k]}"></i>`).join('')}</div></div>`).join('');
 el.innerHTML=`<div class="grid">${st.map(s=>`<div class="st r-${s[3]}"><div class="gi">${ic(s[0],22)}</div><b>${bn(s[2])}</b><span>${s[1]}</span></div>`).join('')}</div>
 <div class="box"><h2>পদবী অনুযায়ী সামারি (পাই চার্ট)</h2><div class="pie"><svg viewBox="0 0 42 42"><g transform="rotate(-90 21 21)">${seg}</g><text x="21" y="22.5" text-anchor="middle" font-size="7" font-weight="700" fill="#0f172a">${bn(T)}</text><text x="21" y="28" text-anchor="middle" font-size="3" fill="#64748b">মোট</text></svg>
 <div class="lg">${ks.map(k=>`<div><i class="b-${k}"></i>${RL[k]} — <b>${bn(c[k])}</b> (${bn(Math.round(c[k]/T*100))}%)</div>`).join('')}</div></div></div>
 <div class="box"><h2>ইউনিয়ন/পৌরসভা ভিত্তিক সামারি (বার চার্ট)</h2>${bars}</div>`;
}
// ---------- Lists ----------
function shell(t){hb();if(t==='programme'&&!cp())return plist();
 const el=$('#'+t),f=S.f[t],ms=t==='programme'?new Set(cp().members):null,us=[...new Set(S.data.filter(x=>!ms||ms.has(x.key)).map(x=>x.union).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'bn'));
 if(!S.data.length){el.innerHTML=`<div class="empty">${ic('upload',46)}<h2>কোনো ডেটা নেই</h2><button class="btn" data-up>${ic('upload',18)} এক্সেল আপলোড করুন</button></div>`;return}
 const ch=t==='programme'?[['all','সব'],['todo','বাকি'],['done','কল সম্পন্ন']]:[['all','সব'],['imam','ইমাম'],['muazzin','মুয়াজ্জিন'],['khadem','খাদেম']];
 el.innerHTML=(t==='programme'?phead():'')+
 `<div class="fl"><div class="sr">${ic('search',18)}<input data-q type="search" placeholder="মসজিদ, নাম, মোবাইল বা এনআইডি দিয়ে খুঁজুন" value="${esc(f.q)}"></div>
 <select data-u><option value="">সব ইউনিয়ন/পৌরসভা</option>${us.map(u=>`<option ${u===f.u?'selected':''}>${esc(u)}</option>`).join('')}</select></div>
 <div class="chips">${ch.map(c=>`<button data-x="${c[0]}" class="${f.x===c[0]?'on':''}">${c[1]}</button>`).join('')}</div>
 <div class="cnt"></div><div class="list"></div><button class="btn more" hidden data-more>আরও দেখান</button>`;
 list(t);
}
function list(t){
 if(!S.data.length)return;
 const el=$('#'+t),f=S.f[t],q=en(f.q).toLowerCase().trim(),a=[],MS=new Set(t==='programme'?(cp()?.members||[]):[]);
 S.data.forEach((x,i)=>{
  if(f.u&&x.union!==f.u)return;if(t==='programme'&&!MS.has(x.key))return;
  if(t==='beneficiaries'){if(f.x!=='all'&&x.role!==f.x)return}
  else{const d=isC(x.key);if((f.x==='todo'&&d)||(f.x==='done'&&!d))return}
  if(q&&!x._s.includes(q))return;
  a.push(i)});
 const sl=a.slice(0,S.lim[t]);
 el.querySelector('.cnt').textContent=`${bn(a.length)} জন পাওয়া গেছে`;
 el.querySelector('.list').innerHTML=sl.length?sl.map(i=>t==='programme'?pcard(i):bcard(i)).join(''):'<div class="empty">কোনো তথ্য পাওয়া যায়নি</div>';
 el.querySelector('[data-more]').hidden=a.length<=sl.length;
 if(t==='programme')prog();
}
const bcard=i=>{const x=S.data[i];return`<article class="card r-${x.role}"><div class="hd"><span class="badge">${x.title||RL[x.role]}</span><button class="ib sm" data-d="${i}" aria-label="বিস্তারিত">${ic('info',20)}</button></div><h3>${esc(x.name)}</h3><p>${ic('landmark',15)}${esc(x.inst)||'—'}</p><p>${ic('pin',15)}${esc(x.union)||'—'}${x.ward?' · ওয়ার্ড '+esc(x.ward):''}</p><p>${ic('phone',15)}${esc(x.mobile)||'—'}</p></article>`};
const pcard=i=>{const x=S.data[i],d=isC(x.key);return`<article class="card r-${x.role} ${d?'done':''}"><div class="cw"><input type="checkbox" class="ck" data-c="${i}" ${d?'checked':''} aria-label="কল করা হয়েছে"><div class="mid"><span class="badge">${x.title||RL[x.role]}</span><h3 style="margin-top:6px">${esc(x.name)}</h3><p>${ic('landmark',15)}${esc(x.inst)||'—'}</p><p>${ic('phone',15)}${esc(x.mobile)||'—'}</p></div><a class="call ${x.mobile?'':'off'}" href="tel:${esc(x.mobile)}" aria-label="কল করুন">${ic('phone',20)}</a></div></article>`};
// ---------- Detail popup ----------
function detail(i){
 const x=S.data[i];
 $('#modal').innerHTML=`<div class="sheet r-${x.role}"><div class="sh"><div><h3>${esc(x.name)}</h3><span>${esc(x.title||RL[x.role])} · ${esc(x.inst)}</span></div><button class="ib" data-close aria-label="বন্ধ">${ic('x',20)}</button></div>
 ${SEC.map(s=>`<div class="ds"><h5>${s[0]}</h5>${s[1].map(([k,l])=>`<div class="dr"><span>${l}</span><b>${esc(k==='role'?x.title:x[k])||'—'}</b></div>`).join('')}</div>`).join('')}
 ${x.mobile?`<a class="btn" href="tel:${esc(x.mobile)}">${ic('phone',18)} কল করুন</a>`:''}</div>`;
 $('#modal').classList.add('open');
}
// ---------- Programmes ----------
const PAL=['#10b981','#6366f1','#f59e0b','#06b6d4','#ec4899','#84cc16','#ef4444','#8b5cf6','#14b8a6','#f97316'];
const cp=()=>S.progs.find(p=>p.id===S.pid);
const isC=k=>!!(S.calls[S.pid]||{})[k];
function hb(){$('#hbtn').hidden=!(S.tab==='programme'&&S.pid&&cp())}
function apply(p,k,v){const o=S.calls[p]=S.calls[p]||{};if(v)o[k]=1;else delete o[k]}
function toggle(i,v){
 const x=S.data[i];apply(S.pid,x.key,v);
 S.hist.push({p:S.pid,k:x.key,n:x.name,v,t:Date.now()});if(S.hist.length>100)S.hist.shift();
 S.redo=S.redo.filter(h=>h.p!==S.pid);save();list('programme');hp();
}
function pop(a){for(let i=a.length-1;i>=0;i--)if(a[i].p===S.pid)return a.splice(i,1)[0]}
function undo(){const h=pop(S.hist);if(!h)return;apply(h.p,h.k,!h.v);S.redo.push(h);save();list('programme');hp()}
function redo(){const h=pop(S.redo);if(!h)return;apply(h.p,h.k,h.v);S.hist.push(h);save();list('programme');hp()}
function hp(){
 const my=S.hist.filter(h=>h.p===S.pid),l=my.slice(-5).reverse(),can=S.redo.some(h=>h.p===S.pid),tm=t=>new Date(t).toLocaleTimeString('bn-BD',{hour:'2-digit',minute:'2-digit'});
 $('#hpanel').innerHTML=`<h4>সাম্প্রতিক ৫টি কার্যক্রম</h4><div class="ur"><button data-undo ${my.length?'':'disabled'}>${ic('undo',17)} Undo</button><button data-redo ${can?'':'disabled'}>${ic('redo',17)} Redo</button></div>`+
 (l.length?l.map(h=>`<div class="hi"><i style="background:${h.v?'#10b981':'#f59e0b'}"></i><div>${esc(h.n)}<small>${h.v?'কল সম্পন্ন চিহ্নিত':'চিহ্ন সরানো হয়েছে'} · ${tm(h.t)}</small></div></div>`).join(''):'<div class="hi none">কোনো কার্যক্রম নেই</div>');
}
function pd(p){
 const m=new Map(S.data.map(x=>[x.key,x])),c=S.calls[p.id]||{},U={};let t=0,n=0;
 p.members.forEach(k=>{const x=m.get(k);if(!x)return;const u=x.union||'অনির্ধারিত',o=U[u]=U[u]||{n:u,t:0,c:0};o.t++;t++;if(c[k]){o.c++;n++}});
 return{t,c:n,U:Object.values(U).sort((a,b)=>b.t-a.t)};
}
function prog(){
 const p=cp();if(!p||!$('#pgt'))return;
 const d=pd(p),pct=d.t?Math.round(d.c/d.t*100):0;let acc=0;
 $('#pgt').textContent=`কল সম্পন্ন: ${bn(d.c)} / ${bn(d.t)}`;$('#pgp').textContent=bn(pct)+'%';$('#pgb').style.width=pct+'%';
 const seg=d.c?d.U.map((u,i)=>{if(!u.c)return'';const q=u.c/d.c*100,s=`<circle r="15.9155" cx="21" cy="21" fill="none" stroke="${PAL[i%PAL.length]}" stroke-width="5" stroke-dasharray="${q} ${100-q}" stroke-dashoffset="${-acc}"/>`;acc+=q;return s}).join(''):'<circle r="15.9155" cx="21" cy="21" fill="none" stroke="#e2e8f0" stroke-width="5"/>';
 $('#pch').innerHTML=`<div class="box"><h2>ইউনিয়ন ভিত্তিক কল (পাই চার্ট)</h2><div class="pie"><svg viewBox="0 0 42 42"><g transform="rotate(-90 21 21)">${seg}</g><text x="21" y="23" text-anchor="middle" font-size="6" font-weight="700" fill="#0f172a">${bn(d.c)}/${bn(d.t)}</text></svg><div class="lg">${d.U.map((u,i)=>`<div><i style="background:${PAL[i%PAL.length]}"></i>${esc(u.n)} — <b>${bn(u.c)}</b></div>`).join('')}</div></div></div>
 <div class="box"><h2>ইউনিয়ন ভিত্তিক অগ্রগতি (বার চার্ট)</h2>${d.U.map(u=>`<div class="br"><div class="bl"><span>${esc(u.n)}</span><b>${bn(u.c)}/${bn(u.t)}</b></div><div class="tk"><i style="width:${u.t?u.c/u.t*100:0}%"></i></div></div>`).join('')}</div>`;
}
function phead(){
 const p=cp();
 return`<div class="ph r-u"><button class="ib sm" data-back aria-label="ফিরে যান">${ic('back',20)}</button><h2>${esc(p.name)}</h2><button class="ib sm" data-exp aria-label="ছবি এক্সপোর্ট">${ic('download',20)}</button><button class="ib sm" data-dp="${p.id}" aria-label="প্রোগ্রাম মুছুন">${ic('trash',20)}</button></div>
 <div class="prog"><div class="pt"><span id="pgt"></span><b id="pgp"></b></div><div class="pb"><i id="pgb"></i></div></div><div id="pch"></div>`;
}
function plist(){
 const el=$('#programme');hb();
 if(!S.data.length){el.innerHTML=`<div class="empty">${ic('upload',46)}<h2>আগে এক্সেল আপলোড করুন</h2><button class="btn" data-up>${ic('upload',18)} এক্সেল আপলোড করুন</button></div>`;return}
 el.innerHTML=`<button class="btn" data-np>${ic('plus',18)} নতুন প্রোগ্রাম তৈরি করুন</button><div class="list" style="margin-top:14px">${S.progs.length?S.progs.map(p=>{const d=pd(p),pc=d.t?Math.round(d.c/d.t*100):0;return`<article class="card r-u" data-op="${p.id}"><div class="hd"><span class="badge">${bn(d.t)} জনকে ফোন</span><button class="ib sm" data-dp="${p.id}" aria-label="মুছুন">${ic('trash',18)}</button></div><h3>${esc(p.name)}</h3><p>${ic('phone',15)}কল সম্পন্ন ${bn(d.c)} / ${bn(d.t)} (${bn(pc)}%)</p><div class="tk" style="margin-top:10px"><i style="width:${pc}%"></i></div></article>`}).join(''):'<div class="empty">কোনো প্রোগ্রাম নেই — নতুন প্রোগ্রাম তৈরি করুন</div>'}</div>`;
}
function oprog(id){S.pid=id;S.f.programme={q:'',u:'',x:'all'};S.lim.programme=40;shell('programme');hp();scrollTo(0,0)}
function dprog(id){
 const p=S.progs.find(x=>x.id===id);if(!p||!confirm(`"${p.name}" প্রোগ্রামটি মুছে ফেলবেন?`))return;
 S.progs=S.progs.filter(x=>x.id!==id);delete S.calls[id];S.hist=S.hist.filter(h=>h.p!==id);S.redo=S.redo.filter(h=>h.p!==id);
 if(S.pid===id)S.pid=null;save();shell('programme');toast('প্রোগ্রাম মুছে ফেলা হয়েছে');
}
function settings(){
 $('#modal').innerHTML=`<div class="sheet r-u"><div class="sh"><div><h3>সেটিংস</h3><span>ডেটা ব্যবস্থাপনা</span></div><button class="ib" data-close aria-label="বন্ধ">${ic('x',20)}</button></div><div class="ds"><button class="srow" data-up>${ic('upload',24)}<div><b>ডেটা আপলোড</b><small>এক্সেল ফাইল থেকে তথ্য যুক্ত করুন</small></div></button><button class="srow dng" data-clear>${ic('trash',24)}<div><b>ডেটা ডিলিট</b><small>সব তথ্য, প্রোগ্রাম ও কল রেকর্ড মুছে যাবে</small></div></button></div></div>`;
 $('#modal').classList.add('open');
}
// new programme
function nf(){const n=S.np,q=en(n.q).toLowerCase().trim();return S.data.filter(x=>(!n.u.size||n.u.has(x.union))&&(n.x==='all'||x.role===n.x)&&(!q||x._s.includes(q)))}
function nc(){$('#nsel').textContent=`নির্বাচিত ${bn(S.np.sel.size)} জন · তালিকায় ${bn(nf().length)} জন`}
function nl(){
 const a=nf();nc();
 $('#npl').innerHTML=a.slice(0,150).map(x=>`<label class="nr r-${x.role}"><input type="checkbox" class="ck" data-s="${esc(x.key)}" ${S.np.sel.has(x.key)?'checked':''}><div><b>${esc(x.name)}</b><small>${esc(x.inst)} · ${esc(x.union)}</small></div></label>`).join('')+(a.length>150?'<div class="cnt">আরও দেখতে সার্চ/ফিল্টার ব্যবহার করুন</div>':'');
}
function np(){
 S.np={q:'',u:new Set(),x:'imam',sel:new Set()};
 const us=[...new Set(S.data.map(x=>x.union).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'bn'));S.np.us=us;
 $('#modal').innerHTML=`<div class="sheet r-u"><div class="sh"><div><h3>নতুন প্রোগ্রাম</h3><span>কাদের ফোন দিতে হবে নির্ধারণ করুন</span></div><button class="ib" data-close aria-label="বন্ধ">${ic('x',20)}</button></div>
 <div class="ds"><input class="tin" data-pn placeholder="প্রোগ্রামের নাম" maxlength="80">
 <div class="nrow"><input class="tin" type="number" inputmode="numeric" min="1" data-cnt placeholder="কতজনকে ফোন দিতে হবে?"><button class="btn" data-pick>নির্ধারণ</button></div>
 <div class="sr">${ic('search',18)}<input data-nq type="search" placeholder="মসজিদ, নাম, মোবাইল বা এনআইডি"></div>
 <div class="chips wrap" id="nun" style="margin-top:8px"><button data-nu="all" class="on">সব ইউনিয়ন</button>${us.map((u,i)=>`<button data-nu="${i}">${esc(u)}</button>`).join('')}</div>
 <div class="chips" id="nchips">${[['all','সব'],['imam','ইমাম'],['muazzin','মুয়াজ্জিন'],['khadem','খাদেম']].map(c=>`<button data-nx="${c[0]}" class="${c[0]==='imam'?'on':''}">${c[1]}</button>`).join('')}</div>
 <div class="cnt"><span id="nsel"></span> <button class="lnk" data-sa>ফিল্টারকৃত সব</button> <button class="lnk" data-sn>বাতিল</button></div>
 <div class="npl" id="npl"></div></div><button class="btn" data-save>${ic('plus',18)} প্রোগ্রাম তৈরি করুন</button></div>`;
 $('#modal').classList.add('open');nl();
}
function pick(){
 const N=parseInt(en($('[data-cnt]').value),10);
 if(!(N>0))return toast('কতজনকে ফোন দিতে হবে তার সংখ্যা লিখুন');
 const a=nf(),G={};
 a.forEach(x=>{const u=x.union||'অনির্ধারিত';(G[u]=G[u]||[]).push(x)});
 const names=Object.keys(G).sort((p,q)=>p.localeCompare(q,'bn')),sel=[],cnt={};
 // প্রতি রাউন্ডে প্রতিটি ইউনিয়ন থেকে একজন করে নেওয়া হয় — ফলে সংখ্যা সমানভাবে ভাগ হয়
 for(let r=0;sel.length<N&&names.some(n=>G[n].length>r);r++)
  for(const n of names){if(sel.length>=N)break;const x=G[n][r];if(x){sel.push(x.key);cnt[n]=(cnt[n]||0)+1}}
 S.np.sel=new Set(sel);nl();
 toast((N>a.length?`তালিকায় মাত্র ${bn(a.length)} জন আছে। `:'')+names.filter(n=>cnt[n]).map(n=>`${n}: ${bn(cnt[n])}`).join(' · '));
}
function savep(){
 const n=$('[data-pn]').value.trim();
 if(!n)return toast('প্রোগ্রামের নাম লিখুন');
 if(!S.np.sel.size)return toast('কমপক্ষে একজনকে সিলেক্ট করুন');
 const p={id:Date.now().toString(36),name:n,created:Date.now(),members:[...S.np.sel]};
 S.progs.unshift(p);save();$('#modal').classList.remove('open');oprog(p.id);toast(`"${n}" প্রোগ্রাম তৈরি হয়েছে`);
}
// export progress as image
const rr=(g,x,y,w,h,r,c)=>{g.fillStyle=c;g.beginPath();g.roundRect?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h);g.fill()};
async function exp(){
 const p=cp();if(!p)return;
 const d=pd(p),L=d.U.length,pct=d.t?Math.round(d.c/d.t*100):0;
 try{await document.fonts.load('600 24px "Hind Siliguri"')}catch(e){}
 const F='"Hind Siliguri","Noto Sans Bengali",sans-serif',W=1080,pb=Math.max(400,L*34+110),H=480+pb+L*58;
 const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
 const T=(t,x,y,f,col,al)=>{g.font=f+' '+F;g.fillStyle=col;g.textAlign=al||'left';g.fillText(t,x,y)};
 g.fillStyle='#f1f5f9';g.fillRect(0,0,W,H);
 const gr=g.createLinearGradient(0,0,W,0);gr.addColorStop(0,'#0f766e');gr.addColorStop(1,'#064e3b');g.fillStyle=gr;g.fillRect(0,0,W,170);
 T(p.name,50,86,'700 46px','#fff');
 T('কল অগ্রগতি রিপোর্ট · '+new Date().toLocaleDateString('bn-BD',{day:'numeric',month:'long',year:'numeric'}),50,132,'400 26px','#ffffffcc');
 [['মোট',bn(d.t),'#0891b2'],['কল সম্পন্ন',bn(d.c),'#059669'],['বাকি',bn(d.t-d.c),'#d97706'],['অগ্রগতি',bn(pct)+'%','#9333ea']].forEach((s,i)=>{const x=50+i*250;rr(g,x,200,230,112,22,'#fff');T(s[1],x+115,255,'700 44px',s[2],'center');T(s[0],x+115,295,'400 22px','#64748b','center')});
 rr(g,50,345,980,22,11,'#e2e8f0');if(pct)rr(g,50,345,Math.max(22,980*pct/100),22,11,'#10b981');
 T('ইউনিয়ন ভিত্তিক কল (পাই চার্ট)',50,425,'700 30px','#0f172a');
 const cx=260,cy=620,r=135;g.lineWidth=52;
 if(d.c){let a=-Math.PI/2;d.U.forEach((u,i)=>{if(!u.c)return;const n=u.c/d.c*2*Math.PI;g.strokeStyle=PAL[i%PAL.length];g.beginPath();g.arc(cx,cy,r,a,a+n);g.stroke();a+=n})}
 else{g.strokeStyle='#e2e8f0';g.beginPath();g.arc(cx,cy,r,0,7);g.stroke()}
 T(bn(d.c)+'/'+bn(d.t),cx,cy+14,'700 40px','#0f172a','center');
 d.U.forEach((u,i)=>{const y=470+i*34;g.fillStyle=PAL[i%PAL.length];g.fillRect(480,y-16,20,20);T(`${u.n} — ${bn(u.c)} জন`,512,y,'400 24px','#0f172a')});
 const y1=420+pb;T('ইউনিয়ন ভিত্তিক অগ্রগতি (বার চার্ট)',50,y1,'700 30px','#0f172a');
 d.U.forEach((u,i)=>{const y=y1+30+i*58;T(u.n,50,y+22,'400 24px','#0f172a');T(`${bn(u.c)}/${bn(u.t)}`,1030,y+22,'600 24px','#475569','right');rr(g,50,y+32,980,14,7,'#e2e8f0');if(u.c)rr(g,50,y+32,Math.max(14,980*u.c/u.t),14,7,'#10b981')});
 c.toBlob(b=>{
  const fn=p.name.replace(/[\\\/:*?"<>|]/g,'_')+'.png',f=new File([b],fn,{type:'image/png'});
  if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],title:p.name}).catch(()=>{});
  else{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=fn;document.body.appendChild(a);a.click();a.remove();toast('ছবি ডাউনলোড হচ্ছে')}
 },'image/png');
}
document.addEventListener('click',e=>{
 const g=s=>e.target.closest(s);let b;
 if(g('[data-settings]'))return settings();
 if(g('[data-np]'))return np();
 if(g('[data-back]')){S.pid=null;$('#hpanel').classList.remove('open');return shell('programme')}
 if(g('[data-exp]'))return exp();
 if(b=g('[data-dp]'))return dprog(b.dataset.dp);
 if(b=g('[data-op]'))return oprog(b.dataset.op);
 if(b=g('[data-nx]')){S.np.x=b.dataset.nx;$$('#nchips button').forEach(c=>c.classList.toggle('on',c===b));return nl()}
 if(b=g('[data-nu]')){const v=b.dataset.nu,u=S.np.u,N=S.np.us;v==='all'?u.clear():(u.has(N[v])?u.delete(N[v]):u.add(N[v]));$$('#nun button').forEach(c=>{const k=c.dataset.nu;c.classList.toggle('on',k==='all'?!u.size:u.has(N[k]))});return nl()}
 if(g('[data-pick]'))return pick();
 if(g('[data-sa]')){nf().forEach(x=>S.np.sel.add(x.key));return nl()}
 if(g('[data-sn]')){S.np.sel.clear();return nl()}
 if(g('[data-save]'))return savep();
});
document.addEventListener('input',e=>{if(e.target.matches('[data-nq]')){S.np.q=e.target.value;nl()}});
document.addEventListener('change',e=>{
 const t=e.target;
 if(t.matches('[data-s]')){t.checked?S.np.sel.add(t.dataset.s):S.np.sel.delete(t.dataset.s);nc()}
});
// ---------- Upload ----------
function upload(file){
 if(!file)return;
 if(typeof XLSX==='undefined'){toast('এক্সেল লাইব্রেরি লোড হয়নি — ইন্টারনেট সংযোগ দেখুন');return}
 const r=new FileReader();
 r.onload=e=>{
  try{
   const d=parse(XLSX.read(e.target.result,{type:'array'}));
   if(!d.length){toast('কলামের হেডিং মেলেনি — ফাইলের প্রথম সারিতে নির্ধারিত হেডিং থাকতে হবে');return}
   S.data=d;S.hist=[];S.redo=[];S.f.beneficiaries={q:'',u:'',x:'all'};S.f.programme={q:'',u:'',x:'all'};
   save();renderAll();toast(`${bn(d.length)} জনের তথ্য যুক্ত হয়েছে ✓`);
  }catch(err){console.error(err);toast('ফাইলটি পড়া যায়নি — সঠিক এক্সেল ফাইল দিন')}
 };
 r.readAsArrayBuffer(file);
}
function renderAll(){$('#modal').classList.remove('open');dash();shell('beneficiaries');shell('programme');hp();tab(S.tab)}
function tab(t){
 S.tab=t;$$('.tab').forEach(e=>e.classList.toggle('on',e.id===t));$$('.nav button').forEach(b=>b.classList.toggle('on',b.dataset.tab===t));
 hb();$('#hpanel').classList.remove('open');scrollTo(0,0);
}
// ---------- Events ----------
document.addEventListener('click',e=>{
 const g=s=>e.target.closest(s);
 if(g('[data-up]'))return $('#file').click();
 if(g('[data-clear]')){if(confirm('সব ডেটা, প্রোগ্রাম ও কল রেকর্ড মুছে ফেলবেন?')){S.data=[];S.progs=[];S.calls={};S.hist=[];S.redo=[];S.pid=null;save();renderAll();toast('ডেটা মুছে ফেলা হয়েছে')}return}
 let b;
 if(b=g('[data-tab]'))return tab(b.dataset.tab);
 if(b=g('[data-d]'))return detail(+b.dataset.d);
 if(g('[data-close]')||e.target.id==='modal')return $('#modal').classList.remove('open');
 if(g('#hbtn'))return $('#hpanel').classList.toggle('open');
 if(g('[data-undo]'))return undo();
 if(g('[data-redo]'))return redo();
 if(b=g('[data-x]')){const t=b.closest('.tab').id;S.f[t].x=b.dataset.x;S.lim[t]=40;b.parentNode.querySelectorAll('button').forEach(c=>c.classList.toggle('on',c===b));return list(t)}
 if(b=g('[data-more]')){const t=b.closest('.tab').id;S.lim[t]+=40;return list(t)}
 if(!g('#hpanel'))$('#hpanel').classList.remove('open');
});
document.addEventListener('input',e=>{const t=e.target.closest('.tab')?.id;if(t&&e.target.matches('[data-q]')){S.f[t].q=e.target.value;S.lim[t]=40;list(t)}});
document.addEventListener('change',e=>{
 const t=e.target.closest('.tab')?.id;
 if(t&&e.target.matches('[data-u]')){S.f[t].u=e.target.value;S.lim[t]=40;list(t)}
 else if(e.target.matches('[data-c]'))toggle(+e.target.dataset.c,e.target.checked);
 else if(e.target.id==='file'){upload(e.target.files[0]);e.target.value=''}
});
$$('[data-i]').forEach(e=>e.innerHTML=ic(e.dataset.i,e.classList.contains('fab')?24:e.classList.contains('ib')?20:22));
renderAll();
})();
