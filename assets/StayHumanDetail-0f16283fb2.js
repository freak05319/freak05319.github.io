import{r as k,j as t,R as kt}from"./vendor-react-wnQbL4Mc.js";import{u as It,a as Dt,b as Nt,C as Ut,R as G,F as de,c as z,M as P,V as Je,E as Gt,I as Ot,S as Bt}from"./useDetailMotion-0f16283fb2.js";import{u as zt,a as Ht,b as Xt,P as Vt}from"./usePortfolioMotion-0f16283fb2.js";import"./vendor-motion-DCOL9Y0z.js";const Se=8,fe=4,Qe=1120,qt=3,me=2.4,it=1.6,H=64,Kt=16,Ze=["#a6f3fa","#ea6fe0","#6fd6f7","#d351b6","#5aaef0"],et="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+=<>?!",tt='"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',Yt=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,$t=`#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uCell;
uniform float uScroll;
uniform mat3 uBasis;
uniform float uFocal;
uniform float uDepth;
uniform float uTime;
uniform float uGlyphTime;
uniform float uDensity;
uniform float uFlicker;
uniform float uBrightness;
uniform float uSeed;
uniform vec3 uColors[${Se}];
uniform float uColorCount;
uniform vec4 uHover;
uniform vec4 uClicks[${fe}];
uniform float uIntro;
uniform ivec2 uGrid;
out vec3 vColor;
out float vChar;
out float vLod;

float h21(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float h31(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.x + p.y) * p.z);
}

vec3 pick(float h) {
  return uColors[int(min(floor(h * uColorCount), uColorCount - 1.0))];
}

// One vertex per potential glyph. Only active cells rasterize a sprite.
void main() {
  gl_Position = vec4(3.0, 3.0, 0.0, 1.0);
  gl_PointSize = 1.0;
  int plane = uGrid.x * uGrid.y;
  int k = gl_VertexID % plane;
  float layer = float(gl_VertexID / plane) - floor(uDepth * 0.5);
  vec2 grid = vec2(k % uGrid.x, k / uGrid.x) - floor(vec2(uGrid) * 0.5);
  vec2 flow = vec2(0.9 * sin(uTime * 0.05), uTime * 0.22 + uScroll);
  vec3 cell = vec3(grid - floor(flow), layer);
  float appear = clamp((uIntro - abs(grid.x)*0.012 - abs(grid.y)*0.016 - h31(cell+uSeed+19.0)*0.7)/0.35,0.0,1.0);
  if (appear <= 0.0) return;
  float cycle = uTime * (0.06 + 0.07 * h31(cell + uSeed + 2.7)) + h31(cell + uSeed + 4.9);
  float slot = floor(cycle);
  float phase = cycle - slot;
  vec3 id = cell + slot * 31.0;
  bool present = h31(id + uSeed + 13.7) < uDensity;
  float power = present ? (1.0 + 1.6 * h31(id + uSeed + 9.0)) * smoothstep(0.0, 0.2, phase) * (1.0 - smoothstep(0.7, 1.0, phase)) : 0.0;
  vec3 color = pick(h31(id + uSeed + 3.0));
  float rate = 4.0;
  if (uHover.w > 0.001) {
    vec2 hv = (cell.xy + 0.5 - uHover.xy) / uHover.z;
    float w = exp(-dot(hv, hv)) * uHover.w;
    if (present) {
      power *= 1.0 + 1.2 * w;
      rate += 10.0 * w;
    } else if (w > 0.02 && h31(cell + uSeed + 63.0) < w * 0.25) {
      present = true;
      power = 1.4 * w;
      rate = 12.0;
    }
  }
  for (int c = 0; c < ${fe}; c++) {
    vec4 click = uClicks[c];
    if (click.w <= 0.0) continue;
    float reach = length(cell.xy + 0.5 - click.xy) - click.z * 16.0;
    float fade = 1.0 - click.z / ${it.toFixed(1)};
    float ring = exp(-reach * reach / 5.0) * fade * fade;
    if (ring < 0.03) continue;
    if (present) {
      power *= 1.0 + 2.5 * ring;
      color = mix(color, vec3(1.0), 0.4 * ring);
      rate = max(rate, 16.0);
    } else if (h31(cell + uSeed + float(c) * 5.1 + 71.0) < ring * 0.5) {
      present = true;
      power = 2.0 * ring;
      color = mix(color, vec3(1.0), 0.3);
      rate = 16.0;
    }
  }
  if (present && power > 0.001) {
    vec3 bob = 0.1 * sin(uTime * (0.4 + 0.5 * vec3(h31(id + 1.1), h31(id + 2.2), h31(id + 3.3))) + 6.2831 * vec3(h31(id + 4.4), h31(id + 5.5), h31(id + 6.6)));
    vec2 jitter = vec2(h21(vec2(layer,5.3)+uSeed), h21(vec2(layer,8.1)+uSeed));
    vec3 pos = uBasis * (vec3(grid + fract(flow) + 0.5 - jitter, layer + 0.6*sin(uTime*0.037)) + bob) * uCell;
    float z = uFocal - pos.z;
    if (z < 0.05) return;
    float scale = uFocal / z;
    gl_Position = vec4(2.0 * pos.xy * scale * vec2(uRes.y / uRes.x, 1.0), 0.0, 1.0);
    gl_PointSize = max(1.0, uRes.y * uCell * scale * 0.8);
    float seedHash = h31(id + uSeed + 11.0);
    float beat = floor(uTime * 3.5 + seedHash * 3.0);
    if (h31(id * 0.73 + beat * 9.13 + uSeed) > 1.0 - uFlicker) {
      power *= 5.5;
      color = mix(color, vec3(1.0), 0.4);
    }
    vChar = h31(id * 1.31 + floor(uGlyphTime * rate + seedHash * 9.0) * 17.17 + uSeed);
    vLod = clamp(log2(64.0 / gl_PointSize), 2.0, 6.0);
    vColor = color * power * appear * uBrightness * 0.43 * exp(-z / uCell * 0.0086);
  }
}`,at=`#version 300 es
precision highp float;
uniform sampler2D uAtlas;
uniform vec2 uAtlasGrid;
uniform float uCount;
in vec3 vColor;
in float vChar;
in float vLod;
out vec4 outColor;
float glyph(float id, vec2 local, float lod) {
  vec2 q = (floor(clamp(local, 0.0, 0.999) * 14.0) + 0.5) / 14.0;
  float index = min(floor(id * uCount), uCount - 1.0);
  float column = mod(index, uAtlasGrid.x);
  float row = floor(index / uAtlasGrid.x);
  vec2 uv = vec2((column + q.x) / uAtlasGrid.x, (row + 1.0 - q.y) / uAtlasGrid.y);
  return textureLod(uAtlas, uv, lod).a;
}

void main() {
  float ink = glyph(vChar, vec2(gl_PointCoord.x, 1.0-gl_PointCoord.y), vLod);
  outColor = vec4(vColor * smoothstep(0.25, 0.45, ink) * ink, 1.0);
}`,Wt=`#version 300 es
precision highp float;
uniform sampler2D uSource;
uniform vec2 uTexel;
out vec4 outColor;
void main() {
  vec2 uv = gl_FragCoord.xy * 2.0 * uTexel;
  vec3 c = texture(uSource, uv + vec2(-0.5, -0.5) * uTexel).rgb;
  c += texture(uSource, uv + vec2(0.5, -0.5) * uTexel).rgb;
  c += texture(uSource, uv + vec2(-0.5, 0.5) * uTexel).rgb;
  c += texture(uSource, uv + vec2(0.5, 0.5) * uTexel).rgb;
  outColor = vec4(min(c * 0.25, vec3(2.0)), 1.0);
}`,Jt=`#version 300 es
precision highp float;
uniform sampler2D uSource;
uniform vec2 uStep;
uniform vec2 uSize;
out vec4 outColor;
void main() {
  vec2 uv = gl_FragCoord.xy / uSize;
  vec3 c = texture(uSource, uv).rgb * 0.2270270;
  c += texture(uSource, uv + uStep * 1.3846154).rgb * 0.3162162;
  c += texture(uSource, uv - uStep * 1.3846154).rgb * 0.3162162;
  c += texture(uSource, uv + uStep * 3.2307692).rgb * 0.0702703;
  c += texture(uSource, uv - uStep * 3.2307692).rgb * 0.0702703;
  outColor = vec4(c, 1.0);
}`,Qt=`#version 300 es
precision highp float;
uniform sampler2D uSource;
uniform sampler2D uBase;
uniform vec2 uSize;
out vec4 outColor;
void main() {
  vec2 uv = gl_FragCoord.xy / uSize;
  outColor = vec4(texture(uBase, uv).rgb + texture(uSource, uv).rgb * 0.8, 1.0);
}`,Zt=`#version 300 es
precision highp float;
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform sampler2D uPrev;
uniform vec2 uRes;
uniform float uGlow;
uniform float uBlend;
out vec4 outColor;
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec3 bloom = texture(uBloom, uv).rgb;
  vec3 current = texture(uScene, uv).rgb + bloom * uGlow;
  vec3 previous = texture(uPrev, uv).rgb;
  outColor = vec4(mix(previous, current, uBlend), 1.0);
}`,er=`#version 300 es
precision highp float;
uniform sampler2D uScene;
uniform vec2 uRes;
uniform float uFade;
uniform float uAberration;
uniform float uLightMode;
uniform float uOpacity;
out vec4 outColor;

float feather(float x, float w) {
  if (w <= 0.0) return 1.0;
  float t = clamp(min(x, 1.0 - x) / w, 0.0, 1.0);
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

float mask(vec2 uv) {
  return feather(uv.x, uFade * 0.34);
}

vec3 lightAt(vec2 uv) {
  return texture(uScene, uv).rgb;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float m = mask(uv);
  vec2 dir = (uv - 0.5) * vec2(uRes.x / uRes.y, 1.0);
  float edge = 1.0 - m;
  vec2 shift = dir * uAberration * (0.004 + 0.05 * edge * edge) / vec2(uRes.x / uRes.y, 1.0);
  vec2 ur = uv + shift;
  vec2 ub = uv - shift;
  vec3 c = vec3(lightAt(ur).r * mask(ur), lightAt(uv).g * m, lightAt(ub).b * mask(ub));
  float peak = max(max(c.r, c.g), c.b);
  if (peak <= 0.0005) {
    outColor = vec4(0.0);
    return;
  }
  float mapped = peak < 0.75 ? peak : 0.75 + 0.25 * (1.0 - exp(-(peak - 0.75) / 0.25));
  vec3 col = c * (mapped / peak);
  col = mix(col, vec3(mapped), smoothstep(0.9, 2.6, peak) * 0.55);
  float alpha;
  if (uLightMode > 0.5) {
    vec3 hue = c / peak;
    float lum = dot(hue, vec3(0.2126, 0.7152, 0.0722));
    hue = clamp(mix(vec3(lum), hue, 1.7), 0.0, 1.0);
    lum = dot(hue, vec3(0.2126, 0.7152, 0.0722));
    vec3 ink = clamp(hue * (0.46 / max(lum, 0.2)), 0.0, 1.0);
    float lift = max(peak - 0.14, 0.0) / 0.86;
    alpha = (1.0 - exp(-3.2 * lift)) * 0.95;
    col = ink * alpha;
  } else {
    alpha = max(max(col.r, col.g), col.b);
  }
  outColor = vec4(col, alpha) * uOpacity;
}`,tr=["uAtlas","uRes","uAtlasGrid","uCount","uCell","uScroll","uGrid","uBasis","uFocal","uDepth","uTime","uGlyphTime","uDensity","uFlicker","uBrightness","uSeed","uColors","uColorCount","uHover","uClicks","uIntro"],Te={scene:{source:at,uniforms:tr},down:{source:Wt,uniforms:["uSource","uTexel"]},blur:{source:Jt,uniforms:["uSource","uStep","uSize"]},up:{source:Qt,uniforms:["uSource","uBase","uSize"]},accum:{source:Zt,uniforms:["uScene","uBloom","uPrev","uRes","uGlow","uBlend"]},composite:{source:er,uniforms:["uScene","uRes","uFade","uAberration","uLightMode","uOpacity"]}},re=Object.keys(Te),_=(n,w,v)=>Math.min(v,Math.max(w,n)),b=(n,w)=>{const v=Number(n);return Number.isFinite(v)?v:w},rt=(n,w,v)=>{const h=n.createShader(w);return h?(n.shaderSource(h,v),n.compileShader(h),h):null},rr=(n,w)=>{const v=rt(n,n.VERTEX_SHADER,w===at?$t:Yt),h=rt(n,n.FRAGMENT_SHADER,w),d=v&&h?n.createProgram():null;return!v||!h||!d?(v&&n.deleteShader(v),h&&n.deleteShader(h),null):(n.attachShader(d,v),n.attachShader(d,h),n.linkProgram(d),{program:d,vertex:v,fragment:h})},or=(n,w,v)=>{const{program:h,vertex:d,fragment:C}=w,S=n.getProgramParameter(h,n.LINK_STATUS);if(!S&&!n.isContextLost()){const M=[d,C].filter(p=>!n.getShaderParameter(p,n.COMPILE_STATUS));M.length?M.forEach(p=>console.error(n.getShaderInfoLog(p))):console.error(n.getProgramInfoLog(h))}if(n.deleteShader(d),n.deleteShader(C),!S)return n.deleteProgram(h),null;const j={};for(const M of v)j[M]=n.getUniformLocation(h,M);return{program:h,uniforms:j}},ot=(n,w,v)=>{const h=[...new Set([...w].filter(p=>p.trim()))];h.length||h.push("#");const d=Math.min(Kt,h.length),C=Math.ceil(h.length/d),S=document.createElement("canvas");S.width=H*d,S.height=H*C;const j=S.getContext("2d");j&&(j.font=`500 ${Math.round(H*.74)}px ${v}`,j.textAlign="center",j.textBaseline="middle",j.fillStyle="#fff",h.forEach((p,f)=>{const O=f%d,pe=Math.floor(f/d);j.fillText(p,O*H+H/2,pe*H+H/2+2)}));const M=n.createTexture();return n.bindTexture(n.TEXTURE_2D,M),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,n.RGBA,n.UNSIGNED_BYTE,S),n.generateMipmap(n.TEXTURE_2D),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),{texture:M,count:h.length,grid:[d,C]}},nt=(n,w,v)=>{const h=n*Math.PI/180,d=w*Math.PI/180,C=v*Math.PI/180,S=f=>[f[0]*Math.cos(C)-f[1]*Math.sin(C),f[0]*Math.sin(C)+f[1]*Math.cos(C),f[2]],j=f=>[f[0],f[1]*Math.cos(h)+f[2]*Math.sin(h),-f[1]*Math.sin(h)+f[2]*Math.cos(h)],M=f=>[f[0]*Math.cos(d)+f[2]*Math.sin(d),f[1],-f[0]*Math.sin(d)+f[2]*Math.cos(d)],p=f=>M(j(S(f)));return[p([1,0,0]),p([0,1,0]),p([0,0,1])]},nr=({colors:n=Ze,characters:w=et,fontFamily:v=tt,cellSize:h=16,depth:d=12,tilt:C=25,turn:S=0,rotation:j=0,perspective:M=60,sway:p=.5,speed:f=.15,density:O=.1,trails:pe=.25,glow:ct=.75,flicker:lt=.5,scramble:ut=.5,brightness:ht=1,fade:dt=.75,aberration:mt=.5,variation:ft=0,opacity:pt=1,intro:xt=!0,mouseInteraction:vt=!0,burstOnClick:gt=!0,lightMode:yt=!1,followScroll:wt=!1,paused:Et=!1,dpr:bt,className:je="",...St})=>{const Re=k.useRef(null),Ce=k.useRef(null),oe=k.useRef(null),ne=k.useRef(0),[Tt,jt]=k.useState(0),Me={colors:(Array.isArray(n)&&n.length?n:Ze).slice(0,Se).map(String),characters:String(w||et),fontFamily:v||tt,cellSize:_(b(h,16),6,80),depth:_(Math.round(b(d,12)),1,32),tilt:_(b(C,25),-80,80),turn:_(b(S,0),-80,80),rotation:b(j,0),perspective:_(b(M,60),10,120),sway:_(b(p,.5),0,2),speed:Math.max(0,b(f,.15)),density:_(b(O,.1),0,1),trails:_(b(pe,.25),0,1),glow:_(b(ct,.75),0,3),flicker:_(b(lt,.5),0,1),scramble:_(b(ut,.5),0,4),brightness:Math.max(0,b(ht,1)),fade:_(b(dt,.75),0,1),aberration:_(b(mt,.5),0,2),variation:b(ft,0),opacity:_(b(pt,1),0,1),intro:xt,mouseInteraction:vt,burstOnClick:gt,lightMode:yt,followScroll:wt,paused:Et,dpr:bt},F=k.useRef(Me);return F.current=Me,k.useEffect(()=>{oe.current?.()}),k.useEffect(()=>{const X=Re.current,T=Ce.current;if(!X||!T)return;cancelAnimationFrame(ne.current),ne.current=0;const e=T.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"default"});if(!e)return;const se=e.getExtension("KHR_parallel_shader_compile"),Ae=!!e.getExtension("EXT_color_buffer_float"),B={},xe={};let V=!1;for(const o of re){const s=rr(e,Te[o].source);s?B[o]=s:V=!0}const _e=()=>{for(const o of re){const s=B[o];if(!s)continue;delete B[o];const c=or(e,s,Te[o].uniforms);c?xe[o]=c:V=!0}return!V};se||_e();const Pe=e.createVertexArray(),ve=document.createElement("canvas");ve.width=1,ve.height=1;const q=ve.getContext("2d",{willReadFrequently:!0}),Z=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,ge=new Float32Array(Se*3),K=new Float32Array(fe*4),r={time:0,glyphTime:0,clock:0,intro:F.current.intro&&!Z&&!F.current.paused?0:me,width:1,height:1,ratio:1,paletteKey:"",colorCount:1,atlas:null,atlasKey:"",targets:null,flip:0,fresh:!0,pointer:{x:0,y:0,inside:!1},hover:{x:0,y:0,vx:0,vy:0,presence:0,placed:!1},lean:{x:0,y:0,vx:0,vy:0},angles:{tilt:0,turn:0},clicks:[]};let I=0,U=0,ie=!0,ae=!0,ce=!1;const Rt=o=>{if(!q||!o)return[1,1,1];const s=/^[0-9a-f]{3,8}$/i.test(o)?`#${o}`:o;q.clearRect(0,0,1,1),q.fillStyle="#000000",q.fillStyle=s,q.fillRect(0,0,1,1);const[c,i,x]=q.getImageData(0,0,1,1).data;return[c/255,i/255,x/255]},Ct=o=>{const s=o.colors.join("|");s!==r.paletteKey&&(r.paletteKey=s,ge.fill(0),o.colors.forEach((c,i)=>ge.set(Rt(c),i*3)),r.colorCount=o.colors.length)},Mt=o=>{const s=`${o.fontFamily}|${o.characters}`;s===r.atlasKey&&r.atlas||(r.atlasKey=s,r.atlas&&e.deleteTexture(r.atlas.texture),r.atlas=ot(e,o.characters,o.fontFamily),document.fonts?.load?.(`500 64px ${o.fontFamily}`,o.characters).then(()=>{!ae||r.atlasKey!==s||e.isContextLost()||(r.atlas&&e.deleteTexture(r.atlas.texture),r.atlas=ot(e,o.characters,o.fontFamily),oe.current?.())},()=>{}))},ee=(o,s)=>{const c=e.createTexture();e.bindTexture(e.TEXTURE_2D,c),e.texImage2D(e.TEXTURE_2D,0,Ae?e.RGBA16F:e.RGBA8,o,s,0,e.RGBA,Ae?e.HALF_FLOAT:e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);const i=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,i),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,c,0),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.bindFramebuffer(e.FRAMEBUFFER,null),{texture:c,framebuffer:i,width:o,height:s}},le=o=>{e.deleteTexture(o.texture),e.deleteFramebuffer(o.framebuffer)},Fe=()=>{r.targets&&(le(r.targets.scene),r.targets.trail.forEach(le),r.targets.levels.forEach(o=>{le(o.a),le(o.b)}),r.targets=null)},At=()=>{const o=T.width,s=T.height;if(r.targets&&r.targets.width===o&&r.targets.height===s)return;Fe();const c=Math.min(1,1.5/Math.max(r.ratio,1)),i=Math.max(1,Math.round(o*c)),x=Math.max(1,Math.round(s*c)),E=[];let u=i,a=x;for(let y=0;y<qt;y++)u=Math.max(1,Math.round(u/2)),a=Math.max(1,Math.round(a/2)),E.push({a:ee(u,a),b:ee(u,a)});r.targets={width:o,height:s,scene:ee(i,x),trail:[ee(o,s),ee(o,s)],levels:E},r.flip=0,r.fresh=!0},Le=()=>{const o=F.current,s=r.clock;r.angles.tilt=o.tilt+o.sway*4*Math.sin(s*.17+1.1)+r.lean.y,r.angles.turn=o.turn+o.sway*9*Math.sin(s*.11)+r.lean.x},ke=(o,s)=>{const c=F.current,i=1/Math.tan(c.perspective*Math.PI/180/2),[x,E,u]=nt(r.angles.tilt,r.angles.turn,c.rotation),a=[(o-r.width/2)/r.height,(r.height/2-s)/r.height,-i],y=a[0]*u[0]+a[1]*u[1]+a[2]*u[2];if(y>-1e-5)return null;const L=-i*u[2]/y,A=[a[0]*L,a[1]*L,a[2]*L+i],m=c.cellSize/r.height;return{x:(A[0]*x[0]+A[1]*x[1]+A[2]*x[2])/m,y:(A[0]*E[0]+A[1]*E[1]+A[2]*E[2])/m}},Y=(o,s,c,i)=>{e.bindFramebuffer(e.FRAMEBUFFER,s?s.framebuffer:null),e.viewport(0,0,c,i),e.useProgram(o.program),e.drawArrays(e.TRIANGLES,0,3)},D=(o,s)=>{e.activeTexture(e.TEXTURE0+o),e.bindTexture(e.TEXTURE_2D,s)},ye=o=>{const{scene:s,down:c,blur:i,up:x,accum:E,composite:u}=xe;if(!s||!c||!i||!x||!E||!u||V||ce)return;const a=F.current;if(Ct(a),Mt(a),At(),!r.atlas||!r.targets)return;const y=r.targets,L=T.width,A=T.height;e.disable(e.BLEND),e.bindVertexArray(Pe),Le();const m=s.uniforms;e.useProgram(s.program),D(0,r.atlas.texture),e.uniform1i(m.uAtlas,0),e.uniform2f(m.uRes,y.scene.width,y.scene.height),e.uniform2f(m.uAtlasGrid,r.atlas.grid[0],r.atlas.grid[1]),e.uniform1f(m.uCount,r.atlas.count);const te=a.cellSize/r.height;r.renderedY=a.followScroll?window.scrollY:0;const $=r.renderedY/a.cellSize;$!==r.scroll&&(r.fresh=!0),r.scroll=$,e.uniform1f(m.uScroll,$),e.uniform1f(m.uCell,te);const[Ee,be,Pt]=nt(r.angles.tilt,r.angles.turn,a.rotation);e.uniformMatrix3fv(m.uBasis,!1,[...Ee,...be,...Pt]),e.uniform1f(m.uFocal,1/Math.tan(a.perspective*Math.PI/180/2)),e.uniform1f(m.uDepth,a.depth),e.uniform1f(m.uTime,r.time),e.uniform1f(m.uGlyphTime,r.glyphTime),e.uniform1f(m.uDensity,a.density),e.uniform1f(m.uFlicker,a.flicker*.07),e.uniform1f(m.uBrightness,a.brightness),e.uniform1f(m.uSeed,a.variation%1e3*13.37),e.uniform3fv(m.uColors,ge),e.uniform1f(m.uColorCount,r.colorCount),e.uniform4f(m.uHover,r.hover.x,r.hover.y-$,5.5,r.hover.presence),K.fill(0),r.clicks.forEach((g,R)=>{K[R*4]=g.x,K[R*4+1]=g.y,K[R*4+2]=r.clock-g.start,K[R*4+3]=1}),e.uniform4fv(m.uClicks,K),e.uniform1f(m.uIntro,r.intro);const qe=Math.ceil(a.depth*Math.tan(a.perspective*Math.PI/360)/2)+4,Ke=Math.ceil(r.width/a.cellSize)+2*qe,Ye=Math.ceil(r.height/a.cellSize)+2*qe;e.uniform2i(m.uGrid,Ke,Ye),e.bindFramebuffer(e.FRAMEBUFFER,y.scene.framebuffer),e.viewport(0,0,y.scene.width,y.scene.height),e.clear(e.COLOR_BUFFER_BIT),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),e.drawArrays(e.POINTS,0,Ke*Ye*Math.round(a.depth)),e.disable(e.BLEND);let he=y.scene;y.levels.forEach(g=>{e.useProgram(c.program),D(0,he.texture),e.uniform1i(c.uniforms.uSource,0),e.uniform2f(c.uniforms.uTexel,1/he.width,1/he.height),Y(c,g.a,g.a.width,g.a.height),e.useProgram(i.program),e.uniform1i(i.uniforms.uSource,0),e.uniform2f(i.uniforms.uSize,g.a.width,g.a.height),D(0,g.a.texture),e.uniform2f(i.uniforms.uStep,1/g.a.width,0),Y(i,g.b,g.a.width,g.a.height),D(0,g.b.texture),e.uniform2f(i.uniforms.uStep,0,1/g.a.height),Y(i,g.a,g.a.width,g.a.height),he=g.a});for(let g=y.levels.length-2;g>=0;g--){const R=y.levels[g];e.useProgram(x.program),D(0,y.levels[g+1].a.texture),D(1,R.a.texture),e.uniform1i(x.uniforms.uSource,0),e.uniform1i(x.uniforms.uBase,1),e.uniform2f(x.uniforms.uSize,R.b.width,R.b.height),Y(x,R.b,R.b.width,R.b.height);const Lt=R.a;R.a=R.b,R.b=Lt}const Ft=y.trail[r.flip],$e=y.trail[1-r.flip],W=E.uniforms;e.useProgram(E.program),D(0,y.scene.texture),D(1,y.levels[0].a.texture),D(2,Ft.texture),e.uniform1i(W.uScene,0),e.uniform1i(W.uBloom,1),e.uniform1i(W.uPrev,2),e.uniform2f(W.uRes,L,A),e.uniform1f(W.uGlow,a.glow*(a.lightMode?.25:1.8));const We=a.trails*.15;e.uniform1f(W.uBlend,r.fresh||We<=.001?1:1-Math.exp(-Math.max(o,1/240)/We)),Y(E,$e,L,A),r.flip=1-r.flip,r.fresh=!1;const J=u.uniforms;e.useProgram(u.program),D(0,$e.texture),e.uniform1i(J.uScene,0),e.uniform2f(J.uRes,L,A),e.uniform1f(J.uFade,a.fade),e.uniform1f(J.uAberration,a.aberration),e.uniform1f(J.uLightMode,a.lightMode?1:0),e.uniform1f(J.uOpacity,a.opacity),Y(u,null,L,A),e.bindVertexArray(null)},Ie=()=>{const o=F.current,s=Math.max(1,X.clientWidth),c=Math.max(1,X.clientHeight),i=Math.min(o.dpr||window.devicePixelRatio||1,2),x=Math.max(s,c)*i,E=x>Qe?i*Qe/x:i,u=Math.max(1,Math.round(s*E)),a=Math.max(1,Math.round(c*E));(T.width!==u||T.height!==a)&&(T.width=u,T.height=a),r.width=s,r.height=c,r.ratio=a/c,r.fresh=!0,ye(0)},we=()=>re.filter(o=>B[o]),De=()=>re.some(o=>{const s=B[o];return!!(s&&se&&!e.getProgramParameter(s.program,se.COMPLETION_STATUS_KHR))}),_t=()=>V?!1:we().length?!se||De()?!1:_e():!0,ue=o=>{if(I=0,!ae||!ie||document.hidden||ce)return;if(!_t()){!V&&we().length&&(I=requestAnimationFrame(ue));return}const s=F.current;if(!(s.followScroll&&r.renderedY!==window.scrollY)&&U&&o-U<32){I=requestAnimationFrame(ue);return}const i=U?Math.min(.05,(o-U)/1e3):0;U=o;const x=!s.paused&&!Z;x?(r.clock+=i,r.intro+=i,r.time+=i*s.speed,r.glyphTime+=i*s.scramble,r.clicks=r.clicks.filter(be=>r.clock-be.start<it)):r.intro<me&&(r.intro=me);const{pointer:E,hover:u,lean:a}=r,y=s.mouseInteraction&&E.inside&&!Z,L=y?(E.x/r.width*2-1)*5:0,A=y?(E.y/r.height*2-1)*3:0;i>0&&(a.vx+=(40*(L-a.x)-12*a.vx)*i,a.vy+=(40*(A-a.y)-12*a.vy)*i,a.x+=a.vx*i,a.y+=a.vy*i),Le();const m=y?ke(E.x,E.y):null;m&&(u.placed||(u.x=m.x,u.y=m.y,u.vx=0,u.vy=0,u.placed=!0),i>0&&(u.vx+=(90*(m.x-u.x)-18*u.vx)*i,u.vy+=(90*(m.y-u.y)-18*u.vy)*i,u.x+=u.vx*i,u.y+=u.vy*i));const te=m?1:0;u.presence+=(te-u.presence)*(1-Math.exp(-i/(te>u.presence?.25:.6))),!m&&u.presence<.001&&(u.placed=!1),ye(i);const $=x&&(s.speed>0||s.scramble>0||s.sway>0||r.clicks.length>0),Ee=Math.abs(te-u.presence)>.002||r.intro<me||Math.hypot(a.vx,a.vy)>.01||Math.hypot(L-a.x,A-a.y)>.01;$||Ee?I=requestAnimationFrame(ue):U=0},N=()=>{!I&&ae&&ie&&!document.hidden&&!ce&&(I=requestAnimationFrame(ue))},Ne=o=>{const s=X.getBoundingClientRect(),c=o.clientX-s.left,i=o.clientY-s.top;return{x:c,y:i,inside:c>=0&&i>=0&&c<=s.width&&i<=s.height}},Ue=o=>{if(Z||F.current.paused)return;const s=Ne(o);r.pointer.x=s.x,r.pointer.y=s.y,r.pointer.inside=s.inside,N()},Ge=o=>{const s=F.current;if(!s.mouseInteraction||!s.burstOnClick||o.button!==0||Z||s.paused||o.target instanceof Element&&o.target.closest('a, button, input, textarea, select, label, [role="button"]'))return;const c=Ne(o);if(!c.inside)return;const i=ke(c.x,c.y);if(i){for(r.clicks.push({x:i.x,y:i.y-(F.current.followScroll?window.scrollY/s.cellSize:0),start:r.clock});r.clicks.length>fe;)r.clicks.shift();N()}},Oe=()=>{r.pointer.inside=!1,N()},Be=()=>{U=0,N()},ze=o=>{o.preventDefault(),ce=!0,cancelAnimationFrame(I),I=0},He=()=>jt(o=>o+1),Xe=new ResizeObserver(Ie);Xe.observe(X);const Ve=new IntersectionObserver(o=>{ie=o.some(s=>s.isIntersecting),ie&&(U=0,N())});return Ve.observe(X),window.addEventListener("scroll",N,{passive:!0}),window.addEventListener("pointermove",Ue,{passive:!0}),window.addEventListener("pointerdown",Ge),document.documentElement.addEventListener("pointerleave",Oe),document.addEventListener("visibilitychange",Be),T.addEventListener("webglcontextlost",ze),T.addEventListener("webglcontextrestored",He),Ie(),N(),oe.current=()=>{I||ye(0),N()},()=>{if(ae=!1,cancelAnimationFrame(I),oe.current=null,Xe.disconnect(),Ve.disconnect(),window.removeEventListener("scroll",N),window.removeEventListener("pointermove",Ue),window.removeEventListener("pointerdown",Ge),document.documentElement.removeEventListener("pointerleave",Oe),document.removeEventListener("visibilitychange",Be),T.removeEventListener("webglcontextlost",ze),T.removeEventListener("webglcontextrestored",He),!e.isContextLost()){e.deleteVertexArray(Pe),Fe(),r.atlas&&e.deleteTexture(r.atlas.texture),re.forEach(c=>{const i=xe[c];i&&e.deleteProgram(i.program)});const s=()=>{const c=we();if(!(!c.length||e.isContextLost())){if(De()){requestAnimationFrame(s);return}c.forEach(i=>{const x=B[i];x&&(e.deleteShader(x.vertex),e.deleteShader(x.fragment),e.deleteProgram(x.program),delete B[i])})}};s()}const o=()=>{ne.current=0,!T.isConnected&&!e.isContextLost()&&e.getExtension("WEBGL_lose_context")?.loseContext()};T.isConnected?ne.current=requestAnimationFrame(o):o()}},[Tt]),t.jsx("div",{ref:Re,className:`neon-glyphs-container${je?` ${je}`:""}`,...St,children:t.jsx("canvas",{ref:Ce,className:"neon-glyphs-canvas","aria-hidden":"true"})})},l={pageTitle:"最后一个人类 StayHuman · 刘一飞的游戏作品",heroImage:{src:"/stayhuman/cover-landscape.png",alt:"《最后一个人类》宣传横版主视觉（Made by Team OHCE）",caption:"宣传主视觉 · Team OHCE",width:1920,height:1080},toc:[{id:"overview",num:"01",label:"项目概况"},{id:"visuals",num:"02",label:"视觉设计"},{id:"repair",num:"03",label:"界面设计"},{id:"assets",num:"04",label:"交互设计"},{id:"gallery",num:"05",label:"美术与动效"},{id:"review",num:"06",label:"项目复盘"}],intro:"《最后一个人类》是一款以反乌托邦科幻为背景的像素叙事解谜游戏。玩家扮演一名伪装成机器人的维修员，靠远程维修改造人“残码”维持生计。维修时发现的程序错误，其实是他们逐渐复苏的记忆。每完成一次维修，玩家就亲手抹去了一个人曾经作为人类生活的证据。",team:"游戏策划×1，游戏美术×2，程序开发×2，音频设计×1",roles:[["主美","负责确立游戏整体视觉风格，制定美术设计方向，协调美术资源制作，并对团队产出的素材进行视觉统一与质量把控。"],["探测玩法","负责“内心世界”中的异常探测玩法和修复台的视觉呈现。卡牌匹配规则由主策划制定。"],["界面与动效","负责电脑桌面、菜单、核心玩法界面、卡牌及相关动效反馈的设计，将游戏机制转化为具有统一视觉语言的界面体验。"],["资源交付","负责主要 UI 美术资源及动效素材的制作，对其他美术成员产出的素材进行润色与调整，并根据程序需求完成资源修改与交付。"]],goal:"玩家需要以维修员的身份接受监督与审查，通过每日的残码维修任务获得工作评分。每三天进行一次阶段性考核，若三天的平均评分未达到标准，游戏将提前结束。玩家需要在完成工作任务的同时探索角色故事，并根据游戏进程走向不同结局。",needs:[["沉浸式界面","将功能入口、角色对话及核心玩法融入虚拟电脑终端，使玩家的界面操作与游戏中的维修员身份保持一致。"],["信息层级","合理组织角色信息、系统状态、日志提示及记忆线索，在有限的界面空间内建立清晰的信息优先级。"],["交互反馈","通过视觉变化、文字提示及音频反馈，建立玩家操作与系统状态之间的对应关系，降低核心玩法的理解成本。"]],system:[["01","接听来电","在电脑桌面接通视频，了解残码的故障。"],["02","收集线索","从对话中找到和角色经历有关的记忆卡牌。"],["03","探测异常","在乱码中移动光标，根据声音和头像震动定位异常。"],["04","修复记忆","匹配记忆卡牌，清除异常，接受工作评分。"]],style:"后末日、废土科技、复古未来主义。基于游戏的电脑桌面交互形式及反乌托邦世界观，选择以早期单色CRT显示器作为主要视觉原型。相较于现代科幻界面的高精度图形与复杂色彩，单色终端具有更鲜明的年代特征与机械秩序感，能够与游戏中压抑、冷峻的机器社会形成统一的视觉表达。",refs:[["《辐射4》","参考《辐射4》中哔哔小子及终端设备的界面表现形式，将复古科技语言融入游戏的信息组织与功能界面设计。"],["电路与数字信息","提取芯片、电路板及二进制代码的视觉元素，用于记忆卡牌、数据空间及相关动效的设计。"],["CRT显示器","提取早期单色显示器的荧光色彩、扫描线、低分辨率图像及屏幕噪点，建立游戏终端的基础视觉特征。"]],language:[["色彩系统","以高饱和荧光绿色作为核心视觉色彩，搭配黑色及不同明度的绿色，模拟早期单色显示器的呈现效果。在统一色相的基础上，通过亮度与对比度变化区分背景、装饰、功能信息及交互高亮，建立界面信息层级。"],["字体","采用具有计算机终端特征的文字样式，结合像素化图形及数据排列方式，强化系统信息的技术属性与复古视觉特征。"],["图形语言","通过几何线框、电路纹样及模块化信息面板组织界面内容，使功能结构与机器系统的视觉特征保持一致。"]],desktop:[["设计需求","电脑桌面是玩家进入游戏后的主要操作入口，需要承载不同功能模块的访问、角色沟通及任务推进，同时建立玩家作为维修员操作终端设备的角色认知。"],["设计策略","采用拟物化操作系统作为界面的基础结构，将游戏功能转化为桌面应用及系统窗口。通过玩家对日常电脑操作方式的既有认知，降低功能入口的理解成本，并减少传统游戏菜单对叙事沉浸感的打断。"],["设计呈现","通过虚拟电脑桌面将游戏功能与世界观设定相结合，使玩家能够以维修员的身份完成角色沟通与任务操作，建立游戏行为与叙事身份之间的联系。"],["个人分工","负责电脑桌面背景及整体视觉方向设计，部分桌面图标由其他美术成员制作。"]],inner:"内心世界是游戏的核心玩法之一。玩家需要进入残码的记忆空间，寻找异常数据，并使用此前通过角色对话获得的记忆卡牌完成修复。设计需要同时满足探索、解谜、状态反馈与叙事表达等需求，使玩家在理解角色经历的基础上完成核心维修操作。",iteration:[["01","初始方案","最初计划为不同残码分别设计具有个人特征的专属场景，玩家进入场景后，通过与周围物件进行交互，探索角色记忆并完成解谜。这一方案能够通过场景与物件强化角色之间的差异，并利用环境叙事表现不同角色的经历。"],["02","问题发现","在初始策划阶段，对美术资源规模的预估不足。不同角色的专属场景需要大量独立的环境素材、交互物件及相关视觉资源，超出了团队在 21 天开发周期内的制作能力。与此同时，核心玩法需要保证不同角色的探索体验具有相对统一的操作逻辑，避免玩家在每次进入新的记忆场景时重新理解交互方式。因此，需要在保留探索与解谜机制的基础上，重新设计内心世界的表现形式。"],["03","设计迭代","将原本基于具象场景的探索方式调整为抽象的数据空间探索。以统一的终端界面承载不同角色的内心世界，将场景中的物件交互转化为乱码区域中的异常定位，并通过角色头像、日志报告及音频反馈辅助玩家进行探索。玩家通过 WASD 控制光标在数据区域中移动，寻找异常位置，再结合此前获得的记忆卡牌完成修复。通过统一界面框架与交互机制，不同角色仅需替换对应的头像、记忆信息及日志内容，从而减少对独立场景资源的依赖。"]],layout:"根据核心玩法中的信息获取与操作需求，将界面划分为左、中、右三个功能区域。通过将辅助信息布置于核心交互区域两侧，使玩家在探索过程中能够持续获取角色状态与日志提示，减少界面切换对操作流程的干扰。",columns:[["角色信息","负责展示当前连接对象、角色头像、连接状态及错误信号。随着玩家逐渐接近异常区域，角色头像产生变化，为异常定位提供视觉反馈。下方诊断按钮根据当前探索进度切换交互状态。"],["探测区域","以无序乱码构成可探索的数据空间，承载玩家的光标移动、异常定位及修复操作。将面积最大的中间区域作为主要交互空间，使探索目标与核心操作保持明确的视觉重心。"],["操作日志","以系统日志的形式展示检测信息、异常反馈及记忆关键词。通过文字提示辅助玩家建立异常数据与此前获得的记忆线索之间的联系，同时延续计算机终端的视觉属性。"]],outcome:"最终方案将角色连接、记忆探索及解谜反馈整合至统一的三栏终端界面。通过抽象化的数据表达与共享的界面结构，在保留角色叙事、异常探索及解谜体验的同时，降低了核心玩法对独立美术资源的依赖，使设计方案更符合实际开发条件。",cards:[["设计需求","卡牌承担连接角色叙事与核心解谜玩法的功能。玩家在与残码对话时获得具有关键意义的记忆卡牌，并在发现异常数据后，根据日志中的关键词选择对应卡牌进行修复。因此，卡牌需要具备明确的信息识别能力，使玩家能够快速理解卡牌内容，并建立其与角色记忆之间的联系。"],["设计概念","结合游戏中人类记忆被数字化存储的世界观设定，以芯片、电路板及数据存储设备作为卡牌的视觉原型。将传统卡牌转化为承载人类记忆的数据模块，使卡牌不仅具备解谜道具的功能属性，同时成为游戏叙事的视觉载体。"],["信息层级","延续传统电子游戏卡牌的图文布局，在上方设置主要图形区域，在下方设置卡牌名称区域。以统一的电路板结构建立卡牌的基础视觉识别，使其与游戏整体科技终端风格保持一致。在卡牌中心区域放置对应记忆内容的图形，通过视觉符号辅助玩家快速识别卡牌，同时在卡牌下方放置名称文本，与中心图形形成双重信息识别，降低玩家在卡牌匹配过程中的判断成本。"]],strategy:"内心世界采用单色终端视觉，无法完全依赖不同色相区分游戏状态。因此，通过角色头像变化、信息亮度、按钮状态、系统日志及音频提示等多种反馈方式，帮助玩家感知探索进度、异常位置与修复结果。在保持视觉风格一致性的同时，使每个交互阶段具有明确的反馈依据。",interaction:[["01","建立连接","玩家进入残码的内心世界，界面左侧显示当前连接对象及相关状态信息。"],["02","数据探索","玩家通过 WASD 控制光标，在核心交互区域的乱码中寻找异常数据。"],["03","接近反馈","随着光标逐渐接近异常区域（人类记忆），被连接的残码产生情绪波动，并通过左侧角色头像的视觉变化与音频反馈进行呈现，在辅助玩家判断异常位置的同时，表现角色对自身记忆的情感反应。"],["04","异常定位","玩家抵达异常区域后，原本处于不可操作状态的自动诊断程序按钮被激活，右侧日志报告提供对应的文字提示。"],["05","卡牌选择","点击诊断按钮后打开卡牌界面。玩家结合异常关键词与此前的角色对话内容，从已获得的记忆卡牌中选择正确的卡牌。"],["06","记忆修复","正确的卡牌触发消解动效，同时核心交互区域中的乱码逐渐转化为有序的二进制代码，完成当前记忆修复。"]],motion:"卡牌动效不仅需要传达修复操作的结果，还需要表现人类记忆被转化为机器数据的过程。因此，参考像素化的数据消解效果，将卡牌的消失设计为从实体结构向数字信息逐渐转化的过程，而非单纯的淡出或缩放。",dissolve:[["01","记忆卡牌","完整呈现记忆卡牌的芯片结构、电路纹样及对应记忆信息。"],["02","第一层消解","卡牌外层视觉结构由上至下逐渐分解为像素化颗粒，显露出第二层的二进制代码。"],["03","第二层消解","二进制代码进一步转化为像素化颗粒并逐渐消散，象征修复代码被注入残码的记忆系统。"],["04","记忆修复","与此同时，内心世界中的乱码转化为规则排列的二进制代码，表明异常数据已完成修复，残码原有的人类记忆被机器数据覆盖。"]],results:"Team OHCE 在 21 天内完成《最后一个人类》，入围 2025 年 TapTap 聚光灯 Game Jam。项目复盘时，TapTap 页面记录了超过 1.6 万次浏览、700 次下载，玩家评分为 9.2 分。",review:[["01","开发周期","在初始策划阶段，对美术资源规模及开发周期的预估不足，导致核心玩法需要大量独立场景资源，内心世界在制作过程中进行了较大幅度的方案调整。意识到设计方案的合理性不仅取决于视觉表现与玩法创意，也取决于其是否符合实际的团队产能与开发条件，在项目初期提前拆解功能与资源需求，评估不同方案的制作成本，并通过低成本原型验证核心体验。优先建立可复用的界面结构，在保证玩法完整性的基础上控制资源规模。"],["02","资源交付","由于策划及美术成员均缺乏游戏开发经验，制作初期未能提前明确切图尺寸、图片规格及动画切图方式，导致部分资源需要在程序反馈后进行重复调整。认识到 UI 美术资源并非仅用于视觉展示，其制作方式需要与程序使用条件保持一致，明确的资源规范能够减少重复工作与沟通成本。在设计与制作阶段提前确认资源拆分、尺寸规格、导出格式及命名方式，将资源交付要求纳入前期设计决策，而不是在美术制作完成后被动修改。"],["03","个人成长","《最后一个人类》是我的首次完整游戏开发实践。从前期策划、美术方向制定，到核心玩法迭代、界面设计、资源制作与最终游戏上线，我逐步建立了对游戏开发全流程的理解。这段经历使我认识到，游戏 UI 设计不仅需要考虑视觉表现与交互体验，还需要具备模块化思维、资源规范意识及对实际开发条件的判断能力。项目最终获得的赛事认可与玩家反馈，也进一步坚定了我继续从事游戏开发的方向，并推动我从视觉设计向兼顾交互体验与工程落地的 UI 制作方向发展。"]],titleScreen:{src:"/stayhuman/title-screen.png",alt:"《最后一个人类》绿色单色 CRT 游戏主屏",caption:"游戏主屏",width:1920,height:1080},desktopImage:{src:"/stayhuman/desktop-high-tec.png",alt:"《最后一个人类》工作桌面与 HIGH TEC 科技上层标识",caption:"电脑桌面",width:1920,height:1080},heroVisual:{src:"/stayhuman/repair-logs.png",alt:"内心世界修复台完整效果图（左状态、中乱码探测区、右实时日志）",caption:"内心世界修复台",width:1920,height:1080},pair:[{src:"/stayhuman/repair-import.png",alt:"残码记忆导入过渡界面",caption:"残码记忆导入",width:1920,height:1080},{src:"/stayhuman/guide-01.png",alt:"内心世界探测操作引导界面",caption:"探测操作引导",width:1920,height:1080}],motionDemo:{src:"/stayhuman/repair-gameplay.mp4",poster:"/stayhuman/repair-gameplay.jpg",caption:"修复台｜异常探测、选卡与记忆修复实机录屏",width:1600,height:826},motions:[{src:"/stayhuman/boot-small-screen.gif",alt:"游戏启动小屏幕开机动画",caption:"开机动画 · 个人制作",width:472,height:344},{src:"/stayhuman/black-market-open.gif",alt:"黑市交易完成后播放的像素动画",caption:"黑市交易动画 · 个人制作",width:480,height:270},{src:"/stayhuman/day-night-preview.gif",alt:"日夜切换关机过渡动画",caption:"日夜切换动画 · 个人制作",width:640,height:360},{src:"/stayhuman/card-disappear-01.gif",alt:"卡牌矩阵消散动画方案一",caption:"卡牌消解动效 · 个人绘制",width:1920,height:1080}],portraits:[{src:"/stayhuman/portrait-kongbu.png",alt:"残码角色 konbu 像素大头像",caption:"konbu 头像 · 个人绘制",width:384,height:384,square:!0},{src:"/stayhuman/portrait-eyeless.png",alt:"残码角色无眼人像素大头像",caption:"无眼人头像 · 个人绘制",width:384,height:384,square:!0}],gameOver:{src:"/stayhuman/game-over.png",alt:"三日审查失败 Game Over 界面",caption:"审查失败界面 · 个人制作",width:1920,height:1080}},st="/#project-stayhuman",sr=[["#overview","概况"],["#visuals","视觉"],["#repair","界面"],["#assets","交互"],["#gallery","美术"],["#review","复盘"]],ir=["#00ff00"];function ar({setPreview:n}){return t.jsxs("div",{className:"cs-grid-2 stay-portraits",children:[t.jsx(P,{onPreview:n,...l.portraits[0]}),t.jsx(P,{onPreview:n,...l.portraits[1]})]})}function Q({index:n,children:w}){const{id:v,num:h,label:d}=l.toc[n];return t.jsxs("section",{id:v,className:"cs-section",children:[t.jsx(Bt,{num:h,title:d}),w]})}function mr(){const n=k.useRef(null),w=zt(),[v]=Ht(),[h,d]=kt.useState(null),C=It(n),S=w||!v,j=k.useMemo(()=>l.toc.map(p=>p.id),[]),M=Dt(j);return Xt(S,!!h,0),Nt(n,S,!0),k.useEffect(()=>{document.title=l.pageTitle;const p=location.hash.slice(1),f=document.getElementById({team:"team-info",brief:"brief-info",results:"results-info"}[p]||p);if(!f)return;const O=requestAnimationFrame(()=>f.scrollIntoView({behavior:"instant"}));return()=>cancelAnimationFrame(O)},[]),t.jsxs(Ut,{scopeRef:n,projectId:"stayhuman",className:S?"motion-off":"",navLinks:sr,navLabel:"最后一个人类案例导航",homeHref:st,ambient:t.jsx("div",{className:"cs-ambient cs-ambient-stayhuman","aria-hidden":"true",children:t.jsx(nr,{colors:ir,followScroll:!0,cellSize:32,depth:12,tilt:0,turn:0,perspective:100,sway:.5,density:.05,speed:1,trails:1,glow:.5,scramble:0,fade:0,aberration:0,mouseInteraction:!0,burstOnClick:!1,flicker:.4,brightness:.5,variation:20,opacity:.5,dpr:.75,paused:S||!!h||C})}),overlay:h&&t.jsx(Ot,{image:h,onClose:()=>d(null)}),tocItems:l.toc,activeSection:M,hero:t.jsx(Vt,{id:"stayhuman",children:t.jsx(P,{onPreview:d,...l.heroImage,eager:!0})}),children:[t.jsx(Q,{index:0,children:t.jsxs(G,{summary:t.jsxs(t.Fragment,{children:[t.jsx("p",{children:"人类记忆在改造人身上复苏，被机器政府判定为程序错误。玩家扮演一名伪装成机器人的维修工，为了通过每三天一次的审查，亲手抹去这些记忆。"}),t.jsx("p",{children:"我负责美术方向、修复台的探测玩法和部分界面、头像与动效。卡牌匹配规则由主策制定，程序负责引擎实现。"})]}),children:[t.jsx("p",{children:l.intro}),t.jsx("h3",{children:"玩法介绍"}),t.jsx(de,{steps:l.system}),t.jsx("p",{children:l.goal}),t.jsxs("div",{className:"cs-subhead",children:[t.jsx("h3",{id:"team-info",children:"团队构成"}),t.jsx("p",{children:l.team})]}),t.jsx("h3",{children:"个人职责"}),t.jsx(z,{rows:l.roles}),t.jsx("p",{children:"Unity 程序实装由团队程序成员完成。"})]})}),t.jsxs(Q,{index:1,children:[t.jsxs(G,{summary:t.jsx(t.Fragment,{children:t.jsx("p",{children:"我参考了《辐射 4》的终端机，用单色显示、扫描线和密集的字符表现机器政府的控制。左侧保留视频头像，让玩家始终能看见自己正在修理的人。"})}),children:[t.jsxs("div",{className:"cs-subhead",children:[t.jsx("h3",{children:"风格选择"}),t.jsx("p",{children:l.style})]}),t.jsx("h3",{children:"视觉参考"}),t.jsx(z,{rows:l.refs})]}),t.jsx("h3",{children:"色彩系统"}),t.jsx("div",{className:"stay-tones","aria-label":"从黑色到荧光绿的七级明度",role:"img",children:["#000000","#001600","#003400","#006600","#009900","#00cc00","#00ff00"].map(p=>t.jsx("span",{style:{backgroundColor:p}},p))}),t.jsxs(G,{summary:t.jsx("p",{children:"从背景到操作高亮，我用绿色的明暗变化区分信息层级。"}),children:[t.jsx("p",{children:l.language[0][1]}),t.jsx("h3",{children:"字体与图形"}),t.jsx(z,{rows:l.language.slice(1)})]}),t.jsxs("div",{className:"cs-subhead",children:[t.jsx("h3",{children:"HIGH TEC 标识"}),t.jsx("p",{children:"游戏中的机器政府叫“科技上层”。我把 HIGH TEC 的无衬线字形向右倾斜，表现速度感。环绕星球的圆环，代表科技上层对整个星球的控制。"})]}),t.jsx(P,{onPreview:d,...l.desktopImage,caption:"科技上层标识在电脑桌面中的应用"})]}),t.jsx(Q,{index:2,children:t.jsxs(G,{summary:t.jsxs(t.Fragment,{children:[t.jsx("p",{children:"修复台中央的乱码代表残码仅存的人性。玩家完成修复后，杂乱的字符变成整齐的 0 和 1。机器恢复了正常，人的记忆也随之消失。"}),t.jsx(P,{onPreview:d,...l.heroVisual})]}),children:[t.jsx("h3",{id:"brief-info",children:"界面需求"}),t.jsx(z,{rows:l.needs}),t.jsx("h3",{children:"电脑桌面"}),t.jsx(z,{rows:l.desktop}),t.jsxs("div",{className:"cs-subhead",children:[t.jsx("h3",{children:"内心世界"}),t.jsx("p",{children:l.inner})]}),t.jsx(de,{steps:l.iteration,vertical:!0}),t.jsxs("div",{className:"cs-subhead",children:[t.jsx("h3",{children:"界面布局"}),t.jsx("p",{children:l.layout})]}),t.jsx(P,{onPreview:d,...l.heroVisual}),t.jsx(z,{rows:l.columns}),t.jsxs("div",{className:"cs-subhead",children:[t.jsx("h3",{children:"设计成果"}),t.jsx("p",{children:l.outcome})]}),t.jsx("h3",{children:"记忆卡牌"}),t.jsx(z,{rows:l.cards})]})}),t.jsx(Q,{index:3,children:t.jsxs(G,{summary:t.jsxs(t.Fragment,{children:[t.jsx("p",{children:"错误藏在外观相同的乱码里。玩家移动光标，听声音、看头像震动，一点点摸索出错误所在。"}),t.jsx(Je,{id:"repair-video",...l.motionDemo})]}),children:[t.jsxs("div",{className:"cs-subhead",children:[t.jsx("h3",{children:"交互反馈"}),t.jsx("p",{children:l.strategy})]}),t.jsx("h3",{children:"探测引导"}),t.jsx("div",{className:"cs-grid-2",children:l.pair.map(p=>t.jsx(P,{onPreview:d,...p},p.src))}),t.jsx("h3",{children:"交互流程"}),t.jsx(Je,{id:"repair-video",...l.motionDemo}),t.jsx(de,{steps:l.interaction,vertical:!0}),t.jsxs("div",{className:"cs-subhead",children:[t.jsx("h3",{children:"动效概念"}),t.jsx("p",{children:l.motion})]}),t.jsxs("div",{className:"stay-dissolve",children:[t.jsxs("div",{children:[t.jsx("h3",{children:"动效流程"}),t.jsx(de,{steps:l.dissolve,vertical:!0})]}),t.jsx(P,{onPreview:d,...l.motions[3]})]})]})}),t.jsxs(Q,{index:4,children:[t.jsx("h3",{children:"游戏界面"}),t.jsxs("div",{className:"cs-grid-2",children:[t.jsx(P,{onPreview:d,...l.titleScreen}),t.jsx(P,{onPreview:d,...l.gameOver,caption:"三日审查未通过"})]}),t.jsxs(G,{summary:null,children:[t.jsx("h3",{children:"系统动效"}),t.jsxs("div",{className:"cs-grid-3 stay-start",children:[t.jsx(P,{onPreview:d,...l.motions[0],caption:"开机动画"}),t.jsx(P,{onPreview:d,...l.motions[1],caption:"黑市 · 购买完成后播放"}),t.jsx(P,{onPreview:d,...l.motions[2],caption:"一天结束 · 关机转场"})]})]}),t.jsx("h3",{children:"角色头像"}),t.jsx(ar,{setPreview:d}),t.jsx("p",{children:"我绘制了 konbu 和无眼人的大头像，以及角色小头像和待机动画。其余角色的大头像由团队其他美术成员绘制。"})]}),t.jsxs(Q,{index:5,children:[t.jsx("h3",{id:"results-info",children:"项目成果"}),t.jsx(G,{summary:t.jsx(t.Fragment,{children:t.jsx("p",{children:"《最后一个人类》入围了 2025 年 TapTap 聚光灯 Game Jam。"})}),children:t.jsx("p",{children:l.results})}),t.jsx("a",{className:"cs-btn stay-game",href:"https://www.taptap.cn/app/780478?os=pc",target:"_blank",rel:"noreferrer",children:"在 TapTap 查看游戏 ↗"}),t.jsx(G,{summary:t.jsx(t.Fragment,{children:t.jsx("p",{children:"下次我会先用一个角色跑通完整的维修流程，列出哪些界面可以复用，再估算每新增一名角色要画多少素材。"})}),children:l.review.map(([p,f,O])=>t.jsxs("div",{className:"cs-subhead",children:[t.jsx("h3",{children:f}),t.jsx("p",{children:O})]},p))})]}),t.jsx(Gt,{title:"下一篇",subtitle:"继续查看 03《封神开天》商业 SLG 实习案例，或返回主页。",secondaryAction:{label:"返回主页",href:st},primaryAction:{label:"下一篇：封神开天实习 →",href:"/?project=internship"}})]})}export{mr as default};
