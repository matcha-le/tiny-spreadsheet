import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
import{join}from'node:path';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),isE=v=>v!==null&&typeof v==='object';
const DV=E('#DIV/0!'),VL=E('#VALUE!'),RF=E('#REF!'),NM=E('#NAME?'),NA=E('#N/A'),NU=E('#NUM!'),CI=E('#CIRC!');
const fin=x=>Number.isFinite(x)?x:NU;
function tn(v){if(typeof v==='number')return v;if(v===null)return 0;if(isE(v))return v;if(typeof v==='boolean')return v?1:0;const m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);if(!m)return VL;return m[2]==='%'?Number(m[1])/100:Number(m[1])}
function tt(v){if(typeof v==='string')return v;if(v===null)return'';if(isE(v))return v;if(typeof v==='boolean')return v?'TRUE':'FALSE';return v===0?'0':String(Number(v.toPrecision(15)))}
function tb(v){if(typeof v==='boolean')return v;if(isE(v))return v;if(v===null)return false;if(typeof v==='number')return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:VL}
function ti(v){const n=tn(v);return isE(n)?n:Math.trunc(n)}
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
function cp(a,b){if(a===null||b===null){if(a===null&&b===null)return 0;if(a===null)a=typeof b==='number'?0:typeof b==='string'?'':false;else b=typeof a==='number'?0:typeof a==='string'?'':false}const r=rk(a)-rk(b);if(r)return r<0?-1:1;if(typeof a==='string'){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}const x=Number(a),y=Number(b);return x<y?-1:x>y?1:0}
function dfc(y,m,d){y-=m<=2?1:0;const e=Math.floor(y/400),yo=y-e*400,mp=(m+9)%12,dy=Math.floor((153*mp+2)/5)+d-1,doe=yo*365+Math.floor(yo/4)-Math.floor(yo/100)+dy;return e*146097+doe-719468}
function cfd(z){z+=719468;const e=Math.floor(z/146097),doe=z-e*146097,yo=Math.floor((doe-Math.floor(doe/1460)+Math.floor(doe/36524)-Math.floor(doe/146096))/365);let y=yo+e*400;const dy=doe-(365*yo+Math.floor(yo/4)-Math.floor(yo/100)),mp=Math.floor((5*dy+2)/153),d=dy-Math.floor((153*mp+2)/5)+1,m=mp<10?mp+3:mp-9;if(m<=2)y++;return[y,m,d]}
function lk(v,es,t){let cand=-1;for(const e of es){const x=e.v;if(x===null||isE(x)||rk(x)!==rk(v))continue;const c=cp(x,v);if(t===0){if(c===0)return e.p}else if(t===1){if(c>0)break;cand=e.p}else{if(c<0)break;cand=e.p}}return cand}
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function parse(s){const tk=[];let at=0;while(at<s.length){if(/^\s*$/.test(s.slice(at)))break;TR.lastIndex=at;const m=TR.exec(s);if(!m)throw 0;at=TR.lastIndex;if(m[1]!==undefined)tk.push({t:'n',v:Number(m[1])});else if(m[2]!==undefined)tk.push({t:'s',v:m[2].slice(1,-1).replaceAll('""','"')});else if(m[3]!==undefined)tk.push({t:'r',v:m[3].replaceAll('$','')});else if(m[4]!==undefined)tk.push({t:'w',v:m[4].toUpperCase()});else tk.push({t:'o',v:m[5]})}let p=0;const pk=()=>tk[p],nx=()=>tk[p++];const isO=(...vs)=>!!pk()&&pk().t==='o'&&vs.includes(pk().v);const co=w=>({c:w.charCodeAt(0)-65,r:parseInt(w.slice(1),10)});function ex(){return cmp()}function cmp(){let l=cat();while(isO('=','<>','<','>','<=','>=')){const o=nx().v;l={k:'b',o,l,r:cat()}}return l}function cat(){let l=add();while(isO('&')){nx();l={k:'b',o:'&',l,r:add()}}return l}function add(){let l=mul();while(isO('+','-')){const o=nx().v;l={k:'b',o,l,r:mul()}}return l}function mul(){let l=pow();while(isO('*','/')){const o=nx().v;l={k:'b',o,l,r:pow()}}return l}function pow(){let l=pst();while(isO('^')){nx();l={k:'b',o:'^',l,r:pst()}}return l}function pst(){let n=un();while(isO('%')){nx();n={k:'%',a:n}}return n}function un(){if(isO('+')){nx();return{k:'+',a:un()}}if(isO('-')){nx();return{k:'-',a:un()}}return pri()}function pri(){const t=nx();if(!t)throw 0;if(t.t==='n')return{k:'n',v:t.v};if(t.t==='s')return{k:'s',v:t.v};if(t.t==='r'){const q=t.v.split(':');if(q.length===1){const a=co(q[0]);return{k:'r',c:a.c,r:a.r}}const a=co(q[0]),b=co(q[1]);return{k:'g',c1:Math.min(a.c,b.c),r1:Math.min(a.r,b.r),c2:Math.max(a.c,b.c),r2:Math.max(a.r,b.r)}}if(t.t==='w'){if(isO('(')){nx();const args=[];if(!isO(')')){for(;;){args.push(isO(',')||isO(')')?{k:'z'}:ex());if(isO(',')){nx();continue}break}}if(!isO(')'))throw 0;nx();return{k:'f',n:t.v,a:args}}if(t.v==='TRUE')return{k:'l',v:true};if(t.v==='FALSE')return{k:'l',v:false};return{k:'e',v:NM}}if(t.t==='o'&&t.v==='('){const n=ex();if(!isO(')'))throw 0;nx();return n}throw 0}const n=ex();if(p!==tk.length)throw 0;return n}
function pf(s){try{return parse(s)}catch{return{k:'e',v:VL}}}
function coll(n,R,G){if(n.k==='r')R.push(n);else if(n.k==='g')G.push(n);else if(n.k==='b'){coll(n.l,R,G);coll(n.r,R,G)}else if(n.k==='f'){for(const x of n.a)coll(x,R,G)}else if(n.k==='%'||n.k==='-'||n.k==='+')coll(n.a,R,G)}
const ir=n=>n.k==='r'||n.k==='g';
function bd(n){return n.k==='r'?[n.c,n.r,n.c,n.r]:[n.c1,n.r1,n.c2,n.r2]}
let cells,coords,cyc,memo;
function rc(n){const b=bd(n);return coords.filter(q=>q.c>=b[0]&&q.r>=b[1]&&q.c<=b[2]&&q.r<=b[3])}
function cv(c,r){const k=c+','+r,q=cells.get(k);if(!q)return null;if(q.f===undefined)return q.v;if(cyc.has(k))return CI;if(memo.has(k))return memo.get(k);let v=ev(q.f);if(v===null)v=0;memo.set(k,v);return v}
function ev(n){switch(n.k){case'n':return n.v;case's':return n.v;case'l':return n.v;case'z':return null;case'e':return n.v;case'r':return cv(n.c,n.r);case'g':return VL;case'%':{const x=tn(ev(n.a));return isE(x)?x:x/100}case'-':{const x=tn(ev(n.a));return isE(x)?x:x===0?0:-x}case'+':return ev(n.a);case'b':return eb(n);case'f':return ef(n)}return VL}
function eb(n){const o=n.o,a=ev(n.l),b=ev(n.r);if(o==='&'){const s=tt(a);if(isE(s))return s;const t=tt(b);return isE(t)?t:s+t}if(o==='='||o==='<>'||o==='<'||o==='>'||o==='<='||o==='>='){if(isE(a))return a;if(isE(b))return b;const c=cp(a,b);return o==='='?c===0:o==='<>'?c!==0:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0}const x=tn(a);if(isE(x))return x;const y=tn(b);if(isE(y))return y;if(o==='+')return fin(x+y);if(o==='-')return fin(x-y);if(o==='*')return fin(x*y);if(o==='/')return y===0?DV:fin(x/y);if(x===0&&y===0)return NU;if(x===0&&y<0)return DV;const p=Math.pow(x,y);return Number.isNaN(p)?NU:fin(p)}
function nums(A){const ns=[];for(const a of A){if(ir(a)){for(const q of rc(a)){const v=cv(q.c,q.r);if(isE(v))return v;if(typeof v==='number')ns.push(v)}}else{const x=tn(ev(a));if(isE(x))return x;ns.push(x)}}return ns}
function ef(n){const A=n.a;switch(n.n){
case'SUM':case'AVERAGE':case'MIN':case'MAX':{const ns=nums(A);if(!Array.isArray(ns))return ns;if(n.n==='MIN'||n.n==='MAX'){let m=ns.length?ns[0]:0;for(const x of ns)m=n.n==='MIN'?Math.min(m,x):Math.max(m,x);return m}let s=0;for(const x of ns)s+=x;return n.n==='SUM'?fin(s):ns.length?fin(s/ns.length):DV}
case'COUNT':{let c=0;for(const a of A){if(ir(a)){for(const q of rc(a))if(typeof cv(q.c,q.r)==='number')c++}else{const v=ev(a);if(typeof v==='number'||typeof v==='boolean')c++;else if(typeof v==='string'&&!isE(tn(v)))c++}}return c}
case'IF':{if(A.length<2||A.length>3)return VL;const b=tb(ev(A[0]));if(isE(b))return b;return b?ev(A[1]):A.length===3?ev(A[2]):false}
case'VLOOKUP':{if(A.length<3||A.length>4)return VL;const v=ev(A[0]);if(isE(v))return v;if(v===null)return NA;if(!ir(A[1]))return VL;const b=bd(A[1]);const col=ti(ev(A[2]));if(isE(col))return col;let ap=true;if(A.length===4){const ab=tb(ev(A[3]));if(isE(ab))return ab;ap=ab}if(col<1)return VL;if(col>b[2]-b[0]+1)return RF;const es=coords.filter(q=>q.c===b[0]&&q.r>=b[1]&&q.r<=b[3]).map(q=>({p:q.r-b[1],v:cv(q.c,q.r)}));const f=lk(v,es,ap?1:0);return f<0?NA:cv(b[0]+col-1,b[1]+f)}
case'INDEX':{if(A.length<2||A.length>3)return VL;if(!ir(A[0]))return VL;const b=bd(A[0]),H=b[3]-b[1]+1,W=b[2]-b[0]+1;let row=ti(ev(A[1]));if(isE(row))return row;let col=1;if(A.length===3){col=ti(ev(A[2]));if(isE(col))return col}else if(H===1&&W>1){col=row;row=1}if(row<1||col<1)return VL;if(row>H||col>W)return RF;return cv(b[0]+col-1,b[1]+row-1)}
case'MATCH':{if(A.length<2||A.length>3)return VL;const v=ev(A[0]);if(isE(v))return v;if(v===null)return NA;if(!ir(A[1]))return VL;const b=bd(A[1]),H=b[3]-b[1]+1,W=b[2]-b[0]+1;let t=1;if(A.length===3){const tv=ti(ev(A[2]));if(isE(tv))return tv;t=Math.sign(tv)}if(H>1&&W>1)return NA;const es=rc(A[1]).map(q=>({p:(q.r-b[1])*W+q.c-b[0],v:cv(q.c,q.r)}));const f=lk(v,es,t);return f<0?NA:f+1}
case'CONCAT':{let s='';for(const a of A){if(ir(a)){for(const q of rc(a)){const t=tt(cv(q.c,q.r));if(isE(t))return t;s+=t}}else{const t=tt(ev(a));if(isE(t))return t;s+=t}}return s}
case'LEFT':case'RIGHT':{if(A.length<1||A.length>2)return VL;const s=tt(ev(A[0]));if(isE(s))return s;let m=1;if(A.length===2){m=ti(ev(A[1]));if(isE(m))return m}if(m<0)return VL;return n.n==='LEFT'?s.slice(0,m):m===0?'':s.slice(-m)}
case'LEN':{if(A.length!==1)return VL;const s=tt(ev(A[0]));return isE(s)?s:s.length}
case'DATE':{if(A.length!==3)return VL;const xs=[];for(const a of A){const x=ti(ev(a));if(isE(x))return x;xs.push(x)}const y=xs[0],mo=xs[1],d=xs[2];if(y<1900||y>9999)return NU;const tm=y*12+mo-1,ny=Math.floor(tm/12),nm=tm-ny*12+1,sr=dfc(ny,nm,1)+d-1+25569;return sr>=61&&sr<=2958465?sr:NU}
case'YEAR':case'MONTH':case'DAY':{if(A.length!==1)return VL;const x=tn(ev(A[0]));if(isE(x))return x;const s=Math.floor(x);if(!(s>=61&&s<=2958465))return NU;const dt=cfd(s-25569);return n.n==='YEAR'?dt[0]:n.n==='MONTH'?dt[1]:dt[2]}
}return NM}
function fmt(v){if(v===null)return'0';if(isE(v))return v.e;if(typeof v==='number')return String(v);if(typeof v==='boolean')return v?'TRUE':'FALSE';return JSON.stringify(v)}
for(const id of readdirSync(I,{withFileTypes:true}).filter(d=>d.isDirectory()).map(d=>d.name).sort()){
const txt=readFileSync(join(I,id,'workbook.txt'),'utf8');
cells=new Map();const forms=[];
for(let line of txt.split('\n')){if(line.endsWith('\r'))line=line.slice(0,-1);if(!line)continue;const ti2=line.indexOf('\t');if(ti2<0)continue;const ref=line.slice(0,ti2),ct=line.slice(ti2+1);const m=/^([A-Z])([1-9]\d{0,2})$/.exec(ref);if(!m)continue;const c=m[1].charCodeAt(0)-65,r=parseInt(m[2],10),k=c+','+r;
if(ct[0]==='='){const ast=pf(ct.slice(1));cells.set(k,{f:ast});forms.push({k,c,r,ref,ast})}
else if(ct[0]==="'")cells.set(k,{v:ct.slice(1)});
else if(ct==='TRUE')cells.set(k,{v:true});
else if(ct==='FALSE')cells.set(k,{v:false});
else if(/^-?\d+(?:\.\d+)?$/.test(ct))cells.set(k,{v:Number(ct)});
else cells.set(k,{v:ct})}
coords=[...cells.keys()].map(k=>{const q=k.split(',');return{c:+q[0],r:+q[1],k}}).sort((a,b)=>a.r-b.r||a.c-b.c);
const adj=new Map();
for(const f of forms){const R=[],G=[];coll(f.ast,R,G);const bs=G.map(bd);adj.set(f.k,forms.filter(g=>R.some(x=>x.c===g.c&&x.r===g.r)||bs.some(b=>g.c>=b[0]&&g.r>=b[1]&&g.c<=b[2]&&g.r<=b[3])).map(g=>g.k))}
cyc=new Set();
for(const f of forms){const seen=new Set(),st=[...(adj.get(f.k)||[])];let hit=false;while(st.length){const x=st.pop();if(x===f.k){hit=true;break}if(seen.has(x))continue;seen.add(x);for(const y of adj.get(x)||[])st.push(y)}if(hit)cyc.add(f.k)}
memo=new Map();
mkdirSync(join(O,id),{recursive:true});
writeFileSync(join(O,id,'values.txt'),forms.map(f=>f.ref+'\t'+fmt(cv(f.c,f.r))+'\n').join(''));
}
