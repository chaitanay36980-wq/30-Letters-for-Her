import { createHmac, timingSafeEqual } from 'node:crypto';
const secret=process.env.AUTH_SECRET;
const cookieName='noor_access';
function sign(payload){return createHmac('sha256',secret).update(payload).digest('base64url')}
export function issueToken(){const payload=String(Date.now()+12*60*60*1000);return payload+'.'+sign(payload)}
export function validToken(req){if(!secret)return false;const cookies=(req.headers.get('cookie')||'').split(';').map(x=>x.trim());const c=cookies.find(x=>x.startsWith(cookieName+'='));if(!c)return false;const token=decodeURIComponent(c.slice(cookieName.length+1));const [payload,sig]=token.split('.');if(!payload||!sig||Number(payload)<Date.now())return false;const expected=sign(payload);try{return timingSafeEqual(Buffer.from(sig),Buffer.from(expected))}catch{return false}}
export const cookie=(token)=>`${cookieName}=${token}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=43200`;
export const clearCookie=()=>`${cookieName}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`;
export const unauthorized=()=>new Response('Unauthorized',{status:401,headers:{'Cache-Control':'no-store'}});
