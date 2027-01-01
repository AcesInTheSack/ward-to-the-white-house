/* Only used by the screenshot build: jump to a screen. */
(function(G){
 const sc=()=>JSON.parse(tvScreen()),key=k=>{const b=sc().right.concat(sc().left).find(x=>x.key===k);return b?tvTap(b.id):false};
 const ev=c=>__tvScope(c);
 G.tvDemo=n=>{
  if(n==='splash')return;key('play');if(n==='setup')return;
  ev("S.name='Pat Morales';S.gen='f'");key('beliefs');key('start');key('go');
  ev("Object.assign(S.m,{D:58,R:31,I:46,rec:44,funds:6400,vol:9,cred:61,fam:72,en:84});S.week=5;S.phase='plan';S.pop='';render()");if(n==='plan')return;
  if(n==='card'||n==='word')ev("S.queue=['p_toga','debinv'];S.phase='card';render()");
  if(n==='levy')ev("S.queue=[CARDS.find(c=>/levy/i.test(c.h)).id];S.phase='card';render()");
  if(n==='news')ev("S.pop='Toga photo surfaces, cone still missing';S.popk='viral';render()");
  if(n==='debate')ev("S.queue=['debinv'];S.phase='card';render();pick(0)");
  if(n==='night')ev("S.week=17;S.phase='night';render()");
  if(n==='oval')ev("S.mood=0;S.office='president';whStart();S.phase='oval';S.wh.q=6;render()");
  if(n==='map')ev("S.mood=0;S.mate='star';S.held='governor';S.next='president';S.pmgr='straight';startRace2();S.phase='pnight';presResult();render()");
 };
})(globalThis);
