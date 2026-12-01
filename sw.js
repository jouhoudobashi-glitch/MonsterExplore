// MONSTER EXPLORE 0.53 - exploration forest recovery.
const CACHE='monster-explore-0.53-forest-recovery-v1';
const PREFIX='monster-explore-';
const MOTION_VERSION='7.2.32';
const MARKER='content="0.53-forest-recovery"';
const root=new URL('./',self.registration.scope).href;
const shell=new URL('index.html',root).href;
const rootPath=new URL(root).pathname;
const shellPath=new URL(shell).pathname;
const PACKED=["assets/packed_v050/008fc2a8e34e39e101c2a1f6.webp","assets/packed_v050/00f17d515fe932a809820267.webp","assets/packed_v050/04352812d2e7486926b8e099.webp","assets/packed_v050/07ffa1192e95cadd9409f1b0.webp","assets/packed_v050/0ccff5601281f1017148f127.webp","assets/packed_v050/0d981d15daa5ccba41cd0b8f.jpg","assets/packed_v050/0defaa5a65dcd820b1978ae9.webp","assets/packed_v050/0e3afa121e3ca6c083e2ebe2.webp","assets/packed_v050/0f48412efaa04ee21b644544.webp","assets/packed_v050/0f78a69959d22cc8b55e8535.webp","assets/packed_v050/1130e24d1ca81379a83f51d5.mp3","assets/packed_v050/118af235bd7f969aeffb525c.webp","assets/packed_v050/12d20540d7c29cfff0be6040.webp","assets/packed_v050/1355d51f25f37aea7203bebb.webp","assets/packed_v050/1440826f2555a9c046162be1.webp","assets/packed_v050/1655db0fc3c08443c82cbc56.webp","assets/packed_v050/16765ca54b9c9d27a8962a79.webp","assets/packed_v050/176059da96c7b0ae77349754.webp","assets/packed_v050/1816385bec476b1593d6fe1d.webp","assets/packed_v050/18901df05231e8f177d3b1c8.webp","assets/packed_v050/18ea70eb3e16a769d6a39eed.webp","assets/packed_v050/1964d83fc6bb9ae4c62e3d12.webp","assets/packed_v050/1997e0526add1d58b9246ab4.webp","assets/packed_v050/1b288bd38022ba1ee7a65b12.mp3","assets/packed_v050/1c7fec8abba50d688fb0288d.webp","assets/packed_v050/1d31a72e60d7ad54f05f48dc.webp","assets/packed_v050/1dfb1909e8c6decf5f87a1ac.webp","assets/packed_v050/1dfe29eb5aa0b97fa1551204.webp","assets/packed_v050/1f081f5cdac3f1fd86b9dd1a.webp","assets/packed_v050/20094c5880ad410efb147c1c.jpg","assets/packed_v050/209784e11d362ce630ebbdc8.webp","assets/packed_v050/23e128ec2a68d93625e04a98.webp","assets/packed_v050/24bd5b413e7dd5459ed1039b.webp","assets/packed_v050/25024cd0aef671f3c34de9d4.webp","assets/packed_v050/259b998ba70d70b91230907e.webp","assets/packed_v050/26601053ddd065cc7f968fba.webp","assets/packed_v050/2718b254af9072b1192f796c.webp","assets/packed_v050/2881110ff5b073afb55bac48.webp","assets/packed_v050/28d5ef77b8487a9a93531daa.webp","assets/packed_v050/296df57d01b0a3975189d572.webp","assets/packed_v050/2bd0df400dd4b0c8451cac11.webp","assets/packed_v050/2c31197c41f6a192979c415a.webp","assets/packed_v050/2d2cc694df55f19824e78e8b.webp","assets/packed_v050/2d9c7cadcea7be8dc1de3257.webp","assets/packed_v050/2ef027d637dbf8b248407984.webp","assets/packed_v050/30fbfde6d649fe78ae89c8fa.webp","assets/packed_v050/33d37687ab0da48dae4618cb.webp","assets/packed_v050/343430cc42998ec95d1c9d9a.mp3","assets/packed_v050/35e54c299ffa7ec0b9241a49.webp","assets/packed_v050/36ee28ded1c6986dc4b3550b.webp","assets/packed_v050/3767083b90faef8ecb7d5e1d.webp","assets/packed_v050/37c28d980322cd303142bc77.webp","assets/packed_v050/3952f37eb59333f5915ee079.mp3","assets/packed_v050/39c8fc7025af9b24e0f2f580.webp","assets/packed_v050/3b94f259e8de6bdc89cd7daa.webp","assets/packed_v050/43d19a91e6e93d0995bf7f7b.webp","assets/packed_v050/482ed2078fd9bc4c286253fb.webp","assets/packed_v050/49dc70bcf3c7141aeb3d8545.webp","assets/packed_v050/4bb069ccce206f1f791896a5.mp3","assets/packed_v050/4d2f64a93e26ff8f28dbee0e.jpg","assets/packed_v050/4e5df00d0b8a5a9a86853c61.webp","assets/packed_v050/4fa87d38b2afe673b3e2b648.webp","assets/packed_v050/5040a73afca7dd2d3f3d54df.webp","assets/packed_v050/5081104584e4b5e5849f2653.webp","assets/packed_v050/50ce6a7d47ed96a55895807c.webp","assets/packed_v050/52780b68aa57614cb0615d1b.webp","assets/packed_v050/5362d2b69cd922661c1b655e.webp","assets/packed_v050/5484235c063e948b4e4351fb.webp","assets/packed_v050/5503fe26fa811b6b9782f590.webp","assets/packed_v050/57abbc154eb9777d10df09ee.webp","assets/packed_v050/57d8e4d71c1fc39a36be9136.webp","assets/packed_v050/581ee2bb13880e078ced0727.webp","assets/packed_v050/584d7e5a76dacadf5818a8b4.webp","assets/packed_v050/5a6519cee526d580e1a45d4d.webp","assets/packed_v050/5b19e94b44e5e1fd3fd8fff3.webp","assets/packed_v050/5bc8f8cdb9ef52f141da625f.webp","assets/packed_v050/5e970a18f168c85982bc566b.webp","assets/packed_v050/5ee0b6138fabd9b3fa6f8518.webp","assets/packed_v050/5f3697bf2278ac3a33be7675.webp","assets/packed_v050/604e2c2e5ec06b62357fcd28.webp","assets/packed_v050/6071d9af614ad0027a492327.webp","assets/packed_v050/608e25101bc1b882f4a8079a.webp","assets/packed_v050/63e12c57e05242f1e4764032.webp","assets/packed_v050/64d9fa81243f7cfef7af4936.webp","assets/packed_v050/6708db6f58c6d08535111406.webp","assets/packed_v050/6a7e42de723dbbecbddb8f66.webp","assets/packed_v050/6b1af2fe016d6de1203bff77.webp","assets/packed_v050/6b3968a7c0208a058900eedb.webp","assets/packed_v050/6e9ba11a1e2ede8157bb0723.webp","assets/packed_v050/6ec0278fd7b962628d7994ee.webp","assets/packed_v050/6ee711fffdeda331ec6a6484.webp","assets/packed_v050/6f058550ad06846d8faa9403.webp","assets/packed_v050/7223ccc4a3987ef463b45bb2.webp","assets/packed_v050/745ef17da637ee970a8f856b.webp","assets/packed_v050/74872b0e3a5f13a07aaa6370.webp","assets/packed_v050/7497838d9bbdc01de0779705.webp","assets/packed_v050/7704c06e7e1e23831dbf3a38.webp","assets/packed_v050/77866c58aee3409efbb0c97f.webp","assets/packed_v050/784b303e642c88e445c525eb.webp","assets/packed_v050/78b24564575f66d451043929.webp","assets/packed_v050/7a2f73627e859a351069b906.webp","assets/packed_v050/7aef9c91c35ec462692b0b85.png","assets/packed_v050/7b72ccdbdd24784f68243871.webp","assets/packed_v050/7bc25923f677d0851a578e31.webp","assets/packed_v050/7c5fb0be285a92e89c976ca8.webp","assets/packed_v050/7d1d7428b658a3980f456791.webp","assets/packed_v050/7eee1e33bdd28d24af1f8926.webp","assets/packed_v050/81b979588d4a32f9046d8f80.webp","assets/packed_v050/835541f5b1f1605166dbb3bd.webp","assets/packed_v050/8525f3b6ded1e5e692278361.webp","assets/packed_v050/8751c8b4b9af71ac4c5cbd34.webp","assets/packed_v050/881c82e7ca362f6fb7f6963d.webp","assets/packed_v050/8841ec50708739028dbf60be.webp","assets/packed_v050/898ce70c134788a31d96e28c.webp","assets/packed_v050/8992cd18e2d08d099c869eba.webp","assets/packed_v050/8cc3f74f59109487133504e0.webp","assets/packed_v050/8cf44ef21618369345a4a4b8.webp","assets/packed_v050/8d9a9e7e16d10ad11263dfae.webp","assets/packed_v050/8db322b58a38618324de6d3b.webp","assets/packed_v050/8df7a7c63b51d26ac9a9c595.webp","assets/packed_v050/9005f61fd5fbf3b9f2b3773b.webp","assets/packed_v050/911da3a8b7a5a14619b95fad.webp","assets/packed_v050/91deeba7810bbd9d1d39ba25.webp","assets/packed_v050/92e33acc0ef39f4b2fbebc7f.webp","assets/packed_v050/95713e8207e69f1233d0cc9f.webp","assets/packed_v050/970ec91cf8f253611489e222.webp","assets/packed_v050/973e98fc4621428c5b42dee6.webp","assets/packed_v050/977497ea3f4a3cd27a9965b0.webp","assets/packed_v050/979299788cc746bc8340c456.webp","assets/packed_v050/980c98667e90f55b43ad43b2.webp","assets/packed_v050/985fbbf75ec50b944f5a2fc2.webp","assets/packed_v050/99ea35f846fb063fe4e7bef4.webp","assets/packed_v050/9af455ed6685a1268ac548db.webp","assets/packed_v050/9b71672742c06fd0c3b86bae.webp","assets/packed_v050/9bf053876aab61bba6ac132d.webp","assets/packed_v050/9bf1f0557087f45015215c16.webp","assets/packed_v050/9cbbb184bf1e8a92ba37e317.jpg","assets/packed_v050/9ce8a1edd85da0774238bcf5.webp","assets/packed_v050/9e190105c50b75372e3d4488.webp","assets/packed_v050/a0e1d24a4e0f30abd5600bd9.webp","assets/packed_v050/a2e23c7c541ee3ff61944ad1.webp","assets/packed_v050/a3666abf6743a0e5ee2335fe.webp","assets/packed_v050/a56b60115a0c05f162c20b43.webp","assets/packed_v050/a80a8502286a1f5aa26b8aaf.webp","assets/packed_v050/a8bd836b7620b3360390b5e6.webp","assets/packed_v050/ac18744129a6f0d75cbe4909.webp","assets/packed_v050/af9b89a84c0f8fac9340cfcf.webp","assets/packed_v050/b0f1cbd694b3853d2a337c0a.webp","assets/packed_v050/b2db22177efd3edee599554b.webp","assets/packed_v050/b4df585d00b980631125f057.webp","assets/packed_v050/b6b12b8d1be45d956a46f32f.webp","assets/packed_v050/b7ef6657046f8790bdef787c.webp","assets/packed_v050/b83e8bc0224698516d7956ba.webp","assets/packed_v050/b85f4180b88147423b30ca72.webp","assets/packed_v050/ba62c38e0715fd8bbeff175c.webp","assets/packed_v050/ba67e86f60deb3d3cdff034e.webp","assets/packed_v050/bc081b0968d7ee8172b8a22e.webp","assets/packed_v050/bd64783d91f10f9e5c54b3ec.webp","assets/packed_v050/bde66b87e2e3e7b1580c48dc.webp","assets/packed_v050/bf04b6a621548d4aa2238f90.webp","assets/packed_v050/bf43bd21770c243e86be6250.webp","assets/packed_v050/c0335f8d546b75e122a4c543.webp","assets/packed_v050/c2e79372da79b1ffdaa8aaa0.webp","assets/packed_v050/c32986106fc9f81457b8435c.webp","assets/packed_v050/c3cbb7dbbe90c4064a72d6b1.webp","assets/packed_v050/c4cca12974903618cd6f61f9.webp","assets/packed_v050/c4fefdcfd1bcbe4d19cea630.webp","assets/packed_v050/c57099ed7822e722195629ec.webp","assets/packed_v050/c58737f85eec1d3c2d1c506a.webp","assets/packed_v050/c67a5e9cbb830359ebbe30fd.webp","assets/packed_v050/c74651ec6b9502a6f212f135.webp","assets/packed_v050/c9b52dbfb6aff14fbf667caf.webp","assets/packed_v050/ca34fbd186d19c76756bd2e5.webp","assets/packed_v050/caf3c4b0b915922ac0e97ac3.webp","assets/packed_v050/caf52ffd4e927ef82de196b9.webp","assets/packed_v050/cd8016b52f404a10aaa4f48b.webp","assets/packed_v050/cdf21eac83a83dd10a94e581.webp","assets/packed_v050/cebe8a2a4f508e208530917c.webp","assets/packed_v050/cfd52a1708ec847735017539.webp","assets/packed_v050/cfd6a9f3948ced32c6b68667.webp","assets/packed_v050/d2143fdff1ba034741b8fb10.webp","assets/packed_v050/d3bb152141c64b5417fb0524.webp","assets/packed_v050/d461630190f54faa83448b03.webp","assets/packed_v050/d4808099498b403c1dd1bb28.webp","assets/packed_v050/d4dd06cb1a0f443ab1073812.webp","assets/packed_v050/d73cd9d588e6c1347bd68033.webp","assets/packed_v050/d99134b4dc4cb7cd8ca6c2e2.webp","assets/packed_v050/daf89d66715302e520ab0e99.webp","assets/packed_v050/ddf52a45b36fbfca2695548c.webp","assets/packed_v050/dec764d1559d199f1d342266.webp","assets/packed_v050/e0c0e8318c845322634f650b.webp","assets/packed_v050/e1005071fafea255b8bbc97d.webp","assets/packed_v050/e14aa62f818296cc9dd81629.webp","assets/packed_v050/e23e422f0c89e5592bd60188.webp","assets/packed_v050/e259cdd04bcf5e4d54ad5b1e.webp","assets/packed_v050/e30f08a849a8a9f15086095c.webp","assets/packed_v050/e3a34f6ef28d76b99991c79f.webp","assets/packed_v050/e4665983939378d018be7373.webp","assets/packed_v050/e48d06f36aaf6c1a52b553cf.webp","assets/packed_v050/e5dea22be8cde02c5c75fd7e.webp","assets/packed_v050/e7d072f32b9e8bf43bff59d9.webp","assets/packed_v050/e9071a3908df5ef39bdbf80a.webp","assets/packed_v050/ea3f96e52d785dba97f7b024.webp","assets/packed_v050/ee0c9899e32648f3afe39633.webp","assets/packed_v050/f00ed6d0e70a9aa855a85c79.webp","assets/packed_v050/f339fb748ef2fa8fc14b7598.webp","assets/packed_v050/f3715d5e261dc8cc03a89c1d.webp","assets/packed_v050/f39a35bd23cfdb4009beb578.jpg","assets/packed_v050/f4b0349834ce1d31b960a69f.webp","assets/packed_v050/f71419c1370ff3c5c130d881.webp","assets/packed_v050/f7e17abdc22e19d31e93992d.webp","assets/packed_v050/f82a85617057bcd513778506.webp","assets/packed_v050/f988986b4c3c7a4ec063ce24.webp","assets/packed_v050/fa1a5f8bc548ac30be9d9fac.webp","assets/packed_v050/fae8789ccde8e0a84c931a03.webp","assets/packed_v050/fb8edfefaf70a7da50a63cae.webp","assets/packed_v050/fc7bdfb64418455a18487702.webp","assets/packed_v050/fc7eb7f809d5f2da98a05014.webp","assets/packed_v050/fd5da29407c41eaad4fba171.webp","assets/packed_v050/fdb4f43c831c09c24ac13f16.webp","assets/packed_v050/fe15579354364d123cda937a.webp"];
const BOOT=["assets/packed_v050/9e190105c50b75372e3d4488.webp","assets/packed_v050/176059da96c7b0ae77349754.webp","assets/packed_v050/7704c06e7e1e23831dbf3a38.webp","assets/packed_v050/296df57d01b0a3975189d572.webp","assets/packed_v050/b85f4180b88147423b30ca72.webp","assets/packed_v050/f39a35bd23cfdb4009beb578.jpg"];
const packedPath=new URL('assets/packed_v050/',root).pathname;
const isPacked=u=>u.pathname.startsWith(packedPath);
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
      const cache=await caches.open(CACHE);
      // Cache visible title portraits only; all other assets are fetched on demand.
      await Promise.all(BOOT.map(async path=>{const url=new URL(path,root).href;const hit=await cache.match(url);if(hit)return;const saved=await previousMatch(url);if(saved?.ok&&saved.status===200){await cache.put(url,saved);return;}const res=await fetch(url,{signal:controller.signal});if(!res.ok||res.status!==200)throw Error('Title asset unavailable: '+path);await cache.put(url,res);}));
      await cache.put(shell,fresh);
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
  if(cacheFirst&&(isPacked(new URL(request.url))||isMotion(new URL(request.url)))){const old=await previousMatch(request);if(old?.ok&&old.status===200){if(cache)event.waitUntil(cache.put(request,old.clone()).catch(()=>{}));return old;}}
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
  if(url.searchParams.has('me_audio_v')&&/\/audio\/.*\.mp3$/i.test(url.pathname))return; // AudioCache52 validates and stores these bytes.
  if(url.searchParams.has('me_forest_retry')&&(url.pathname===new URL('assets/explore_v02/forest.webp',root).pathname||url.pathname===new URL('assets/packed_v050/f39a35bd23cfdb4009beb578.jpg',root).pathname)){event.respondWith(asset(request,event,false));return;}
  if(isPacked(url)){event.respondWith(asset(request,event,true));return;}
  if(legacyAudio(url)){event.respondWith(asset(request,event,false));return;}
  if(loopAudio(url)){event.respondWith(asset(request,event,true));return;}
  if(/\/audio\/.*\.mp3$/i.test(url.pathname))return;
  event.respondWith(asset(request,event,isMotion(url)&&url.searchParams.get('ma_v')===MOTION_VERSION));
});

// Explicit offline preparation: only files extracted from the previous HTML, no unrelated fetches.
let packJob=null;
self.addEventListener('message',event=>{
 if(event.data?.kind!=='pack050'||!event.ports?.[0])return;
 const port=event.ports[0];
 event.waitUntil((async()=>{if(packJob){port.postMessage({kind:'done',failed:1});return;}const job=(async()=>{let done=0,failed=0,index=0;const cache=await caches.open(CACHE);async function runner(){while(index<PACKED.length){const path=PACKED[index++],url=new URL(path,root).href;try{if(!await cache.match(url)){const old=await previousMatch(url);if(old?.ok&&old.status===200){await cache.put(url,old);}else{const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),20000);try{const res=await fetch(url,{signal:ctl.signal});if(!res.ok||res.status!==200)throw Error('HTTP '+res.status);await cache.put(url,res);}finally{clearTimeout(timer);}}}}catch(e){failed++;}done++;port.postMessage({kind:'progress',done,total:PACKED.length,failed});}}await Promise.all([runner(),runner(),runner()]);port.postMessage({kind:'done',done,total:PACKED.length,failed});})();packJob=job;try{await job;}catch(e){port.postMessage({kind:'done',failed:1});}finally{packJob=null;}})());
});

// Scope-aware maintenance. Keep one rollback shell. Preserve differing unversioned assets.
let cleanJob51=null;
const previousVersion51=name=>{const m=/^monster-explore-0\.(\d+)(?:[.-]|$)/.exec(name);return m?Number(m[1]):-1;};
const requestURL51=req=>new URL(typeof req==='string'?req:req.url);
const ownAsset51=u=>u.origin===self.location.origin&&u.pathname.startsWith(rootPath)&&/^(assets\/|audio\/|effects\/|icons\/|manifest\.webmanifest$)/.test(u.pathname.slice(rootPath.length));
async function equal51(a,b){if(!a?.ok||!b?.ok||a.status!==200||b.status!==200)return false;const al=a.headers.get('content-length'),bl=b.headers.get('content-length');if(al&&bl&&al!==bl)return false;const aa=new Uint8Array(await a.arrayBuffer()),bb=new Uint8Array(await b.arrayBuffer());if(aa.length!==bb.length)return false;for(let i=0;i<aa.length;i++)if(aa[i]!==bb[i])return false;return true;}
async function cleanCaches51(port){let removed=0,moved=0,duplicates=0,retained=0,failed=0,visited=0;const current=await caches.open(CACHE);if(!await current.match(shell))throw Error('New shell unavailable');const candidates=(await caches.keys()).filter(k=>k!==CACHE&&previousVersion51(k)>=0&&previousVersion51(k)<52).sort((a,b)=>previousVersion51(b)-previousVersion51(a));let rollback=null;
for(const name of candidates){try{const old=await caches.open(name),oldShell=await old.match(shell)||await old.match(root);if(!oldShell?.ok)continue; // No proof this cache belongs to this app's scope.
 if(!rollback)rollback=name;const shellRequests=[],failBefore=failed;
 for(const req of await old.keys()){const u=requestURL51(req);if(u.origin!==self.location.origin)continue;
  if(u.pathname===shellPath||u.pathname===rootPath){shellRequests.push(req);continue;}
  if(!ownAsset51(u))continue;visited++;
  try{const original=await old.match(req);if(!original?.ok||original.status!==200){retained++;continue;}let dest=await current.match(req);
   if(!dest){await current.put(req,original.clone());dest=await current.match(req);if(!dest?.ok||dest.status!==200)throw Error('copy not confirmed');moved++;}
   else{const immutable=isPacked(u)||(isMotion(u)&&u.searchParams.get('ma_v')===MOTION_VERSION);if(!immutable&&!await equal51(original.clone(),dest.clone())){retained++;continue;}duplicates++;}
   if(await old.delete(req))removed++;
  }catch(e){failed++;}if(visited%12===0)port.postMessage({kind:'progress',visited,removed});
 }
 // Keep the old shell as a retry marker if any asset migration failed.
 for(const req of shellRequests){if(name===rollback||failed>failBefore){retained++;continue;}try{if(await old.delete(req))removed++;}catch(e){failed++;}}
}catch(e){failed++;}}
return {kind:'done',removed,moved,duplicates,retained,failed,rollback,visited};}
self.addEventListener('message',event=>{if(event.data?.kind!=='clean051'||!event.ports?.[0])return;const port=event.ports[0];event.waitUntil((async()=>{if(cleanJob51){port.postMessage({kind:'done',failed:1,busy:true});return;}const job=cleanCaches51(port);cleanJob51=job;try{port.postMessage(await job);}catch(e){port.postMessage({kind:'done',failed:1,error:String(e)});}finally{cleanJob51=null;}})());});
