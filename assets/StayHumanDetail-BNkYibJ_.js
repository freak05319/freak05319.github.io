import{r as k,j as e}from"./vendor-react-wnQbL4Mc.js";import{P as kt}from"./ProjectCover-CzwxvqRm.js";import{u as Dt,a as It,C as Nt,R as N,b as z,F as he,M as F,V as Je,E as Ut,S as Bt}from"./useDetailMotion-C_Zwef3N.js";import{u as Gt,a as Ot,b as zt}from"./usePortfolioMotion-C8sQrsRh.js";import"./vendor-motion-DCOL9Y0z.js";const Se=8,me=4,Qe=1120,Xt=3,de=2.4,it=1.6,X=64,Ht=16,Ze=["#a6f3fa","#ea6fe0","#6fd6f7","#d351b6","#5aaef0"],et="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+=<>?!",tt='"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',Vt=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,qt=`#version 300 es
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
uniform vec4 uClicks[${me}];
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
  for (int c = 0; c < ${me}; c++) {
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
}`,Kt=`#version 300 es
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
}`,Yt=`#version 300 es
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
}`,$t=`#version 300 es
precision highp float;
uniform sampler2D uSource;
uniform sampler2D uBase;
uniform vec2 uSize;
out vec4 outColor;
void main() {
  vec2 uv = gl_FragCoord.xy / uSize;
  outColor = vec4(texture(uBase, uv).rgb + texture(uSource, uv).rgb * 0.8, 1.0);
}`,Wt=`#version 300 es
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
}`,Jt=`#version 300 es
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
}`,Qt=["uAtlas","uRes","uAtlasGrid","uCount","uCell","uScroll","uGrid","uBasis","uFocal","uDepth","uTime","uGlyphTime","uDensity","uFlicker","uBrightness","uSeed","uColors","uColorCount","uHover","uClicks","uIntro"],je={scene:{source:at,uniforms:Qt},down:{source:Kt,uniforms:["uSource","uTexel"]},blur:{source:Yt,uniforms:["uSource","uStep","uSize"]},up:{source:$t,uniforms:["uSource","uBase","uSize"]},accum:{source:Wt,uniforms:["uScene","uBloom","uPrev","uRes","uGlow","uBlend"]},composite:{source:Jt,uniforms:["uScene","uRes","uFade","uAberration","uLightMode","uOpacity"]}},te=Object.keys(je),A=(n,b,f)=>Math.min(f,Math.max(b,n)),w=(n,b)=>{const f=Number(n);return Number.isFinite(f)?f:b},rt=(n,b,f)=>{const h=n.createShader(b);return h?(n.shaderSource(h,f),n.compileShader(h),h):null},Zt=(n,b)=>{const f=rt(n,n.VERTEX_SHADER,b===at?qt:Vt),h=rt(n,n.FRAGMENT_SHADER,b),p=f&&h?n.createProgram():null;return!f||!h||!p?(f&&n.deleteShader(f),h&&n.deleteShader(h),null):(n.attachShader(p,f),n.attachShader(p,h),n.linkProgram(p),{program:p,vertex:f,fragment:h})},er=(n,b,f)=>{const{program:h,vertex:p,fragment:R}=b,v=n.getProgramParameter(h,n.LINK_STATUS);if(!v&&!n.isContextLost()){const C=[p,R].filter(_=>!n.getShaderParameter(_,n.COMPILE_STATUS));C.length?C.forEach(_=>console.error(n.getShaderInfoLog(_))):console.error(n.getProgramInfoLog(h))}if(n.deleteShader(p),n.deleteShader(R),!v)return n.deleteProgram(h),null;const S={};for(const C of f)S[C]=n.getUniformLocation(h,C);return{program:h,uniforms:S}},ot=(n,b,f)=>{const h=[...new Set([...b].filter(_=>_.trim()))];h.length||h.push("#");const p=Math.min(Ht,h.length),R=Math.ceil(h.length/p),v=document.createElement("canvas");v.width=X*p,v.height=X*R;const S=v.getContext("2d");S&&(S.font=`500 ${Math.round(X*.74)}px ${f}`,S.textAlign="center",S.textBaseline="middle",S.fillStyle="#fff",h.forEach((_,g)=>{const fe=g%p,pe=Math.floor(g/p);S.fillText(_,fe*X+X/2,pe*X+X/2+2)}));const C=n.createTexture();return n.bindTexture(n.TEXTURE_2D,C),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.texImage2D(n.TEXTURE_2D,0,n.RGBA8,n.RGBA,n.UNSIGNED_BYTE,v),n.generateMipmap(n.TEXTURE_2D),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),{texture:C,count:h.length,grid:[p,R]}},nt=(n,b,f)=>{const h=n*Math.PI/180,p=b*Math.PI/180,R=f*Math.PI/180,v=g=>[g[0]*Math.cos(R)-g[1]*Math.sin(R),g[0]*Math.sin(R)+g[1]*Math.cos(R),g[2]],S=g=>[g[0],g[1]*Math.cos(h)+g[2]*Math.sin(h),-g[1]*Math.sin(h)+g[2]*Math.cos(h)],C=g=>[g[0]*Math.cos(p)+g[2]*Math.sin(p),g[1],-g[0]*Math.sin(p)+g[2]*Math.cos(p)],_=g=>C(S(v(g)));return[_([1,0,0]),_([0,1,0]),_([0,0,1])]},tr=({colors:n=Ze,characters:b=et,fontFamily:f=tt,cellSize:h=16,depth:p=12,tilt:R=25,turn:v=0,rotation:S=0,perspective:C=60,sway:_=.5,speed:g=.15,density:fe=.1,trails:pe=.25,glow:ct=.75,flicker:lt=.5,scramble:ut=.5,brightness:ht=1,fade:dt=.75,aberration:mt=.5,variation:ft=0,opacity:pt=1,intro:xt=!0,mouseInteraction:vt=!0,burstOnClick:gt=!0,lightMode:yt=!1,followScroll:bt=!1,paused:Et=!1,dpr:wt,className:Te="",...St})=>{const Re=k.useRef(null),Ce=k.useRef(null),re=k.useRef(null),oe=k.useRef(0),[jt,Tt]=k.useState(0),Me={colors:(Array.isArray(n)&&n.length?n:Ze).slice(0,Se).map(String),characters:String(b||et),fontFamily:f||tt,cellSize:A(w(h,16),6,80),depth:A(Math.round(w(p,12)),1,32),tilt:A(w(R,25),-80,80),turn:A(w(v,0),-80,80),rotation:w(S,0),perspective:A(w(C,60),10,120),sway:A(w(_,.5),0,2),speed:Math.max(0,w(g,.15)),density:A(w(fe,.1),0,1),trails:A(w(pe,.25),0,1),glow:A(w(ct,.75),0,3),flicker:A(w(lt,.5),0,1),scramble:A(w(ut,.5),0,4),brightness:Math.max(0,w(ht,1)),fade:A(w(dt,.75),0,1),aberration:A(w(mt,.5),0,2),variation:w(ft,0),opacity:A(w(pt,1),0,1),intro:xt,mouseInteraction:vt,burstOnClick:gt,lightMode:yt,followScroll:bt,paused:Et,dpr:wt},L=k.useRef(Me);return L.current=Me,k.useEffect(()=>{re.current?.()}),k.useEffect(()=>{const H=Re.current,j=Ce.current;if(!H||!j)return;cancelAnimationFrame(oe.current),oe.current=0;const t=j.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"default"});if(!t)return;const ne=t.getExtension("KHR_parallel_shader_compile"),Ae=!!t.getExtension("EXT_color_buffer_float"),O={},xe={};let V=!1;for(const o of te){const s=Zt(t,je[o].source);s?O[o]=s:V=!0}const _e=()=>{for(const o of te){const s=O[o];if(!s)continue;delete O[o];const c=er(t,s,je[o].uniforms);c?xe[o]=c:V=!0}return!V};ne||_e();const Fe=t.createVertexArray(),ve=document.createElement("canvas");ve.width=1,ve.height=1;const q=ve.getContext("2d",{willReadFrequently:!0}),Q=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,ge=new Float32Array(Se*3),K=new Float32Array(me*4),r={time:0,glyphTime:0,clock:0,intro:L.current.intro&&!Q&&!L.current.paused?0:de,width:1,height:1,ratio:1,paletteKey:"",colorCount:1,atlas:null,atlasKey:"",targets:null,flip:0,fresh:!0,pointer:{x:0,y:0,inside:!1},hover:{x:0,y:0,vx:0,vy:0,presence:0,placed:!1},lean:{x:0,y:0,vx:0,vy:0},angles:{tilt:0,turn:0},clicks:[]};let D=0,G=0,se=!0,ie=!0,ae=!1;const Rt=o=>{if(!q||!o)return[1,1,1];const s=/^[0-9a-f]{3,8}$/i.test(o)?`#${o}`:o;q.clearRect(0,0,1,1),q.fillStyle="#000000",q.fillStyle=s,q.fillRect(0,0,1,1);const[c,i,m]=q.getImageData(0,0,1,1).data;return[c/255,i/255,m/255]},Ct=o=>{const s=o.colors.join("|");s!==r.paletteKey&&(r.paletteKey=s,ge.fill(0),o.colors.forEach((c,i)=>ge.set(Rt(c),i*3)),r.colorCount=o.colors.length)},Mt=o=>{const s=`${o.fontFamily}|${o.characters}`;s===r.atlasKey&&r.atlas||(r.atlasKey=s,r.atlas&&t.deleteTexture(r.atlas.texture),r.atlas=ot(t,o.characters,o.fontFamily),document.fonts?.load?.(`500 64px ${o.fontFamily}`,o.characters).then(()=>{!ie||r.atlasKey!==s||t.isContextLost()||(r.atlas&&t.deleteTexture(r.atlas.texture),r.atlas=ot(t,o.characters,o.fontFamily),re.current?.())},()=>{}))},Z=(o,s)=>{const c=t.createTexture();t.bindTexture(t.TEXTURE_2D,c),t.texImage2D(t.TEXTURE_2D,0,Ae?t.RGBA16F:t.RGBA8,o,s,0,t.RGBA,Ae?t.HALF_FLOAT:t.UNSIGNED_BYTE,null),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);const i=t.createFramebuffer();return t.bindFramebuffer(t.FRAMEBUFFER,i),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,c,0),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),{texture:c,framebuffer:i,width:o,height:s}},ce=o=>{t.deleteTexture(o.texture),t.deleteFramebuffer(o.framebuffer)},Le=()=>{r.targets&&(ce(r.targets.scene),r.targets.trail.forEach(ce),r.targets.levels.forEach(o=>{ce(o.a),ce(o.b)}),r.targets=null)},At=()=>{const o=j.width,s=j.height;if(r.targets&&r.targets.width===o&&r.targets.height===s)return;Le();const c=Math.min(1,1.5/Math.max(r.ratio,1)),i=Math.max(1,Math.round(o*c)),m=Math.max(1,Math.round(s*c)),E=[];let u=i,a=m;for(let y=0;y<Xt;y++)u=Math.max(1,Math.round(u/2)),a=Math.max(1,Math.round(a/2)),E.push({a:Z(u,a),b:Z(u,a)});r.targets={width:o,height:s,scene:Z(i,m),trail:[Z(o,s),Z(o,s)],levels:E},r.flip=0,r.fresh=!0},Pe=()=>{const o=L.current,s=r.clock;r.angles.tilt=o.tilt+o.sway*4*Math.sin(s*.17+1.1)+r.lean.y,r.angles.turn=o.turn+o.sway*9*Math.sin(s*.11)+r.lean.x},ke=(o,s)=>{const c=L.current,i=1/Math.tan(c.perspective*Math.PI/180/2),[m,E,u]=nt(r.angles.tilt,r.angles.turn,c.rotation),a=[(o-r.width/2)/r.height,(r.height/2-s)/r.height,-i],y=a[0]*u[0]+a[1]*u[1]+a[2]*u[2];if(y>-1e-5)return null;const P=-i*u[2]/y,M=[a[0]*P,a[1]*P,a[2]*P+i],d=c.cellSize/r.height;return{x:(M[0]*m[0]+M[1]*m[1]+M[2]*m[2])/d,y:(M[0]*E[0]+M[1]*E[1]+M[2]*E[2])/d}},Y=(o,s,c,i)=>{t.bindFramebuffer(t.FRAMEBUFFER,s?s.framebuffer:null),t.viewport(0,0,c,i),t.useProgram(o.program),t.drawArrays(t.TRIANGLES,0,3)},I=(o,s)=>{t.activeTexture(t.TEXTURE0+o),t.bindTexture(t.TEXTURE_2D,s)},ye=o=>{const{scene:s,down:c,blur:i,up:m,accum:E,composite:u}=xe;if(!s||!c||!i||!m||!E||!u||V||ae)return;const a=L.current;if(Ct(a),Mt(a),At(),!r.atlas||!r.targets)return;const y=r.targets,P=j.width,M=j.height;t.disable(t.BLEND),t.bindVertexArray(Fe),Pe();const d=s.uniforms;t.useProgram(s.program),I(0,r.atlas.texture),t.uniform1i(d.uAtlas,0),t.uniform2f(d.uRes,y.scene.width,y.scene.height),t.uniform2f(d.uAtlasGrid,r.atlas.grid[0],r.atlas.grid[1]),t.uniform1f(d.uCount,r.atlas.count);const ee=a.cellSize/r.height;r.renderedY=a.followScroll?window.scrollY:0;const $=r.renderedY/a.cellSize;$!==r.scroll&&(r.fresh=!0),r.scroll=$,t.uniform1f(d.uScroll,$),t.uniform1f(d.uCell,ee);const[Ee,we,Ft]=nt(r.angles.tilt,r.angles.turn,a.rotation);t.uniformMatrix3fv(d.uBasis,!1,[...Ee,...we,...Ft]),t.uniform1f(d.uFocal,1/Math.tan(a.perspective*Math.PI/180/2)),t.uniform1f(d.uDepth,a.depth),t.uniform1f(d.uTime,r.time),t.uniform1f(d.uGlyphTime,r.glyphTime),t.uniform1f(d.uDensity,a.density),t.uniform1f(d.uFlicker,a.flicker*.07),t.uniform1f(d.uBrightness,a.brightness),t.uniform1f(d.uSeed,a.variation%1e3*13.37),t.uniform3fv(d.uColors,ge),t.uniform1f(d.uColorCount,r.colorCount),t.uniform4f(d.uHover,r.hover.x,r.hover.y-$,5.5,r.hover.presence),K.fill(0),r.clicks.forEach((x,T)=>{K[T*4]=x.x,K[T*4+1]=x.y,K[T*4+2]=r.clock-x.start,K[T*4+3]=1}),t.uniform4fv(d.uClicks,K),t.uniform1f(d.uIntro,r.intro);const qe=Math.ceil(a.depth*Math.tan(a.perspective*Math.PI/360)/2)+4,Ke=Math.ceil(r.width/a.cellSize)+2*qe,Ye=Math.ceil(r.height/a.cellSize)+2*qe;t.uniform2i(d.uGrid,Ke,Ye),t.bindFramebuffer(t.FRAMEBUFFER,y.scene.framebuffer),t.viewport(0,0,y.scene.width,y.scene.height),t.clear(t.COLOR_BUFFER_BIT),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.drawArrays(t.POINTS,0,Ke*Ye*Math.round(a.depth)),t.disable(t.BLEND);let ue=y.scene;y.levels.forEach(x=>{t.useProgram(c.program),I(0,ue.texture),t.uniform1i(c.uniforms.uSource,0),t.uniform2f(c.uniforms.uTexel,1/ue.width,1/ue.height),Y(c,x.a,x.a.width,x.a.height),t.useProgram(i.program),t.uniform1i(i.uniforms.uSource,0),t.uniform2f(i.uniforms.uSize,x.a.width,x.a.height),I(0,x.a.texture),t.uniform2f(i.uniforms.uStep,1/x.a.width,0),Y(i,x.b,x.a.width,x.a.height),I(0,x.b.texture),t.uniform2f(i.uniforms.uStep,0,1/x.a.height),Y(i,x.a,x.a.width,x.a.height),ue=x.a});for(let x=y.levels.length-2;x>=0;x--){const T=y.levels[x];t.useProgram(m.program),I(0,y.levels[x+1].a.texture),I(1,T.a.texture),t.uniform1i(m.uniforms.uSource,0),t.uniform1i(m.uniforms.uBase,1),t.uniform2f(m.uniforms.uSize,T.b.width,T.b.height),Y(m,T.b,T.b.width,T.b.height);const Pt=T.a;T.a=T.b,T.b=Pt}const Lt=y.trail[r.flip],$e=y.trail[1-r.flip],W=E.uniforms;t.useProgram(E.program),I(0,y.scene.texture),I(1,y.levels[0].a.texture),I(2,Lt.texture),t.uniform1i(W.uScene,0),t.uniform1i(W.uBloom,1),t.uniform1i(W.uPrev,2),t.uniform2f(W.uRes,P,M),t.uniform1f(W.uGlow,a.glow*(a.lightMode?.25:1.8));const We=a.trails*.15;t.uniform1f(W.uBlend,r.fresh||We<=.001?1:1-Math.exp(-Math.max(o,1/240)/We)),Y(E,$e,P,M),r.flip=1-r.flip,r.fresh=!1;const J=u.uniforms;t.useProgram(u.program),I(0,$e.texture),t.uniform1i(J.uScene,0),t.uniform2f(J.uRes,P,M),t.uniform1f(J.uFade,a.fade),t.uniform1f(J.uAberration,a.aberration),t.uniform1f(J.uLightMode,a.lightMode?1:0),t.uniform1f(J.uOpacity,a.opacity),Y(u,null,P,M),t.bindVertexArray(null)},De=()=>{const o=L.current,s=Math.max(1,H.clientWidth),c=Math.max(1,H.clientHeight),i=Math.min(o.dpr||window.devicePixelRatio||1,2),m=Math.max(s,c)*i,E=m>Qe?i*Qe/m:i,u=Math.max(1,Math.round(s*E)),a=Math.max(1,Math.round(c*E));(j.width!==u||j.height!==a)&&(j.width=u,j.height=a),r.width=s,r.height=c,r.ratio=a/c,r.fresh=!0,ye(0)},be=()=>te.filter(o=>O[o]),Ie=()=>te.some(o=>{const s=O[o];return!!(s&&ne&&!t.getProgramParameter(s.program,ne.COMPLETION_STATUS_KHR))}),_t=()=>V?!1:be().length?!ne||Ie()?!1:_e():!0,le=o=>{if(D=0,!ie||!se||document.hidden||ae)return;if(!_t()){!V&&be().length&&(D=requestAnimationFrame(le));return}const s=L.current;if(!(s.followScroll&&r.renderedY!==window.scrollY)&&G&&o-G<32){D=requestAnimationFrame(le);return}const i=G?Math.min(.05,(o-G)/1e3):0;G=o;const m=!s.paused&&!Q;m?(r.clock+=i,r.intro+=i,r.time+=i*s.speed,r.glyphTime+=i*s.scramble,r.clicks=r.clicks.filter(we=>r.clock-we.start<it)):r.intro<de&&(r.intro=de);const{pointer:E,hover:u,lean:a}=r,y=s.mouseInteraction&&E.inside&&!Q,P=y?(E.x/r.width*2-1)*5:0,M=y?(E.y/r.height*2-1)*3:0;i>0&&(a.vx+=(40*(P-a.x)-12*a.vx)*i,a.vy+=(40*(M-a.y)-12*a.vy)*i,a.x+=a.vx*i,a.y+=a.vy*i),Pe();const d=y?ke(E.x,E.y):null;d&&(u.placed||(u.x=d.x,u.y=d.y,u.vx=0,u.vy=0,u.placed=!0),i>0&&(u.vx+=(90*(d.x-u.x)-18*u.vx)*i,u.vy+=(90*(d.y-u.y)-18*u.vy)*i,u.x+=u.vx*i,u.y+=u.vy*i));const ee=d?1:0;u.presence+=(ee-u.presence)*(1-Math.exp(-i/(ee>u.presence?.25:.6))),!d&&u.presence<.001&&(u.placed=!1),ye(i);const $=m&&(s.speed>0||s.scramble>0||s.sway>0||r.clicks.length>0),Ee=Math.abs(ee-u.presence)>.002||r.intro<de||Math.hypot(a.vx,a.vy)>.01||Math.hypot(P-a.x,M-a.y)>.01;$||Ee?D=requestAnimationFrame(le):G=0},U=()=>{!D&&ie&&se&&!document.hidden&&!ae&&(D=requestAnimationFrame(le))},Ne=o=>{const s=H.getBoundingClientRect(),c=o.clientX-s.left,i=o.clientY-s.top;return{x:c,y:i,inside:c>=0&&i>=0&&c<=s.width&&i<=s.height}},Ue=o=>{if(Q||L.current.paused)return;const s=Ne(o);r.pointer.x=s.x,r.pointer.y=s.y,r.pointer.inside=s.inside,U()},Be=o=>{const s=L.current;if(!s.mouseInteraction||!s.burstOnClick||o.button!==0||Q||s.paused||o.target instanceof Element&&o.target.closest('a, button, input, textarea, select, label, [role="button"]'))return;const c=Ne(o);if(!c.inside)return;const i=ke(c.x,c.y);if(i){for(r.clicks.push({x:i.x,y:i.y-(L.current.followScroll?window.scrollY/s.cellSize:0),start:r.clock});r.clicks.length>me;)r.clicks.shift();U()}},Ge=()=>{r.pointer.inside=!1,U()},Oe=()=>{G=0,U()},ze=o=>{o.preventDefault(),ae=!0,cancelAnimationFrame(D),D=0},Xe=()=>Tt(o=>o+1),He=new ResizeObserver(De);He.observe(H);const Ve=new IntersectionObserver(o=>{se=o.some(s=>s.isIntersecting),se&&(G=0,U())});return Ve.observe(H),window.addEventListener("scroll",U,{passive:!0}),window.addEventListener("pointermove",Ue,{passive:!0}),window.addEventListener("pointerdown",Be),document.documentElement.addEventListener("pointerleave",Ge),document.addEventListener("visibilitychange",Oe),j.addEventListener("webglcontextlost",ze),j.addEventListener("webglcontextrestored",Xe),De(),U(),re.current=()=>{D||ye(0),U()},()=>{if(ie=!1,cancelAnimationFrame(D),re.current=null,He.disconnect(),Ve.disconnect(),window.removeEventListener("scroll",U),window.removeEventListener("pointermove",Ue),window.removeEventListener("pointerdown",Be),document.documentElement.removeEventListener("pointerleave",Ge),document.removeEventListener("visibilitychange",Oe),j.removeEventListener("webglcontextlost",ze),j.removeEventListener("webglcontextrestored",Xe),!t.isContextLost()){t.deleteVertexArray(Fe),Le(),r.atlas&&t.deleteTexture(r.atlas.texture),te.forEach(c=>{const i=xe[c];i&&t.deleteProgram(i.program)});const s=()=>{const c=be();if(!(!c.length||t.isContextLost())){if(Ie()){requestAnimationFrame(s);return}c.forEach(i=>{const m=O[i];m&&(t.deleteShader(m.vertex),t.deleteShader(m.fragment),t.deleteProgram(m.program),delete O[i])})}};s()}const o=()=>{oe.current=0,!j.isConnected&&!t.isContextLost()&&t.getExtension("WEBGL_lose_context")?.loseContext()};j.isConnected?oe.current=requestAnimationFrame(o):o()}},[jt]),e.jsx("div",{ref:Re,className:`neon-glyphs-container${Te?` ${Te}`:""}`,...St,children:e.jsx("canvas",{ref:Ce,className:"neon-glyphs-canvas","aria-hidden":"true"})})},l={pageTitle:"最后一个人类 StayHuman · 刘一飞的游戏作品",heroImage:{src:"/stayhuman/cover-landscape.png",alt:"《最后一个人类》宣传横版主视觉（Made by Team OHCE）",caption:"宣传主视觉 · Team OHCE",width:1920,height:1080},toc:[{id:"overview",num:"01",label:"项目介绍"},{id:"team",num:"02",label:"团队构成与个人职责"},{id:"brief",num:"03",label:"需求分析与设计挑战"},{id:"visuals",num:"04",label:"视觉设计策略"},{id:"repair",num:"05",label:"界面设计与迭代"},{id:"assets",num:"06",label:"交互与动效设计"},{id:"gallery",num:"07",label:"其他美术作品"},{id:"results",num:"08",label:"项目成果"},{id:"review",num:"09",label:"复盘"}],intro:"《最后一个人类》是一款以反乌托邦科幻题材为背景，融合角色叙事与轻度解谜的像素风角色扮演游戏。玩家扮演机器社会中一名伪装成机器人的维修员，通过远程对话、记忆收集与数据修复，逐步了解不同人机结合体被改造前的人类经历，并探索人类与机器之间的关系。游戏以虚拟电脑桌面作为主要交互载体，将角色对话、记忆探索及解谜机制融入统一的终端系统，使游戏界面同时承担功能交互、世界观构建与叙事表达的作用。",team:"游戏策划×1，游戏美术×2，程序开发×2，音频设计×1",roles:[["主美","负责确立游戏整体视觉风格，制定美术设计方向，协调美术资源制作，并对团队产出的素材进行视觉统一与质量把控。"],["游戏策划","参与游戏世界观与叙事基调的制定，设计核心玩法之一的“内心世界”，并根据实际开发条件进行玩法迭代。"],["界面与动效反馈设计","负责电脑桌面、菜单、核心玩法界面、卡牌及相关动效反馈的设计，将游戏机制转化为具有统一视觉语言的界面体验。"],["资源制作与交付","负责主要UI美术资源及动效素材的制作，对其他美术成员产出的素材进行润色与调整，并根据程序需求完成资源修改与交付。"]],world:"在遥远的未来，科技产生了自我意识，人类政府随之倒台。新的科技政府宣布，地球将不再允许人类存在，幸存的人类被陆续捕获并改造为人机结合的改造人——残码。多年后，作为地球上最后的人类之一，主角通过视频软件伪装成机器人，成为一名负责维修残码的维修员。在维修过程中，主角能够进入残码的内心世界，感知他们曾经作为人类的喜悦与悲痛。然而，那些被主角修复的异常数据，正是科技政府试图抹除的人类记忆。为了维持伪装，玩家不得不在完成维修任务的同时，逐渐抹除残码作为人类存在的证据。",goal:"玩家需要以维修员的身份接受监督与审查，通过每日的残码维修任务获得工作评分。每三天进行一次阶段性考核，若三天的平均评分未达到标准，游戏将提前结束。玩家需要在完成工作任务的同时探索角色故事，并根据游戏进程走向不同结局。",needs:[["沉浸式界面","将功能入口、角色对话及核心玩法融入虚拟电脑终端，使玩家的界面操作与游戏中的维修员身份保持一致。"],["信息层级","合理组织角色信息、系统状态、日志提示及记忆线索，在有限的界面空间内建立清晰的信息优先级。"],["交互反馈","通过视觉变化、文字提示及音频反馈，建立玩家操作与系统状态之间的对应关系，降低核心玩法的理解成本。"]],system:[["01","电脑桌面系统","作为游戏的功能入口，承载系统图标、应用窗口及基础操作。"],["02","角色对话系统","承担角色叙事、信息传递及卡牌获取功能。"],["03","内心世界系统","承担核心探索玩法，包含角色连接状态、数据交互区域及日志报告。"],["04","记忆卡牌系统","将剧情线索转化为可操作的解谜道具，承担记忆识别、卡牌匹配及修复反馈功能。"]],challenge:"在仅有21 天的开发周期内，如何建立具有辨识度的游戏视觉体系，将复杂的角色叙事与解谜机制转化为清晰的界面，同时控制美术资源规模、保证核心玩法的完整性，是本项目面临的主要设计挑战。",style:"后末日、废土科技、复古未来主义。基于游戏的电脑桌面交互形式及反乌托邦世界观，选择以早期单色CRT显示器作为主要视觉原型。相较于现代科幻界面的高精度图形与复杂色彩，单色终端具有更鲜明的年代特征与机械秩序感，能够与游戏中压抑、冷峻的机器社会形成统一的视觉表达。",refs:[["《辐射4》","参考《辐射4》中哔哔小子及终端设备的界面表现形式，将复古科技语言融入游戏的信息组织与功能界面设计。"],["电路与数字信息","提取芯片、电路板及二进制代码的视觉元素，用于记忆卡牌、数据空间及相关动效的设计。"],["CRT显示器","提取早期单色显示器的荧光色彩、扫描线、低分辨率图像及屏幕噪点，建立游戏终端的基础视觉特征。"]],language:[["色彩系统","以高饱和荧光绿色作为核心视觉色彩，搭配黑色及不同明度的绿色，模拟早期单色显示器的呈现效果。在统一色相的基础上，通过亮度与对比度变化区分背景、装饰、功能信息及交互高亮，建立界面信息层级。"],["字体","采用具有计算机终端特征的文字样式，结合像素化图形及数据排列方式，强化系统信息的技术属性与复古视觉特征。"],["图形语言","通过几何线框、电路纹样及模块化信息面板组织界面内容，使功能结构与机器系统的视觉特征保持一致。"]],desktop:[["设计需求","电脑桌面是玩家进入游戏后的主要操作入口，需要承载不同功能模块的访问、角色沟通及任务推进，同时建立玩家作为维修员操作终端设备的角色认知。"],["设计策略","采用拟物化操作系统作为界面的基础结构，将游戏功能转化为桌面应用及系统窗口。通过玩家对日常电脑操作方式的既有认知，降低功能入口的理解成本，并减少传统游戏菜单对叙事沉浸感的打断。"],["设计呈现","通过虚拟电脑桌面将游戏功能与世界观设定相结合，使玩家能够以维修员的身份完成角色沟通与任务操作，建立游戏行为与叙事身份之间的联系。"],["个人贡献说明","负责电脑桌面背景及整体视觉方向设计，部分桌面图标由其他美术成员制作。"]],inner:"内心世界是游戏的核心玩法之一。玩家需要进入残码的记忆空间，寻找异常数据，并使用此前通过角色对话获得的记忆卡牌完成修复。设计需要同时满足探索、解谜、状态反馈与叙事表达等需求，使玩家在理解角色经历的基础上完成核心维修操作。",iteration:[["01","初始方案","最初计划为不同残码分别设计具有个人特征的专属场景，玩家进入场景后，通过与周围物件进行交互，探索角色记忆并完成解谜。这一方案能够通过场景与物件强化角色之间的差异，并利用环境叙事表现不同角色的经历。"],["02","问题发现","在初始策划阶段，对美术资源规模的预估不足。不同角色的专属场景需要大量独立的环境素材、交互物件及相关视觉资源，超出了团队在21 天开发周期内的制作能力。与此同时，核心玩法需要保证不同角色的探索体验具有相对统一的操作逻辑，避免玩家在每次进入新的记忆场景时重新理解交互方式。因此，需要在保留探索与解谜机制的基础上，重新设计内心世界的表现形式。"],["03","设计迭代","将原本基于具象场景的探索方式调整为抽象的数据空间探索。以统一的终端界面承载不同角色的内心世界，将场景中的物件交互转化为乱码区域中的异常定位，并通过角色头像、日志报告及音频反馈辅助玩家进行探索。玩家通过WASD 控制光标在数据区域中移动，寻找异常位置，再结合此前获得的记忆卡牌完成修复。通过统一界面框架与交互机制，不同角色仅需替换对应的头像、记忆信息及日志内容，从而减少对独立场景资源的依赖。"]],layout:"根据核心玩法中的信息获取与操作需求，将界面划分为左、中、右三个功能区域。通过将辅助信息布置于核心交互区域两侧，使玩家在探索过程中能够持续获取角色状态与日志提示，减少界面切换对操作流程的干扰。",columns:[["左侧角色区域","负责展示当前连接对象、角色头像、连接状态及错误信号。随着玩家逐渐接近异常区域，角色头像产生变化，为异常定位提供视觉反馈。下方诊断按钮根据当前探索进度切换交互状态。"],["中部核心交互区","以无序乱码构成可探索的数据空间，承载玩家的光标移动、异常定位及修复操作。将面积最大的中间区域作为主要交互空间，使探索目标与核心操作保持明确的视觉重心。"],["右侧日志区域","以系统日志的形式展示检测信息、异常反馈及记忆关键词。通过文字提示辅助玩家建立异常数据与此前获得的记忆线索之间的联系，同时延续计算机终端的视觉属性。"]],outcome:"最终方案将角色连接、记忆探索及解谜反馈整合至统一的三栏终端界面。通过抽象化的数据表达与共享的界面结构，在保留角色叙事、异常探索及解谜体验的同时，降低了核心玩法对独立美术资源的依赖，使设计方案更符合实际开发条件。",cards:[["设计需求","卡牌承担连接角色叙事与核心解谜玩法的功能。玩家在与残码对话时获得具有关键意义的记忆卡牌，并在发现异常数据后，根据日志中的关键词选择对应卡牌进行修复。因此，卡牌需要具备明确的信息识别能力，使玩家能够快速理解卡牌内容，并建立其与角色记忆之间的联系。"],["设计概念","结合游戏中人类记忆被数字化存储的世界观设定，以芯片、电路板及数据存储设备作为卡牌的视觉原型。将传统卡牌转化为承载人类记忆的数据模块，使卡牌不仅具备解谜道具的功能属性，同时成为游戏叙事的视觉载体。"],["信息层级设计","延续传统电子游戏卡牌的图文布局，在上方设置主要图形区域，在下方设置卡牌名称区域。以统一的电路板结构建立卡牌的基础视觉识别，使其与游戏整体科技终端风格保持一致。在卡牌中心区域放置对应记忆内容的图形，通过视觉符号辅助玩家快速识别卡牌，同时在卡牌下方放置名称文本，与中心图形形成双重信息识别，降低玩家在卡牌匹配过程中的判断成本。"]],strategy:"内心世界采用单色终端视觉，无法完全依赖不同色相区分游戏状态。因此，通过角色头像变化、信息亮度、按钮状态、系统日志及音频提示等多种反馈方式，帮助玩家感知探索进度、异常位置与修复结果。在保持视觉风格一致性的同时，使每个交互阶段具有明确的反馈依据。",interaction:[["01","建立连接","玩家进入残码的内心世界，界面左侧显示当前连接对象及相关状态信息。"],["02","数据探索","玩家通过WASD 控制光标，在核心交互区域的乱码中寻找异常数据。"],["03","接近反馈","随着光标逐渐接近异常区域（人类记忆），被连接的残码产生情绪波动，并通过左侧角色头像的视觉变化与音频反馈进行呈现，在辅助玩家判断异常位置的同时，表现角色对自身记忆的情感反应。"],["04","异常定位","玩家抵达异常区域后，原本处于不可操作状态的自动诊断程序按钮被激活，右侧日志报告提供对应的文字提示。"],["05","卡牌选择","点击诊断按钮后打开卡牌界面。玩家结合异常关键词与此前的角色对话内容，从已获得的记忆卡牌中选择正确的卡牌。"],["06","记忆修复","正确的卡牌触发消解动效，同时核心交互区域中的乱码逐渐转化为有序的二进制代码，完成当前记忆修复。"]],motion:"卡牌动效不仅需要传达修复操作的结果，还需要表现人类记忆被转化为机器数据的过程。因此，参考像素化的数据消解效果，将卡牌的消失设计为从实体结构向数字信息逐渐转化的过程，而非单纯的淡出或缩放。",dissolve:[["01","记忆卡牌","完整呈现记忆卡牌的芯片结构、电路纹样及对应记忆信息。"],["02","第一层消解","卡牌外层视觉结构由上至下逐渐分解为像素化颗粒，显露出第二层的二进制代码。"],["03","第二层消解","二进制代码进一步转化为像素化颗粒并逐渐消散，象征修复代码被注入残码的记忆系统。"],["04","记忆修复","与此同时，内心世界中的乱码转化为规则排列的二进制代码，表明异常数据已完成修复，残码原有的人类记忆被机器数据覆盖。"]],results:"作为一个仅有21 天开发周期的Game Jam项目，《最后一个人类》完成了从世界观构建、核心玩法设计、视觉体系制定到美术资源制作及游戏上线的完整开发流程。项目最终获得赛事入围认可，并在上线后积累了超过1.6万次浏览、700次下载及9.2分的玩家评价。这一实践让我不仅经历了完整的团队游戏开发流程，也有机会通过实际发布的游戏了解设计成果在玩家端的表现与反馈。",review:[["01","制作规模与开发周期","在初始策划阶段，对美术资源规模及开发周期的预估不足，导致核心玩法需要大量独立场景资源，内心世界在制作过程中进行了较大幅度的方案调整。意识到设计方案的合理性不仅取决于视觉表现与玩法创意，也取决于其是否符合实际的团队产能与开发条件，在项目初期提前拆解功能与资源需求，评估不同方案的制作成本，并通过低成本原型验证核心体验。优先建立可复用的界面结构，在保证玩法完整性的基础上控制资源规模。"],["02","资源规格与交付","由于策划及美术成员均缺乏游戏开发经验，制作初期未能提前明确切图尺寸、图片规格及动画切图方式，导致部分资源需要在程序反馈后进行重复调整。认识到UI美术资源并非仅用于视觉展示，其制作方式需要与程序使用条件保持一致，明确的资源规范能够减少重复工作与沟通成本。在设计与制作阶段提前确认资源拆分、尺寸规格、导出格式及命名方式，将资源交付要求纳入前期设计决策，而不是在美术制作完成后被动修改。"],["03","个人成长","《最后一个人类》是我的首次完整游戏开发实践。从前期策划、美术方向制定，到核心玩法迭代、界面设计、资源制作与最终游戏上线，我逐步建立了对游戏开发全流程的理解。这段经历使我认识到，游戏UI设计不仅需要考虑视觉表现与交互体验，还需要具备模块化思维、资源规范意识及对实际开发条件的判断能力。项目最终获得的赛事认可与玩家反馈，也进一步坚定了我继续从事游戏开发的方向，并推动我从视觉设计向兼顾交互体验与工程落地的UI制作方向发展。"]],titleScreen:{src:"/stayhuman/title-screen.png",alt:"《最后一个人类》绿色单色 CRT 游戏主屏",caption:"游戏主屏",width:1920,height:1080},desktopImage:{src:"/stayhuman/desktop-high-tec.png",alt:"《最后一个人类》工作桌面与 HIGH TEC 科技上层标识",caption:"电脑桌面",width:1920,height:1080},heroVisual:{src:"/stayhuman/repair-logs.png",alt:"内心世界修复台完整效果图（左状态、中乱码探测区、右实时日志）",caption:"内心世界修复台",width:1920,height:1080},pair:[{src:"/stayhuman/repair-import.png",alt:"残码记忆导入过渡界面",caption:"残码记忆导入",width:1920,height:1080},{src:"/stayhuman/guide-01.png",alt:"内心世界探测操作引导界面",caption:"探测操作引导",width:1920,height:1080}],motionDemo:{src:"/stayhuman/repair-gameplay.mp4",poster:"/stayhuman/repair-gameplay.jpg",caption:"修复台实机录屏｜异常探测、选卡与记忆修复",width:1600,height:826},motions:[{src:"/stayhuman/boot-small-screen.gif",alt:"游戏启动小屏幕开机动画",caption:"开机动画 · 个人制作",width:472,height:344},{src:"/stayhuman/black-market-open.gif",alt:"黑市交易完成后播放的像素动画",caption:"黑市交易动画 · 个人制作",width:480,height:270},{src:"/stayhuman/day-night-preview.gif",alt:"日夜切换关机过渡动画",caption:"日夜切换动画 · 个人制作",width:640,height:360},{src:"/stayhuman/card-disappear-01.gif",alt:"卡牌矩阵消散动画方案一",caption:"卡牌消解动效 · 个人绘制",width:1920,height:1080}],portraits:[{src:"/stayhuman/portrait-kongbu.png",alt:"残码角色 konbu 像素大头像",caption:"konbu 头像 · 个人绘制",width:384,height:384,square:!0},{src:"/stayhuman/portrait-eyeless.png",alt:"残码角色无眼人像素大头像",caption:"无眼人头像 · 个人绘制",width:384,height:384,square:!0}],gameOver:{src:"/stayhuman/game-over.png",alt:"三日审查失败 Game Over 界面",caption:"审查失败界面 · 个人制作",width:1920,height:1080}},st="/#project-stayhuman",rr=[["#overview","概况"],["#repair","界面"],["#assets","动效"],["#review","复盘"]],or=["#00ff00"];function nr(){return e.jsxs("div",{className:"cs-grid-2 stay-portraits",children:[e.jsx(F,{...l.portraits[0]}),e.jsx(F,{...l.portraits[1]})]})}function B({index:n,children:b}){const{id:f,num:h,label:p}=l.toc[n];return e.jsxs("section",{id:f,className:"cs-section",children:[e.jsx(Bt,{num:h,title:p}),b]})}function hr(){const n=k.useRef(null),b=Gt(),[f]=Ot(),h=b||!f,p=k.useMemo(()=>l.toc.map(v=>v.id),[]),R=Dt(p);return zt(h,!1,0),It(n,h,!0),k.useEffect(()=>{document.title=l.pageTitle;const v=document.getElementById(location.hash.slice(1));if(!v)return;const S=requestAnimationFrame(()=>v.scrollIntoView({behavior:"instant"}));return()=>cancelAnimationFrame(S)},[]),e.jsxs(Nt,{scopeRef:n,projectId:"stayhuman",className:h?"motion-off":"",navLinks:rr,navLabel:"最后一个人类案例导航",homeHref:st,ambient:e.jsx("div",{className:"cs-ambient cs-ambient-stayhuman","aria-hidden":"true",children:e.jsx(tr,{colors:or,followScroll:!0,cellSize:32,depth:12,tilt:0,turn:0,perspective:100,sway:.5,density:.05,speed:1,trails:1,glow:.5,scramble:0,fade:0,aberration:0,mouseInteraction:!0,burstOnClick:!1,flicker:.4,brightness:.5,variation:20,opacity:.5,dpr:.75,paused:h})}),tocItems:l.toc,activeSection:R,hero:e.jsx(kt,{id:"stayhuman",children:e.jsx(F,{...l.heroImage,eager:!0})}),children:[e.jsx(B,{index:0,children:e.jsx(N,{summary:e.jsx(e.Fragment,{children:e.jsx("p",{children:"人类记忆在改造人身上复苏，被机器政府判定为程序错误。玩家扮演一名伪装成机器人的维修工，为了通过每三天一次的审查，亲手抹去这些记忆。"})}),children:e.jsx("p",{children:l.intro})})}),e.jsx(B,{index:1,children:e.jsxs(N,{summary:e.jsx(e.Fragment,{children:e.jsx("p",{children:"我提出了终端机的美术方向，设计了修复台的探测玩法，绘制部分角色头像和界面动效。卡牌匹配规则由主策制定，程序负责引擎实现。"})}),children:[e.jsxs("div",{className:"cs-subhead",children:[e.jsx("h3",{children:"团队构成"}),e.jsx("p",{children:l.team})]}),e.jsx("h3",{children:"个人职责"}),e.jsx(z,{rows:l.roles}),e.jsx("p",{className:"cs-note",children:"卡牌匹配规则由主策划制定，Unity 程序实装由团队程序成员完成。"})]})}),e.jsx(B,{index:2,children:e.jsxs(N,{summary:e.jsx(e.Fragment,{children:e.jsx("p",{children:"最初，每个角色都有独立的记忆场景。21 天里很难做完全部场景，我们需要找到一种能重复使用、又能让玩家感受到角色差异的表现形式。"})}),children:[e.jsxs("div",{className:"cs-subhead",children:[e.jsx("h3",{children:"世界观设定"}),e.jsx("p",{children:l.world})]}),e.jsxs("div",{className:"cs-subhead",children:[e.jsx("h3",{children:"游戏目标"}),e.jsx("p",{children:l.goal})]}),e.jsx("h3",{children:"界面设计需求"}),e.jsx(z,{rows:l.needs}),e.jsx("h3",{children:"UI 系统架构"}),e.jsx(he,{steps:l.system}),e.jsxs("div",{className:"cs-subhead",children:[e.jsx("h3",{children:"设计挑战"}),e.jsx("p",{children:l.challenge})]})]})}),e.jsxs(B,{index:3,children:[e.jsxs(N,{summary:e.jsx(e.Fragment,{children:e.jsx("p",{children:"我参考了《辐射 4》的终端机，用单色显示、扫描线和密集的字符表现机器政府的控制。左侧保留视频头像，让玩家始终能看见自己正在修理的人。"})}),children:[e.jsxs("div",{className:"cs-subhead",children:[e.jsx("h3",{children:"视觉风格定位"}),e.jsx("p",{children:l.style})]}),e.jsx("h3",{children:"视觉参考"}),e.jsx(z,{rows:l.refs})]}),e.jsx("h3",{children:"色彩系统"}),e.jsx("div",{className:"stay-tones","aria-label":"从黑色到荧光绿的七级明度",role:"img",children:["#000000","#001600","#003400","#006600","#009900","#00cc00","#00ff00"].map(v=>e.jsx("span",{style:{backgroundColor:v}},v))}),e.jsxs(N,{summary:e.jsx("p",{children:"从背景到操作高亮，我用绿色的明暗变化区分信息层级。"}),children:[e.jsx("p",{children:l.language[0][1]}),e.jsx("h3",{children:"字体与图形"}),e.jsx(z,{rows:l.language.slice(1)})]})]}),e.jsx(B,{index:4,children:e.jsxs(N,{summary:e.jsxs(e.Fragment,{children:[e.jsx("p",{children:"修复台中央的乱码代表残码仅存的人性。玩家完成修复后，杂乱的字符变成整齐的 0 和 1。机器恢复了正常，人的记忆也随之消失。"}),e.jsx(F,{...l.heroVisual})]}),children:[e.jsx("h3",{children:"A. 电脑桌面"}),e.jsx(F,{...l.desktopImage}),e.jsx(z,{rows:l.desktop}),e.jsxs("div",{className:"cs-subhead",children:[e.jsx("h3",{children:"B. 内心世界"}),e.jsx("p",{children:l.inner})]}),e.jsx(he,{steps:l.iteration,vertical:!0}),e.jsxs("div",{className:"cs-subhead",children:[e.jsx("h3",{children:"界面布局"}),e.jsx("p",{children:l.layout})]}),e.jsx(F,{...l.heroVisual}),e.jsx(z,{rows:l.columns}),e.jsxs("div",{className:"cs-subhead",children:[e.jsx("h3",{children:"设计成果"}),e.jsx("p",{children:l.outcome})]}),e.jsx("h3",{children:"C. 卡牌系统"}),e.jsx(z,{rows:l.cards})]})}),e.jsx(B,{index:5,children:e.jsxs(N,{summary:e.jsxs(e.Fragment,{children:[e.jsx("p",{children:"错误藏在外观相同的乱码里。玩家移动光标，听声音、看头像震动，一点点摸索出错误所在。"}),e.jsx(Je,{...l.motionDemo})]}),children:[e.jsxs("div",{className:"cs-subhead",children:[e.jsx("h3",{children:"交互反馈策略"}),e.jsx("p",{children:l.strategy})]}),e.jsx("h3",{children:"连接与探测引导"}),e.jsx("div",{className:"cs-grid-2",children:l.pair.map(v=>e.jsx(F,{...v},v.src))}),e.jsx("h3",{children:"交互流程"}),e.jsx(Je,{...l.motionDemo}),e.jsx(he,{steps:l.interaction,vertical:!0}),e.jsxs("div",{className:"cs-subhead",children:[e.jsx("h3",{children:"动效概念"}),e.jsx("p",{children:l.motion})]}),e.jsxs("div",{className:"stay-dissolve",children:[e.jsxs("div",{children:[e.jsx("h3",{children:"动效流程"}),e.jsx(he,{steps:l.dissolve,vertical:!0})]}),e.jsx(F,{...l.motions[3]})]})]})}),e.jsxs(B,{index:6,children:[e.jsx("h3",{children:"游戏界面"}),e.jsxs("div",{className:"cs-grid-2",children:[e.jsx(F,{...l.titleScreen}),e.jsx(F,{...l.gameOver,caption:"三日审查未通过"})]}),e.jsxs(N,{summary:null,children:[e.jsx("h3",{children:"系统动效"}),e.jsxs("div",{className:"cs-grid-3 stay-start",children:[e.jsx(F,{...l.motions[0],caption:"开机动画"}),e.jsx(F,{...l.motions[1],caption:"黑市 · 购买完成后播放"}),e.jsx(F,{...l.motions[2],caption:"一天结束 · 关机转场"})]})]}),e.jsx("h3",{children:"残码角色头像"}),e.jsx(nr,{})]}),e.jsxs(B,{index:7,children:[e.jsx(N,{summary:e.jsx(e.Fragment,{children:e.jsx("p",{children:"《最后一个人类》入围了 2025 年 TapTap 聚光灯 Game Jam。"})}),children:e.jsx("p",{children:l.results})}),e.jsx("a",{className:"cs-btn stay-game",href:"https://www.taptap.cn/app/780478?os=pc",target:"_blank",rel:"noreferrer",children:"在 TapTap 查看游戏 ↗"})]}),e.jsxs(B,{index:8,children:[e.jsx(N,{summary:e.jsx(e.Fragment,{children:e.jsx("p",{children:"下次我会先用一个角色跑通完整的维修流程，列出哪些界面可以复用，再估算每新增一名角色要画多少素材。"})}),children:l.review.map(([v,S,C])=>e.jsxs("div",{className:"cs-subhead",children:[e.jsx("h3",{children:S}),e.jsx("p",{children:C})]},v))}),e.jsx(Ut,{title:"已浏览完 02 最后一个人类 StayHuman",subtitle:"继续查看 03《封神开天》商业 SLG 实习案例，或返回作品集首页。",secondaryAction:{label:"返回作品集首页",href:st},primaryAction:{label:"下一篇：封神开天实习 →",href:"/?project=internship"}})]})]})}export{hr as default};
