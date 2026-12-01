import f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,fl=Math.floor;
const[D,U,F,G,A,N,C]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));
const e=v=>v?.e!==void 0;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let RS,RG,m;
function ps(s){const t=[];let i=0;TK.lastIndex=0;while(m=TK.exec(s))t.push(m);RS=[];RG=[];
const op=v=>t[i]?.[5]===v,bi=(n,o)=>()=>{let a=n();while(o.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a};
const pr=()=>{const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replace(/""/g,'"')];
if(x[3]){const p=x[3].replace(/\$/g,'').split(':').map(y=>[y.charCodeAt(0)-64,+y.slice(1)]),a=p[0],b=p[1]||a,n=a[0]===b[0]&&a[1]===b[1]?['r',a[0],a[1]]:['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];(n[0]==='r'?RS:RG).push(n);return n}
if(x[4]){const w=x[4].toUpperCase();if(op('(')){const a=[];for(i++;!op(')');op(',')&&i++)a.push(cm());i++;return['f',w,a]}return w==='TRUE'?['l',!0]:w==='FALSE'?['l',!1]:['n',w]}
const q=cm();return i++,q};
const pc=()=>{let a=op('-')?['u',t[i++][5],pc()]:op('+')?(i++,pc()):pr();for(;op('%');i++)a=['p',a];return a};
const cm=bi(bi(bi(bi(bi(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cm()}
function wb(x){const M=new Map(),od=[],Q=[];
for(const L of x.split('\n').filter(Boolean)){const[k,s]=L.split('\t'),c=k.charCodeAt()-64,w=+k.slice(1),y={c,r:w};
if(s[0]==='='){y.a=ps(s.slice(1));y.s=RS;y.g=RG;od.push([k,c,w]);Q.push(y)}else y.v=s[0]==="'"?s.slice(1):s==='TRUE'?!0:s==='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M.set(w*32+c,y)}
for(const f of Q){const o=new Set;
for(const q of f.s){const y=M.get(q[2]<<5|q[1]);if(y&&y.a)o.add(y)}
for(const q of f.g)for(const y of Q)if(y.c>=q[1]&&y.c<=q[3]&&y.r>=q[2]&&y.r<=q[4])o.add(y);
f.d=o}
const ci=new Set,rh=(x,f,s)=>{for(const y of x.d){if(y===f)return 1;if(!s.has(y)){s.add(y);if(rh(y,f,s))return 1}}return 0};
for(const f of Q)if(rh(f,f,new Set))ci.add(f);
const fi=x=>isFinite(x)?x:N;
const gt=(c,r)=>{const x=M.get(r*32+c);return!x?null:!x.a?x.v:ci.has(x)?C:x.v??(x.v=ev(x.a))};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const toN=v=>typeof v=='number'?v:v==null?0:e(v)?v:typeof v=='boolean'?+v:(m=NT.exec(v))===null?U:+m[1]/(m[2]?100:1);
const toT=v=>typeof v=='string'?v:v==null?'':e(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):v===0?'0':''+ +v.toPrecision(15);
const toB=v=>typeof v=='boolean'?v:e(v)?v:v==null?!1:typeof v=='number'?v!==0:/^true$/i.test(v)?!0:/^false$/i.test(v)?!1:U;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=v=>typeof v=='number'?0:typeof v=='string'?'':!1;
const or=(a,b)=>{if(a==null)a=z(b);if(b==null)b=z(a);const x=rk(a)-rk(b);if(x)return x<0?-1:1;if(typeof a=='string')a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const rc=n=>n[0]==='g'?n.slice(1):n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
const cs=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(gt(c,r));return o};
const ns=a=>{const o=[];for(const x of a){const q=rc(x),l=q?cs(q):[toN(ev(x))];for(const v of l){if(e(v))return v;typeof v=='number'&&o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||e(x)||rk(x)!==rk(v))continue;const o=or(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const wi=(a,k)=>{const v=toN(ev(a[k]));return e(v)?v:Math.trunc(v)};
const ac=(a,l,h)=>a.length<l||a.length>h;
const ag=(a,g)=>{const x=ns(a);return e(x)?x:g(x)};
function sd(a,l){if(ac(a,1,2))return U;const t=toT(ev(a[0]));if(e(t))return t;const n=a[1]?wi(a,1):1;if(e(n))return n;if(n<0)return U;return l?t.slice(0,n):n===0?'':t.slice(-n)}
function pt(a,k){if(ac(a,1,1))return U;let n=toN(ev(a[0]));if(e(n))return n;if((n=fl(n))<61||n>2958465)return N;return+new Date(864e5*(n-25569)).toJSON().slice(0,10).split('-')[k]}
const H={
SUM:a=>ag(a,x=>fi(x.reduce((a,b)=>a+b,0))),
AVERAGE:a=>ag(a,x=>x.length?fi(x.reduce((a,b)=>a+b,0)/x.length):D),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);for(const v of q?cs(q):[ev(x)]){if(typeof v=='number')n++;else if(!q&&(typeof v=='boolean'||typeof v=='string'&&NT.test(v)))n++}}return n},
IF:a=>{if(ac(a,2,3))return U;return(c=>e(c)?c:c?ev(a[1]):a[2]?ev(a[2]):!1)(toB(ev(a[0])))},
VLOOKUP:a=>{if(ac(a,3,4))return U;const v=ev(a[0]);if(e(v)||v==null)return e(v)?v:A;const q=rc(a[1]);if(!q)return U;const l=wi(a,2);if(e(l))return l;const p=a[3]?toB(ev(a[3])):!0;if(e(p))return p;if(l<1)return U;if(l>q[2]-q[0]+1)return F;const k=lk(v,cs((q[2]=q[0],q)),p?1:0);return k<0?A:gt(q[0]+l-1,q[1]+k)},
INDEX:a=>{if(ac(a,2,3))return U;const q=rc(a[0]);if(!q)return U;let r=wi(a,1);if(e(r))return r;let c=a[2]?wi(a,2):1;if(e(c))return c;if(!a[2]&&q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return U;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return F;return gt(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(ac(a,2,3))return U;const v=ev(a[0]);if(e(v)||v==null)return e(v)?v:A;const q=rc(a[1]);if(!q)return U;let t=a[2]?wi(a,2):1;if(e(t))return t;t=(t>0)-(t<0);if(q[1]!==q[3]&&q[0]!==q[2])return A;const k=lk(v,cs(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(let v of q?cs(q):[ev(x)]){if(e(v=toT(v)))return v;s+=v}}return s},
LEFT:a=>sd(a,!0),
RIGHT:a=>sd(a,!1),
LEN:a=>{if(ac(a,1,1))return U;const t=toT(ev(a[0]));return e(t)?t:t.length},
DATE:a=>{if(ac(a,3,3))return U;const p=a.map((_,k)=>wi(a,k));for(const y of p)if(e(y))return y;const[y,m,d]=p,mo=y*12+m-1,yy=fl(mo/12);if(y<1900||y>9999||yy<1900||yy>9999)return N;const s=Date.UTC(yy,mo-yy*12,1)/864e5+d-1+25569;return s<61||s>2958465?N:s},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
function bn(op,a,b){if(op==='&'){const s=toT(a),t=toT(b);return e(s)?s:e(t)?t:s+t}if('=<>'.includes(op[0])){if(e(a))return a;if(e(b))return b;const o=or(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}const x=toN(a),y=toN(b);if(e(x))return x;if(e(y))return y;if(op==='/')return y===0?D:fi(x/y);if(op==='^'){if(x===0)return y===0?N:y<0?D:0;const p=x**y;return p!==p?N:fi(p)}return fi(op==='+'?x+y:op==='-'?x-y:x*y)}
function ev(n){switch(n[0]){case'l':return n[1];case'r':return gt(n[1],n[2]);case'g':return U;case'n':return G;case'u':{const x=toN(ev(n[2]));return e(x)?x:-x||0}case'p':{const x=toN(ev(n[1]));return e(x)?x:x/100}case'f':{const h=H[n[1]];return h?.call?h(n[2]):G}case'b':return bn(n[1],ev(n[2]),ev(n[3]))}}
const fm=v=>e(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v==null?'0':''+v;
return od.map(q=>q[0]+'\t'+fm(gt(q[1],q[2]))+'\n').join('')}
for(const id of f.readdirSync(I)){f.mkdirSync(O+'/'+id,{recursive:!0});f.writeFileSync(O+'/'+id+'/values.txt',wb(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
