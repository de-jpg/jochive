// Film grain on everything except the background: a tile of dark specks over the page, shifted a few times a second.
// Dark specks cannot be seen on black, so the background stays clean.
(()=>{
  const S=256,sharp=devicePixelRatio>1,strength=sharp?58:40,c=document.createElement('canvas');c.width=c.height=S;
  const g=c.getContext('2d'),d=g.createImageData(S,S),p=d.data;
  for(let i=0;i<p.length;i+=4){
    const n=Math.random()+Math.random()+Math.random()-1.5; // mostly faint, a few strong
    p[i+3]=Math.abs(n)*strength;
  }
  g.putImageData(d,0,0);
  const size=sharp?176:S;
  const css=document.createElement('style');
  css.textContent=`
#grain{position:fixed;inset:0 -${size}px -${size}px 0;z-index:900;pointer-events:none;background:url(${c.toDataURL()}) 0 0/${size}px;view-transition-name:grain}
::view-transition-group(grain){z-index:20;animation:none}
::view-transition-old(grain){display:none}
::view-transition-new(grain){animation:none}
@media(prefers-reduced-motion:no-preference){#grain{animation:grain .8s step-end infinite}}
@keyframes grain{${[...Array(8)].map((_,i)=>`${i*12.5}%{transform:translate(-${Math.round((i*.38%1)*size)}px,-${Math.round((i*.62%1)*size)}px)}`).join('')}}
@media print{#grain{display:none}}`;
  const e=document.createElement('div');e.id='grain';e.setAttribute('aria-hidden','true');
  document.head.append(css);document.body.append(e);
})();
