import*as fs from'node:fs'
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output'
const E={},err=c=>E[c]??={e:c},isE=v=>typeof v?.e==='string',fl=Math.floor
const cv=n=>{const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()]}
const RX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d*(?::\$?[A-Z]\$?[1-9]\d*)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
const rc=s=>[s.charCodeAt(0)-64,+s.slice(1)]
const CP=['=','<>','<','>','<=','>=']
function parse(s){const t=[],rf=[];let m;RX.lastIndex=0;while(RX.lastIndex<s.length&&(m=RX.exec(s)))t.push(m);let i=0
const op=v=>t[i]?.[5]===v
const bin=(n,o)=>()=>{let a=n();while(o.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a}
const pr=()=>{const x=t[i++]
if(x[1])return['l',+x[1]]
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')]
if(x[3]){const[p,q]=x[3].replaceAll('$','').split(':'),a=rc(p),b=q==null?a:rc(q),n=q==null?['r',a[0],a[1]]:['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];rf.push(n);return n}
if(x[4]){const w=x[4].toUpperCase()
if(op('(')){i++;const a=[];if(!op(')'))do{a.push(cm())}while(op(',')&&i++);i++;return['f',w,a]}
return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['n',w]}
const e=cm();i++;return e}
const pc=()=>{let a=op('-')||op('+')?['u',t[i++][5],pc()]:pr();while(op('%')){i++;a=['p',a]}return a}
const cm=bin(bin(bin(bin(bin(pc,['^']),['*','/']),['+','-']),['&']),CP)
const a=cm();a.R=rf;return a}
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
const N=v=>{if(typeof v!=='string')return typeof v==='number'?v:v===null?0:isE(v)?v:v?1:0;const m=NT.exec(v);return m?m[2]==='%'?Number(m[1])/100:Number(m[1]):err('#VALUE!')}
const T=v=>typeof v==='string'?v:v===null?'':isE(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):''+Number(v.toPrecision(15))
const B=v=>{if(typeof v==='boolean')return v;if(isE(v))return v;if(v===null)return false;if(typeof v==='number')return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:err('#VALUE!')}
const K=v=>typeof v==='number'?0:typeof v==='string'?1:2
const bl=(x,y)=>x??(typeof y==='number'?0:typeof y==='string'?'':false)
const C=(a,b)=>{if(a===null||b===null){if(a===null&&b===null)return 0;a=bl(a,b);b=bl(b,a)}const x=K(a),y=K(b);if(x!==y)return x<y?-1:1;if(x===1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return a<b?-1:a>b?1:0}
const F2=x=>Number.isFinite(x)?x:err('#NUM!')
const W=v=>isE(v)?v:Math.trunc(v)
const V=(a,l,h)=>a.length<l||a.length>h
function wb(s){const M=new Map(),O2=[];for(const l of s.split('\n')){if(!l)continue;const t=l.indexOf('\t'),[c,r]=rc(l.slice(0,t)),x={c,r},v=l.slice(t+1);if(v[0]==='='){x.a=parse(v.slice(1));O2.push([c,r])}else x.v=v[0]==="'"?v.slice(1):v==='TRUE'?true:v==='FALSE'?false:v&&+v==v?+v:v;M.set(r*32+c,x)}
const fs=[...M.values()].filter(x=>x.a),dp=new Map()
for(const f of fs){const o=new Set();for(const n of f.a.R){if(n[0]==='r'){const g=M.get(n[2]*32+n[1]);if(g&&g.a)o.add(g)}else for(const g of fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.add(g)}dp.set(f,[...o])}
const ci=new Set()
for(const f of fs){const sn=new Set([f]),st=[f];let cy=0;while(st.length&&!cy){const v=st.pop();for(const w of dp.get(v))if(w===f)cy=1;else if(!sn.has(w)){sn.add(w);st.push(w)}}if(cy)ci.add(f)}
const G=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(ci.has(x))return err('#CIRC!');return x.v??=ev(x.a)??0}
const rt=n=>n[0]==='g'?n.slice(1):n[0]==='r'?[n[1],n[2],n[1],n[2]]:null
const al=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(G(c,r));return o}
const nm=a=>{const o=[];for(const x of a){const q=rt(x);if(q){for(const v of al(q)){if(isE(v))return v;if(typeof v==='number')o.push(v)}}else{const v=N(ev(x));if(isE(v))return v;o.push(v)}}return o}
const ag=(a,f)=>{const x=nm(a);return isE(x)?x:f(x)}
const ex=(a,h)=>ag(a,x=>{let m=x.length?x[0]:0;for(const v of x)if(h?v>m:v<m)m=v;return m})
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||K(x)!==K(v))continue;const o=C(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f}
const wn=x=>W(N(ev(x)))
const vl=a=>{const v=ev(a[0]);return isE(v)?v:v===null?err('#N/A'):v}
const sd=(a,l)=>{if(V(a,1,2))return err('#VALUE!');const t=T(ev(a[0]));if(isE(t))return t;const n=a.length===2?wn(a[1]):1;if(isE(n))return n;if(n<0)return err('#VALUE!');return l?t.slice(0,n):n===0?'':t.slice(-n)}
const pt=(a,k)=>{if(V(a,1,1))return err('#VALUE!');let n=N(ev(a[0]));if(isE(n))return n;n|=0;if(n<61||n>2958465)return err('#NUM!');return cv(n)[k]}
const H={SUM:a=>ag(a,x=>F2(x.reduce((s,v)=>s+v,0))),AVERAGE:a=>ag(a,x=>x.length?F2(x.reduce((s,v)=>s+v,0)/x.length):err('#DIV/0!')),MIN:a=>ex(a,0),MAX:a=>ex(a,1),COUNT:a=>{let n=0;for(const x of a){const q=rt(x);if(q){for(const v of al(q))if(typeof v==='number')n++;continue}const v=ev(x);if(typeof v==='number')n++;else if(typeof v==='boolean'||typeof v==='string'&&!isE(N(v)))n++}return n},IF:a=>{if(V(a,2,3))return err('#VALUE!');const c=B(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},VLOOKUP:a=>{if(V(a,3,4))return err('#VALUE!');const v=vl(a);if(isE(v))return v;const q=rt(a[1]);if(!q)return err('#VALUE!');const c=wn(a[2]);if(isE(c))return c;const p=a.length===4?B(ev(a[3])):true;if(isE(p))return p;if(c<1)return err('#VALUE!');if(c>q[2]-q[0]+1)return err('#REF!');const k=lk(v,al([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?err('#N/A'):G(q[0]+c-1,q[1]+k)},INDEX:a=>{if(V(a,2,3))return err('#VALUE!');const q=rt(a[0]);if(!q)return err('#VALUE!');let r=wn(a[1]);if(isE(r))return r;let c=1;if(a.length===3){c=wn(a[2]);if(isE(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return err('#VALUE!');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return err('#REF!');return G(q[0]+c-1,q[1]+r-1)},MATCH:a=>{if(V(a,2,3))return err('#VALUE!');const v=vl(a);if(isE(v))return v;const q=rt(a[1]);if(!q)return err('#VALUE!');let t=1;if(a.length===3){t=wn(a[2]);if(isE(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return err('#N/A');const k=lk(v,al(q),t);return k<0?err('#N/A'):k+1},CONCAT:a=>{let s='';for(const x of a){const q=rt(x);for(const v of q?al(q):[ev(x)]){const t=T(v);if(isE(t))return t;s+=t}}return s},LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>{if(V(a,1,1))return err('#VALUE!');const t=T(ev(a[0]));return isE(t)?t:t.length},DATE:a=>{if(V(a,3,3))return err('#VALUE!');const p=a.map(wn);for(const v of p)if(isE(v))return v;const[y,m,d]=p;if(y<1900||y>9999)return err('#NUM!');const o=y*12+(m-1),u=fl(o/12),dt=new Date(0);dt.setUTCFullYear(u,o-u*12,1);const s=dt/864e5+(d-1)+25569;return s<61||s>2958465?err('#NUM!'):s},YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)}
function bn(op,a,b){if(op==='&'){const s=T(a);if(isE(s))return s;const t=T(b);return isE(t)?t:s+t}const q=CP.indexOf(op);if(q>=0){if(isE(a))return a;if(isE(b))return b;const o=C(a,b);return[o===0,o!==0,o<0,o>0,o<=0,o>=0][q]}const x=N(a);if(isE(x))return x;const y=N(b);if(isE(y))return y;if(op==='+'||op==='-'||op==='*')return F2(op==='+'?x+y:op==='-'?x-y:x*y);if(op==='/')return y===0?err('#DIV/0!'):F2(x/y);if(!x)return y===0?err('#NUM!'):y<0?err('#DIV/0!'):0;return F2(Math.pow(x,y))}
function ev(n){const k=n[0];if(k==='l')return n[1];if(k==='r')return G(n[1],n[2]);if(k==='g')return err('#VALUE!');if(k==='n')return err('#NAME?');if(k==='u'){const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return isE(x)?x:x===0?0:-x}if(k==='p'){const x=N(ev(n[1]));return isE(x)?x:x/100}if(k==='f'){const f=H[n[1]];return f?f(n[2]):err('#NAME?')}return bn(n[1],ev(n[2]),ev(n[3]))}
const fm=v=>isE(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):''+(v===0?0:v)
return O2.map(([c,r])=>`${String.fromCharCode(64+c)}${r}\t${fm(G(c,r))}\n`).join('')}
for(const id of fs.readdirSync(I).sort()){const d=O+'/'+id;fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
