/* newsx.js — «ما تم»: قصة الفترة أعلى تبويب «نشاط المشاريع» — window.NWX
   ملخص مكتوب للفترة (منذ آخر زيارة أو أي فترة)، قبل وبعد، معالم وتحذيرات مع روتين مطوي، بطاقة قصة لكل مشروع، المشاريع الصامتة، شكر أصحاب الإنجاز، ونشرة الأسبوع للطباعة. */
(function(){if(window.NWX)return;
var A=function(){return (document.documentElement.lang||'ar')!='en'},T=function(a,b){return A()?a:b};
var e=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var db=function(){try{if(typeof sb!='undefined'&&sb&&sb.rpc)return sb}catch(_){}return window.sb||null};
var N=function(n,one,two,few,many){n=+n||0;if(n==1)return one;if(n==2)return two;var m=n%100;if(n>=100&&m<=2)return n+' '+String(many).replace(/ًا?(?=\s|$)/g,'');return n+' '+(m>=3&&m<=10?few:many)};
var dub=function(d,o){return new Date(d).toLocaleDateString(A()?'ar-AE':'en-GB',Object.assign({timeZone:'Asia/Dubai'},o||{day:'numeric',month:'long'}))};
var tm=function(d){return new Date(d).toLocaleTimeString(A()?'ar-AE':'en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Dubai'})};
var HC={ok:['#0a6b3d','على المسار','On track'],wa:['#a8761a','يحتاج متابعة','Watch'],bad:['#c0161f','متعثر','Off track']};
var S={per:'seen',scope:null,from:null,to:null,d:null,busy:false,err:'',open:{},show:{},seen:0};
try{var sv=JSON.parse(localStorage.getItem('nwx_pref')||'{}');if(sv.per)S.per=sv.per;if(sv.scope)S.scope=sv.scope}catch(_){}
function save(){try{localStorage.setItem('nwx_pref',JSON.stringify({per:S.per==='custom'?'7':S.per,scope:S.scope}))}catch(_){}}

function css(){if(document.getElementById('nwxcss'))return;var s=document.createElement('style');s.id='nwxcss';s.textContent=
 '.nwx{background:#fff;border:1px solid #e6dcc4;border-radius:20px;padding:14px 16px 12px;margin:0 0 16px;box-sizing:border-box;color:var(--ido-ink,#23272b)}.nwx *{box-sizing:border-box}.nwx button,.nwx select,.nwx input{font:inherit}'+
 '.nwx-h{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px}.nwx-h>b{font-size:18px;color:var(--ido-navy,#14324a);flex:1;min-width:120px}'+
 '.nwx-pr{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px}.nwx-pr button{border:1px solid #ddd5c3;background:#fff;border-radius:99px;padding:5px 12px;font-size:13px;font-weight:700;cursor:pointer;color:var(--ido-ink,#23272b)}.nwx-pr button.on{background:var(--ido-navy,#14324a);border-color:var(--ido-navy,#14324a);color:#fff}'+
 '.nwx-cu{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:8px;font-size:13px}.nwx-cu input{border:1px solid #d6d0c2;border-radius:10px;padding:4px 8px}.nwx-h select{width:auto!important;min-width:0;flex:0 1 auto}.nwx-cu button,.nwx-h button,.nwx-h select{border:1px solid #ddd5c3;background:#fff;border-radius:99px;padding:5px 12px;font-size:13px;font-weight:700;cursor:pointer;color:var(--ido-ink,#23272b);max-width:100%}'+
 '.nwx-st{background:linear-gradient(135deg,#1d3a2f,#0a6b3d);color:#fff;border-radius:16px;padding:12px 14px;line-height:1.9;font-size:14.5px;margin-bottom:10px}.nwx-st b{color:#ffe6a3}.nwx-st p{margin:0}.nwx-st .g{font-weight:800;font-size:15.5px}'+
 '.nwx-g2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-bottom:10px}.nwx-p{border:1px solid #ece6d8;border-radius:14px;padding:10px 12px;min-width:0;background:#fff}.nwx-p h4{margin:0 0 8px;font-size:14px;color:var(--ido-navy,#14324a)}.nwx-p h4 small{color:var(--ido-mut,#6b6f76);font-weight:700}'+
 '.nwx-hb{display:flex;height:16px;border-radius:99px;overflow:hidden;background:#f1ede2;margin:4px 0}.nwx-hb i{display:block;height:100%}.nwx-hl{display:flex;gap:10px;flex-wrap:wrap;font-size:12px;color:#5b6470}.nwx-hl i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-inline-end:4px;vertical-align:-1px}'+
 '.nwx-mv{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}.nwx-mv span{font-size:12.5px;border-radius:99px;padding:2px 9px;background:#f3efe4}.nwx-mv span.up{background:#e3f3ea;color:var(--ido-ok,#0a6b3d)}.nwx-mv span.dn{background:#fdecee;color:#a50f18}'+
 '.nwx-ev{display:flex;gap:8px;align-items:flex-start;padding:6px 0;border-top:1px solid #f3efe4;font-size:13.5px;line-height:1.6}.nwx-ev:first-of-type{border-top:0}.nwx-ev>span{flex:none;font-size:16px}.nwx-ev div{flex:1;min-width:0;overflow-wrap:anywhere}.nwx-ev small{display:block;color:var(--ido-mut,#6b6f76);font-size:12px}.nwx-ev button{flex:none;border:1px solid var(--ido-ok,#0a6b3d);background:#fff;color:var(--ido-ok,#0a6b3d);border-radius:99px;padding:3px 10px;font-size:12px;font-weight:800;cursor:pointer}'+
 '.nwx-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px;margin-bottom:10px}.nwx-c{border:1px solid #ece6d8;border-inline-start:5px solid var(--h,#5b6b7d);border-radius:14px;padding:10px 12px;background:#fff;min-width:0}'+
 '.nwx-c b.t{display:block;font-size:14.5px;color:var(--ido-navy,#14324a);line-height:1.5;overflow-wrap:anywhere}.nwx-pg{display:flex;align-items:center;gap:8px;font-size:12.5px;margin:6px 0}.nwx-pg span.bar{flex:1;height:7px;border-radius:99px;background:#f1ede2;position:relative;overflow:hidden}.nwx-pg span.bar i{position:absolute;inset-block:0;inset-inline-start:0;background:var(--ido-brand,#1d5f8a)}.nwx-pg span.bar u{position:absolute;inset-block:0;background:#7fd1a4}'+
 '.nwx-ic{display:flex;gap:10px;flex-wrap:wrap;font-size:12.5px;color:#3d4b5c;margin-bottom:4px}.nwx-c ul{margin:4px 0 0;padding-inline-start:18px;font-size:12.5px;line-height:1.7;color:#3d4b5c}.nwx-c ul li.w{color:#a50f18}.nwx-c ul li.m{color:var(--ido-ok,#0a6b3d)}'+
 '.nwx-mo{display:block;margin:6px auto 0;border:1px solid #ddd5c3;background:#fff;border-radius:99px;padding:4px 14px;font-size:12.5px;font-weight:700;cursor:pointer}'+
 '.nwx-sl{display:flex;gap:8px;align-items:center;padding:6px 0;border-top:1px solid #f3efe4;font-size:13.5px}.nwx-sl:first-of-type{border-top:0}.nwx-sl b{flex:1;min-width:0;font-weight:700}.nwx-sl span{color:#8a6010;font-weight:800;font-size:12.5px;white-space:nowrap}'+
 '.nwx-em{color:#5b6470;padding:10px 4px;text-align:center;font-size:13.5px}.nwx-er{background:#fdecee;color:#8a1019;border-radius:12px;padding:8px 10px;margin-bottom:8px;font-size:13.5px}.nwx-rt{font-size:12.5px;color:#5b6470;margin-top:6px}'+
 '@media (max-width:760px){.nwx{padding:12px 10px 10px;border-radius:16px}.nwx-g2{grid-template-columns:1fr}}';document.head.appendChild(s)}

/* ---------- الفترة والنطاق ---------- */
var PER=[['seen',T('منذ آخر زيارة','Since last visit')],['1',T('آخر 24 ساعة','Last 24 hours')],['7',T('7 أيام','7 days')],['30',T('30 يومًا','30 days')],['custom',T('فترة أخرى…','Custom…')]];
function range(){var now=Date.now(),f;if(S.per=='seen'){f=S.seen&&S.seen<now-3600e3?S.seen:now-7*864e5}else if(S.per=='custom'){return {f:S.from?new Date(S.from+'T00:00:00+04:00').getTime():now-7*864e5,t:S.to?new Date(S.to+'T23:59:59+04:00').getTime():now}}else f=now-(+S.per)*864e5;return {f:f,t:now}}
function scLab(k){if(k=='me')return T('👤 يخصني','👤 Mine');if(k=='C')return T('🏛️ المركز كاملًا','🏛️ Whole centre');var o=S.org||{},nm=function(a){return a?(Array.isArray(a)?(a[A()?0:1]||a[0]):a):''},p=String(k).split(':'),s=nm((o.sectors||[])[p[0]-1])||T('القطاع ','Sector ')+p[0];return '👥 '+(p.length==1?s:s+' — '+(nm(((o.depts||[])[p[0]-1]||[])[p[1]-1])||T('الإدارة ','Dept ')+p[1]))}
async function loadOrg(){if(S.org)return;try{var r=await db().from('app_settings').select('value').eq('key','opt_lists').maybeSingle();S.org=r.data&&r.data.value?JSON.parse(r.data.value):{}}catch(_){S.org={}}}
async function load(){if(S.busy)return;S.busy=true;S.err='';paint();var R=range();
 try{await loadOrg();var r=await db().rpc('act_news',{p_from:new Date(R.f).toISOString(),p_to:new Date(R.t).toISOString(),p_scope:S.scope||null});if(r.error)throw r.error;S.d=r.data;if(!S.scope)S.scope=r.data.scope}catch(x){S.err=(x&&x.message)||String(x)}
 S.busy=false;paint()}

/* ---------- العرض ---------- */
function story(){var d=S.d,c=d.count||{},h=d.health||{},R=range(),P=[];
 var lab=S.per=='seen'?T('منذ آخر زيارة (','Since your last visit (')+dub(R.f,{weekday:'long',day:'numeric',month:'long'})+')':S.per=='custom'?T('من ','From ')+dub(R.f)+T(' إلى ',' to ')+dub(R.t):S.per=='1'?T('خلال آخر 24 ساعة','In the last 24 hours'):T('خلال آخر ','In the last ')+(S.per=='7'?T('7 أيام','7 days'):T('30 يومًا','30 days'));
 if(+c.docs)P.push(T((+c.docs==1?'اعتُمدت وثيقة واحدة':+c.docs==2?'اعتُمدت وثيقتان':'اعتُمدت '+N(+c.docs,'','','وثائق','وثيقة')),c.docs+' documents approved'));
 if(+c.done)P.push(T(+c.done==1?'أُنجزت مهمة واحدة':+c.done==2?'أُنجزت مهمتان':'أُنجزت '+N(+c.done,'','','مهام','مهمة'),c.done+' tasks done'));
 if(+c.deliv)P.push(T(+c.deliv==1?'اعتُمد مخرَج واحد':+c.deliv==2?'اعتُمد مخرَجان':'اعتُمدت '+N(+c.deliv,'','','مخرَجات','مخرَجًا'),c.deliv+' deliverables approved'));
 if(+c.kin)P.push(T('سُجّلت '+N(+c.kin,'قراءة مؤشر واحدة','قراءتا مؤشر','قراءات مؤشرات','قراءة مؤشر')+(+c.kred?(+c.kin==+c.kred?(+c.kred==1?' وهي دون المستهدف':' كلها دون المستهدف'):'، منها '+c.kred+' دون المستهدف'):''),c.kin+' KPI readings ('+(c.kred||0)+' below target)'));
 var hi=(d.hl||[]).filter(function(x){return /^خطر مرتفع جديد/.test(x.tx)}).length;if(hi)P.push(T(hi==1?'ظهر خطر مرتفع جديد':hi==2?'ظهر خطران مرتفعان جديدان':'ظهرت '+N(hi,'','','مخاطر مرتفعة جديدة','خطرًا مرتفعًا جديدًا'),hi+' new high risks'));
 var s='<div class="nwx-st"><p class="g">📰 '+e(lab)+'</p>';
 if(!P.length&&!(+c.r))s+='<p>'+T('لم تُسجَّل تحديثات في هذه الفترة.','No updates in this period.')+'</p>';
 else s+='<p>'+(P.length?e(P.join(T('، و',', '))):T('تحديثات روتينية فقط','Routine updates only'))+(+c.projects?T(' — شمل النشاط ',' — across ')+'<b>'+e(N(+c.projects,'مشروعًا واحدًا','مشروعين','مشاريع','مشروعًا'))+'</b>'+(+c.total>+c.projects?T(' من أصل ',' of ')+'<b>'+c.total+'</b>':''):'')+'.</p>';
 if(h.avg0!=null&&h.avg1!=null){var dl=(+h.avg1-(+h.avg0));s+='<p>'+T('متوسط الإنجاز: ','Average progress: ')+'<b>'+h.avg0+'%</b> ← <b>'+h.avg1+'%</b> '+(Math.abs(dl)>=0.1?(dl>0?'▲ ':'▼ ')+Math.abs(dl).toFixed(1)+T(' نقطة',' pts'):'')+'</p>'}
 if((d.silent||[]).length){var sl=d.silent.length,rn=+c.running||0;s+='<p>🔇 '+T(rn&&sl>=rn?'لم يُسجَّل أي تحديث خلال هذه الفترة في كل المشاريع قيد التنفيذ ('+rn+')':'لم يُسجَّل أي تحديث خلال هذه الفترة في '+N(sl,'مشروع واحد','مشروعين','مشاريع','مشروعًا')+' قيد التنفيذ'+(rn?' من أصل '+rn:''),sl+(rn?' of '+rn:'')+' in-progress projects had no update in this period')+'.</p>'}
 return s+'</div>'}
function hbar(o){var t=(+o.ok||0)+(+o.wa||0)+(+o.bad||0)||1;return '<div class="nwx-hb">'+['ok','wa','bad'].map(function(k){return '<i style="width:'+(100*(+o[k]||0)/t)+'%;background:'+HC[k][0]+'" title="'+e(T(HC[k][1],HC[k][2])+': '+(o[k]||0))+'"></i>'}).join('')+'</div>'}
function beforeAfter(){var h=(S.d||{}).health||{};if(!h.h0||!h.h1)return '';var rk={ok:0,wa:1,bad:2},R=range();
 return '<div class="nwx-p"><h4>⚖️ '+T('قبل وبعد','Before and after')+' <small>'+T('حالة المشاريع','project health')+'</small></h4>'+
  '<div style="font-size:12.5px;color:#5b6470">'+e(dub(R.f))+'</div>'+hbar(h.h0)+'<div style="font-size:12.5px;color:#5b6470;margin-top:6px">'+e(dub(R.t))+'</div>'+hbar(h.h1)+
  '<div class="nwx-hl">'+['ok','wa','bad'].map(function(k){return '<span><i style="background:'+HC[k][0]+'"></i>'+e(T(HC[k][1],HC[k][2]))+' '+(h.h0[k]||0)+' ← '+(h.h1[k]||0)+'</span>'}).join('')+'</div>'+
  ((h.moved||[]).length?'<div class="nwx-mv">'+h.moved.map(function(m){var up=rk[m.h1]<rk[m.h0];return '<span class="'+(up?'up':'dn')+'">'+(up?'▲ ':'▼ ')+e(m.pn||m.pc)+': '+e(T(HC[m.h0][1],HC[m.h0][2]))+' ← '+e(T(HC[m.h1][1],HC[m.h1][2]))+'</span>'}).join('')+'</div>':'<div class="nwx-rt">'+T('لم تتغيّر حالة أي مشروع.','No project changed status.')+'</div>')+'</div>'}
function silentH(){var L=(S.d||{}).silent||[];
 return '<div class="nwx-p"><h4>🔇 '+T('مشاريع صامتة','Silent projects')+' <small>'+T('مشاريع قيد التنفيذ بلا أي تحديث خلال الفترة المختارة','in-progress projects with no update in the selected period')+'</small></h4>'+(L.length?L.slice(0,S.show.sl?60:6).map(function(x){return '<div class="nwx-sl"><b>'+e(x.pn||x.pc)+'</b><span>'+(x.days!=null?e(T('آخر تحديث قبل ','last update ')+N(+x.days,'يوم واحد','يومين','أيام','يومًا')+T('',' ago')):T('لا يوجد أي تحديث مسجّل','no update ever'))+'</span></div>'}).join('')+(L.length>6?'<button type="button" class="nwx-mo" data-more="sl">'+(S.show.sl?T('عرض أقل','Less'):T('الكل (','All (')+L.length+')')+'</button>':''):'<div class="nwx-em">'+T('كل المشاريع قيد التنفيذ فيها حركة خلال الفترة. 👏','Every in-progress project had activity in this period. 👏')+'</div>')+'</div>'}
function evRow(x,i){var w=x.wid&&S.d.kudos&&x.ic=='✅'||x.ic=='📎'&&x.wid&&S.d.kudos;
 return '<div class="nwx-ev"><span>'+e(x.ic)+'</span><div>'+e(x.tx)+'<small>'+(x.pn?'📁 '+e(x.pn)+' · ':'')+(x.who?'👤 '+e(x.who)+' · ':'')+e(dub(x.at,{day:'numeric',month:'short'}))+' '+e(tm(x.at))+'</small></div>'+(w?'<button type="button" data-kd="'+i+'">🙏 '+T('شكر','Thank')+'</button>':'')+'</div>'}
function highlights(){var H=(S.d||{}).hl||[],M=[],W=[];H.forEach(function(x,i){x._i=i;(x.lvl=='w'?W:M).push(x)});var c=(S.d||{}).count||{};
 var col=function(L,k,ttl,emp){return '<div class="nwx-p"><h4>'+ttl+' <small>('+L.length+')</small></h4>'+(L.length?L.slice(0,S.show[k]?100:6).map(function(x){return evRow(x,x._i)}).join('')+(L.length>6?'<button type="button" class="nwx-mo" data-more="'+k+'">'+(S.show[k]?T('عرض أقل','Less'):T('الكل (','All (')+L.length+')')+'</button>':''):'<div class="nwx-em">'+emp+'</div>')+'</div>'};
 return '<div class="nwx-g2">'+col(W,'w','⚠️ '+T('تحذيرات','Warnings'),T('لا تحذيرات في هذه الفترة. 👏','No warnings. 👏'))+col(M,'m','🏆 '+T('معالم وإنجازات','Milestones'),T('لا معالم في هذه الفترة.','No milestones in this period.'))+'</div>'+
  (+c.r?'<div class="nwx-rt" style="margin:-4px 0 10px">🔄 '+T('إضافة إلى ','Plus ')+T(N(+c.r,'تحديث روتيني واحد','تحديثين روتينيين','تحديثات روتينية','تحديثًا روتينيًا'),c.r+' routine updates')+T(' تجدها داخل بطاقات المشاريع.',' inside the project cards.')+'</div>':'')}
function cards(){var P=(S.d||{}).projects||[];if(!P.length)return '';var lim=S.show.pj?P.length:6;
 return '<h4 style="margin:4px 2px 8px;color:var(--ido-navy,#14324a);font-size:15px">📁 '+T('قصة كل مشروع','Each project’s story')+' <small style="color:var(--ido-mut,#6b6f76);font-weight:700">'+T('مرتبة حسب أهمية ما حدث','ranked by what mattered')+'</small></h4><div class="nwx-cards">'+P.slice(0,lim).map(function(p,i){var hc=HC[p.h1]||HC.ok,dl=p.dlt==null?null:+p.dlt,ev=(p.ev||[]),op=S.open[p.pc];
  return '<div class="nwx-c" style="--h:'+hc[0]+'"><b class="t">'+e(p.pn||p.pc)+'</b>'+
   (p.a1!=null?'<div class="nwx-pg"><span>'+(p.a0!=null?(+p.a0).toFixed(0)+'% ← ':'')+'<b>'+(+p.a1).toFixed(0)+'%</b></span><span class="bar"><i style="width:'+Math.min(100,+p.a0||0)+'%"></i>'+(dl>0?'<u style="inset-inline-start:'+Math.min(100,+p.a0||0)+'%;width:'+Math.min(100,dl)+'%"></u>':'')+'</span><span style="font-weight:800;color:'+(dl>0?'#0a6b3d':dl<0?'#c0161f':'#6b6f76')+'">'+(dl==null?'':dl>0?'▲'+dl.toFixed(1):dl<0?'▼'+Math.abs(dl).toFixed(1):'=')+'</span></div>':'')+
   '<div class="nwx-ic">'+(+p.done?'<span>✅ '+p.done+'</span>':'')+(+p.m?'<span>🏆 '+p.m+'</span>':'')+(+p.w?'<span style="color:#a50f18">⚠️ '+p.w+'</span>':'')+(+p.kin?'<span>📈 '+p.kin+(+p.kred?' <b style="color:var(--ido-bad,#c0161f)">('+p.kred+'🔻)</b>':'')+'</span>':'')+(+p.r?'<span>🔄 '+p.r+'</span>':'')+'</div>'+
   '<ul>'+ev.slice(0,op?8:3).map(function(x){return '<li class="'+x.lvl+'">'+e(x.tx)+'</li>'}).join('')+'</ul>'+(ev.length>3?'<button type="button" class="nwx-mo" data-pj="'+e(p.pc)+'">'+(op?T('أقل','Less'):T('المزيد','More'))+'</button>':'')+'</div>'}).join('')+'</div>'+(P.length>6?'<button type="button" class="nwx-mo" data-more="pj">'+(S.show.pj?T('عرض أقل','Less'):T('كل المشاريع (','All projects (')+P.length+')')+'</button>':'')}
var HOST=null;
function paint(){if(!HOST||!HOST.isConnected)return;var d=S.d,sc=(d&&d.scopes)||['me'];
 var h='<div class="nwx-h"><b>📰 '+T('ما تم','What happened')+'</b>'+(sc.length>1?'<select data-sc aria-label="'+T('النطاق','Scope')+'">'+sc.map(function(k){return '<option value="'+e(k)+'"'+(k==(S.scope||(d&&d.scope))?' selected':'')+'>'+e(scLab(k))+'</option>'}).join('')+'</select>':'')+'<button type="button" data-nl>🗞️ '+T('نشرة للطباعة','Printable bulletin')+'</button><button type="button" data-rf>'+(S.busy?'⏳':'⟳')+'</button></div>';
 h+='<div class="nwx-pr">'+PER.map(function(p){return '<button type="button" data-per="'+p[0]+'" class="'+(S.per==p[0]?'on':'')+'">'+e(p[1])+'</button>'}).join('')+'</div>';
 if(S.per=='custom'){var R=range(),iso=function(t){return new Date(t).toLocaleDateString('en-CA',{timeZone:'Asia/Dubai'})};h+='<div class="nwx-cu"><label>'+T('من','From')+' <input type="date" data-cf value="'+e(S.from||iso(R.f))+'"></label><label>'+T('إلى','To')+' <input type="date" data-ct value="'+e(S.to||iso(R.t))+'"></label><button type="button" data-go>'+T('عرض','Show')+'</button></div>'}
 if(S.err)h+='<div class="nwx-er">'+e(T('تعذّر التحميل: ','Could not load: ')+S.err)+'</div>';
 if(!d)h+='<div class="nwx-em">'+T('جارٍ تجميع ما حدث…','Gathering what happened…')+'</div>';
 else h+=story()+'<div class="nwx-g2">'+beforeAfter()+silentH()+'</div>'+highlights()+cards();
 if(HOST.__h!==h){HOST.innerHTML=h;HOST.__h=h}}
function onClick(ev){var b=ev.target.closest('button');if(!b||!HOST.contains(b))return;var D=b.dataset;
 if(D.per){S.per=D.per;save();if(S.per!='custom')load();else paint();return}
 if('go' in D){var f=HOST.querySelector('[data-cf]'),t=HOST.querySelector('[data-ct]');S.from=f&&f.value||null;S.to=t&&t.value||null;if(S.from&&S.to&&S.from>S.to){alert(T('تاريخ البداية بعد تاريخ النهاية','Start is after end'));return}load();return}
 if('rf' in D){load();return}
 if(D.more){S.show[D.more]=!S.show[D.more];paint();return}
 if(D.pj){S.open[D.pj]=!S.open[D.pj];paint();return}
 if(D.kd!=null){var x=((S.d||{}).hl||[])[+D.kd];if(x)kudos(x);return}
 if('nl' in D){bulletin();return}}
function onChange(ev){var t=ev.target;if(t.matches('[data-sc]')){S.scope=t.value;save();S.d=null;load()}}
async function kudos(x){var m=await idoPrompt(T('رسالة شكر إلى ','Thank-you note to ')+(x.who||'')+':',T('شكرًا على ','Thank you for ')+String(x.tx).replace(/^أُنجزت مهمة /,'إنجاز مهمة ').replace(/^اعتُمد مخرَج /,'المخرَج ')+T('، عمل مميز.','. Great work.'));if(!m||!m.trim())return;
 var r=await db().rpc('perf_kudos_send',{p_to:x.wid,p_msg:m.trim(),p_pcode:x.pc||null});alert(r.error?(T('تعذّر الإرسال: ','Could not send: ')+r.error.message):T('وصلت رسالة الشكر. 🙏','Thank-you sent. 🙏'))}
/* نشرة للطباعة أو الحفظ PDF */
function bulletin(){var d=S.d;if(!d)return;var R=range(),c=d.count||{},H=d.hl||[];
 var sec=function(t,L){return L.length?'<h2>'+t+'</h2><ul>'+L.join('')+'</ul>':''};
 var html='<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>'+T('نشرة ما تم','Bulletin')+'</title><style>body{font-family:Cairo,Tahoma,sans-serif;color:var(--ido-ink,#23272b);margin:28px;line-height:1.8}h1{color:var(--ido-navy,#14324a);margin:0 0 4px}h2{color:var(--ido-navy,#14324a);font-size:17px;border-bottom:2px solid var(--ido-gold,#bf9849);padding-bottom:3px;margin-top:20px}.m{color:var(--ido-mut,#6b6f76)}ul{padding-inline-start:20px}li{margin:2px 0}.box{background:#f6f3ea;border-radius:10px;padding:10px 14px}@media print{body{margin:12mm}}</style></head><body>'+
  '<h1>🗞️ '+T('نشرة ما تم','What happened')+'</h1><div class="m">'+e(scLab(d.scope))+' · '+e(dub(R.f,{day:'numeric',month:'long',year:'numeric'}))+' – '+e(dub(R.t,{day:'numeric',month:'long',year:'numeric'}))+'</div>'+
  '<div class="box">'+story().replace(/<div class="nwx-st">|<\/div>$/g,'')+'</div>'+
  sec('⚠️ '+T('تحذيرات','Warnings'),H.filter(function(x){return x.lvl=='w'}).map(function(x){return '<li>'+e((x.pn?x.pn+': ':'')+x.tx)+'</li>'}))+
  sec('🏆 '+T('معالم وإنجازات','Milestones'),H.filter(function(x){return x.lvl=='m'}).map(function(x){return '<li>'+e((x.pn?x.pn+': ':'')+x.tx)+'</li>'}))+
  sec('📁 '+T('أبرز المشاريع','Top projects'),(d.projects||[]).slice(0,10).map(function(p){return '<li><b>'+e(p.pn||p.pc)+'</b>'+(p.a1!=null?' — '+(p.a0!=null?(+p.a0).toFixed(0)+'% ← ':'')+(+p.a1).toFixed(0)+'%':'')+((p.ev||[]).length?': '+e(p.ev.slice(0,3).map(function(x){return x.tx}).join('؛ ')):'')+'</li>'}))+
  sec('🔇 '+T('مشاريع صامتة','Silent projects'),(d.silent||[]).map(function(x){return '<li>'+e(x.pn||x.pc)+(x.days!=null?' — '+e(T('بلا تحديث منذ ','no update for ')+N(+x.days,'يوم واحد','يومين','أيام','يومًا')):'')+'</li>'}))+
  '<p class="m" style="margin-top:24px">'+T('أُعدّت تلقائيًا من منصة مكتب التطوير المؤسسي. تصل نسخة منها بالبريد كل خميس لمدير النظام والمكتب ومدراء الوحدات.','Generated automatically.')+'</p><script>setTimeout(function(){print()},400)<\/script></body></html>';
 var w=window.open('','_blank');if(!w){alert(T('اسمح بالنوافذ المنبثقة لعرض النشرة','Allow pop-ups to view the bulletin'));return}w.document.open();w.document.write(html);w.document.close()}
function mount(el,o){css();if(!el)return;HOST=el;el.classList.add('nwx');if(o&&o.seen&&!S.seen)S.seen=+o.seen()||0;if(!el.__nwx){el.__nwx=1;el.addEventListener('click',onClick);el.addEventListener('change',onChange)}el.__h=null;paint();if(!S.d&&!S.busy)load()}
window.NWX={mount:mount,load:load,sum:function(){if(!S.d)return S.err?'':null;try{var x=document.createElement('div');x.innerHTML=story();var p=x.querySelectorAll('p');return {lab:p[0]?p[0].textContent.replace(/^📰\s*/,''):'',tx:p[1]?p[1].textContent:''}}catch(_){return null}}};
(function(){var w=document.getElementById('nwxw');if(w&&!w.__nwx)mount(w,window.__nwxO||{})})();
})();
