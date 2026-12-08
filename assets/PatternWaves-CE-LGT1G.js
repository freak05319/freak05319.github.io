import{r as P,j as xt}from"./vendor-react-wnQbL4Mc.js";import{c as wt,b as yt}from"./backgroundFrames-CVPnzYxY.js";import{R as St,T as kt,a as Oe,M as se,P as ue,b as Ne}from"./vendor-ogl-BAC_Ahr_.js";const _e={silk:{pattern:"dot",wave:"silk",spacing:9,markSize:.95,depth:.95,light:0,shine:.8,contrast:1.2,speed:.35,scale:1,direction:20},ocean:{pattern:"dot",wave:"swell",spacing:10,markSize:.9,depth:.42,light:0,shine:1,contrast:1.2,speed:.5,scale:1,direction:100},pond:{pattern:"dot",wave:"ripple",spacing:10,markSize:.9,depth:.55,light:0,shine:1.2,contrast:1.2,speed:.5,scale:1,direction:35},lines:{pattern:"line",wave:"silk",spacing:12,markSize:.42,depth:.9,light:0,shine:.6,contrast:1.2,speed:.3,scale:1,direction:20},terminal:{pattern:"glyph",wave:"ripple",spacing:13,markSize:.95,depth:.75,light:0,shine:.9,contrast:1.4,speed:.3,scale:1.1,direction:200},mesh:{pattern:"plus",wave:"silk",spacing:14,markSize:.8,depth:.95,light:0,shine:1,contrast:1.45,speed:.4,scale:1.1,direction:325}},bt={dot:0,square:1,plus:2,line:3,glyph:4},At={silk:0,swell:1,ripple:2},Ft={none:0,edges:1,center:2,bottom:3,top:4},Ge=".:-=+*#%@",Mt="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",M=128,We=520,Ue=8,Tt=60,zt=2,l=(u,c,r)=>Math.min(Math.max(u,c),r),ce=u=>.2126*u[0]+.7152*u[1]+.0722*u[2],Be=(u,c)=>{try{const r=document.createElement("canvas").getContext("2d");if(!r)return c;r.fillStyle="#000000",r.fillStyle=u;const x=r.fillStyle;if(x.startsWith("#")){const f=parseInt(x.slice(1),16);return[(f>>16&255)/255,(f>>8&255)/255,(f&255)/255,1]}const s=x.match(/[\d.]+/g);return!s||s.length<3?c:[Number(s[0])/255,Number(s[1])/255,Number(s[2])/255,s[3]?Number(s[3]):1]}catch{return c}},Et=u=>{const c=Array.from(u&&u.length?u:Ge),r=Math.ceil(Math.sqrt(c.length)),x=Math.ceil(c.length/r),s=document.createElement("canvas");s.width=r*M,s.height=x*M;const f=s.getContext("2d");return f?(f.fillStyle="#ffffff",f.textAlign="center",f.textBaseline="middle",f.font=`500 ${Math.round(M*.86)}px ${Mt}`,c.forEach((H,D)=>{const Y=D%r*M+M/2,q=Math.floor(D/r)*M+M/2;f.fillText(H,Y,q)}),{canvas:s,columns:r,lines:x,count:c.length}):null},fe=`#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`,Rt=`#version 300 es
precision highp float;
precision highp int;
uniform vec2 uSize;
uniform float uDpr;
uniform float uDocumentTop;
uniform vec2 uOrigin;
uniform vec2 uPitch;
uniform int uWave;
uniform float uTime;
uniform float uUnit;
uniform vec2 uHeading;
uniform float uAmp;
uniform float uDepth;
uniform vec3 uLight;
uniform float uShine;
uniform float uContrast;
uniform float uInk;
uniform float uOpacity;
uniform int uFade;
uniform float uFadeSize;
uniform float uAppear;
uniform sampler2D tRipple;
uniform float uRipple;
out vec4 fragColor;

const float FOLDS = 5.5;

uvec3 scramble(uvec3 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z;
  v.y += v.z * v.x;
  v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z;
  v.y += v.z * v.x;
  v.z += v.x * v.y;
  return v;
}

vec3 lattice(vec3 corner) {
  uvec3 h = scramble(uvec3(ivec3(corner) + 4096));
  return vec3(h & 65535u) / 32767.5 - 1.0;
}

float gradientNoise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = p - i;
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float n000 = dot(lattice(i), f);
  float n100 = dot(lattice(i + vec3(1.0, 0.0, 0.0)), f - vec3(1.0, 0.0, 0.0));
  float n010 = dot(lattice(i + vec3(0.0, 1.0, 0.0)), f - vec3(0.0, 1.0, 0.0));
  float n110 = dot(lattice(i + vec3(1.0, 1.0, 0.0)), f - vec3(1.0, 1.0, 0.0));
  float n001 = dot(lattice(i + vec3(0.0, 0.0, 1.0)), f - vec3(0.0, 0.0, 1.0));
  float n101 = dot(lattice(i + vec3(1.0, 0.0, 1.0)), f - vec3(1.0, 0.0, 1.0));
  float n011 = dot(lattice(i + vec3(0.0, 1.0, 1.0)), f - vec3(0.0, 1.0, 1.0));
  float n111 = dot(lattice(i + vec3(1.0, 1.0, 1.0)), f - vec3(1.0, 1.0, 1.0));
  return mix(
    mix(mix(n000, n100, u.x), mix(n010, n110, u.x), u.y),
    mix(mix(n001, n101, u.x), mix(n011, n111, u.x), u.y),
    u.z
  );
}

vec2 turn(vec2 v, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return vec2(c * v.x - s * v.y, s * v.x + c * v.y);
}

float surface(vec2 p, float t) {
  if (uWave == 0) {
    vec2 side = vec2(-uHeading.y, uHeading.x);
    float u = dot(p, uHeading);
    float v = dot(p, side);
    float bend = gradientNoise(vec3(v * 0.85, u * 0.3, t * 0.05)) * 1.7 + 0.4 * sin(v * 1.6 + t * 0.2);
    float phase = u * FOLDS + bend - t * 0.45;
    float swell = 0.6 + 0.4 * gradientNoise(vec3(u * 0.55 + 3.0, v * 0.45, t * 0.04));
    float fold = sin(phase) + 0.32 * sin(2.0 * phase + 1.3);
    float ripple = 0.16 * sin(u * FOLDS * 2.5 + bend * 1.9 - t * 0.9 + 2.1);
    return (fold + ripple) * swell;
  }
  if (uWave == 1) {
    float bend = gradientNoise(vec3(p * 0.6, t * 0.05)) * 0.6;
    float phase = dot(p, uHeading) * 15.0 + bend * 2.2 - t * 1.4;
    float swell = sin(phase) + 0.3 * sin(2.0 * phase - 0.8);
    float roll = 0.75 + 0.25 * gradientNoise(vec3(p * 0.9 + 11.0, t * 0.05));
    return 0.8 * swell * roll;
  }
  float r = length(p + uHeading * 1.2);
  float bend = gradientNoise(vec3(p * 1.2, t * 0.05)) * 0.1;
  return sin((r + bend) * 9.0 - t * 1.8) * (0.45 + 0.55 * exp(-(r - 0.6) * 0.8));
}

float heightAt(vec2 css) {
  float h = surface((css - 0.5 * uSize - vec2(0.0, uDocumentTop)) / uUnit, uTime) * uAmp;
  if (uRipple > 0.0) h += texture(tRipple, css / uSize).r * uRipple;
  return h;
}

void main() {
  vec2 cell = floor(gl_FragCoord.xy);
  vec2 center = uOrigin + (cell + 0.5) * uPitch;
  vec2 css = center / uDpr;
  vec2 uv = css / uSize;
  float e = max(uPitch.y / uDpr, 4.0);
  float h = heightAt(css);
  float hx = (heightAt(css + vec2(e, 0.0)) - heightAt(css - vec2(e, 0.0))) / (2.0 * e);
  float hy = (heightAt(css + vec2(0.0, e)) - heightAt(css - vec2(0.0, e))) / (2.0 * e);
  vec2 grad = vec2(hx, hy) * uUnit * uDepth * 0.4;
  vec3 n = normalize(vec3(-grad, 1.0));

  float diffuse = clamp(dot(n, uLight), 0.0, 1.0);
  vec3 halfway = normalize(uLight + vec3(0.0, 0.0, 1.0));
  float spec = pow(clamp(dot(n, halfway), 0.0, 1.0), 160.0) * uShine * 1.15;
  float hollow = 0.7 + 0.3 * clamp(h * 0.5 + 0.5, 0.0, 1.0);
  float tone = clamp(diffuse * hollow * 0.78 + spec, 0.0, 1.0);
  tone = clamp((tone - 0.42) * uContrast + 0.42, 0.0, 1.0);

  float level = uInk > 0.5 ? pow(clamp(1.0 - tone / 0.46, 0.0, 1.0), 2.4) * 0.72 : pow(tone, 2.2);
  float emphasis = uInk > 0.5 ? smoothstep(0.55, 0.95, level) : clamp(spec * 1.6, 0.0, 1.0);

  float fade = 1.0;
  vec2 c = uv * 2.0 - 1.0;
  if (uFade == 1) {
    fade = 1.0 - smoothstep(1.0 - uFadeSize, 1.18, length(c));
  } else if (uFade == 2) {
    fade = mix(0.05, 1.0, smoothstep(0.08, 0.08 + uFadeSize, length(c * vec2(1.0, 1.35))));
  } else if (uFade == 3) {
    fade = smoothstep(0.0, uFadeSize, uv.y);
  } else if (uFade == 4) {
    fade = smoothstep(0.0, uFadeSize, 1.0 - uv.y);
  }

  float reach = length(css - 0.5 * uSize) / max(0.5 * length(uSize), 1.0);
  float appear = smoothstep(reach - 0.05, reach + 0.3, uAppear * 1.35);

  float alpha = uOpacity * fade * appear * (0.22 + 0.78 * level);
  float lift = clamp(h * uDepth * 0.42, -0.48, 0.48);
  fragColor = vec4(level, alpha, emphasis, lift + 0.5);
}
`,Pt=`#version 300 es
precision highp float;
uniform sampler2D tState;
uniform vec2 uTexel;
uniform vec2 uSize;
uniform vec2 uFrom;
uniform vec2 uTo;
uniform float uRadius;
uniform float uImpulse;
uniform float uDamping;
out vec4 fragColor;

void main() {
  vec2 uv = gl_FragCoord.xy * uTexel;
  vec2 state = texture(tState, uv).rg;
  float left = texture(tState, uv - vec2(uTexel.x, 0.0)).r;
  float right = texture(tState, uv + vec2(uTexel.x, 0.0)).r;
  float below = texture(tState, uv - vec2(0.0, uTexel.y)).r;
  float above = texture(tState, uv + vec2(0.0, uTexel.y)).r;
  float next = ((left + right + below + above) * 0.5 - state.g) * uDamping;
  vec2 p = uv * uSize;
  vec2 segment = uTo - uFrom;
  float along = clamp(dot(p - uFrom, segment) / max(dot(segment, segment), 1e-4), 0.0, 1.0);
  float d = length(p - uFrom - segment * along) / uRadius;
  next -= uImpulse * exp(-d * d * 2.0);
  fragColor = vec4(next, state.r, 0.0, 1.0);
}
`,Lt=`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D tField;
uniform sampler2D tAtlas;
uniform vec2 uOrigin;
uniform vec2 uPitch;
uniform vec2 uGrid;
uniform int uPattern;
uniform float uMarkSize;
uniform float uStroke;
uniform vec3 uColor;
uniform vec3 uAccent;
uniform vec4 uBackground;
uniform vec3 uAtlas;
out vec4 fragColor;

float box(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float coverage(vec2 local, float level) {
  float span = uPitch.y * uMarkSize;
  float area = max(sqrt(level), 0.14);
  if (uPattern == 0) {
    return clamp(0.5 - (length(local) - 0.5 * span * area), 0.0, 1.0);
  }
  if (uPattern == 1) {
    float extent = 0.5 * span * area;
    return clamp(0.5 - box(local, vec2(extent), extent * 0.3), 0.0, 1.0);
  }
  if (uPattern == 2) {
    float arm = 0.5 * span * mix(0.3, 1.0, level);
    float width = 0.5 * uStroke;
    return clamp(0.5 - min(box(local, vec2(arm, width), width), box(local, vec2(width, arm), width)), 0.0, 1.0);
  }
  if (uAtlas.z < 1.0) return 0.0;
  vec2 g = local / span + 0.5;
  if (g.x < 0.0 || g.y < 0.0 || g.x > 1.0 || g.y > 1.0) return 0.0;
  float index = min(floor(level * uAtlas.z), uAtlas.z - 1.0);
  vec2 tile = vec2(mod(index, uAtlas.x), floor(index / uAtlas.x));
  vec2 atlasUv = (tile + vec2(g.x, 1.0 - g.y)) / uAtlas.xy;
  vec2 texel = 1.0 / (span * uAtlas.xy);
  return textureGrad(tAtlas, atlasUv, vec2(texel.x, 0.0), vec2(0.0, texel.y)).a;
}

vec4 lineInk(vec2 rel) {
  float fx = rel.x / uPitch.x - 0.5;
  float c0 = clamp(floor(fx), 0.0, uGrid.x - 1.0);
  float c1 = min(c0 + 1.0, uGrid.x - 1.0);
  float t = clamp(fx - c0, 0.0, 1.0);
  float row = floor(rel.y / uPitch.y);
  vec4 ink = vec4(0.0);
  for (int k = -1; k <= 1; k++) {
    float cy = row + float(k);
    if (cy < 0.0 || cy >= uGrid.y) continue;
    vec4 a = texelFetch(tField, ivec2(int(c0), int(cy)), 0);
    vec4 b = texelFetch(tField, ivec2(int(c1), int(cy)), 0);
    vec4 f = mix(a, b, t);
    if (f.g < 0.002) continue;
    float y = (cy + 0.5 + f.a - 0.5) * uPitch.y;
    float slope = (b.a - a.a) * uPitch.y / uPitch.x;
    float thickness = max(uStroke, uPitch.y * uMarkSize * f.r);
    float d = abs(rel.y - y) / sqrt(1.0 + slope * slope) - 0.5 * thickness;
    float alpha = clamp(0.5 - d, 0.0, 1.0) * f.g;
    if (alpha > ink.a) ink = vec4(mix(uColor, uAccent, f.b) * alpha, alpha);
  }
  return ink;
}

void main() {
  vec2 rel = gl_FragCoord.xy - uOrigin;
  vec4 background = vec4(uBackground.rgb * uBackground.a, uBackground.a);
  vec4 ink = vec4(0.0);
  if (uPattern == 3) {
    ink = lineInk(rel);
  } else {
    float cx = floor(rel.x / uPitch.x);
    float row = floor(rel.y / uPitch.y);
    if (cx >= 0.0 && cx < uGrid.x) {
      for (int k = -1; k <= 1; k++) {
        float cy = row + float(k);
        if (cy < 0.0 || cy >= uGrid.y) continue;
        vec4 f = texelFetch(tField, ivec2(int(cx), int(cy)), 0);
        if (f.g < 0.002) continue;
        vec2 center = (vec2(cx, cy) + 0.5) * uPitch + vec2(0.0, (f.a - 0.5) * uPitch.y);
        float alpha = coverage(rel - center, f.r) * f.g;
        if (alpha > ink.a) ink = vec4(mix(uColor, uAccent, f.b) * alpha, alpha);
      }
    }
  }
  fragColor = ink + background * (1.0 - ink.a);
}
`,Ot=({preset:u="silk",pattern:c,wave:r,spacing:x,markSize:s,depth:f,light:H,shine:D,contrast:Y,speed:q,scale:He,direction:Ye,color:ve="#ffffff",backgroundColor:pe="#000000",opacity:qe=1,fade:Xe="edges",fadeSize:Ve=.5,characters:je=Ge,interactive:$e=!0,cursorSize:Ke=50,cursorStrength:Je=.6,intro:Qe=!0,paused:Ze=!1,documentTop:et=0,followScroll:tt=!1,className:at="",style:nt})=>{const de=P.useRef(null),X=P.useRef(null),V=P.useRef(null),it=_e[u]||_e.silk,p=(d,h)=>d??it[h],ot=P.useMemo(()=>({color:Be(ve,[1,1,1,1]),background:Be(pe,[0,0,0,1])}),[ve,pe]);return P.useEffect(()=>{X.current={...ot,pattern:p(c,"pattern"),wave:p(r,"wave"),spacing:p(x,"spacing"),markSize:p(s,"markSize"),depth:p(f,"depth"),light:p(H,"light"),shine:p(D,"shine"),contrast:p(Y,"contrast"),speed:p(q,"speed"),scale:p(He,"scale"),direction:p(Ye,"direction"),opacity:qe,fade:Xe,fadeSize:Ve,characters:je,interactive:$e,cursorSize:Ke,cursorStrength:Je,intro:Qe,paused:Ze,documentTop:et,followScroll:tt},V.current?.()}),P.useEffect(()=>{const d=de.current;if(!d)return;const h=new St({alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1}),n=h.gl;if(!n||!h.isWebgl2){n?.getExtension("WEBGL_lose_context")?.loseContext();return}n.clearColor(0,0,0,0);const w=n.canvas;w.style.display="block",w.style.width="100%",w.style.height="100%",w.setAttribute("aria-hidden","true"),d.appendChild(w);const j=new kt(n),$=new Oe(n),lt=!!n.getExtension("EXT_color_buffer_float"),T=t=>{n.deleteFramebuffer(t.buffer),n.deleteTexture(t.texture.texture)},he=(t,e)=>new Ne(n,{width:t,height:e,depth:!1,minFilter:n.NEAREST,magFilter:n.NEAREST}),me=(t,e)=>new Ne(n,{width:t,height:e,depth:!1,type:n.HALF_FLOAT,format:n.RGBA,internalFormat:n.RGBA16F,minFilter:n.LINEAR,magFilter:n.LINEAR});let y=he(1,1),o=null;const K=new Oe(n,{generateMipmaps:!0,minFilter:n.LINEAR_MIPMAP_LINEAR,magFilter:n.LINEAR,flipY:!1}),i={uSize:{value:[1,1]},uDpr:{value:1},uDocumentTop:{value:0},uOrigin:{value:[0,0]},uPitch:{value:[1,1]},uWave:{value:0},uTime:{value:0},uUnit:{value:We},uHeading:{value:[1,0]},uAmp:{value:0},uDepth:{value:.5},uLight:{value:[0,0,1]},uShine:{value:.8},uContrast:{value:1},uInk:{value:0},uOpacity:{value:1},uFade:{value:0},uFadeSize:{value:.5},uAppear:{value:0},tRipple:{value:$},uRipple:{value:0}},rt=new se(n,{geometry:j,program:new ue(n,{vertex:fe,fragment:Rt,uniforms:i,depthTest:!1,depthWrite:!1})}),S={tState:{value:$},uTexel:{value:[1,1]},uSize:{value:[1,1]},uFrom:{value:[0,0]},uTo:{value:[0,0]},uRadius:{value:40},uImpulse:{value:0},uDamping:{value:.975}},st=new se(n,{geometry:j,program:new ue(n,{vertex:fe,fragment:Pt,uniforms:S,depthTest:!1,depthWrite:!1})}),v={tField:{value:y.texture},tAtlas:{value:K},uOrigin:{value:[0,0]},uPitch:{value:[1,1]},uGrid:{value:[1,1]},uPattern:{value:0},uMarkSize:{value:.9},uStroke:{value:2},uColor:{value:[1,1,1]},uAccent:{value:[1,1,1]},uBackground:{value:[0,0,0,1]},uAtlas:{value:[1,1,0]}},ut=new se(n,{geometry:j,program:new ue(n,{vertex:fe,fragment:Lt,uniforms:v,depthTest:!1,depthWrite:!1})});let A=1,k=1,z=0,J=performance.now(),ge=0,L=0,C=!0,Q=!0,I=!0,xe=0,E=!1,O=0,we="";const a={x:0,y:0,inside:!1,placed:!1,lastX:0,lastY:0,burst:0},ct=()=>{if(!lt)return;const t=l(Math.ceil(A/Ue),4,512),e=l(Math.ceil(k/Ue),4,512);o&&o.width===t&&o.height===e||(o&&(T(o.read),T(o.write)),o={width:t,height:e,read:me(t,e),write:me(t,e)},E=!1)},ft=()=>{o&&([o.read,o.write].forEach(t=>{h.bindFramebuffer(t),n.viewport(0,0,t.width,t.height),n.clear(n.COLOR_BUFFER_BIT)}),h.bindFramebuffer())},vt=t=>{if(t.characters===we)return;we=t.characters;const e=Et(t.characters);e&&(K.image=e.canvas,v.uAtlas.value=[e.columns,e.lines,e.count])};let Z=!1,ee=0;const pt=()=>{A=Math.max(1,d.clientWidth),k=Math.max(1,d.clientHeight),h.dpr=yt(A,k,window.devicePixelRatio||1),ee=0,h.setSize(A,k),ct(),I=!0},ye=()=>{Z=!0,b()},dt=(t,e,m)=>{O=Math.min(O+m*Tt,4);const g=l(e.cursorStrength,0,1),ae=Math.hypot(a.x-a.lastX,a.y-a.lastY);let R=(a.inside?Math.min(ae/14,1)*.35*g:0)+a.burst*g;for(a.burst=0,S.uTexel.value=[1/t.width,1/t.height],S.uSize.value=[A,k],S.uFrom.value=[a.lastX,k-a.lastY],S.uTo.value=[a.x,k-a.y],S.uRadius.value=l(e.cursorSize,8,400);O>=1;){O-=1,S.tState.value=t.read.texture,S.uImpulse.value=R,h.render({scene:st,target:t.write,clear:!1});const ne=t.read;t.read=t.write,t.write=ne,R=0}a.lastX=a.x,a.lastY=a.y},te=t=>{if(z=0,Z&&(Z=!1,pt()),!Q||!C||document.hidden)return;if(!wt(t,ee)){z=requestAnimationFrame(te);return}ee=t;const e=X.current,m=Math.min(.08,Math.max(1/240,(t-J)/1e3));if(J=t,!e)return;const g=!e.paused&&e.speed!==0;g&&(ge+=m*e.speed),L=e.intro&&!e.paused?Math.min(1,L+m/zt):1;const ae=1-Math.pow(1-l(L/.75,0,1),3),R=l((L-.1)/.9,0,1),ne=R*R*(3-2*R),ie=e.interactive&&!e.paused&&!!o&&e.cursorStrength>0;ie&&a.inside&&!a.placed&&(a.lastX=a.x,a.lastY=a.y,a.placed=!0);const ht=a.inside&&Math.hypot(a.x-a.lastX,a.y-a.lastY)>.5;ie&&(ht||a.burst>0)&&(xe=t+2400);const Re=ie&&t<xe;Re&&o?(dt(o,e,m),E=!0):E&&(ft(),E=!1);const _=bt[e.pattern]??0;_===4&&vt(e);const oe=n.canvas.width,Pe=n.canvas.height,W=oe/A,F=Math.max(4,Math.round(l(e.spacing,4,120)*W)),U=_===3?Math.max(2,Math.round(F/4)):F,B=Math.min(4096,Math.ceil(oe/U)+1),G=Math.min(4096,Math.ceil(Pe/F)+2),Le=[Math.floor((oe-B*U)/2),Math.floor((Pe-G*F)/2)];(y.width!==B||y.height!==G)&&(T(y),y=he(B,G),v.tField.value=y.texture);const Ce=e.direction*Math.PI/180,Ie=(e.direction+180+l(e.light,-90,90))*Math.PI/180,le=e.background,re=le[3]>.02?ce(e.color)<ce(le):ce(e.color)<.5;i.uSize.value=[A,k],i.uDpr.value=W,i.uDocumentTop.value=e.followScroll?window.scrollY:e.documentTop,i.uOrigin.value=Le,i.uPitch.value=[U,F],i.uWave.value=At[e.wave]??0,i.uTime.value=ge,i.uUnit.value=We*l(e.scale,.2,5),i.uHeading.value=[Math.cos(Ce),Math.sin(Ce)],i.uAmp.value=ne,i.uDepth.value=l(e.depth,0,1.5),i.uLight.value=[Math.cos(Ie)*.78,Math.sin(Ie)*.78,.62],i.uShine.value=l(e.shine,0,2),i.uContrast.value=l(e.contrast,.3,3),i.uInk.value=re?1:0,i.uOpacity.value=l(e.opacity,0,1),i.uFade.value=Ft[e.fade]??0,i.uFadeSize.value=l(e.fadeSize,.05,1),i.uAppear.value=ae,i.tRipple.value=o&&E?o.read.texture:$,i.uRipple.value=E?.32:0,h.render({scene:rt,target:y}),v.uOrigin.value=Le,v.uPitch.value=[U,F],v.uGrid.value=[B,G],v.uPattern.value=_,v.uMarkSize.value=l(e.markSize,.05,1),v.uStroke.value=_===3?.9*W:Math.max(1.1*W,F*.08);const mt=re?0:1,gt=re?.35:.55;v.uColor.value=e.color.slice(0,3),v.uAccent.value=e.color.slice(0,3).map(De=>De+(mt-De)*gt),v.uBackground.value=le,h.render({scene:ut}),I=!1,C&&(g||L<1||Re||I)&&(z=requestAnimationFrame(te))},b=()=>{z||!C||!Q||document.hidden||(J=performance.now(),z=requestAnimationFrame(te))},Se=t=>{const e=d.getBoundingClientRect(),m=t.clientX-e.left,g=t.clientY-e.top;return{x:m,y:g,inside:m>=0&&g>=0&&m<=e.width&&g<=e.height}},ke=t=>{const e=Se(t);a.x=e.x,a.y=e.y,e.inside!==a.inside&&(a.placed=!1),a.inside=e.inside,e.inside&&b()},be=t=>{const e=Se(t);e.inside&&(a.x=e.x,a.y=e.y,a.inside||(a.lastX=e.x,a.lastY=e.y),a.burst=1.2,b())},N=()=>{a.inside=!1,a.placed=!1,b()},Ae=t=>{t.relatedTarget||N()},Fe=t=>{t.pointerType==="touch"&&N()},Me=()=>{document.hidden||b()},Te=()=>{X.current?.followScroll&&(I=!0,b())};window.addEventListener("pointermove",ke,{passive:!0}),window.addEventListener("pointerdown",be,{passive:!0}),window.addEventListener("pointerout",Ae,{passive:!0}),window.addEventListener("pointerup",Fe,{passive:!0}),window.addEventListener("blur",N),window.addEventListener("scroll",Te,{passive:!0}),document.addEventListener("visibilitychange",Me);const ze=new ResizeObserver(ye);ze.observe(d);const Ee=new IntersectionObserver(([t])=>{C=t.isIntersecting,b()});return Ee.observe(d),V.current=()=>{I=!0,b()},ye(),()=>{Q=!1,C=!1,cancelAnimationFrame(z),ze.disconnect(),Ee.disconnect(),window.removeEventListener("pointermove",ke),window.removeEventListener("pointerdown",be),window.removeEventListener("pointerout",Ae),window.removeEventListener("pointerup",Fe),window.removeEventListener("blur",N),window.removeEventListener("scroll",Te),document.removeEventListener("visibilitychange",Me),V.current=null,o&&(T(o.read),T(o.write)),T(y),n.deleteTexture(K.texture),n?.getExtension("WEBGL_lose_context")?.loseContext(),w.parentNode&&w.parentNode.removeChild(w)}},[]),xt.jsx("div",{ref:de,className:`pattern-waves ${at}`.trim(),style:nt})};export{Ot as default};
