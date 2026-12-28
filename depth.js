// A trial: open the site with ?3d and the dots sit at different depths, turning gently
// with the mouse (or by themselves on a phone). ?2d turns it off again.
const DEPTH={on:false,yaw:0,pitch:0,amount:0,far:900,
  // the view leans towards the pointer; px and py run from -1 to 1, or are null without a mouse
  turn(dt,px,py,still){
    this.amount+=(1-this.amount)*(1-Math.exp(-1.6*dt));
    if(still)return; // nothing turns under a dot that is being dragged
    const t=performance.now()/1000,a=px==null?.42:.4*px+.08*Math.sin(t*.25),b=px==null?.22:-.28*py+.05*Math.cos(t*.2);
    const y=px==null?a*Math.sin(t*.3):a,p=px==null?b*Math.cos(t*.23):b,e=1-Math.exp(-2.6*dt);
    this.yaw+=(y-this.yaw)*e;this.pitch+=(p-this.pitch)*e;
  },
  // a point measured from the middle of the view, to where it is seen and how large (k)
  see(x,y,z){
    const A=this.amount,a=this.yaw*A,b=this.pitch*A;z*=A;
    const X=x*Math.cos(a)+z*Math.sin(a),q=z*Math.cos(a)-x*Math.sin(a),Y=y*Math.cos(b)-q*Math.sin(b),Z=q*Math.cos(b)+y*Math.sin(b),k=this.far/(this.far+Z);
    return{x:X*k,y:Y*k,k};
  },
  // the other way: which point at depth z is seen at (px,py)
  find(px,py,z){let x=px,y=py;for(let i=0;i<12;i++){const s=this.see(x,y,z);x+=(px-s.x)/s.k;y+=(py-s.y)/s.k}return{x,y}}
};
try{
  if(/[?&]3d\b/.test(location.search))sessionStorage.depth='1';
  if(/[?&]2d\b/.test(location.search))delete sessionStorage.depth;
  DEPTH.on=sessionStorage.depth==='1'&&!matchMedia('(prefers-reduced-motion:reduce)').matches;
}catch{}
