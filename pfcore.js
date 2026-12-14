/* pfcore.js — محرّك احتساب المحفظة الموحّد (window.PFC)
   نفس قواعد صفحة المحفظة حرفيًا: آخر خطة معتمدة لكل مشروع (أو الميثاق المعتمد إن لم توجد خطة)،
   المهام الفرعية (الأوراق) هي التي تُعدّ، والمهمة متأخرة إذا تجاوزت تاريخ نهايتها ولم تبلغ 100٪،
   المشروع الموقوف مؤقتًا تُجمَّد نسبه ولا تُحتسب مهامه متأخرة، والمتوسطات موزونة بوزن المشروع ثم وزن القطاع.
   أي تعديل على قواعد المحفظة في portfolio.html يجب أن يُنقل هنا أيضًا. */
(function(){
'use strict';
var DAY=864e5;
function dn(s){var m=/^(\d{4})-(\d{2})-(\d{2})/.exec(s||'');return m?Math.round(Date.UTC(+m[1],+m[2]-1,+m[3])/DAY):null}
function todayN(){return dn(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Dubai'}).format(new Date()))}
function clamp(x,a,b){return Math.max(a,Math.min(b,x))}
var C={TODAY:todayN(),PROGV:{},PROGP:{},WS:{},WR:2,WM:{},CFG:{},CLS:{},PL:null};
function analyze(tasks,wmode,now){
 now=now==null?C.TODAY:now;tasks=tasks||[];
 var kids={};tasks.forEach(function(x){(kids[x.p||'']=kids[x.p||'']||[]).push(x)});
 var out={},SEEN=new Set();
 function rec(x){if(SEEN.has(x))return{a:0,ex:0,s:null,e:null,late:0,n:0,done:0,leaf:1,lateN:0};SEEN.add(x);
  var k=(kids[x.id]||[]).filter(function(c){return c!==x&&!SEEN.has(c)}),a=0,ex=0,s=dn(x.s),e=dn(x.e),late=0,n=0,done=0;
  if(!k.length){var du=s!=null&&e!=null?Math.max(1,e-s+1):1;
   ex=x.ms?(e!=null&&now>=e?100:0):(s==null?0:clamp((now-s+1)/du*100,0,100));
   a=clamp(+x.pc||0,0,100);n=1;done=a>=100?1:0;late=(e!=null&&now>e&&a<100)?now-e:0;
   out[x.id]={a:a,ex:ex,s:s,e:e,late:late,n:n,done:done,leaf:1,lateN:late?1:0};return out[x.id]}
  var rs=k.map(rec),ws=k.map(function(c){return wmode=='cu'?Math.max(0,+c.wt||0):1});
  if(!ws.some(function(v){return v>0}))ws=k.map(function(){return 1});
  var W=ws.reduce(function(p,q){return p+q},0)||1;
  rs.forEach(function(r,i){a+=r.a*ws[i]/W;ex+=r.ex*ws[i]/W;n+=r.n;done+=r.done;late+=r.lateN});
  var ss=rs.map(function(r){return r.s}).filter(function(v){return v!=null}),ee=rs.map(function(r){return r.e}).filter(function(v){return v!=null});
  out[x.id]={a:a,ex:ex,s:ss.length?Math.min.apply(0,ss):s,e:ee.length?Math.max.apply(0,ee):e,late:0,n:n,done:done,leaf:0,lateN:late};
  out[x.id].late=late?Math.max.apply(0,[0].concat(rs.map(function(r){return r.late}))):0;return out[x.id]}
 var roots=(kids['']||[]).map(rec),ws=(kids['']||[]).map(function(c){return wmode=='cu'?Math.max(0,+c.wt||0):1});
 if(!ws.some(function(v){return v>0}))ws=ws.map(function(){return 1});
 var W=ws.reduce(function(p,q){return p+q},0)||1,a=0,ex=0,n=0,done=0,lateN=0,s=null,e=null;
 roots.forEach(function(r,i){a+=r.a*ws[i]/W;ex+=r.ex*ws[i]/W;n+=r.n;done+=r.done;lateN+=r.lateN;if(r.s!=null)s=s==null?r.s:Math.min(s,r.s);if(r.e!=null)e=e==null?r.e:Math.max(e,r.e)});
 return {t:out,kids:kids,a:a,ex:ex,n:n,done:done,lateN:lateN,s:s,e:e,gap:ex-a}}
function chAn(p){var k=p.pc||p.code,s=dn(p.sd),e=dn(p.ed),ex=0;if(s!=null&&e!=null){ex=clamp((C.TODAY-s+1)/Math.max(1,e-s+1)*100,0,100)}
 if(C.PROGP[k]!=null)ex=C.PROGP[k];var a=+(C.PROGV[k]||0);
 return {t:{},kids:{},a:a,ex:ex,n:0,done:0,lateN:0,s:s,e:e,gap:ex-a,fromCh:true}}
function wavg(arr,f){var W=arr.reduce(function(s,p){return s+p.w},0);return W?arr.reduce(function(s,p){return s+f(p)*p.w},0)/W:0}
function agg(list){var secs=[...new Set(list.map(function(p){return p.sc}))].sort(function(a,b){return a-b});
 var rows=secs.map(function(s){var L=list.filter(function(p){return p.sc==s});return {sc:s,L:L,a:wavg(L,function(p){return p.a}),ex:wavg(L,function(p){return p.ex}),late:L.reduce(function(q,p){return q+p.lateN},0),sw:+(C.WS[s]!=null?C.WS[s]:1)||0}});
 var W=rows.reduce(function(q,r){return q+r.sw},0)||1;
 return {rows:rows,a:rows.reduce(function(q,r){return q+r.a*r.sw},0)/W,ex:rows.reduce(function(q,r){return q+r.ex*r.sw},0)/W,late:rows.reduce(function(q,r){return q+r.late},0),n:list.length}}
function needHalt(){return new Promise(function(ok){if(window.IDOHALT)return ok();var e=document.createElement('script');e.src='halt.js?v=6';e.onload=ok;e.onerror=ok;document.head.appendChild(e)})}
async function load(sb,force){
 if(C.PL&&!force)return C.PL;C.TODAY=todayN();
 var q=function(tb,c,f){var r=sb.from(tb).select(c);if(f)r=f(r);return r.then(function(x){return x.data||[]},function(){return []})};
 var R=await Promise.all([
  q('plans','id,code,status,act:data->>_active,pn:data->>pname,sc:data->>sector,pt:data->>ptype,pm:data->>pmname,pc:data->>pcode,wm:data->>wmode,tasks:data->tasks',function(r){return r.eq('archived',false)}).then(function(a){return a.filter(function(p){return p.status=='Approved'||p.act=='true'})}),
  q('project_cfg','*'),
  q('app_settings','key,value',function(r){return r.in('key',['w_ratio','w_sector'])}),
  q('charters','id,code,status,pn:data->>pname,sc:data->>sector,pt:data->>ptype,pm:data->>pmname,sd:data->>sdate,ed:data->>edate',function(r){return r.eq('archived',false).eq('status','Approved')}),
  q('closure_reports','status,pc:data->>pcode',function(r){return r.eq('archived',false).eq('status','Approved')}),
  sb.rpc('prog_values').then(function(r){return r.data||[]},function(){return []}),
  sb.rpc('project_weights').then(function(r){return r.error?[]:(r.data||[])},function(){return []}),
  needHalt()]);
 var pl=R[0],cf=R[1],ss=R[2],ch=R[3],cz=R[4],pv=R[5],pw=R[6];
 C.CFG={};cf.forEach(function(x){C.CFG[x.pcode]=x});
 C.WS={};C.WR=2;ss.forEach(function(s){if(s.key=='w_ratio'&&+s.value>0)C.WR=+s.value;if(s.key=='w_sector'){try{C.WS=JSON.parse(s.value)||{}}catch(_){}}});
 C.PROGV={};C.PROGP={};pv.forEach(function(x){if(x.pct!=null)C.PROGV[x.pcode]=+x.pct;if(x.ppct!=null)C.PROGP[x.pcode]=+x.ppct});
 C.WM={};pw.forEach(function(x){C.WM[x.pcode]=+x.weight});
 C.CLS={};cz.forEach(function(x){if(x.pc)C.CLS[x.pc]=1});
 var CHI={};ch.slice().sort(function(a,b){return a.id-b.id}).forEach(function(c){CHI[c.code]=c});
 pl.forEach(function(p){var c=CHI[p.pc||p.code];if(!c)return;['pt','pm'].forEach(function(f){if(!p[f]&&c[f])p[f]=c[f]})});
 var have=new Set(pl.map(function(p){return p.pc||p.code})),seen={};
 ch.slice().sort(function(a,b){return b.id-a.id}).forEach(function(c){if(have.has(c.code)||seen[c.code])return;seen[c.code]=1;pl.push({id:null,code:c.code,pc:c.code,status:'Approved',pn:c.pn,sc:c.sc,pt:c.pt,pm:c.pm,sd:c.sd,ed:c.ed,tasks:[]})});
 try{if(window.IDOHALT)await IDOHALT.load(sb,true)}catch(_){}
 var HS=function(k){return window.IDOHALT?IDOHALT.st(k):null};
 var best={};pl.forEach(function(p){var k=p.pc||p.code;if(!best[k]||(p.id||0)>(best[k].id||0))best[k]=p});
 C.PL=Object.values(best).map(function(p){var k=p.pc||p.code,c=C.CFG[k]||{},an;
  try{an=p.id?analyze(p.tasks||[],p.wm,window.IDOHALT?IDOHALT.day(k):null):chAn(p)}catch(_){an={t:{},kids:{},a:0,ex:0,gap:0,lateN:0,n:0}}
  var h=HS(k);
  return {k:k,id:p.id,name:p.pn||k,sc:+p.sc||0,pt:p.pt,pm:p.pm,fromCh:!p.id,tasks:p.tasks||[],wm:p.wm,an:an,a:an.a,ex:an.ex,gap:an.ex-an.a,
   lateN:h?0:an.lateN,halt:h?h.state:'',closed:!!C.CLS[k]||!!(h&&h.state=='cancelled'),hidden:!!c.hidden,
   w:C.WM[k]!=null?+C.WM[k]:c.weight!=null?+c.weight:(p.pt=='strategic'?C.WR:1)}});
 return C.PL}
window.PFC={load:load,agg:agg,wavg:wavg,analyze:analyze,dn:dn,C:C,
 /* مهام المشروع المتأخرة (أوراق) بنفس قاعدة المحفظة؛ المشروع الموقوف لا يُحسب له تأخير */
 lateLeaves:function(p){if(!p||p.halt||!p.an||!p.an.t)return [];var t=p.an.t;return (p.tasks||[]).filter(function(x){var m=t[x.id];return m&&m.leaf&&m.lateN})}};
})();
