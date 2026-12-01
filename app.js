(()=>{
'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RL={imam:'ইমাম',muazzin:'মুয়াজ্জিন',khadem:'খাদেম',other:'অন্যান্য'};
const FIELDS=['mis','name','father','mother','role','instId','inst','nid','status','mobile','bank','acc','union','ward','verify','branch','routing'];
// header matching (order matters)
const RX=[['verify',/ভ্যারিফিকেশন|ভেরিফিকেশন|verif/],['father',/পিতা|father/],['mother',/মাতা|mother/],['instId',/প্রতিষ্ঠান.*(আইডি|id)/],['inst',/প্রতিষ্ঠান|institution/],['nid',/জাতীয়|nid/],['status',/স্ট্যাটাস|status/],['mis',/এমআইএস|মআইএস|mis/],['mobile',/মোবাইল|ফোন|mobile/],['bank',/ব্যাংক|ব্যাঙ্ক|এমএফএস|bank/],['acc',/কাউন্ট|account|হিসাব/],['union',/ইউনিয়ন|থানা|পৌর|union/],['ward',/ওয়ার্ড|ward/],['branch',/শাখা|branch/],['routing',/রাউটিং|routing/],['role',/পদবী|পদবি|designation/],['name',/^নাম|^name/]];
const SEC=[['ব্যক্তিগত তথ্য',[['name','নাম'],['father','পিতার নাম'],['mother','মাতার নাম'],['nid','জাতীয় পরিচয়পত্র নম্বর'],['mobile','মোবাইল']]],['প্রতিষ্ঠান ও পদবী',[['role','পদবী'],['inst','প্রতিষ্ঠানের নাম'],['instId','প্রতিষ্ঠানের আইডি'],['union','ইউনিয়ন/থানা/পৌরসভা'],['ward','ওয়ার্ড'],['mis','এম আই এস নম্বর'],['status','স্ট্যাটাস'],['verify','ভেরিফিকেশন স্ট্যাটাস']]],['ব্যাংক তথ্য',[['bank','ব্যাংক/এমএফএস'],['acc','অ্যাকাউন্ট নম্বর'],['branch','শাখার নাম'],['routing','রাউটিং নম্বর']]]];
const P={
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
const S={data:ld('bd',[]),calls:ld('bc',{}),hist:ld('bh',[]),redo:[],tab:'dashboard',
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
function save(){sv('bd',S.data);sv('bc',S.calls);sv('bh',S.hist.slice(-50))}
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
function shell(t){
 const el=$('#'+t),f=S.f[t],us=[...new Set(S.data.map(x=>x.union).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'bn'));
 if(!S.data.length){el.innerHTML=`<div class="empty">${ic('upload',46)}<h2>কোনো ডেটা নেই</h2><button class="btn" data-up>${ic('upload',18)} এক্সেল আপলোড করুন</button></div>`;return}
 const ch=t==='programme'?[['all','সব'],['todo','বাকি'],['done','কল সম্পন্ন']]:[['all','সব'],['imam','ইমাম'],['muazzin','মুয়াজ্জিন'],['khadem','খাদেম']];
 el.innerHTML=(t==='programme'?'<div class="prog"><div class="pt"><span id="pgt"></span><b id="pgp"></b></div><div class="pb"><i id="pgb"></i></div></div>':'')+
 `<div class="fl"><div class="sr">${ic('search',18)}<input data-q type="search" placeholder="মসজিদ, নাম, মোবাইল বা এনআইডি দিয়ে খুঁজুন" value="${esc(f.q)}"></div>
 <select data-u><option value="">সব ইউনিয়ন/পৌরসভা</option>${us.map(u=>`<option ${u===f.u?'selected':''}>${esc(u)}</option>`).join('')}</select></div>
 <div class="chips">${ch.map(c=>`<button data-x="${c[0]}" class="${f.x===c[0]?'on':''}">${c[1]}</button>`).join('')}</div>
 <div class="cnt"></div><div class="list"></div><button class="btn more" hidden data-more>আরও দেখান</button>`;
 list(t);
}
function list(t){
 if(!S.data.length)return;
 const el=$('#'+t),f=S.f[t],q=en(f.q).toLowerCase().trim(),a=[];
 S.data.forEach((x,i)=>{
  if(f.u&&x.union!==f.u)return;
  if(t==='beneficiaries'){if(f.x!=='all'&&x.role!==f.x)return}
  else{const d=!!S.calls[x.key];if((f.x==='todo'&&d)||(f.x==='done'&&!d))return}
  if(q&&!x._s.includes(q))return;
  a.push(i)});
 const sl=a.slice(0,S.lim[t]);
 el.querySelector('.cnt').textContent=`${bn(a.length)} জন পাওয়া গেছে`;
 el.querySelector('.list').innerHTML=sl.length?sl.map(i=>t==='programme'?pcard(i):bcard(i)).join(''):'<div class="empty">কোনো তথ্য পাওয়া যায়নি</div>';
 el.querySelector('[data-more]').hidden=a.length<=sl.length;
 if(t==='programme')prog();
}
const bcard=i=>{const x=S.data[i];return`<article class="card r-${x.role}"><div class="hd"><span class="badge">${x.title||RL[x.role]}</span><button class="ib sm" data-d="${i}" aria-label="বিস্তারিত">${ic('info',20)}</button></div><h3>${esc(x.name)}</h3><p>${ic('landmark',15)}${esc(x.inst)||'—'}</p><p>${ic('pin',15)}${esc(x.union)||'—'}${x.ward?' · ওয়ার্ড '+esc(x.ward):''}</p><p>${ic('phone',15)}${esc(x.mobile)||'—'}</p></article>`};
const pcard=i=>{const x=S.data[i],d=!!S.calls[x.key];return`<article class="card r-${x.role} ${d?'done':''}"><div class="cw"><input type="checkbox" class="ck" data-c="${i}" ${d?'checked':''} aria-label="কল করা হয়েছে"><div class="mid"><span class="badge">${x.title||RL[x.role]}</span><h3 style="margin-top:6px">${esc(x.name)}</h3><p>${ic('landmark',15)}${esc(x.inst)||'—'}</p><p>${ic('phone',15)}${esc(x.mobile)||'—'}</p></div><a class="call ${x.mobile?'':'off'}" href="tel:${esc(x.mobile)}" aria-label="কল করুন">${ic('phone',20)}</a></div></article>`};
function prog(){
 const n=S.data.filter(x=>S.calls[x.key]).length,T=S.data.length,p=T?Math.round(n/T*100):0;
 $('#pgt').textContent=`কল সম্পন্ন: ${bn(n)} / ${bn(T)}`;$('#pgp').textContent=bn(p)+'%';$('#pgb').style.width=p+'%';
}
// ---------- Detail popup ----------
function detail(i){
 const x=S.data[i];
 $('#modal').innerHTML=`<div class="sheet r-${x.role}"><div class="sh"><div><h3>${esc(x.name)}</h3><span>${esc(x.title||RL[x.role])} · ${esc(x.inst)}</span></div><button class="ib" data-close aria-label="বন্ধ">${ic('x',20)}</button></div>
 ${SEC.map(s=>`<div class="ds"><h5>${s[0]}</h5>${s[1].map(([k,l])=>`<div class="dr"><span>${l}</span><b>${esc(k==='role'?x.title:x[k])||'—'}</b></div>`).join('')}</div>`).join('')}
 ${x.mobile?`<a class="btn" href="tel:${esc(x.mobile)}">${ic('phone',18)} কল করুন</a>`:''}</div>`;
 $('#modal').classList.add('open');
}
// ---------- History (undo / redo) ----------
function apply(k,v){if(v)S.calls[k]=1;else delete S.calls[k]}
function toggle(i,v){
 const x=S.data[i];apply(x.key,v);
 S.hist.push({k:x.key,n:x.name,v,t:Date.now()});if(S.hist.length>50)S.hist.shift();S.redo=[];
 save();list('programme');hp();
}
function undo(){const h=S.hist.pop();if(!h)return;apply(h.k,!h.v);S.redo.push(h);save();list('programme');hp()}
function redo(){const h=S.redo.pop();if(!h)return;apply(h.k,h.v);S.hist.push(h);save();list('programme');hp()}
function hp(){
 const l=S.hist.slice(-5).reverse(),tm=t=>new Date(t).toLocaleTimeString('bn-BD',{hour:'2-digit',minute:'2-digit'});
 $('#hpanel').innerHTML=`<h4>সাম্প্রতিক ৫টি কার্যক্রম</h4><div class="ur"><button data-undo ${S.hist.length?'':'disabled'}>${ic('undo',17)} Undo</button><button data-redo ${S.redo.length?'':'disabled'}>${ic('redo',17)} Redo</button></div>`+
 (l.length?l.map(h=>`<div class="hi"><i style="background:${h.v?'#10b981':'#f59e0b'}"></i><div>${esc(h.n)}<small>${h.v?'কল সম্পন্ন চিহ্নিত':'চিহ্ন সরানো হয়েছে'} · ${tm(h.t)}</small></div></div>`).join(''):'<div class="hi none">কোনো কার্যক্রম নেই</div>');
}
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
function renderAll(){dash();shell('beneficiaries');shell('programme');hp();tab(S.tab)}
function tab(t){
 S.tab=t;$$('.tab').forEach(e=>e.classList.toggle('on',e.id===t));$$('.nav button').forEach(b=>b.classList.toggle('on',b.dataset.tab===t));
 $('#hbtn').hidden=!(t==='programme'&&S.data.length);$('#hpanel').classList.remove('open');scrollTo(0,0);
}
// ---------- Events ----------
document.addEventListener('click',e=>{
 const g=s=>e.target.closest(s);
 if(g('[data-up]'))return $('#file').click();
 if(g('[data-clear]')){if(S.data.length&&confirm('সব ডেটা ও কল রেকর্ড মুছে ফেলবেন?')){S.data=[];S.calls={};S.hist=[];S.redo=[];save();renderAll();toast('ডেটা মুছে ফেলা হয়েছে')}return}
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
