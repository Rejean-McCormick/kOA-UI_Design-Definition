/* On-demand WebGL 1 research specimen: rounded solid, neutral environment,
   directional diffuse/specular light and approximate transmitted environment.
   Not a physically accurate PBR renderer or a production component. */
(()=>{'use strict';
const vert='attribute vec2 a; void main(){gl_Position=vec4(a,0.,1.);}';
const frag=`precision highp float;
uniform vec2 resolution;uniform float mat,angle,power,rough,dark;
float sdBox(vec3 p,vec3 b,float r){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
vec3 turn(vec3 p){float a=.31;return vec3(cos(a)*p.x-sin(a)*p.z,p.y,sin(a)*p.x+cos(a)*p.z);}
float obj(vec3 p){return sdBox(turn(p-vec3(0.,.38,0.)),vec3(.91,.23,.61),.09);}
vec3 norm(vec3 p){vec2 e=vec2(.002,0.);return normalize(vec3(obj(p+e.xyy)-obj(p-e.xyy),obj(p+e.yxy)-obj(p-e.yxy),obj(p+e.yyx)-obj(p-e.yyx)));}
vec3 env(vec3 d){float up=clamp(d.y*.5+.5,0.,1.);float soft=pow(max(dot(d,normalize(vec3(-.65,.8,-.35))),0.),8.);float strip=pow(max(dot(d,normalize(vec3(.85,.45,.25))),0.),24.);return vec3(mix(.24,.83,up)+.48*soft+.22*strip);}
float shadow(vec3 ro,vec3 rd){float t=.025;float s=1.;for(int i=0;i<26;i++){float h=obj(ro+rd*t);if(h<.001)return .10;s=min(s,10.*h/t);t+=max(h,.025);if(t>3.5)break;}return clamp(s,.12,1.);}
void main(){vec2 uv=(gl_FragCoord.xy-.5*resolution)/resolution.y;vec3 ro=vec3(2.65,2.1,3.8);vec3 target=vec3(0.,.29,0.);vec3 f=normalize(target-ro),right=normalize(cross(f,vec3(0.,1.,0.))),up=cross(right,f);vec3 rd=normalize(f*6.1+right*uv.x*2.85+up*uv.y*2.85);vec3 L=normalize(vec3(cos(angle)*.85,.95,sin(angle)*.85));float t=0.;bool hit=false;for(int i=0;i<64;i++){float h=obj(ro+rd*t);if(h<.0015){hit=true;break;}t+=h;if(t>12.)break;}float floorT=-ro.y/rd.y;vec3 base=mix(vec3(.80,.81,.80),vec3(.16,.17,.18),dark);vec3 c=base;if(floorT>0.){vec3 p=ro+rd*floorT;float sh=shadow(p,L);c=base*(.84+.16*power*sh);float ao=exp(-2.4*length(p.xz));c*=1.-.11*ao;}
if(hit&&t<floorT){vec3 p=ro+rd*t,n=norm(p),v=-rd;float nd=max(dot(n,L),0.);float fr=pow(1.-max(dot(n,v),0.),4.);float spec=pow(max(dot(n,normalize(L+v)),0.),mix(92.,9.,rough));vec3 reflected=env(reflect(rd,n));float edge=fr*.38;vec3 ceramic=mix(vec3(.88,.89,.87),vec3(.67,.69,.69),dark);c=ceramic*(.72+.27*nd*power)+vec3(.18*spec*power+edge*.20);if(mat>0.5&&mat<2.5){vec3 refr=refract(rd,n,.70);vec3 transmission=env(refr);if(mat<1.5)transmission=mix(transmission,vec3(dark>.5?.37:.93),.65);float transmissionWeight=mat<1.5?.79:.26;vec3 tint=mat<1.5?vec3(.82,.84,.84):vec3(.30,.33,.34);c=mix(tint*transmission,reflected,clamp(.10+fr*.83,0.,1.))*transmissionWeight+tint*(1.-transmissionWeight)*(.53+.37*nd);c+=spec*power*.36;}if(mat>2.5){c=reflected*(.78+.10*nd)+vec3(.12*spec*power);c=mix(c,vec3(.50,.53,.54),rough*.4);}}
c=pow(clamp(c,0.,1.),vec3(.91));gl_FragColor=vec4(c,1.);}`;
const contexts=new WeakMap();
function setup(canvas){const gl=canvas.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true});if(!gl)throw Error('WebGL unavailable');const compile=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s};const p=gl.createProgram();gl.attachShader(p,compile(gl.VERTEX_SHADER,vert));gl.attachShader(p,compile(gl.FRAGMENT_SHADER,frag));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));gl.useProgram(p);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);const loc={};for(const k of ['resolution','mat','angle','power','rough','dark'])loc[k]=gl.getUniformLocation(p,k);const ctx={gl,p,loc};contexts.set(canvas,ctx);return ctx;}
function gpuRender(canvas,{material=0,angle=135,strength=72,roughness=35,dark=false}={}){const {gl,p,loc}=contexts.get(canvas)||setup(canvas);if(gl.isContextLost())throw Error('WebGL context lost');gl.viewport(0,0,canvas.width,canvas.height);gl.useProgram(p);gl.uniform2f(loc.resolution,canvas.width,canvas.height);for(const [k,v] of Object.entries({mat:material,angle:angle*Math.PI/180,power:strength/100,rough:roughness/100,dark:dark?1:0}))gl.uniform1f(loc[k],v);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}
/* Deterministic CPU approximation of the same optical study, used when GPU access is unavailable. */
const backing=new WeakMap();let gpuAvailable=true;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const normalize=(x,y,z)=>{const l=Math.hypot(x,y,z)||1;return [x/l,y/l,z/l]};
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const C=Math.cos(.31),S=Math.sin(.31);
function distance(x,y,z){const a=Math.abs(C*x-S*z)-.91,b=Math.abs(y-.38)-.23,c=Math.abs(S*x+C*z)-.61;return Math.hypot(Math.max(a,0),Math.max(b,0),Math.max(c,0))+Math.min(Math.max(a,b,c),0)-.09;}
const envLight=normalize(-.65,.8,-.35),envStrip=normalize(.85,.45,.25);
function env(d){return .24+.59*clamp(d[1]*.5+.5)+.48*Math.pow(Math.max(dot(d,envLight),0),8)+.22*Math.pow(Math.max(dot(d,envStrip),0),24);}
function cpuRender(canvas,{material=0,angle=135,strength=72,roughness=35,dark=false}={}){
  const ctx=canvas.getContext('2d');if(!ctx)throw Error('Canvas 2D unavailable');const w=480,h=240,off=document.createElement('canvas');off.width=w;off.height=h;const c=off.getContext('2d');const image=c.createImageData(w,h),d=image.data;
  const ro=[2.65,2.1,3.8],f=normalize(-2.65,-1.81,-3.8),right=normalize(-f[2],0,f[0]),up=[right[1]*f[2]-right[2]*f[1],right[2]*f[0]-right[0]*f[2],right[0]*f[1]-right[1]*f[0]],a=angle*Math.PI/180,power=strength/100,rough=roughness/100,L=normalize(Math.cos(a)*.85,.95,Math.sin(a)*.85);
  for(let iy=0;iy<h;iy++)for(let ix=0;ix<w;ix++){
    const u=(ix+.5-w/2)/h,v=(h/2-iy-.5)/h,rd=normalize(f[0]*6.1+right[0]*u*2.85+up[0]*v*2.85,f[1]*6.1+right[1]*u*2.85+up[1]*v*2.85,f[2]*6.1+right[2]*u*2.85+up[2]*v*2.85),floor=-ro[1]/rd[1];let t=0,hit=false;
    for(let k=0;k<56;k++){const q=distance(ro[0]+rd[0]*t,ro[1]+rd[1]*t,ro[2]+rd[2]*t);if(q<.0018){hit=true;break;}t+=q;if(t>floor||t>12)break;}
    const fx=ro[0]+rd[0]*floor,fz=ro[2]+rd[2]*floor,sx=fx+L[0]*.42/L[1],sz=fz+L[2]*.42/L[1],sd=Math.max(Math.abs(C*sx-S*sz)-.98,Math.abs(S*sx+C*sz)-.68),shadow=clamp((sd+.09)/.24);let val=(dark?.175:.805)*(.83+.17*power*shadow)*(1-.08*Math.exp(-2.4*Math.hypot(fx,fz))),rgb=[val,val,val];
    if(hit&&t<floor){const x=ro[0]+rd[0]*t,y=ro[1]+rd[1]*t,z=ro[2]+rd[2]*t,e=.002,n=normalize(distance(x+e,y,z)-distance(x-e,y,z),distance(x,y+e,z)-distance(x,y-e,z),distance(x,y,z+e)-distance(x,y,z-e)),V=rd.map(x=>-x),nd=Math.max(dot(n,L),0),nv=Math.max(dot(n,V),0),fr=Math.pow(1-nv,4),H=normalize(L[0]+V[0],L[1]+V[1],L[2]+V[2]),spec=Math.pow(Math.max(dot(n,H),0),92-83*rough),ni=dot(n,rd),R=rd.map((q,i)=>q-2*ni*n[i]),refl=env(R);
      if(material===0){rgb=[.88,.89,.87].map(c=>c*(.72+.27*nd*power)+.18*spec*power+.07*fr);}
      else if(material===3){rgb=[.98,1,1.01].map(c=>c*(refl*(.78+.10*nd)*(1-rough*.40)+.52*rough*.40+.12*spec*power));}
      else{const eta=.70,k=1-eta*eta*(1-ni*ni),refr=rd.map((q,i)=>eta*q-(eta*ni+Math.sqrt(Math.max(0,k)))*n[i]),tr=material===1?env(refr)*.35+(dark?.37:.93)*.65:env(refr),weight=material===1?.79:.26,tint=material===1?[.82,.84,.84]:[.30,.33,.34],r=clamp(.10+fr*.83);rgb=tint.map(c=>((1-r)*c*tr+r*refl)*weight+c*(1-weight)*(.53+.37*nd)+spec*power*.36);}
    }
    const o=(iy*w+ix)*4;for(let k=0;k<3;k++)d[o+k]=Math.round(Math.pow(clamp(rgb[k]),.91)*255);d[o+3]=255;
  }c.putImageData(image,0,0);ctx.imageSmoothingEnabled=true;ctx.drawImage(off,0,0,canvas.width,canvas.height);
}
function render(canvas,settings){if(gpuAvailable){try{let src=backing.get(canvas);if(!src){src=document.createElement('canvas');src.width=canvas.width;src.height=canvas.height;backing.set(canvas,src);}gpuRender(src,settings);const ctx=canvas.getContext('2d');if(!ctx)throw Error('Canvas output unavailable');ctx.drawImage(src,0,0);return 'webgl';}catch{gpuAvailable=false;}}
 cpuRender(canvas,settings);return 'software';}
function release(canvas){const src=backing.get(canvas),c=src&&contexts.get(src);if(c){c.gl.getExtension('WEBGL_lose_context')?.loseContext();contexts.delete(src);}backing.delete(canvas);}
globalThis.koaOptical={render,release};})();
