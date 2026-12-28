// The view: the network turns slowly around its centre, and dragging empty space turns it by hand.
// Positions are [x,y,z] from the centre; z points away from the viewer.
const TURN={yaw:0,pitch:.13,level:.13,speed:0,tip:0,way:1,far:1300,cy:1,sy:0,cp:1,sp:0,
  set(){this.pitch=Math.max(-1.1,Math.min(1.1,this.pitch));this.cy=Math.cos(this.yaw);this.sy=Math.sin(this.yaw);this.cp=Math.cos(this.pitch);this.sp=Math.sin(this.pitch)},
  // carry on turning; hold brings it gently to a stop
  spin(dt,rate,hold){
    this.speed+=((hold?0:rate*this.way)-this.speed)*(1-Math.exp(-(hold?5:1.5)*dt));this.tip*=Math.exp(-4*dt);
    this.yaw+=this.speed*dt;this.pitch+=this.tip*dt;
    if(!hold)this.pitch+=(this.level-this.pitch)*(1-Math.exp(-.35*dt)); // a tilt by hand slowly levels out
    this.set();
  },
  // turned by hand: what is nearest follows the pointer
  drag(dx,dy,dt){
    const a=-dx*.0055,b=dy*.0045;this.yaw+=a;this.pitch+=b;this.set();
    this.speed+=(a/dt-this.speed)*.5;this.tip+=(b/dt-this.tip)*.5;if(Math.abs(dx)>1)this.way=a<0?-1:1;
  },
  // world to view, and back
  out(x,y,z){const q=z*this.cy-x*this.sy;return[x*this.cy+z*this.sy,y*this.cp-q*this.sp,q*this.cp+y*this.sp]},
  back(X,Y,Z){const y=Y*this.cp+Z*this.sp,q=Z*this.cp-Y*this.sp;return[X*this.cy-q*this.sy,y,X*this.sy+q*this.cy]},
  size(Z){return this.far/Math.max(this.far*.25,this.far+Z)}, // how large something at that depth looks
  see(x,y,z){const v=this.out(x,y,z),k=this.size(v[2]);return{x:v[0]*k,y:v[1]*k,z:v[2],k}}
};
TURN.set();
