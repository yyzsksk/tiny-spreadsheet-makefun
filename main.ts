import{mkdirSync as M,readdirSync as R,readFileSync as G,writeFileSync as W}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const mk=c=>({e:c}),FD=mk('#DIV/0!'),FV=mk('#VALUE!'),FR=mk('#REF!'),FZ=mk('#NAME?'),FN=mk('#N/A'),FM=mk('#NUM!'),FC=mk('#CIRC!'),isE=v=>!!v?.e,fin=x=>isE(x)||Number.isFinite(x)?x:FM,isN=v=>typeof v=='number',isS=v=>typeof v=='string',isB=v=>typeof v=='boolean';
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2})(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),:]))/gy,co=s=>({c:s.charCodeAt(0)-64,r:+s.slice(1)});
function parse(src){
const ts=[...src.matchAll(TR)];let i=0;const op=v=>ts[i]?.[5]==v,bin=(nx,os)=>()=>{let a=nx();while(os.includes(ts[i]?.[5]))a={k:'b',op:ts[i++][5],a,b:nx()};return a;};
const prim=()=>{const t=ts[i++];
if(t[1]||t[2])return{k:'l',v:t[1]?+t[1]:t[2].slice(1,-1).replaceAll('""','"')};
if(t[3]){const a=co(t[3].replaceAll('$',''));if(!op(':'))return{k:'r',...a};i++;const b=co(ts[i++][3].replaceAll('$',''));return{k:'g',c1:Math.min(a.c,b.c),r1:Math.min(a.r,b.r),c2:Math.max(a.c,b.c),r2:Math.max(a.r,b.r)};}
if(t[4]){const w=t[4].toUpperCase();
if(op('(')){const as=[];do{i++;if(!op(')'))as.push(cmp());}while(op(','));i++;return{k:'f',n:w,a:as};}
return w=='TRUE'||w=='FALSE'?{k:'l',v:w=='TRUE'}:{k:'n',v:w};}
const e=cmp();return i++,e;};
const un=()=>{let a=op('-')||op('+')?{k:'u',op:ts[i++][5],a:un()}:prim();while(op('%')){i++;a={k:'p',a};}return a;},cmp=bin(bin(bin(bin(bin(un,'^'),'*/'),'+-'),'&'),'<=>=<>');return cmp();}
function solve(text){
const at=new Map(),ord=[],stk=[];
for(const ln of text.split('\n')){if(!ln)continue;const[rf,...z]=ln.split('\t'),s=z.join('\t'),{c,r}=co(rf),x={c,r,ref:rf};
if(s[0]=='='){x.ast=parse(s.slice(1));ord.push(x);}
else x.v=s[0]=="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
at.set(r*32+c,x);}
const dfs=x=>{x._=1;stk.push(x);const go=h=>h._?h._==1&&stk.slice(stk.indexOf(h)).forEach(y=>y.z=1):dfs(h);
const walk=n=>{if(n.k=='r'){const h=at.get(n.r*32+n.c);if(h&&h.ast)go(h);}
else if(n.k=='g'){for(const g of ord)if(g.c>=n.c1&&g.c<=n.c2&&g.r>=n.r1&&g.r<=n.r2)go(g);}
else if(n.k=='f')n.a.forEach(walk);else if(n.a){walk(n.a);if(n.k=='b')walk(n.b);}};
walk(x.ast);stk.pop();x._=2;};
for(const f of ord)if(!f._)dfs(f);
const cv=(c,r)=>{const x=at.get(r*32+c);if(!x)return null;if(!x.ast)return x.v;if(x.z)return FC;return x.v??(x.v=ev(x.ast)??0);};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,tn=v=>{if(isN(v)||isE(v))return v;if(v===null)return 0;if(isB(v))return+v;const m=NR.exec(v);return m?+m[1]/(m[2]?100:1):FV;};
const tt=v=>isS(v)?v:v===null?'':isE(v)?v:isB(v)?v?'TRUE':'FALSE':v==0?'0':String(+v.toPrecision(15)),tb=v=>isB(v)||isE(v)?v:v===null?false:isN(v)?v!=0:{TRUE:true,FALSE:false}[v.toUpperCase()]??FV,rk=v=>isN(v)?0:isS(v)?1:2;
const cmp2=(a,b)=>{a=a===null?(isN(b)?0:isS(b)?'':false):a;b=b===null?(isN(a)?0:isS(a)?'':false):b;
const x=rk(a),y=rk(b);if(x!=y)return x-y;const p=x==1?a.toLowerCase():+a,q=x==1?b.toLowerCase():+b;return p==q?0:p<q?-1:1;};
const rect=n=>n.k=='g'?n:n.k=='r'?{c1:n.c,r1:n.r,c2:n.c,r2:n.r}:null,cells=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(cv(c,r));return o;};
const nums=as=>{const o=[];for(const a of as){const q=rect(a);
if(q)for(const v of cells(q)){if(isE(v))return v;isN(v)&&o.push(v);}
else{const v=tn(ev(a));if(isE(v))return v;o.push(v);}}return o;};
const look=(v,l,t)=>{const w=rk(v);let f=-1;for(let k=0;k<l.length;k++){const x=l[k];
if(x===null||isE(x)||rk(x)!=w)continue;const o=cmp2(x,v);
if(!t){if(!o)return k;}else if(t>0?o<=0:o>=0)f=k;else break;}return f;};
const D=(l,h,f)=>as=>as.length>=l&&as.length<=h?f(as):FV,wv=a=>(v=>isE(v)?v:Math.trunc(v))(tn(ev(a))),CP={'=':o=>!o,'<>':o=>!!o,'<':o=>o<0,'>':o=>o>0,'<=':o=>o<=0,'>=':o=>o>=0},vq=as=>(v=>isE(v)?v:v===null?FN:(q=>q?[v,q]:FV)(rect(as[1])))(ev(as[0])),agg=(as,f)=>(x=>isE(x)?x:f(x))(nums(as));
function ev(n){switch(n.k){
case'l':return n.v;case'r':return cv(n.c,n.r);case'g':return FV;case'n':return FZ;case'u':{const v=ev(n.a);if(n.op=='+')return v;const x=tn(v);return isE(x)?x:-x||0;}
case'p':{const x=tn(ev(n.a));return isE(x)?x:x/100;}case'f':return Object.hasOwn(F,n.n)?F[n.n](n.a):FZ;
case'b':{const op=n.op,a=ev(n.a),b=ev(n.b);
if(op=='&'){const s=tt(a),t=tt(b);return isE(s)?s:isE(t)?t:s+t;}
if(CP[op])return isE(a)?a:isE(b)?b:CP[op](cmp2(a,b));
const x=tn(a);if(isE(x))return x;const y=tn(b);if(isE(y))return y;
return fin(op=='/'?(y==0?FD:x/y):op=='^'?(x==0?(y==0?FM:y<0?FD:0):Math.pow(x,y)):op=='+'?x+y:op=='-'?x-y:x*y);}}}
const side=(as,L)=>{const t=tt(ev(as[0]));if(isE(t))return t;const n=as.length==2?wv(as[1]):1;if(isE(n))return n;if(n<0)return FV;return L?t.slice(0,n):t.slice(-n||1e9);},dp=k=>D(1,1,as=>{const n=wv(as[0]);if(isE(n))return n;
if(n<61||n>2958465)return FM;const t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k];});
const sm=x=>x.reduce((s,y)=>s+y,0),ex=(as,f)=>agg(as,x=>x.reduce(f,x[0]??0)),F={
SUM:as=>agg(as,x=>fin(sm(x))),AVERAGE:as=>agg(as,x=>x.length?fin(sm(x)/x.length):FD),
MIN:as=>ex(as,(m,y)=>y<m?y:m),MAX:as=>ex(as,(m,y)=>y>m?y:m),
COUNT:as=>{let n=0;for(const a of as){const q=rect(a);
if(q)for(const v of cells(q))isN(v)&&n++;else{const v=ev(a);n+=isN(v)||isB(v)||(isS(v)&&!isE(tn(v)))?1:0;}}return n;},
IF:D(2,3,as=>{const c=tb(ev(as[0]));return isE(c)?c:c?ev(as[1]):as.length==3?ev(as[2]):false;}),
VLOOKUP:D(3,4,as=>{const z=vq(as);if(isE(z))return z;const[v,q]=z;
const col=wv(as[2]),ap=as.length==4?tb(ev(as[3])):true;if(isE(col))return col;if(isE(ap))return ap;if(col<1)return FV;if(col>q.c2-q.c1+1)return FR;
const k=look(v,cells({...q,c2:q.c1}),ap?1:0);return k<0?FN:cv(q.c1+col-1,q.r1+k);}),
INDEX:D(2,3,as=>{const q=rect(as[0]);if(!q)return FV;
let row=wv(as[1]),col=as.length==3?wv(as[2]):1;if(isE(row))return row;if(isE(col))return col;
if(as.length==2&&q.r1==q.r2&&q.c2>q.c1){col=row;row=1;}
if(row<1||col<1)return FV;if(row>q.r2-q.r1+1||col>q.c2-q.c1+1)return FR;
return cv(q.c1+col-1,q.r1+row-1);}),
MATCH:D(2,3,as=>{const z=vq(as);if(isE(z))return z;const[v,q]=z;const t=as.length==3?wv(as[2]):1;if(isE(t))return t;
if(q.r1!=q.r2&&q.c1!=q.c2)return FN;const k=look(v,cells(q),Math.sign(t));return k<0?FN:k+1;}),
CONCAT:as=>{let s='';for(const a of as)for(const v of rect(a)?cells(rect(a)):[ev(a)]){const t=tt(v);if(isE(t))return t;s+=t;}return s;},
LEFT:D(1,2,as=>side(as,1)),RIGHT:D(1,2,as=>side(as,0)),LEN:D(1,1,as=>{const t=tt(ev(as[0]));return isE(t)?t:t.length;}),
DATE:D(3,3,as=>{const p=as.map(wv),bad=p.find(isE);if(bad)return bad;const[y,m,d]=p;if(y<1900||y>9999)return FM;
const s=Date.UTC(y,m-1,d)/864e5+25569;return s>=61&&s<=2958465?s:FM;}),
YEAR:dp(0),MONTH:dp(1),DAY:dp(2)},fmt=v=>isE(v)?v.e:isB(v)?v?'TRUE':'FALSE':isS(v)?JSON.stringify(v):v===null?'0':String(v);
return ord.map(x=>x.ref+'\t'+fmt(cv(x.c,x.r))+'\n').join('');}
for(const id of R(I)){M(O+'/'+id,{recursive:true});W(O+'/'+id+'/values.txt',solve(G(I+'/'+id+'/workbook.txt','utf8')));}
