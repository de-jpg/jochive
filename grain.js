// Film grain on the black behind every page, never on the work itself: one small tile of light and dark specks, shifted a few times a second.
(()=>{
  const S=256,sharp=devicePixelRatio>1,strength=sharp?52:34,c=document.createElement('canvas');c.width=c.height=S;
  const g=c.getContext('2d'),d=g.createImageData(S,S),p=d.data;
  for(let i=0;i<p.length;i+=4){
    const n=Math.random()+Math.random()+Math.random()-1.5; // mostly faint, a few strong
    p[i]=p[i+1]=p[i+2]=n>0?255:0;p[i+3]=Math.abs(n)*strength;
  }
  g.putImageData(d,0,0);
  const size=sharp?176:S;
  const css=document.createElement('style');
  css.textContent=`
#grain{position:fixed;inset:0 -${size}px -${size}px 0;z-index:-1;pointer-events:none;background:url(${c.toDataURL()}) 0 0/${size}px}
@media(prefers-reduced-motion:no-preference){#grain{animation:grain .8s step-end infinite}}
@keyframes grain{${[...Array(8)].map((_,i)=>`${i*12.5}%{transform:translate(-${Math.round((i*.38%1)*size)}px,-${Math.round((i*.62%1)*size)}px)}`).join('')}}
@media print{#grain{display:none}}`;
  const e=document.createElement('div');e.id='grain';e.setAttribute('aria-hidden','true');
  document.head.append(css);document.body.append(e);
})();
