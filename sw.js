// MONSTER EXPLORE 0.45 - master completion. Game rules unchanged.
const CACHE='monster-explore-0.45-master-completion-v1';
const PREFIX='monster-explore-';
const MOTION_VERSION='7.2.32';
const MARKER='content="0.45-master-completion"';
const root=new URL('./',self.registration.scope).href;
const shell=new URL('index.html',root).href;
const rootPath=new URL(root).pathname;
const shellPath=new URL(shell).pathname;
const isMotion=u=>/\/assets\/three_monsters_v32\/[^/]+\.webp$/.test(u.pathname);
const legacyAudio=u=>/\/audio\/(?:explore_v05\/)?(title|select|battle|final|gong|level_up)\.mp3$/i.test(u.pathname)||/\/audio\/orphia\/(encounter|battle|capture)\.mp3$/i.test(u.pathname);
const loopAudio=u=>/\/audio\/(?:explore_v05\/(?:adventure|encounter)_loop|win_loop|champion_loop)\.mp3$/i.test(u.pathname);
async function previousMatch(request){
  try{
    const names=(await caches.keys()).filter(k=>k.startsWith(PREFIX)&&k!==CACHE).reverse();
    for(const name of names){const hit=await (await caches.open(name)).match(request);if(hit)return hit;}
  }catch(e){}
  return undefined;
}
async function cachedShell(){
  try{const hit=await (await caches.open(CACHE)).match(shell);if(hit)return hit;}catch(e){}
  return await previousMatch(shell)||await previousMatch(root);
}
// Read only the first 4KB of a clone, not the entire 24MB HTML as text.
async function validShell(response){
  if(!response.ok||response.status!==200)return false;
  if(!response.body)return false;
  const reader=response.clone().body.getReader();
  const decoder=new TextDecoder();let text='',total=0;
  try{
    while(total<4096){const part=await reader.read();if(part.done)break;const bytes=part.value.subarray(0,4096-total);total+=bytes.length;text+=decoder.decode(bytes,{stream:true});if(text.includes(MARKER))return true;}
    return text.includes(MARKER);
  }finally{reader.cancel().catch(()=>{});}
}
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),45000);
    try{
      const fresh=await fetch(shell,{cache:'reload',signal:controller.signal});
      if(!await validShell(fresh))throw Error('Deployment shell version does not match');
      // Only cache the complete shell at installation. Other resources load on demand.
      await (await caches.open(CACHE)).put(shell,fresh);
      await self.skipWaiting();
    }finally{clearTimeout(timer);}
  })());
});
self.addEventListener('activate',event=>{
  // Keep previous asset caches as fallback. Never clear localStorage or IndexedDB.
  event.waitUntil(self.clients.claim());
});
// If there is no usable cached shell, return the network stream without reading the
// whole document into a JS string. A timeout is applied to obtaining the response.
async function shellNetwork(request){
  const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),15000);
  try{const res=await fetch(request,{cache:'no-store',signal:controller.signal});if(!res.ok)throw Error('Shell HTTP '+res.status);return res;}
  finally{clearTimeout(timer);}
}
async function asset(request,event,cacheFirst=false){
  let cache,hit;
  try{cache=await caches.open(CACHE);hit=await cache.match(request);}catch(e){}
  if(cacheFirst&&hit)return hit;
  const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),12000);
  try{
    const response=await fetch(request,{signal:controller.signal,cache:'no-cache'});
    if(!response.ok)return hit||await previousMatch(request)||response;
    if(response.status===200&&cache)event.waitUntil(cache.put(request,response.clone()).catch(()=>{}));
    return response;
  }catch(e){return hit||await previousMatch(request)||Response.error();}
  finally{clearTimeout(timer);}
}
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET'||request.headers.has('range'))return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin||!url.pathname.startsWith(rootPath))return;
  if(url.pathname===rootPath||url.pathname===shellPath){
    // The browser checks the worker itself for updates. The installed worker already
    // verified its complete shell, so don't re-download it during every navigation.
    event.respondWith((async()=>{
      const hit=await cachedShell();if(hit)return hit;
      try{return await shellNetwork(request);}catch(e){return await cachedShell()||Response.error();}
    })());return;
  }
  if(legacyAudio(url)){event.respondWith(asset(request,event,false));return;}
  if(loopAudio(url)){event.respondWith(asset(request,event,true));return;}
  if(/\/audio\/.*\.mp3$/i.test(url.pathname))return;
  event.respondWith(asset(request,event,isMotion(url)&&url.searchParams.get('ma_v')===MOTION_VERSION));
});
