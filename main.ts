import{mkdirSync as M,readdirSync as R,readFileSync as G,writeFileSync as W}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',E={};
for(const c of'#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' '))E[c]={e:c};
const isE=v=>typeof v?.e=='string',fin=x=>Number.isFinite(x)?x:FM;
const FV=E['#VALUE!'],FN=E['#N/A'],FM=E['#NUM!'],FR=E['#REF!'],FD=E['#DIV/0!'],FC=E['#CIRC!'],FZ=E['#NAME?'];const isN=v=>typeof v=='number',isS=v=>typeof v=='string',isB=v=>typeof v=='boolean';
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy;
const co=s=>({c:s.charCodeAt(0)-64,r:+s.slice(1)});
function parse(src){
const ts=[...src.matchAll(TR)];let i=0;const op=v=>ts[i]?.[5]==v;
const bin=(nx,os)=>()=>{let a=nx();while(os.includes(ts[i]?.[5]))a={k:'b',op:ts[i++][5],a,b:nx()};return a;};
const prim=()=>{const t=ts[i++];
if(t[1]!==undefined)return{k:'l',v:+t[1]};
if(t[2]!==undefined)return{k:'l',v:t[2].slice(1,-1).replaceAll('""','"')};
if(t[3]!==undefined){const[p,q]=t[3].replaceAll('$','').split(':');if(q===undefined)return{k:'r',...co(p)};const a=co(p),b=co(q);
return{k:'g',c1:Math.min(a.c,b.c),r1:Math.min(a.r,b.r),c2:Math.max(a.c,b.c),r2:Math.max(a.r,b.r)};}
if(t[4]!==undefined){const w=t[4].toUpperCase();
if(op('(')){i++;const as=[];if(!op(')')){as.push(cmp());while(op(',')){i++;as.push(cmp());}}i++;return{k:'f',n:w,a:as};}
return w=='TRUE'||w=='FALSE'?{k:'l',v:w=='TRUE'}:{k:'n',v:w};}
const e=cmp();i++;return e;};
const un=()=>{let a=op('-')||op('+')?{k:'u',op:ts[i++][5],a:un()}:prim();while(op('%')){i++;a={k:'p',a};}return a;};
const cmp=bin(bin(bin(bin(bin(un,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return cmp();}
function solve(text){
const at=new Map(),ord=[];const circ=new Set(),col=new Map(),stk=[];
for(const ln of text.split('\n')){if(!ln)continue;const t=ln.indexOf('\t'),rf=ln.slice(0,t),s=ln.slice(t+1),{c,r}=co(rf),x={c,r,ref:rf};
if(s[0]=='='){x.ast=parse(s.slice(1));ord.push(x);}
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
at.set(r*32+c,x);}
const dfs=x=>{col.set(x,1);stk.push(x);
const go=h=>{const c=col.get(h);if(c===undefined)dfs(h);else if(c==1)stk.slice(stk.indexOf(h)).forEach(y=>circ.add(y));};
const walk=n=>{if(n.k=='r'){const h=at.get(n.r*32+n.c);if(h&&h.ast)go(h);}
else if(n.k=='g'){for(const g of ord)if(g.c>=n.c1&&g.c<=n.c2&&g.r>=n.r1&&g.r<=n.r2)go(g);}
else if(n.k=='b'){walk(n.a);walk(n.b);}else if(n.k=='u'||n.k=='p')walk(n.a);else if(n.k=='f')n.a.forEach(walk);};
walk(x.ast);stk.pop();col.set(x,2);};
for(const f of ord)if(!col.has(f))dfs(f);
const cv=(c,r)=>{const x=at.get(r*32+c);if(!x)return null;if(!x.ast)return x.v;if(circ.has(x))return FC;if(x.v===undefined)x.v=ev(x.ast)??0;return x.v;};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>{if(isN(v))return v;if(v===null)return 0;if(isE(v))return v;if(isB(v))return v?1:0;const m=NR.exec(v);return m?m[2]=='%'?+m[1]/100:+m[1]:FV;};
const tt=v=>isS(v)?v:v===null?'':isE(v)?v:isB(v)?v?'TRUE':'FALSE':v==0?'0':String(Number(v.toPrecision(15)));
const tb=v=>{if(isB(v))return v;if(isE(v))return v;if(v===null)return false;if(isN(v))return v!=0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:FV;};
const rk=v=>isN(v)?0:isS(v)?1:2;
const cmp2=(a,b)=>{const bl=(v,o)=>v===null?isN(o)?0:isS(o)?'':false:v;a=bl(a,b);b=bl(b,a);
const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0;}const p=+a,q=+b;return p<q?-1:p>q?1:0;};
const rect=n=>n.k=='g'?n:n.k=='r'?{c1:n.c,r1:n.r,c2:n.c,r2:n.r}:null;
const cells=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(cv(c,r));return o;};
const nums=as=>{const o=[];for(const a of as){const q=rect(a);
if(q)for(const v of cells(q)){if(isE(v))return v;if(isN(v))o.push(v);}
else{const v=tn(ev(a));if(isE(v))return v;o.push(v);}}return o;};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];
if(x===null||isE(x)||rk(x)!=rk(v))continue;const o=cmp2(x,v);
if(t==0){if(o==0)return k;}else if(t==1?o<=0:o>=0)f=k;else break;}return f;};
const wh=v=>isE(v)?v:Math.trunc(v),cnt=(a,l,h)=>a.length>=l&&a.length<=h;
const CP={'=':o=>o==0,'<>':o=>o!=0,'<':o=>o<0,'>':o=>o>0,'<=':o=>o<=0,'>=':o=>o>=0};
const vq=as=>{const v=ev(as[0]);if(isE(v))return v;if(v===null)return FN;const q=rect(as[1]);return q?[v,q]:FV;};
const agg=(as,f)=>{const x=nums(as);return isE(x)?x:f(x);};
function ev(n){switch(n.k){
case'l':return n.v;case'r':return cv(n.c,n.r);case'g':return FV;case'n':return FZ;case'u':{const v=ev(n.a);if(n.op=='+')return v;const x=tn(v);return isE(x)?x:x==0?0:-x;}
case'p':{const x=tn(ev(n.a));return isE(x)?x:x/100;}case'f':return F[n.n]?F[n.n](n.a):FZ;
case'b':{const op=n.op,a=ev(n.a),b=ev(n.b);
if(op=='&'){const s=tt(a);if(isE(s))return s;const t=tt(b);return isE(t)?t:s+t;}
if(CP[op]){if(isE(a))return a;if(isE(b))return b;return CP[op](cmp2(a,b));}
const x=tn(a);if(isE(x))return x;const y=tn(b);if(isE(y))return y;
if(op=='/')return y==0?FD:fin(x/y);
if(op!='^')return fin(op=='+'?x+y:op=='-'?x-y:x*y);
if(x==0&&y==0)return FM;if(x==0&&y<0)return FD;
const p=Math.pow(x,y);return Number.isNaN(p)?FM:fin(p);}}}
function side(as,L){if(!cnt(as,1,2))return FV;const t=tt(ev(as[0]));if(isE(t))return t;
const n=as.length==2?wh(tn(ev(as[1]))):1;if(isE(n))return n;if(n<0)return FV;return L?t.slice(0,n):n==0?'':t.slice(-n);}
function part(as,k){if(!cnt(as,1,1))return FV;let n=tn(ev(as[0]));if(isE(n))return n;
n=Math.floor(n);if(n<61||n>2958465)return FM;const t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k];}
const sm=x=>x.reduce((s,y)=>s+y,0),ex=(as,f)=>agg(as,x=>x.reduce(f,x.length?x[0]:0));const F={
SUM:as=>agg(as,x=>fin(sm(x))),AVERAGE:as=>agg(as,x=>x.length?fin(sm(x)/x.length):FD),
MIN:as=>ex(as,(m,y)=>y<m?y:m),MAX:as=>ex(as,(m,y)=>y>m?y:m),
COUNT:as=>{let n=0;for(const a of as){const q=rect(a);
if(q){for(const v of cells(q))if(isN(v))n++;continue;}
const v=ev(a);if(isN(v))n++;else if(isB(v)||(isS(v)&&!isE(tn(v))))n++;}return n;},
IF:as=>{if(!cnt(as,2,3))return FV;const c=tb(ev(as[0]));if(isE(c))return c;return c?ev(as[1]):as.length==3?ev(as[2]):false;},
VLOOKUP:as=>{if(!cnt(as,3,4))return FV;const z=vq(as);if(isE(z))return z;const[v,q]=z;
const col=wh(tn(ev(as[2])));if(isE(col))return col;const ap=as.length==4?tb(ev(as[3])):true;if(isE(ap))return ap;if(col<1)return FV;if(col>q.c2-q.c1+1)return FR;
const k=look(v,cells({c1:q.c1,r1:q.r1,c2:q.c1,r2:q.r2}),ap?1:0);return k<0?FN:cv(q.c1+col-1,q.r1+k);},
INDEX:as=>{if(!cnt(as,2,3))return FV;const q=rect(as[0]);if(!q)return FV;
let row=wh(tn(ev(as[1])));if(isE(row))return row;let col=1;if(as.length==3){col=wh(tn(ev(as[2])));if(isE(col))return col;}
else if(q.r1==q.r2&&q.c2>q.c1){col=row;row=1;}
if(row<1||col<1)return FV;if(row>q.r2-q.r1+1||col>q.c2-q.c1+1)return FR;
return cv(q.c1+col-1,q.r1+row-1);},
MATCH:as=>{if(!cnt(as,2,3))return FV;const z=vq(as);if(isE(z))return z;const[v,q]=z;let t=1;if(as.length==3){t=wh(tn(ev(as[2])));if(isE(t))return t;t=Math.sign(t);}
if(q.r1!=q.r2&&q.c1!=q.c2)return FN;const k=look(v,cells(q),t);return k<0?FN:k+1;},
CONCAT:as=>{let s='';for(const a of as){const q=rect(a);for(const v of q?cells(q):[ev(a)]){const t=tt(v);if(isE(t))return t;s+=t;}}return s;},
LEFT:as=>side(as,1),RIGHT:as=>side(as,0),
LEN:as=>{if(!cnt(as,1,1))return FV;const t=tt(ev(as[0]));return isE(t)?t:t.length;},
DATE:as=>{if(!cnt(as,3,3))return FV;const p=as.map(a=>wh(tn(ev(a)))),bad=p.find(isE);if(bad)return bad;const[y,m,d]=p;if(y<1900||y>9999)return FM;
const s=new Date(0).setUTCFullYear(y,m-1,d)/864e5+25569;
return s>=61&&s<=2958465?s:FM;},
YEAR:as=>part(as,0),MONTH:as=>part(as,1),DAY:as=>part(as,2)};const fmt=v=>isE(v)?v.e:isB(v)?(v?'TRUE':'FALSE'):isS(v)?JSON.stringify(v):v===null?'0':String(v==0?0:v);
return ord.map(x=>x.ref+'\t'+fmt(cv(x.c,x.r))+'\n').join('');}
for(const id of R(I)){M(O+'/'+id,{recursive:true});W(O+'/'+id+'/values.txt',solve(G(I+'/'+id+'/workbook.txt','utf8')));}
