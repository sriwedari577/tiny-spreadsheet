import fs from"node:fs";
const I=process.env.MAKEFUN_INPUT_DIR??"/input",O=process.env.MAKEFUN_OUTPUT_DIR??"/output",E="#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!".split(" ").map(c=>({e:c})),[D,V,R,M,A,U,G]=E,EP=Date.UTC(1899,11,30);
const T=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|(\w+)|(<>|<=|>=|[-+*/^&=<>%(),]))/g,NR=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const K={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11};
function W(x){
let RF;
const C=new Map(),o=[];
const SE=f=>{try{return f()}catch(e){return e}};
const cv=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x[2])return x[5];if(Y.has(x))return G;x[5]??=SE(x[3])??0;if(typeof x[5]=="object"&&!x[5].e)x[5]=V;if(x[5]!=x[5]|Math.abs(x[5])==1/0)x[5]=U;return x[5]};
const N=v=>{if(typeof v=="number")return v;if(v==null)return 0;if(v.e)throw v;if(typeof v=="boolean")return+v;const m=NR.exec(v);if(!m)throw V;return+m[1]/(m[4]?100:1)};
const X=v=>{if(typeof v=="string")return v;if(v==null)return"";if(v.e)throw v;if(typeof v=="boolean")return v?"TRUE":"FALSE";return v===0?"0":""+ +v.toPrecision(15)};
const B=v=>{if(typeof v=="boolean")return v;if(v?.e)throw v;if(v==null)return!1;if(typeof v=="number")return v!=0;v=v.toUpperCase();if(v=="TRUE"||v=="FALSE")return v=="TRUE";throw V};
const OO=(a,b)=>{a??=typeof b=="number"?0:typeof b=="string"?"":!1;b??=typeof a=="number"?0:typeof a=="string"?"":!1;if(typeof a!=typeof b)return typeof a=="number"||typeof b=="boolean"?-1:1;if(typeof a=="string")a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const CO=([a,b,c,d])=>{const o=[];for(let r=b;r<=d;r++)for(let cc=a;cc<=c;cc++)o.push(cv(cc,r));return o};
const NM=a=>{const o=[];for(const x of a){const q=x.q;if(q)for(const v of CO(q)){if(v?.e)throw v;if(typeof v=="number")o.push(v)}else o.push(N(x()))}return o};
const LK=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||x.e||typeof x!=typeof v)continue;const o=OO(x,v);if(!o&&!t)return k;if(t){if(t>0?o<=0:o>=0)f=k;else break}}return f};
const WH=v=>Math.trunc(N(v));
const SD=(a,l)=>{const t=X(a[0]()),n=a[1]?WH(a[1]()):1;if(n<0)throw V;return l?t.slice(0,n):n?t.slice(-n):""};
const PT=(a,k)=>{const n=Math.floor(N(a[0]()));if(n<61|n>2958465)throw U;const t=new Date(EP+n*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]};
const F={__proto__:null,
SUM(a){let s=0;for(const y of NM(a))s+=y;if(!isFinite(s))throw U;return s},
AVERAGE(a){const x=NM(a);if(!x.length)throw D;let s=0;for(const y of x)s+=y;if(!isFinite(s))throw U;return s/x.length},
MIN(a){const x=NM(a);let m=x[0]??0;for(const y of x)if(y<m)m=y;return m},
MAX(a){const x=NM(a);let m=x[0]??0;for(const y of x)if(y>m)m=y;return m},
COUNT(a){let n=0;for(const x of a){const q=x.q;if(q)for(const v of CO(q))typeof v=="number"&&n++;else{const v=SE(x);if(typeof v=="number"||typeof v=="boolean"||typeof v=="string"&&NR.test(v))n++}}return n},
IF(a){return B(a[0]())?a[1]():a[2]?a[2]():!1},
VLOOKUP(a){const v=a[0]();if(v?.e)throw v;if(v==null)throw A;const q=a[1].q;if(!q)throw V;const col=WH(a[2]()),ap=a[3]?B(a[3]()):!0;if(col<1)throw V;if(col>q[2]-q[0]+1)throw R;const k=LK(v,CO([q[0],q[1],q[0],q[3]]),+ap);if(k<0)throw A;return cv(q[0]+col-1,q[1]+k)},
INDEX(a){const q=a[0].q;if(!q)throw V;let row=WH(a[1]()),col=1;a[2]?col=WH(a[2]()):q[1]==q[3]&&q[2]>q[0]&&(col=row,row=1);if(row<1|col<1)throw V;if(row>q[3]-q[1]+1|col>q[2]-q[0]+1)throw R;return cv(q[0]+col-1,q[1]+row-1)},
MATCH(a){const v=a[0]();if(v?.e)throw v;if(v==null)throw A;const q=a[1].q;if(!q)throw V;let t=1;a[2]&&(t=Math.sign(WH(a[2]())));if(q[3]>q[1]&q[2]>q[0])throw A;const k=LK(v,CO(q),t);if(k<0)throw A;return k+1},
CONCAT(a){let s="";for(const x of a)for(const v of x.q?CO(x.q):[x()])s+=X(v);return s},
LEFT(a){return SD(a,1)},RIGHT(a){return SD(a,0)},
LEN(a){return X(a[0]()).length},
DATE(a){const y=WH(a[0]()),m=WH(a[1]()),d=WH(a[2]()),s=Math.round((Date.UTC(y,m-1,d)-EP)/864e5);if(y<1900|y>9999|s<61|s>2958465)throw U;return s},
YEAR(a){return PT(a,0)},MONTH(a){return PT(a,1)},DAY(a){return PT(a,2)}};
function P(s){const t=[...s.matchAll(T)];let i=0;RF=[];const o=v=>t[i]?.[5]==v;
const b=(n,q)=>()=>{let a=n();while(q.includes(t[i]?.[5])){const p=t[i++][5],l=a,r=n();a=()=>{const x=l();if(x?.e)throw x;if(p=="&"){const s=X(x),y=r();if(y?.e)throw y;return s+X(y)}if("<=>".includes(p[0])){const y=r();if(y?.e)throw y;const z=OO(x,y);return p=="="?z==0:p=="<>"?z!=0:p=="<"?z<0:p==">"?z>0:p=="<="?z<=0:z>=0}const u=N(x),y=r();if(y?.e)throw y;const w=N(y);let z;if(p=="+")z=u+w;else if(p=="-")z=u-w;else if(p=="*")z=u*w;else if(p=="/"){if(!w)throw D;z=u/w}else{if(!u&&!w)throw U;if(!u&&w<0)throw D;z=Math.pow(u,w)}if(!isFinite(z))throw U;return z}}return a};
const r=()=>{const x=t[i++];
if(x[1]||x[2])return()=>x[1]?+x[1]:x[2].slice(1,-1).replaceAll('""','"');
if(x[3]){const s=x[3].replaceAll("$","").split(":"),a=s[0],bb=s[1]||a,p=a.charCodeAt(0)-64,q=+a.slice(1),u=bb.charCodeAt(0)-64,w=+bb.slice(1),qq=[p<u?p:u,q<w?q:w,p<u?u:p,q<w?w:q];const f=s[1]?()=>{throw V}:()=>{const v=cv(p,q);if(v?.e)throw v;return v};RF.push(f.q=qq);return f}
if(x[4]){const w=x[4].toUpperCase();if(o("(")){i++;const a=[];while(!o(")")){a.push(C());if(o(","))i++;else break}i++;const f=F[w],k=K[w];return()=>{if(!f)throw M;if(k&&(a.length<(k/10|0)|a.length>k%10))throw V;return f(a)}}return w=="TRUE"?()=>!0:w=="FALSE"?()=>!1:()=>{throw M}}
const e=C();i++;return e};
const sg=()=>{let n=1;while(o("-")||o("+"))o("-")&&(n=-n),i++;let a=r();if(n<0){const l=a;a=()=>{const x=N(l());return x?-x:0}}while(o("%")){i++;const l=a;a=()=>N(l())/100}return a};
const C=b(b(b(b(b(sg,"^"),"*/"),"+-"),"&"),"=<><=>=");
return C()}
for(const l of x.split("\n")){if(!l)continue;const[f,s]=l.split("\t"),c=f.charCodeAt(0)-64,r=+f.slice(1),k=s[0]=="=";
C.set(r*32+c,[c,r,k,k?P(s.slice(1)):0,k?RF:0,k?undefined:s[0]=="'"?s.slice(1):s=="TRUE"?!0:s=="FALSE"?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s]);if(k)o.push(f)}
const Q=[...C.values()].filter(v=>v[2]);
const Y=new Set(),dn=new Set(),st=[];
const vs=f=>{if(dn.has(f))return;dn.add(f);st.push(f);for(const[a,b,c,d]of f[4])for(const g of Q)if(g[0]>=a&&g[0]<=c&&g[1]>=b&&g[1]<=d){const j=st.indexOf(g);j<0?vs(g):st.slice(j).forEach(h=>Y.add(h))}st.pop()};
for(const f of Q)vs(f);
const FM=v=>v?.e?v.e:typeof v=="boolean"?v?"TRUE":"FALSE":typeof v=="string"?JSON.stringify(v):""+(v||0);
return o.map(f=>f+"\t"+FM(cv(f.charCodeAt(0)-64,+f.slice(1)))+"\n").join("");
}
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+"/"+id,{recursive:!0});fs.writeFileSync(O+"/"+id+"/values.txt",W(fs.readFileSync(I+"/"+id+"/workbook.txt","utf8")))}
