export function checkLiveConfig(env:NodeJS.ProcessEnv=process.env){
 const missing=['DATABASE_URL','MEKO_API_KEY','MEKO_DATAPACK_ID'].filter(k=>!env[k]?.trim()); const invalid:string[]=[];
 if(env.DATABASE_URL?.trim())try{const u=new URL(env.DATABASE_URL);if(!['postgresql:','postgres:'].includes(u.protocol)||!u.hostname||u.password==='CHANGE_ME')invalid.push('DATABASE_URL')}catch{invalid.push('DATABASE_URL')}
 try{const u=new URL(env.MEKO_URL||'https://mcp.mekodata.ai/mcp');if(u.origin!=='https://mcp.mekodata.ai'||u.username||u.password||u.pathname!=='/mcp'||u.search||u.hash)invalid.push('MEKO_URL')}catch{invalid.push('MEKO_URL')}
 return {ready:missing.length===0&&invalid.length===0,missing,invalid,writeAuthorization:env.VALOR_ALLOW_LIVE_WRITES==='YES'};
}
