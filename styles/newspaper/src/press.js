/* The press: one continuous sheet drawn in WebGL, run over rollers in a dark room. */
const Press=(()=>{
 const cv=document.getElementById("press");let gl,pp,pr,tex,vb,nb,ib,W=1,H=1,D=1,ani;const N=420;
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o};
 const prog=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);return p};
 const VS=`#version 300 es
 in vec3 a;in vec3 n;uniform mat4 m;uniform vec4 o;out vec3 P;out vec3 Nn;out vec2 T;
 void main(){vec3 q=a;vec3 k=n;T=vec2(0.);
 #ifdef ROLL
  q=vec3(a.x*o.w,a.y*o.z+o.x,a.z*o.z+o.y);
 #else
  T=vec2(n.x,n.y);k=vec3(0.,n.z,0.);
 #endif
 P=q;Nn=k;gl_Position=m*vec4(q,1.);}`;
 const PRE=`#version 300 es
 precision highp float;in vec3 P;in vec3 Nn;in vec2 T;out vec4 O;uniform float room,blur,seed,hh;uniform vec2 res;uniform vec4 rg;uniform sampler2D t;
 float h(vec2 p){return fract(sin(dot(p,vec2(12.99,78.23))+seed)*43758.5);}
 float vig(){vec2 v=gl_FragCoord.xy/res-.5;return 1.-room*.75*smoothstep(.25,.85,length(v));}`;
 const FP=PRE+`void main(){float s=T.y;if(s<rg.z||s>rg.w)discard;vec3 c=vec3(0.);
  if(blur<2.){float v=(s-rg.x)/(rg.y-rg.x);c=texture(t,vec2(T.x,v)).rgb;}
  else{float j=h(gl_FragCoord.xy);for(int i=0;i<16;i++){float u=s+((float(i)+j)/16.-.5)*blur;c+=texture(t,vec2(T.x,fract((u-rg.x)/(rg.y-rg.x)))).rgb;}c/=16.;}
  float a=Nn.y;/* angle of the sheet from facing us */
  float l=mix(.16,1.,pow(abs(cos(a)),.8))+.35*exp(-pow((a-.55)*3.2,2.));
  if(!gl_FrontFacing){c=vec3(.5,.48,.45)*.55;l=.7;}
  c*=mix(1.,l*.82,room)*vig();c+=(h(gl_FragCoord.xy*.7)-.5)*.05*room;O=vec4(c,1.);}`;
 const FR=PRE+`void main(){vec3 n=normalize(Nn);float s=pow(max(0.,n.y*.75+n.z*.66),9.)+.5*pow(max(0.,-n.y*.9+n.z*.4),16.)+.05;vec3 c=vec3(.95,.93,.88)*s;if(abs(Nn.x)>.5)c=vec3(.10);
  float d=exp(-max(0.,-P.z)/(hh*3.5));O=vec4(c*vig()*d*room+(h(gl_FragCoord.xy)-.5)*.04,1.);}`;
 function init(){gl=cv.getContext("webgl2",{antialias:true,alpha:false,powerPreference:"high-performance"});if(!gl)return false;
  pp=prog(VS,FP);pr=prog(VS.replace("es","es\n#define ROLL"),FR);ani=gl.getExtension("EXT_texture_filter_anisotropic");vb=gl.createBuffer();ib=gl.createBuffer();nb=gl.createBuffer();
  const ix=[];for(let i=0;i<N-1;i++){const k=i*2;ix.push(k,k+1,k+2,k+2,k+1,k+3)}gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW);
  const r=[];const S=40;for(let i=0;i<S;i++){const a=i/S*TAU,b=(i+1)/S*TAU,A=[Math.cos(a),Math.sin(a)],B=[Math.cos(b),Math.sin(b)];const v=(x,c,nx)=>r.push(x,c[0],c[1],nx||0,nx?0:c[0],nx?0:c[1]);v(-.5,A);v(.5,A);v(-.5,B);v(-.5,B);v(.5,A);v(.5,B);for(const e of[-.5,.5]){v(e,A,e*2);v(e,B,e*2);v(e,[0,0],e*2)}}
  gl.bindBuffer(gl.ARRAY_BUFFER,nb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(r),gl.STATIC_DRAW);nb.n=r.length/6;
  cv.addEventListener("webglcontextlost",e=>{e.preventDefault();gl=null});return true}
 function size(){D=Math.min(devicePixelRatio||1,2);W=document.documentElement.clientWidth;H=innerHeight;const w=Math.round(W*D),h=Math.round(H*D);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h;cv.style.width=W+"px";cv.style.height=H+"px"}}
 function load(c){if(tex)gl.deleteTexture(tex);tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);if(ani)gl.texParameterf(gl.TEXTURE_2D,ani.TEXTURE_MAX_ANISOTROPY_EXT,8)}
 const norm=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l)},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
 const FOV=.62;const dist=()=>H/2/Math.tan(FOV/2);
 function cam(p,l,roll){const z=norm([p[0]-l[0],p[1]-l[1],p[2]-l[2]]),x=norm(cross([Math.sin(roll||0),Math.cos(roll||0),0],z)),y=cross(z,x),f=1/Math.tan(FOV/2),n=H*.02,F=H*40,A=(F+n)/(n-F),B=2*F*n/(n-F),a=f*H/W;
  const t=[-dot(x,p),-dot(y,p),-dot(z,p)];return new Float32Array([a*x[0],f*y[0],A*z[0],-z[0],a*x[1],f*y[1],A*z[1],-z[1],a*x[2],f*y[2],A*z[2],-z[2],a*t[0],f*t[1],A*t[2]+B,-t[2]])}
 /* where a point of the sheet sits: u is the length along the sheet upwards from the middle of the view */
 const geo=()=>({a:H*.64,R:H*.085,L:Math.max(W,H)*1.7});
 function at(u,f){const{a,R,L}=geo(),q=Math.PI/2*R;if(f&&u<-f.c){const d=-f.c-u,k=f.th;return[-f.c-d*Math.cos(k),-d*Math.sin(k)-(k>.01?2:0),k>1.57?0:k*.8]}
  if(u<=a)return[u,0,0];if(u<a+q){const k=(u-a)/R;return[a+R*Math.sin(k),-R+R*Math.cos(k),k]}if(u<a+q+L)return[a+R,-R-(u-a-q),1.3];const v=u-a-q-L;if(v<q){const k=v/R;return[a+R+R-R*Math.cos(k),-R-L-R*Math.sin(k),1.3-k*.8]}return[a+2*R+v-q,-2*R-L,.4]}
 function draw(o){if(!gl)return;const{a,R,L}=geo(),u1=a+Math.PI*R+L+H*1.6,u0=o.fold?-o.fold.c-o.fold.len:-H*1.5,v=new Float32Array(N*12),hw=W/2;
  /* more points round the bends */
  const br=o.fold?[u0,-o.fold.c-.5,-o.fold.c+.5,a]:[u0,a];br.push(a+Math.PI/2*R,a+Math.PI/2*R+L,a+Math.PI*R+L,u1);const cnt=o.fold?[40,4,40,90,70,90,86]:[60,110,70,90,90];let us=[];br.slice(0,-1).forEach((b,i)=>{const n=cnt[i];for(let k=0;k<n;k++)us.push(b+(br[i+1]-b)*k/(i==br.length-2?n-1:n))});
  for(let i=0;i<N;i++){const u=us[i],p=at(u,o.fold),s=o.sc-u;v.set([-hw,p[0],p[1],0,s,p[2],hw,p[0],p[1],1,s,p[2]],i*12)}
  gl.viewport(0,0,cv.width,cv.height);gl.clearColor(.063,.059,.055,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);
  const use=(p,b)=>{gl.useProgram(p);const U=n=>gl.getUniformLocation(p,n);gl.uniformMatrix4fv(U("m"),false,o.cam);gl.uniform1f(U("room"),o.room);gl.uniform1f(U("blur"),o.blur||0);gl.uniform1f(U("seed"),(performance.now()%997)*.01);gl.uniform1f(U("hh"),H);gl.uniform2f(U("res"),cv.width,cv.height);gl.bindBuffer(gl.ARRAY_BUFFER,b);for(const[n,k]of[["a",0],["n",12]]){const l=gl.getAttribLocation(p,n);if(l>=0){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,3,gl.FLOAT,false,24,k)}}return U};
  gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,v,gl.DYNAMIC_DRAW);const U=use(pp,vb);gl.bindTexture(gl.TEXTURE_2D,tex);gl.uniform4f(U("rg"),o.t0,o.t1,o.lo??-1e9,o.hi??1e9);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.drawElements(gl.TRIANGLES,(N-1)*6,gl.UNSIGNED_SHORT,0);
  if(o.room>.001){const V=use(pr,nb),r=(y,z,d,w)=>{gl.uniform4f(V("o"),y,z,d,w);gl.drawArrays(gl.TRIANGLES,0,nb.n)};r(a,-R,R-1.5,W*1.24);for(let i=1;i<5;i++)r(a+R-R*.45-3,-R-L*i/4.6,R*.45,W*1.22);r(a+2*R,-R-L,R-1.5,W*1.2);r(a+2*R+H*.9,-2*R-L-R*.5-2,R*.5,W*1.2)}}
 return{init,size,load,draw,cam,dist,geo,get ok(){return!!gl},get W(){return W},get H(){return H},max:()=>Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE),8192)}})();

/* Painter: copies the live page on to a canvas, so what runs through the press is the real paper. */
const Painter=(()=>{const main=document.getElementById("roll"),pics=new Map();
 async function prep(){await Promise.all([...main.querySelectorAll("svg")].map(async s=>{const b=s.getBoundingClientRect();if(!b.width)return;const c=s.cloneNode(true),A=[...s.querySelectorAll("path,circle,line")],Z=[...c.querySelectorAll("path,circle,line")];A.forEach((e,i)=>{const g=getComputedStyle(e);Z[i].setAttribute("style",`fill:${g.fill};stroke:${g.stroke};stroke-width:${g.strokeWidth};stroke-linecap:round`)});c.setAttribute("width",b.width*2);c.setAttribute("height",b.height*2);c.setAttribute("xmlns","http://www.w3.org/2000/svg");const im=new Image();im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(new XMLSerializer().serializeToString(c));try{await im.decode();pics.set(s,im)}catch(e){}}))}
 const ROT={pc1:-2,pc2:1.5,pc3:1};
 function paint(y0,y1,k){const W=main.getBoundingClientRect().width,cv=document.createElement("canvas");cv.width=Math.round(W*k);cv.height=Math.round((y1-y0)*k);const c=cv.getContext("2d"),root=document.documentElement;root.classList.add("painting");const o=main.getBoundingClientRect();c.scale(cv.width/W,cv.height/(y1-y0));c.translate(-o.left,-o.top-y0);c.fillStyle=css("paper");c.fillRect(o.left,o.top+y0,W,y1-y0);const lo=o.top+y0,hi=o.top+y1,rg=document.createRange();
  const word=(n,a,b,g,fs)=>{rg.setStart(n,a);rg.setEnd(n,b);const rs=rg.getClientRects();if(!rs.length)return;let s=n.data.slice(a,b);if(g.textTransform=="uppercase")s=s.toUpperCase();const put=(s,r)=>{const m=c.measureText(s),y=r.top+(r.height-m.fontBoundingBoxAscent-m.fontBoundingBoxDescent)/2+m.fontBoundingBoxAscent;c.fillText(s,r.left,y);if(fs)c.strokeText(s,r.left,y)};
   if(rs.length==1)return put(s,rs[0]);let st=a,pr=null;for(let i=a;i<b;i++){rg.setStart(n,i);rg.setEnd(n,i+1);const r=rg.getBoundingClientRect();if(pr&&r.top>pr.top+4){put(n.data.slice(st,i)+(n.data[i-1]=="-"?"":"-"),pr);st=i;pr=r}else if(!pr)pr=r}put(n.data.slice(st,b),pr)};
  const walk=e=>{const r=e.getBoundingClientRect();if(r.bottom<lo-40||r.top>hi+40||!r.width)return;const g=getComputedStyle(e);if(g.visibility=="hidden"||g.display=="none"||e.classList.contains("hp"))return;c.save();
   const rot=ROT[e.className]||0;if(rot){const x=r.left+r.width/2,y=r.top+r.height/2;c.translate(x,y);c.rotate(rot*Math.PI/180);c.translate(-x,-y)}
   if(e.dataset.clip){c.beginPath();c.rect(r.left,r.top+(e.dataset.clip=="top"?0:r.height*.58),r.width,r.height*(e.dataset.clip=="top"?.58:.42));c.clip();if(e.dataset.clip!="top")c.translate(4.5,0)}
   if(g.backgroundColor!="rgba(0, 0, 0, 0)"){c.fillStyle=g.backgroundColor;c.fillRect(r.left,r.top,r.width,r.height)}
   const T=e.tagName;if(T=="CANVAS"){if(e.width)c.drawImage(e,r.left,r.top,r.width,r.height)}else if(T=="svg"){const p=pics.get(e);if(p)c.drawImage(p,r.left,r.top,r.width,r.height);c.restore();return}else if(T=="IMG"){c.restore();return}
   for(const[s,x,y,X,Y]of[["Top",0,0,1,0],["Bottom",0,1,1,1],["Left",0,0,0,1],["Right",1,0,1,1]]){const w=parseFloat(g["border"+s+"Width"]);if(!w||g["border"+s+"Style"]=="none")continue;c.strokeStyle=g["border"+s+"Color"];const st=g["border"+s+"Style"],ix=s=="Left"?w/2:s=="Right"?-w/2:0,iy=s=="Top"?w/2:s=="Bottom"?-w/2:0,ln=(q,d)=>{c.lineWidth=q;c.beginPath();c.moveTo(r.left+x*r.width+ix,r.top+y*r.height+iy+d);c.lineTo(r.left+X*r.width+ix,r.top+Y*r.height+iy+d);c.stroke()};c.setLineDash(st=="dashed"?[w*3,w*2.5]:st=="dotted"?[w,w*2]:[]);if(st=="double"){ln(1,-1);ln(1,1)}else ln(w,0)}
   c.setLineDash([]);
   if(T=="SELECT"||T=="INPUT"||T=="TEXTAREA"){const v=T=="SELECT"?e.selectedOptions[0]?.text:e.value||e.placeholder;if(v){c.font=`${g.fontWeight} ${g.fontSize} ${g.fontFamily}`;c.fillStyle=g.color;c.fillText(v,r.left,r.top+r.height*.68)}c.restore();return}
   const shut=T=="DETAILS"&&!e.open;for(const n of e.childNodes){if(n.nodeType==1){if(!shut||n.tagName=="SUMMARY")walk(n)}else if(n.nodeType==3&&n.data.trim()){{c.font=`${g.fontStyle} ${g.fontWeight} ${g.fontSize} ${g.fontFamily}`;c.letterSpacing=g.letterSpacing=="normal"?"0px":g.letterSpacing;c.fillStyle=c.strokeStyle=g.color}const sw=parseFloat(g.webkitTextStrokeWidth)||0;c.lineWidth=sw||1;const re=/\S+/g;let m;while(m=re.exec(n.data))word(n,m.index,m.index+m[0].length,g,sw>0)}}
   c.restore()};
  walk(main);root.classList.remove("painting");return cv}
 return{prep,paint}})();
