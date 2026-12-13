import {createHash,generateKeyPairSync,sign,verify,createPrivateKey,createPublicKey} from 'node:crypto';
import {mkdirSync,readFileSync,writeFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';
// Restricted canonical JSON: finite numbers, JSON values only, sorted UTF-16 keys.
export function canonical(v:unknown):string {
 if(v===null || typeof v==='boolean'||typeof v==='string') return JSON.stringify(v);
 if(typeof v==='number'&&Number.isFinite(v)) return JSON.stringify(v);
 if(Array.isArray(v)) return '['+v.map(canonical).join(',')+']';
 if(v && typeof v==='object' && Object.getPrototypeOf(v)===Object.prototype) return '{'+Object.keys(v).sort().map(k=>JSON.stringify(k)+':'+canonical((v as Record<string,unknown>)[k])).join(',')+'}';
 throw new Error('Non-canonical value');
}
export const sha=(s:string|Buffer)=>createHash('sha256').update(s).digest('hex');
const leaf=(x:unknown)=>sha(Buffer.concat([Buffer.from([0]),Buffer.from(canonical(x))]));
const pair=(a:string,b:string)=>sha(Buffer.concat([Buffer.from([1]),Buffer.from(a,'hex'),Buffer.from(b,'hex')]));
function levels(xs:unknown[]):string[][] {if(!xs.length)throw Error('Empty tree'); const out=[xs.map(leaf)];while(out.at(-1)!.length>1){const a=out.at(-1)!;const b=[];for(let i=0;i<a.length;i+=2)b.push(pair(a[i],a[i+1]??a[i]));out.push(b)}return out}
export const generateMerkleRoot=(xs:unknown[])=>levels(xs).at(-1)![0];
export function generateInclusionProof(xs:unknown[],i:number){if(!Number.isInteger(i)||i<0||i>=xs.length)throw Error('Bad index');return levels(xs).slice(0,-1).map(a=>{const p={hash:a[i^1]??a[i],side:i%2?'left':'right'};i=Math.floor(i/2);return p})}
export function verifyInclusionProof(x:unknown,proof:{hash:string;side:string}[],root:string){try{return proof.reduce((h,p)=>{if(!/^[a-f0-9]{64}$/.test(p.hash)||!['left','right'].includes(p.side))throw Error('Bad proof');return p.side==='left'?pair(p.hash,h):pair(h,p.hash)},leaf(x))===root}catch{return false}}
export function loadKeys(dir:string){mkdirSync(dir,{recursive:true,mode:0o700});const path=join(dir,'signing.pem');if(!existsSync(path)){const {privateKey}=generateKeyPairSync('ed25519');writeFileSync(path,privateKey.export({type:'pkcs8',format:'pem'}),{mode:0o600,flag:'wx'})}const privateKey=createPrivateKey(readFileSync(path));const publicKey=createPublicKey(privateKey).export({type:'spki',format:'pem'}).toString();return {privateKey,publicKey}}
export function seal(id:string,leaves:unknown[],keys:ReturnType<typeof loadKeys>){const header={schema:'valor-merkle-v1',tag:'STPAUL_NODE_SEALED',id,root:generateMerkleRoot(leaves),leafCount:leaves.length,keyId:sha(keys.publicKey)};return {header,leaves,signature:sign(null,Buffer.from(canonical(header)),keys.privateKey).toString('base64')}}
export function verifyTraceIntegrity(manifest:ReturnType<typeof seal>,trustedPublicKey:string){try{const h=manifest.header;return h.schema==='valor-merkle-v1'&&h.tag==='STPAUL_NODE_SEALED'&&h.keyId===sha(trustedPublicKey)&&h.leafCount===manifest.leaves.length&&h.root===generateMerkleRoot(manifest.leaves)&&verify(null,Buffer.from(canonical(h)),trustedPublicKey,Buffer.from(manifest.signature,'base64'))}catch{return false}}
