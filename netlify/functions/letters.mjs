import {getStore} from '@netlify/blobs';
import seed from './seed.json' with {type:'json'};
import {validToken,unauthorized} from './auth-utils.mjs';
export default async (req)=>{if(!validToken(req))return unauthorized();try{const store=getStore('loveletters');const data=await store.get('letters',{type:'json'});return new Response(JSON.stringify(data||seed),{headers:{'Content-Type':'application/json','Cache-Control':'no-store'}})}catch{return new Response(JSON.stringify(seed),{headers:{'Content-Type':'application/json','Cache-Control':'no-store'}})}};
