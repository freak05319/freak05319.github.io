import{r as C,j as n}from"./vendor-react-wnQbL4Mc.js";import{P as Cn}from"./ProjectCover-CzwxvqRm.js";import{P as Ln}from"./PixelEyeOrbit-Di07e4G-.js";import{u as Sn,a as Fn,b as jn,c as _n,d as kn,S as Nn}from"./usePortfolioMotion-C8sQrsRh.js";import{b as ln,c as un}from"./backgroundFrames-CVPnzYxY.js";import{h as Un}from"./index-BNfmWBwh.js";import"./vendor-motion-DCOL9Y0z.js";const jt=[{id:"infodemic",themeId:"infodemic",date:"2026.10",title:"数流",english:"TheInfodemic",image:"/assets/imgRectangle.png",width:1050,height:595,context:"TapTap 聚光灯 21 天 Game Jam",meta:"2026.10  ·  TapTap 聚光灯 21 天 Game Jam  ｜  UI/UX 设计 · 玩法策划 · 美术 · Unity 搭建",description:"我在 Unity 里搭建了拟态电脑桌面与多窗口交互系统，对接程序完成功能联调；同时使用 Tilemap 搭建夜间迷宫，并制作住户房间与人物帧动画。",detail:"游戏的大致流程由大家一起讨论，具体内容和方案由主策划提供。我负责除 CG 外的美术内容，包括界面、场景、人物动画，以及 Unity 里的美术搭建。",link:"https://www.taptap.cn/app/966253?os=pc"},{id:"stayhuman",themeId:"stayhuman",date:"2025.10",title:"最后一个人类",english:"StayHuman",image:"/assets/imgRectangle2.png",width:1050,height:595,context:"TapTap 聚光灯 21 天 Game Jam 入围",meta:"2025.10  ·  TapTap 聚光灯 21 天 Game Jam 入围  ｜  UI/UX 设计 · 玩法策划 · 动效美术",description:"我设计了终端机内的异常探测交互——玩家结合音效与头像震动反馈，在乱码中定位错误；修复台界面、卡牌消融及日夜切换动效也由我独立制作。",detail:"我参与了游戏前期讨论，并制作 UI、动效等美术资源。程序及引擎接入由团队其他成员完成。"},{id:"internship",themeId:"internship",date:"2026.01",title:"游戏 UI 实习作品",image:"/assets/imgRectangle1.png",width:1050,height:595,context:"上海光粒网络科技有限公司（实习）",meta:"2026.01  ·  上海光粒网络科技有限公司（实习）  ｜  游戏 UI 美术 · Unity 预制体搭建",description:"我在《封神开天》的 Unity 工程中负责界面还原。武将信息区复用既有功能控件，由我调整预制体（Prefab）层级结构与布局，并进游戏实机核对表现。",detail:"根据团队提供的设计稿，在 Unity 中替换美术素材、重构部分预制体结构、调整布局，并引用已有控件完成界面还原。我也做了横竖屏适配和运行检查。"}],zt=[{date:null,title:"现在",subtitle:"求职中 · 游戏 UI / UX 设计师"},{date:"2026.10",title:"数流",english:"TheInfodemic",subtitle:"TapTap 聚光灯 21 天 Game Jam",description:"主导拟态电脑桌面与多窗口协同 UI 设计，完成 Unity 界面、夜间迷宫 Tilemap 搭建及住户帧动画制作。",projectId:"infodemic"},{date:"2026.06",title:"游戏策划实习",subtitle:"商业化活动与系统体验迭代",description:"参与游戏内付费活动方案设计、图鉴系统交互梳理，以及既有功能模块的体验优化与跟进验收。"},{date:"2026.01",title:"游戏 UI 实习",subtitle:"上海光粒网络科技有限公司 ·《封神开天》",description:"负责 SLG 界面美术资源整理、Unity 预制体（Prefab）结构调整与游戏实机布局还原核对。",projectId:"internship"},{date:"2025.10",title:"最后一个人类",english:"StayHuman",subtitle:"TapTap 聚光灯 Game Jam 入围作品",description:"负责终端机异常探测交互设计、修复台界面绘制，以及卡牌消融与日夜切换动效资源制作。",projectId:"stayhuman"}],In=[{label:"微信",value:"FreEak5319",action:"copy"},{label:"手机",value:"18001959541",href:"tel:18001959541"},{label:"邮箱",value:"2286597019@qq.com",href:"mailto:2286597019@qq.com"},{label:"QQ",value:"2286597019",action:"copy"}],Pn=(e,r,c)=>Math.max(r,Math.min(c,e));function Wt(e=Date.now()){return new Date(e+8*36e5).toISOString().slice(0,7).replace("-",".")}function Dn(){const[e,r]=C.useState(()=>Wt());return C.useEffect(()=>{let c;const s=()=>{clearTimeout(c);const p=Date.now();r(Wt(p));const M=864e5;c=setTimeout(s,M-(p+288e5)%M)};return s(),document.addEventListener("visibilitychange",s),window.addEventListener("pageshow",s),()=>{clearTimeout(c),document.removeEventListener("visibilitychange",s),window.removeEventListener("pageshow",s)}},[]),e}const On=C.memo(function({reduced:r,onProject:c}){const s=C.useRef(null),p=Dn(),[M,E]=C.useState(1),A=C.useMemo(()=>new Map(jt.map(g=>[g.id,g])),[]);return C.useEffect(()=>{const g=s.current;if(!g)return;let P=0,D=[],q=1;const V=g.querySelector(".tl-axis span");let he=-1;const re=()=>{const _=window.scrollY;D=[...g.querySelectorAll(".tl-dot")].map(ce=>ce.getBoundingClientRect().top+_+5)},K=()=>{if(P=0,!D.length)return;const ce=window.scrollY+window.innerHeight*(window.innerWidth<760?.35:.45),Ee=D[0],Me=D[D.length-1],ne=Math.max(1,Me-Ee),le=r?.25:Pn((ce-Ee)/ne,0,1);if(le!==he&&(V.style.transform="scaleY("+le+")",he=le),r){q!==1&&(q=1,E(1));return}let ue=0,Re=1/0;for(let B=0;B<D.length;B++){const we=Math.abs(D[B]-ce);we<Re&&(Re=we,ue=B)}ue!==q&&(q=ue,E(ue))},ie=()=>{P||(P=requestAnimationFrame(K))},me=()=>{re(),ie()},U=new ResizeObserver(()=>{window.dispatchEvent(new Event("freeak:layout")),me()});return U.observe(g),window.addEventListener("scroll",ie,{passive:!0}),window.addEventListener("resize",me,{passive:!0}),window.addEventListener("freeak:layout",me),re(),K(),()=>{U.disconnect(),cancelAnimationFrame(P),window.removeEventListener("scroll",ie),window.removeEventListener("resize",me),window.removeEventListener("freeak:layout",me)}},[r]),n.jsxs("div",{className:"timeline-v2",ref:s,"aria-label":`个人经历，从 ${p.replace("."," 年 ")} 月到 2025 年 10 月`,children:[n.jsx("div",{className:"tl-axis","aria-hidden":"true",children:n.jsx("span",{})}),n.jsx("div",{className:"tl-rows",children:zt.map((g,P)=>{const D=P===M,q=g.projectId?A.get(g.projectId):null,V=P/Math.max(1,zt.length-1);return n.jsxs("article",{style:{"--tl-age":V*100+"%"},className:`tl-row timeline-fixed${D?" is-active":""}`,children:[n.jsx("time",{className:"tl-date",children:g.date??p}),n.jsx("div",{className:"tl-marker","aria-hidden":"true",children:n.jsx("i",{className:"tl-dot"})}),n.jsxs("div",{className:"tl-content",children:[n.jsxs("div",{className:"tl-head",children:[q?n.jsx("button",{type:"button",className:"tl-title-button",onClick:()=>c(q),children:n.jsxs("h3",{children:[g.title,g.english&&n.jsx("span",{lang:"en",children:g.english})]})}):n.jsxs("h3",{children:[g.title,g.english&&n.jsx("span",{lang:"en",children:g.english})]}),n.jsxs("span",{className:"tl-sub",children:["｜ ",g.subtitle]})]}),g.description&&n.jsx("p",{children:g.description})]})]},g.date??"current")})})]})}),Yt=8,wt=4,Tt=24,Vt=1.2,Kt=.7,Jt=.015,Bn=2.4,pt=60,lt=100,Gn=16,Xn=.78,Zt=["#1e3fd8","#f6f8ff","#a5d8ff","#38bdf8"],Qt=" =+xX0S8#@",en='"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',qn={horizon:0,pinch:1,rise:2,eclipse:3},Hn={none:0,wave:1,burst:2},$n=`#version 300 es
out vec2 vUv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,fn=`
float hash12(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
`,zn=`#version 300 es
precision highp float;
precision highp int;
uniform float uAspect;
uniform float uTime;
uniform int uShape;
uniform vec3 uRamp[8];
uniform int uCount;
uniform float uScale;
uniform float uSoftness;
uniform float uFlow;
uniform vec2 uSeed;
uniform vec4 uTrail[24];
uniform float uRadius;
uniform vec4 uClicks[4];
uniform int uClickEffect;
uniform float uIntro;
uniform float uFrame;
in vec2 vUv;
layout(location = 0) out vec4 outColor;
layout(location = 1) out vec4 outAux;
${fn}
vec2 hash22(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.103, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.xx + q.yz) * q.zy) * 2.0 - 1.0;
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = dot(hash22(i), f);
  float b = dot(hash22(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0));
  float c = dot(hash22(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0));
  float d = dot(hash22(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0));
  return 0.5 + 0.5 * mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

vec3 labToRgb(vec3 lab) {
  float l = lab.x + 0.3963377774 * lab.y + 0.2158037573 * lab.z;
  float m = lab.x - 0.1055613458 * lab.y - 0.0638541728 * lab.z;
  float s = lab.x - 0.0894841775 * lab.y - 1.2914855480 * lab.z;
  l = l * l * l;
  m = m * m * m;
  s = s * s * s;
  return vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  );
}

vec3 encode(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

vec3 horizon(vec2 p, float time, out float order) {
  float span = 0.5 * max(uAspect, 1.0);
  float x = p.x / span;
  float arch = -0.17 - 0.2 * x * x + 0.02 * sin(time * 0.6);
  float soft = mix(0.05, 0.22, uSoftness);
  float edge = p.y - arch;
  float rim = 0.38 * smoothstep(-soft, 0.42, edge);
  vec2 sun = vec2(0.08 * sin(time * 0.31) * span, 0.58);
  float spread = length((p - sun) / vec2(0.95 * span, 0.75));
  float sky = mix(0.55, 1.0, smoothstep(0.2, 0.95, spread));
  order = clamp(edge * 1.3, 0.0, 1.0);
  return vec3(rim, sky, smoothstep(0.18, 0.62, edge));
}

vec3 pinch(vec2 p, float time, out float order) {
  float span = 0.5 * max(uAspect, 0.75);
  float x = p.x / span;
  float sway = 0.02 * sin(x * 1.7 + time * 0.55);
  float breathe = 1.0 + 0.06 * sin(time * 0.8);
  float width = (0.13 + 0.22 * x * x) * breathe * mix(0.85, 1.2, uSoftness);
  float y = abs(p.y - sway) / width;
  float t = exp(-pow(y, 2.2)) * (0.42 + 0.58 * exp(-x * x * 1.8));
  order = clamp(abs(p.y - sway) * 2.4 + abs(x) * 0.3, 0.0, 1.0);
  return vec3(t, t, 0.0);
}

vec3 rise(vec2 p, float time, out float order) {
  float wide = max(uAspect, 0.9);
  vec2 center = vec2(0.05 * sin(time * 0.45) * wide, -0.7);
  vec2 radius = vec2(0.82 * wide, 0.64 * (1.0 + 0.04 * sin(time * 0.8)));
  float d = length((p - center) / radius);
  float soft = mix(0.6, 1.15, uSoftness);
  float t = clamp(pow(clamp(1.0 - d, 0.0, 1.0), soft) * 1.35, 0.0, 1.0);
  order = clamp((d - 0.2) * 1.3, 0.0, 1.0);
  return vec3(t, t, 0.0);
}

vec3 eclipse(vec2 p, float time, out float order) {
  float fit = min(1.0, uAspect * 1.25);
  float r = 0.23 * fit * (1.0 + 0.015 * sin(time * 0.9));
  float angle = atan(p.y, p.x);
  float rays = noise(vec2(cos(angle), sin(angle)) * 2.2 + time * 0.08) * 0.8 + 0.6;
  float d = length(p) - r;
  float reach = mix(0.07, 0.15, uSoftness) * rays * fit;
  float t = smoothstep(-0.006, 0.006 + 0.02 * uSoftness, d) * exp(-max(d, 0.0) / reach);
  order = clamp(d * 2.0, 0.0, 1.0);
  return vec3(t, t, 0.0);
}

vec4 tone(float t) {
  float x = smoothstep(0.3, 1.0, t) * float(uCount - 1);
  int index = int(floor(x));
  return vec4(mix(uRamp[index], uRamp[min(index + 1, uCount - 1)], fract(x)), smoothstep(0.0, 0.38, t));
}

void main() {
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
  float time = uTime;
  vec2 q = p / uScale;
  vec2 warp = vec2(
    noise(q * 1.6 + uSeed + vec2(0.0, time * 0.3)),
    noise(q * 1.6 + uSeed.yx + vec2(4.3, -time * 0.24))
  ) - 0.5;
  q += warp * uFlow * (uShape == 3 ? 0.04 : 0.18);
  float order = 0.0;
  vec3 shape;
  if (uShape == 0) shape = horizon(q, time, order);
  else if (uShape == 1) shape = pinch(q, time, order);
  else if (uShape == 2) shape = rise(q, time, order);
  else shape = eclipse(q, time, order);

  float reveal = clamp((uIntro * 1.45 - order) / 0.45, 0.0, 1.0);
  reveal = reveal * reveal * (3.0 - 2.0 * reveal);

  float scramble = 0.0;
  for (int i = 0; i < 24; i++) {
    vec4 point = uTrail[i];
    if (point.z <= 0.0) continue;
    vec2 d = p - point.xy;
    scramble = max(scramble, point.z * exp(-dot(d, d) / (uRadius * uRadius)));
  }
  for (int i = 0; i < 4; i++) {
    vec4 c = uClicks[i];
    if (c.w <= 0.0) continue;
    float d = length(p - c.xy);
    if (uClickEffect == 1) {
      scramble = max(scramble, exp(-pow((d - c.z * 0.75) / 0.06, 2.0)) * c.w);
    } else if (uClickEffect == 2) {
      float size = 0.08 + 0.22 * (1.0 - exp(-c.z * 5.0));
      scramble = max(scramble, (1.0 - smoothstep(size * 0.6, size, d)) * c.w);
    }
  }
  vec2 t = clamp(shape.xy * mix(0.7, 1.0, reveal), 0.0, 1.0);
  vec4 mixed = mix(tone(t.x), tone(t.y), shape.z);
  vec3 color = encode(labToRgb(mixed.rgb));
  float alpha = mixed.a * reveal;
  float dither = (hash12(gl_FragCoord.xy + uFrame * 13.7) - 0.5) / 255.0;
  outColor = clamp(vec4(color * alpha + dither, alpha + dither), 0.0, 1.0);
  outAux = vec4(reveal, scramble, 0.0, 1.0);
}`,dn=`
uniform sampler2D uField;
uniform sampler2D uAux;
uniform sampler2D uAtlas;
uniform vec2 uResolution;
uniform vec2 uCell;
uniform vec2 uOffset;
uniform vec2 uAtlasGrid;
uniform float uCount;
uniform float uDensity;
uniform float uOpacity;
uniform float uFlicker;
uniform float uDepth;
uniform float uGlyphTime;
uniform float uSeedValue;
uniform float uLight;
${fn}
float sampleGlyph(float index, vec2 local, vec2 coord, float soft) {
  float column = mod(index, uAtlasGrid.x);
  float row = floor(index / uAtlasGrid.x);
  vec2 atlasUv = vec2((column + local.x) / uAtlasGrid.x, (row + 1.0 - local.y) / uAtlasGrid.y);
  vec2 continuous = coord / uAtlasGrid;
  float scale = exp2(soft);
  return textureGrad(uAtlas, atlasUv, dFdx(continuous) * scale, dFdy(continuous) * scale).a;
}

vec4 glyphAt(vec2 px) {
  vec2 coord = (px - uOffset) / uCell;
  vec2 cell = floor(coord);
  vec2 local = coord - cell;
  vec2 uv = clamp(((cell + 0.5) * uCell + uOffset) / uResolution, vec2(0.0), vec2(1.0));
  vec4 field = texture(uField, uv);
  vec4 aux = texture(uAux, uv);
  vec3 visible = uLight > 0.5 ? field.rgb + (1.0 - field.a) : field.rgb;
  float luma = dot(visible, vec3(0.2126, 0.7152, 0.0722));
  float value = uLight > 0.5 ? clamp((1.0 - luma) * 1.5, 0.0, 1.0) : luma;
  float pick = hash12(cell + uSeedValue * 7.31);
  float level = hash12(cell * 1.73 + 4.1 + uSeedValue);
  float tick = floor(uGlyphTime * 9.0 + level * 9.0);
  float wobble = (hash12(cell * 2.31 + tick * 17.7) - 0.5) * uFlicker * 0.4 + (level - 0.5) * 0.1;
  float tone = clamp(pow(value, 0.75) + wobble, 0.0, 1.0);
  float index = floor(tone * (uCount - 1.0) + 0.5);
  float decode = max(aux.g, 1.0 - aux.r);
  if (decode > 0.02) {
    float frame = floor(uGlyphTime * 20.0);
    if (hash12(cell * 3.7 + frame * 5.3) < decode * 1.25) index = 1.0 + floor(hash12(cell + frame * 1.37) * (uCount - 1.0));
  }
  float present = step(pick, uDensity * mix(1.0, 0.3 + tone * 1.1, 0.55));
  float cutoff = smoothstep(0.03, 0.1, value);
  float focus = step(hash12(cell * 0.71 + 9.2 + uSeedValue), uDepth);
  float coverage = sampleGlyph(index, local, coord, focus * 1.2);
  float alpha = uOpacity * present * cutoff * coverage * mix(1.0, 0.35 + 0.65 * level, 0.55) * (1.0 - focus * 0.5);
  if (uLight < 0.5) {
    vec3 light = field.rgb * 0.55 + vec3(0.03) * field.a;
    return vec4(light * alpha, 0.6 * field.a * alpha);
  }
  vec3 ink = visible * 0.8;
  return vec4(ink * alpha, alpha);
}
`,Wn=`#version 300 es
precision highp float;
uniform float uDownscale;
in vec2 vUv;
out vec4 outColor;
${dn}
void main() {
  outColor = glyphAt(gl_FragCoord.xy * uDownscale);
}`,Yn=`#version 300 es
precision highp float;
uniform sampler2D uSource;
uniform vec2 uStep;
in vec2 vUv;
out vec4 outColor;
void main() {
  vec4 sum = texture(uSource, vUv) * 0.2270270270;
  sum += texture(uSource, vUv + uStep * 1.3846153846) * 0.3162162162;
  sum += texture(uSource, vUv - uStep * 1.3846153846) * 0.3162162162;
  sum += texture(uSource, vUv + uStep * 3.2307692308) * 0.0702702703;
  sum += texture(uSource, vUv - uStep * 3.2307692308) * 0.0702702703;
  outColor = sum;
}`,Vn=`#version 300 es
precision highp float;
uniform sampler2D uHalo;
uniform float uGlow;
uniform float uGradient;
uniform float uGrain;
uniform float uFrame;
in vec2 vUv;
out vec4 outColor;
${dn}
void main() {
  vec4 base = texture(uField, vUv) * uGradient;
  vec4 glyph = glyphAt(gl_FragCoord.xy);
  vec4 halo = texture(uHalo, vUv) * uGlow;
  vec4 color;
  if (uLight < 0.5) {
    color = base + glyph + halo;
  } else {
    color = glyph + base * (1.0 - glyph.a);
    color += halo * 0.6 * (1.0 - color.a);
  }
  float grain = (hash12(gl_FragCoord.xy + uFrame * vec2(17.0, 59.0)) + hash12(gl_FragCoord.xy * 1.31 + uFrame * 7.0) - 1.0) * uGrain;
  float body = clamp(color.a, 0.0, 1.0);
  color.rgb += grain * (0.25 + body) * 0.5;
  color.a = clamp(color.a, 0.0, 1.0);
  color.rgb = clamp(color.rgb, 0.0, color.a);
  outColor = color;
}`,Ce=(e,r,c)=>Math.min(c,Math.max(r,e)),Mt=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,Kn=([e,r,c])=>{const s=Mt(e),p=Mt(r),M=Mt(c),E=Math.cbrt(.4122214708*s+.5363325363*p+.0514459929*M),A=Math.cbrt(.2119034982*s+.6806995451*p+.1073969566*M),g=Math.cbrt(.0883024619*s+.2817188376*p+.6299787005*M);return[.2104542553*E+.793617785*A-.0040720468*g,1.9779984951*E-2.428592205*A+.4505937099*g,.0259040371*E+.7827717662*A-.808675766*g]},tn=(e,r,c)=>{const s=e.createShader(r);return s?(e.shaderSource(s,c),e.compileShader(s),e.getShaderParameter(s,e.COMPILE_STATUS)?s:(e.deleteShader(s),null)):null},ht=(e,r)=>{const c=tn(e,e.VERTEX_SHADER,$n),s=tn(e,e.FRAGMENT_SHADER,r),p=e.createProgram();if(!c||!s||!p)return null;if(e.attachShader(p,c),e.attachShader(p,s),e.linkProgram(p),e.deleteShader(c),e.deleteShader(s),!e.getProgramParameter(p,e.LINK_STATUS))return e.deleteProgram(p),null;const M={},E=e.getProgramParameter(p,e.ACTIVE_UNIFORMS);for(let A=0;A<E;A++){const g=e.getActiveUniform(p,A);if(!g)continue;const P=g.name.replace(/\[0\]$/,"");M[P]=e.getUniformLocation(p,P)}return{program:p,uniforms:M}},Rt=(e,r)=>({textures:Array.from({length:r},()=>{const s=e.createTexture();return e.bindTexture(e.TEXTURE_2D,s),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),s}),framebuffer:e.createFramebuffer(),width:0,height:0}),At=(e,r,c,s)=>{r.width===c&&r.height===s||(r.width=c,r.height=s,e.bindFramebuffer(e.FRAMEBUFFER,r.framebuffer),r.textures.forEach((p,M)=>{e.bindTexture(e.TEXTURE_2D,p),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,c,s,0,e.RGBA,e.UNSIGNED_BYTE,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+M,e.TEXTURE_2D,p,0)}),e.bindFramebuffer(e.FRAMEBUFFER,null))},nn=(e,r,c)=>{const s=[...new Set([...r].filter(D=>D!==`
`&&D!=="\r"))];s.length||s.push(" ");const p=`300 ${Math.round(lt*Xn)}px ${c}`,M=Math.min(Gn,s.length),E=Math.ceil(s.length/M),A=document.createElement("canvas");A.width=pt*M,A.height=lt*E;const g=A.getContext("2d");g&&(g.font=p,g.textAlign="center",g.textBaseline="middle",g.fillStyle="#fff",s.forEach((D,q)=>{const V=q%M,he=Math.floor(q/M);g.fillText(D,V*pt+pt/2,he*lt+lt/2+3)}));const P=e.createTexture();return e.bindTexture(e.TEXTURE_2D,P),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE,A),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),{texture:P,count:s.length,grid:[M,E]}},Jn=({colors:e=Zt,shape:r="horizon",characters:c=Qt,cellSize:s=18,density:p=.8,glyphOpacity:M=.85,glow:E=.2,depthOfField:A=0,flicker:g=.2,softness:P=.5,scale:D=1,flow:q=.5,speed:V=1,gradientOpacity:he=.9,grain:re=.08,variation:K=0,mouseInteraction:ie=!0,scrambleRadius:me=.1,clickEffect:U="wave",intro:_=!0,lightMode:ce=!1,fontFamily:Ee=en,liveThemeRef:Me=null,dpr:ne,paused:le=!1,className:ue="",style:Re,...B})=>{const we=C.useRef(null),S=C.useRef(null),G=C.useRef(null),f=(Array.isArray(e)&&e.length?e:Zt).slice(0,Yt),b={colors:f.length>1?f:[f[0],f[0]],shape:qn[r]??0,characters:c||Qt,cellSize:Ce(s,6,64),density:Ce(p,0,1),glyphOpacity:Ce(M,0,1),glow:Ce(E,0,2),depthOfField:Ce(A,0,1),flicker:Ce(g,0,1),softness:Ce(P,0,1),scale:Ce(D,.4,2.5),flow:Ce(q,0,2),speed:Math.max(0,V),gradientOpacity:Ce(he,0,1),grain:Ce(re,0,.4),variation:Math.max(0,K),mouseInteraction:ie,scrambleRadius:Ce(me,.02,.4),clickEffect:Hn[U]??1,intro:_,lightMode:ce,fontFamily:Ee||en,liveThemeRef:Me,paused:le,dpr:ne},R=C.useRef(b);return R.current=b,C.useEffect(()=>{const L=we.current,a=S.current,t=a?.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!L||!a||!t)return;const x=ht(t,zn),fe=ht(t,Wn),pe=ht(t,Yn),Le=ht(t,Vn);if(!x||!fe||!pe||!Le)return;const je=t.createVertexArray(),de=Rt(t,2),z=Rt(t,1),J=Rt(t,1),oe=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),rt=new Map,st=T=>{const v=String(T),m=rt.get(v);if(m)return m;let k=[0,0,0];if(oe){oe.clearRect(0,0,1,1),oe.fillStyle="#000000",oe.fillStyle=v,oe.fillRect(0,0,1,1);const[F,W,Oe]=oe.getImageData(0,0,1,1).data;k=[F/255,W/255,Oe/255]}return rt.set(v,k),k},bt=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,_e=()=>R.current.paused||bt,N={width:1,height:1,ratio:1},h=new Float32Array(Yt*3),w=new Float32Array(wt*4),ae=[],ke=new Float32Array(Tt*4),ge=[],Z={x:0,y:0,inside:!1};let Q=null,et="",it="",Ne=-1,ee=2,H=0,Ge=0,Se=R.current.intro&&!_e()?0:1,Ae=0,Xe=0,Fe=0,Te=0,qe=!0,Ye=!1;const Ve=()=>{const T=R.current,v=`${T.fontFamily}|${T.characters}`;v===et&&Q||(et=v,Q&&t.deleteTexture(Q.texture),Q=nn(t,T.characters,T.fontFamily),document.fonts?.load?.(`300 64px ${T.fontFamily}`,T.characters).then(()=>{Ye||et!==v||(Q&&t.deleteTexture(Q.texture),Q=nn(t,T.characters,T.fontFamily),Ie())},()=>{}))},He=()=>{const T=R.current,v=T.liveThemeRef?.current;if(v){if(v.version===Ne)return;Ne=v.version,ee=Math.max(2,v.asciiCount),h.set(v.asciiLab);return}const m=T.colors.join(",");m!==it&&(it=m,ee=T.colors.length,T.colors.forEach((k,F)=>h.set(Kn(st(k)),F*3)))},$e=(T,v,m)=>{if(!Q)return;const k=R.current,F=T.uniforms,W=k.cellSize*N.ratio,Oe=W*(pt/lt);t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,de.textures[0]),t.uniform1i(F.uField,0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,de.textures[1]),t.uniform1i(F.uAux,1),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,Q.texture),t.uniform1i(F.uAtlas,2),t.uniform2f(F.uResolution,v,m),t.uniform2f(F.uCell,Oe,W),t.uniform2f(F.uOffset,(v-Math.ceil(v/Oe)*Oe)/2,(m-Math.ceil(m/W)*W)/2),t.uniform2f(F.uAtlasGrid,Q.grid[0],Q.grid[1]),t.uniform1f(F.uCount,Q.count),t.uniform1f(F.uDensity,k.density),t.uniform1f(F.uOpacity,k.glyphOpacity),t.uniform1f(F.uFlicker,_e()?0:k.flicker),t.uniform1f(F.uDepth,k.depthOfField),t.uniform1f(F.uGlyphTime,Ge),t.uniform1f(F.uSeedValue,k.variation),t.uniform1f(F.uLight,k.lightMode?1:0)},Ie=()=>{const T=R.current,v=N.width/N.height;Ve(),He(),t.bindVertexArray(je),t.disable(t.BLEND),t.bindFramebuffer(t.FRAMEBUFFER,de.framebuffer),t.drawBuffers([t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1]),t.viewport(0,0,de.width,de.height),t.useProgram(x.program);const m=x.uniforms;t.uniform1f(m.uAspect,v),t.uniform1f(m.uTime,H),t.uniform1i(m.uShape,T.shape),t.uniform3fv(m.uRamp,h),t.uniform1i(m.uCount,ee),t.uniform1f(m.uScale,T.scale),t.uniform1f(m.uSoftness,T.softness),t.uniform1f(m.uFlow,T.flow),t.uniform2f(m.uSeed,T.variation*3.17,T.variation*1.91),t.uniform4fv(m.uTrail,ke),t.uniform1f(m.uRadius,T.scrambleRadius),t.uniform4fv(m.uClicks,w),t.uniform1i(m.uClickEffect,T.clickEffect),t.uniform1f(m.uIntro,Se),t.uniform1f(m.uFrame,Ae),t.drawArrays(t.TRIANGLES,0,3);const k=T.glow>.001;k&&(t.bindFramebuffer(t.FRAMEBUFFER,z.framebuffer),t.drawBuffers([t.COLOR_ATTACHMENT0]),t.viewport(0,0,z.width,z.height),t.useProgram(fe.program),$e(fe,a.width,a.height),t.uniform1f(fe.uniforms.uDownscale,a.width/z.width),t.drawArrays(t.TRIANGLES,0,3),t.useProgram(pe.program),t.activeTexture(t.TEXTURE0),t.uniform1i(pe.uniforms.uSource,0),t.bindFramebuffer(t.FRAMEBUFFER,J.framebuffer),t.bindTexture(t.TEXTURE_2D,z.textures[0]),t.uniform2f(pe.uniforms.uStep,1/z.width,0),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,z.framebuffer),t.bindTexture(t.TEXTURE_2D,J.textures[0]),t.uniform2f(pe.uniforms.uStep,0,1/z.height),t.drawArrays(t.TRIANGLES,0,3)),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,a.width,a.height),t.useProgram(Le.program),$e(Le,a.width,a.height);const F=Le.uniforms;t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,z.textures[0]),t.uniform1i(F.uHalo,3),t.uniform1f(F.uGlow,k?T.glow:0),t.uniform1f(F.uGradient,T.gradientOpacity),t.uniform1f(F.uGrain,T.grain),t.uniform1f(F.uFrame,Ae),t.drawArrays(t.TRIANGLES,0,3)};let Ke=!1;const ct=()=>{const T=R.current,v=Math.max(1,L.clientWidth),m=Math.max(1,L.clientHeight),k=ln(v,m,T.dpr||window.devicePixelRatio||1);if(Ke&&v===N.width&&m===N.height&&k===N.ratio)return;Ke=!0,Object.assign(N,{width:v,height:m,ratio:k}),a.width=Math.max(1,Math.round(N.width*N.ratio)),a.height=Math.max(1,Math.round(N.height*N.ratio)),At(t,de,Math.max(1,Math.round(a.width/2)),Math.max(1,Math.round(a.height/2)));const F=Math.max(1,Math.round(a.width/4)),W=Math.max(1,Math.round(a.height/4));At(t,z,F,W),At(t,J,F,W),Ie(),Pe()},ft=T=>{for(ge.forEach(v=>{v.age+=T});ge.length&&ge[ge.length-1].age>Kt;)ge.pop();for(let v=0;v<Tt;v++){const m=ge[v];if(!m){ke[v*4+2]=0;continue}const k=1-m.age/Kt;ke.set([m.x,m.y,k*k,0],v*4)}for(ae.forEach(v=>{v.age+=T});ae.length&&ae[ae.length-1].age>Vt;)ae.pop();for(let v=0;v<wt;v++){const m=ae[v];if(!m){w[v*4+3]=0;continue}const k=m.age/Vt,F=Math.min(1,m.age/.08)*(1-k)*(1-k);w.set([m.x,m.y,m.age,F],v*4)}},Je=T=>{if(Fe=0,Ye||!qe||document.hidden)return;const v=T<R.current.liveThemeRef?.current?.fastUntil;if(!un(T,Te,v?30:void 0)){Fe=requestAnimationFrame(Je);return}const m=R.current,k=_e(),F=Te?Ce((T-Te)/1e3,.001,.08):1/60;Te=T,k||(H+=F*m.speed*.5,Ge+=F*Math.max(m.speed,.15)),Se<1&&(Se=Math.min(1,Se+F/Bn)),Xe+=F,!k&&Xe>1/24&&(Xe=0,Ae=(Ae+1)%97),ft(F),Ie(),!k||Se<1||ae.length>0||ge.length>0?Fe=requestAnimationFrame(Je):Te=0};function Pe(){!Fe&&!Ye&&qe&&!document.hidden&&(Fe=requestAnimationFrame(Je))}const tt=T=>{const v=L.getBoundingClientRect(),m=(T.clientX-v.left)/Math.max(1,v.width),k=1-(T.clientY-v.top)/Math.max(1,v.height),F=v.width/Math.max(1,v.height);Z.inside=m>=0&&m<=1&&k>=0&&k<=1,Z.x=(m-.5)*F,Z.y=k-.5},nt=T=>{tt(T);const v=R.current;if(!Z.inside||!v.mouseInteraction||_e())return;const m=ge[0],k=m?Math.hypot(Z.x-m.x,Z.y-m.y):1/0;if(!(k<Jt)){if(m&&m.age<.1){const F=Math.min(6,Math.floor(k/(Jt*2)));for(let W=1;W<=F;W++){const Oe=W/(F+1);ge.unshift({x:m.x+(Z.x-m.x)*Oe,y:m.y+(Z.y-m.y)*Oe,age:0})}}ge.unshift({x:Z.x,y:Z.y,age:0}),ge.length=Math.min(ge.length,Tt),Pe()}},xe=T=>{tt(T);const v=R.current;!Z.inside||!v.clickEffect||_e()||(ae.unshift({x:Z.x,y:Z.y,age:0}),ae.length>wt&&ae.pop(),Pe())},ze=()=>{Te=0,Pe()},De=new ResizeObserver(ct);De.observe(L);const Ze=new IntersectionObserver(T=>{qe=T.some(v=>v.isIntersecting),qe&&(Te=0,Pe())});return Ze.observe(L),window.addEventListener("pointermove",nt,{passive:!0}),window.addEventListener("pointerdown",xe,{passive:!0}),document.addEventListener("visibilitychange",ze),ct(),G.current=Pe,()=>{Ye=!0,cancelAnimationFrame(Fe),G.current=null,De.disconnect(),Ze.disconnect(),window.removeEventListener("pointermove",nt),window.removeEventListener("pointerdown",xe),document.removeEventListener("visibilitychange",ze),[de,z,J].forEach(T=>{T.textures.forEach(v=>t.deleteTexture(v)),t.deleteFramebuffer(T.framebuffer)}),Q&&t.deleteTexture(Q.texture),t.deleteVertexArray(je),[x,fe,pe,Le].forEach(T=>t.deleteProgram(T.program)),queueMicrotask(()=>{a.isConnected||t.getExtension("WEBGL_lose_context")?.loseContext()})}},[]),C.useEffect(()=>{G.current?.()}),C.useEffect(()=>{const L=Me?.current;if(!L)return;const a=()=>G.current?.();return L.listeners.add(a),()=>{L.listeners.delete(a)}},[Me]),n.jsx("div",{ref:we,className:`gradient-ascii-container${ue?` ${ue}`:""}`,style:Re,...B,children:n.jsx("canvas",{ref:S,className:"gradient-ascii-canvas","aria-hidden":"true"})})},on="ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$&*()-_+=/[]{};:<>.,0123456789",an="ui-monospace, 'SF Mono', 'JetBrains Mono', Menlo, Consolas, 'Liberation Mono', monospace",Zn=["#ffffff","#61dca3"],Qn=["#18181b","#0f9f6e"],mt=8,eo=1.4,to=.2,no=.1,oo=48,ao=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,ro=`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D uAtlas;
uniform sampler2D uState;
uniform ivec2 uCell;
uniform ivec2 uGrid;
uniform int uAtlasColumns;
uniform vec2 uResolution;
uniform vec2 uOrigin;
uniform vec3 uBase;
uniform float uBaseOpacity;
uniform vec3 uColors[8];
uniform float uEdge;
uniform float uCenter;
uniform vec2 uPointer;
uniform float uRadius;
uniform float uPresence;
uniform float uReveal;
uniform float uTime;
uniform float uFlow;
uniform float uFlowScale;
uniform float uScroll;
uniform vec4 uBackground;
out vec4 outColor;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 w = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, w.x), mix(c, d, w.x), w.y);
}

float smoother(float x) {
  x = clamp(x, 0.0, 1.0);
  return x * x * x * (x * (x * 6.0 - 15.0) + 10.0);
}

void main() {
  vec2 frag = vec2(gl_FragCoord.x, uResolution.y - gl_FragCoord.y) - uOrigin;
  ivec2 q = ivec2(floor(frag));
  ivec2 cell = q / uCell;
  vec4 color = vec4(0.0);
  if (all(greaterThanEqual(q, ivec2(0))) && all(lessThan(cell, uGrid))) {
    vec4 state = texelFetch(uState, cell, 0);
    int glyph = int(state.r * 255.0 + 0.5);
    ivec2 texel = ivec2(glyph % uAtlasColumns, glyph / uAtlasColumns) * uCell + (q - cell * uCell);
    float coverage = texelFetch(uAtlas, texel, 0).a;
    if (coverage > 0.0) {
      vec2 center = vec2(cell * uCell) + vec2(uCell) * 0.5 + uOrigin;
      float mask = 1.0;
      if (uEdge > 0.0) {
        vec2 edge = min(center, uResolution - center) / uEdge;
        mask = smoother(edge.x) * smoother(edge.y);
      }
      if (uCenter > 0.0) {
        vec2 room = max(abs(center - uResolution * 0.5) - uResolution * vec2(0.3, 0.24), 0.0);
        float soft = min(uResolution.x, uResolution.y) * 0.24;
        mask *= 1.0 - uCenter * (1.0 - smoother(length(room) / soft));
      }
      float seed = hash(vec2(cell) + 17.0);
      float rest = state.g * uBaseOpacity * (0.8 + 0.2 * sin(uTime * (0.5 + 1.2 * seed) + seed * 40.0));
      if (uFlow > 0.0) {
        vec2 p = (center + vec2(0.0, uScroll)) / uFlowScale;
        float n = 0.65 * noise(p + vec2(uTime * 0.05, uTime * 0.03)) + 0.35 * noise(p * 2.03 - vec2(uTime * 0.04, -uTime * 0.06));
        rest *= mix(1.0, 0.1 + 1.7 * smoothstep(0.25, 0.8, n), uFlow);
      }
      if (uPresence > 0.0) {
        float d = length(center - uPointer) / uRadius;
        float f = clamp(1.0 - d * d, 0.0, 1.0);
        rest = mix(rest, max(rest, uReveal * step(0.004, state.g)), f * f * uPresence);
      }
      float heat = state.b;
      rest = min(rest, 1.0) * (1.0 - heat);
      vec3 tint = uColors[int(state.a * 255.0 + 0.5)];
      float weight = coverage * mask;
      color = vec4((uBase * rest + tint * heat) * weight, (rest + heat) * weight);
    }
  }
  outColor = color + uBackground * (1.0 - color.a);
}`,Ue=(e,r,c)=>Math.min(c,Math.max(r,e)),so=e=>{const r=Ue(e,0,1);return r*r*r*(r*(r*6-15)+10)},rn=(e,r,c)=>{const s=e.createShader(r);return s?(e.shaderSource(s,c),e.compileShader(s),e.getShaderParameter(s,e.COMPILE_STATUS)?s:(e.deleteShader(s),null)):null},io=e=>{const r=rn(e,e.VERTEX_SHADER,ao),c=rn(e,e.FRAGMENT_SHADER,ro),s=e.createProgram();if(!r||!c||!s)return null;if(e.attachShader(s,r),e.attachShader(s,c),e.linkProgram(s),e.deleteShader(r),e.deleteShader(c),!e.getProgramParameter(s,e.LINK_STATUS))return e.deleteProgram(s),null;const p={},M=e.getProgramParameter(s,e.ACTIVE_UNIFORMS);for(let E=0;E<M;E++){const A=e.getActiveUniform(s,E);if(!A)continue;const g=A.name.replace(/\[0\]$/,"");p[g]=e.getUniformLocation(s,g)}return{program:s,uniforms:p}},co=({glitchColors:e,baseColor:r,characters:c=on,fontFamily:s=an,fontSize:p=14,spacing:M=.6,density:E=.9,baseOpacity:A=.16,glitchAmount:g=.5,speed:P=1,smooth:D=!0,interactive:q=!0,cursorRadius:V=140,clickEffect:he="tear",flow:re=.5,edgeFade:K=0,centerFade:ie=0,intro:me=!0,lightMode:U=!1,backgroundColor:_,liveThemeRef:ce=null,scrollParallax:Ee=!1,dpr:Me,paused:ne=!1,className:le="",style:ue,...Re})=>{const B=C.useRef(null),we=C.useRef(null),S=C.useRef(null),f={colors:((Array.isArray(e)&&e.length?e:null)||(U?Qn:Zn)).slice(0,mt),baseColor:r||(U?"#18181b":"#ffffff"),characters:c||on,fontFamily:s||an,fontSize:Ue(p,6,96),spacing:Ue(M,0,2),density:Ue(E,0,1),baseOpacity:Ue(A,0,1),glitchAmount:Ue(g,0,1),speed:Math.max(0,P),smooth:D,interactive:q,cursorRadius:Math.max(0,V),clickEffect:he,flow:Ue(re,0,1),edgeFade:Ue(K,0,.5),centerFade:Ue(ie,0,1),intro:me,backgroundColor:_,liveThemeRef:ce,scrollParallax:Ee,paused:ne,dpr:Me},b=C.useRef(f);return b.current=f,C.useEffect(()=>{const R=B.current,L=we.current,a=L?.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!R||!L||!a)return;const t=io(a);if(!t)return;const x=t.uniforms,fe=a.createVertexArray(),pe=()=>{const i=a.createTexture();return a.bindTexture(a.TEXTURE_2D,i),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),i},Le=pe(),je=pe(),de=a.getParameter(a.MAX_TEXTURE_SIZE),z=document.createElement("canvas"),J=z.getContext("2d"),oe=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});if(!J)return;const rt=new Map,st=i=>{const l=String(i),o=rt.get(l);if(o)return o;let u=[1,1,1];if(oe){oe.clearRect(0,0,1,1),oe.fillStyle="#ffffff",oe.fillStyle=l,oe.fillRect(0,0,1,1);const[y,d,j]=oe.getImageData(0,0,1,1).data;u=[y/255,d/255,j/255]}return rt.set(l,u),u},bt=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,_e=()=>b.current.paused||bt,N={width:1,height:1,ratio:1},h={cols:0,rows:0,cellW:0,cellH:0,originX:0,originY:0,atlasColumns:1},w={x:0,y:0,sx:0,sy:0,inside:!1,presence:0,stir:0,fresh:!0},ae=[],ke=new Float32Array(mt*3),ge=new Set;let Z=[0],Q="",et="",it=-1,Ne=1,ee=0,H=new Uint8Array(0),Ge=new Float32Array(0),Se=new Float32Array(0),Ae=new Float32Array(0),Xe=new Float32Array(0),Fe=new Float32Array(0),Te=new Float32Array(0),qe=new Float32Array(0),Ye=new Float32Array(0),Ve=new Float32Array(0),He=new Int32Array(0),$e=new Int32Array(0),Ie=0,Ke=b.current.intro&&!_e(),ct=0,ft=0,Je=-1,Pe=0,tt=0,nt=0,xe=!0,ze=0,De=0,Ze=!0,T=!0;const v=()=>Z[Math.random()*Z.length|0],m=()=>Math.random()*Ne|0,k=(i,l=1)=>qe[i]<b.current.density?Math.round(Ye[i]*255*l):0,F=(i,l)=>{const o=Math.floor((i-h.originX)/h.cellW),u=Math.floor((l-h.originY)/h.cellH);return o<0||u<0||o>=h.cols||u>=h.rows?-1:u*h.cols+o},W=(i,l,o,u,y,d=0)=>{if(He[i]<0){He[i]=Ie,$e[Ie++]=i,Ge[i]=0,Ae[i]=o,Se[i]=l,Xe[i]=u,Fe[i]=0,Te[i]=d,H[i*4+3]=y;return}Ge[i]<.15&&(H[i*4+3]=y),Se[i]=Ae[i]>0?Math.max(Se[i],l):l,Ae[i]=Math.max(Ae[i],o),Xe[i]=Math.max(Xe[i],u),Te[i]=Math.min(Te[i],d)},Oe=i=>{const l=$e[i],o=$e[--Ie];$e[i]=o,He[o]=i,He[l]=-1,Ge[l]=0,H[l*4+2]=0},gn=()=>{const i=b.current,l=i.fontSize*N.ratio,o=`${l}px ${i.fontFamily}`,u=Array.from(i.characters),y=Array.from(new Set(u)).slice(0,256);J.font=o;let d=1;y.forEach(te=>{d=Math.max(d,J.measureText(te).width)});const j=J.measureText("M"),Y=Math.max(2,Math.ceil(d+l*i.spacing)),se=Math.max(2,Math.ceil(l*(.95+i.spacing))),O=Math.max(1,Math.min(y.length,Math.floor(de/Y)));z.width=O*Y,z.height=Math.ceil(y.length/O)*se,J.font=o,J.textAlign="center",J.textBaseline="alphabetic",J.fillStyle="#ffffff";const $=se/2+(j.actualBoundingBoxAscent-j.actualBoundingBoxDescent)/2;y.forEach((te,ot)=>{J.fillText(te,ot%O*Y+Y/2,Math.floor(ot/O)*se+$)}),a.bindTexture(a.TEXTURE_2D,Le),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,z);const X=new Map(y.map((te,ot)=>[te,ot])),I=u.map(te=>X.get(te)).filter(te=>te!==void 0),ve=I.length!==Z.length||I.some((te,ot)=>te!==Z[ot]);Z=I.length?I:[0];const be=Y!==h.cellW||se!==h.cellH;return h.cellW=Y,h.cellH=se,h.atlasColumns=O,!ge.has(o)&&document.fonts?.load&&(ge.add(o),document.fonts.load(o,i.characters).then(()=>{T&&(Q="",We())}).catch(()=>{})),{resized:be,charsChanged:ve}},xn=(i,l,o,u)=>{const y=(i+.5)/o-.5,d=(l+.5)/u-.5,j=Math.min(1,Math.hypot(y,d*.8)*1.6);return eo*(.3*j+.7*Math.random()**1.3)},Nt=()=>{const i=Math.ceil(L.width/h.cellW)+1,l=Math.ceil(L.height/h.cellH)+1;if(h.originX=Math.floor((L.width-i*h.cellW)/2),h.originY=Math.floor((L.height-l*h.cellH)/2),i===h.cols&&l===h.rows)return;const o=i*l,u=new Uint8Array(o*4),y=new Float32Array(o),d=new Float32Array(o),j=new Float32Array(o),Y=Math.floor((h.cols-i)/2),se=Math.floor((h.rows-l)/2);for(let O=0;O<l;O++)for(let $=0;$<i;$++){const X=O*i+$,I=$+Y,ve=O+se;if(I>=0&&ve>=0&&I<h.cols&&ve<h.rows){const be=ve*h.cols+I;u[X*4]=H[be*4],u[X*4+1]=H[be*4+1],y[X]=qe[be],d[X]=Ye[be],j[X]=Ve[be]}else u[X*4]=v(),y[X]=Math.random(),d[X]=.55+.45*Math.random(),j[X]=Ke?xn($,O,i,l):-1}h.cols=i,h.rows=l,ee=o,H=u,qe=y,Ye=d,Ve=j,Ge=new Float32Array(o),Se=new Float32Array(o),Ae=new Float32Array(o),Xe=new Float32Array(o),Fe=new Float32Array(o),Te=new Float32Array(o),He=new Int32Array(o).fill(-1),$e=new Int32Array(o),Ie=0,ae.length=0;for(let O=0;O<o;O++)H[O*4+1]=Ve[O]>=0?0:k(O);Je=b.current.density,a.bindTexture(a.TEXTURE_2D,je),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,i,l,0,a.RGBA,a.UNSIGNED_BYTE,H),xe=!1},Ut=()=>{const i=b.current,l=`${i.fontSize*N.ratio}|${i.fontFamily}|${i.spacing}|${i.characters}`;if(l===Q)return;Q=l;const{resized:o,charsChanged:u}=gn();if((o||!h.cols)&&Nt(),u){for(let y=0;y<ee;y++)H[y*4]=v();xe=!0}},vn=()=>{const i=b.current,l=i.liveThemeRef?.current;if(l){if(l.version===it)return;it=l.version;const u=Math.max(1,l.glitchColorCount),y=u<Ne;Ne=u;for(let d=0;d<mt;d++){const j=Math.min(d,Ne-1)*3;ke[d*3]=l.glitchColorsFlat[j],ke[d*3+1]=l.glitchColorsFlat[j+1],ke[d*3+2]=l.glitchColorsFlat[j+2]}if(y){for(let d=0;d<ee;d++)H[d*4+3]>=Ne&&(H[d*4+3]=m());xe=!0}return}const o=i.colors.join(",");if(o!==et){et=o,Ne=Math.max(1,i.colors.length);for(let u=0;u<mt;u++){const y=st(i.colors[Math.min(u,Ne-1)]??"#ffffff");ke[u*3]=y[0],ke[u*3+1]=y[1],ke[u*3+2]=y[2]}for(let u=0;u<ee;u++)H[u*4+3]>=Ne&&(H[u*4+3]=m());xe=!0}},yt=i=>{ae.length<oo&&ae.push({carry:0,after:0,wiggle:0,branch:0,...i})},bn=(i,l)=>{const o=F(i,l);if(o<0)return;const u=Math.floor(o/h.cols),y=h.cols*h.cellW;for(let d=-2;d<=2;d++){const j=u+d;if(j<0||j>=h.rows)continue;const Y=1-Math.abs(d)/3;if(d!==0&&Math.random()>.3+.6*Y)continue;const se=m(),O=h.originY+(j+.5)*h.cellH,$=(Math.random()-.5)*6*h.cellW*(1-Y);[0,Math.PI].forEach(X=>{const I=y*(.12+.5*Y*(.4+.6*Math.random()));yt({x:i+$,y:O,angle:X,life:I,span:I,speed:(2200+Math.random()*1200)*N.ratio,after:Math.abs(d)*.035+Math.random()*.03,color:se})})}},yn=(i,l)=>{const o=Math.min(N.width,N.height)*N.ratio,u=5+(Math.random()*3|0),y=Math.random()*Math.PI*2;for(let d=0;d<u;d++){const j=o*(.25+Math.random()*.3);yt({x:i,y:l,angle:y+d/u*Math.PI*2+(Math.random()-.5)*.4,life:j,span:j,speed:(700+Math.random()*400)*N.ratio,wiggle:.2,branch:.03,color:m()})}},En=(i,l)=>{const o=F(i,l);o<0||(W(o,1,.08,.8,m()),b.current.clickEffect==="burst"?yn(i,l):bn(i,l))},wn=i=>{for(let l=ae.length-1;l>=0;l--){const o=ae[l];if(o.after>0){o.after-=i;continue}const u=Math.max(1,Math.abs(Math.cos(o.angle))*h.cellW+Math.abs(Math.sin(o.angle))*h.cellH*.6);for(o.carry+=o.speed*i;o.carry>=u&&o.life>0;){o.carry-=u,o.life-=u,o.angle+=(Math.random()-.5)*o.wiggle,o.x+=Math.cos(o.angle)*u,o.y+=Math.sin(o.angle)*u;const y=F(o.x,o.y);if(y<0){o.life=0;break}const d=o.life/o.span;if(W(y,.5+.5*d,.03+Math.random()*.05,.5+.5*d,o.color),o.branch&&Math.random()<o.branch){const j=Math.random()<.5?-1:1,Y=o.life*(.45+Math.random()*.3);yt({x:o.x,y:o.y,angle:o.angle+j*(.5+Math.random()*.5),life:Y,span:o.span,speed:o.speed,wiggle:o.wiggle,color:o.color})}}o.life<=0&&ae.splice(l,1)}},Tn=i=>{const l=b.current;if(_e()||l.speed<=0||!ee)return;Pe+=ee*to*l.speed*i;let o=Math.min(ee,Pe|0);for(Pe-=o;o-- >0;){const d=Math.random()*ee|0;He[d]<0&&(H[d*4]=v(),xe=!0)}const u=Math.max(l.speed,.2);tt+=ee*l.glitchAmount**1.6*no*l.speed*i;let y=Math.min(ee,tt|0);for(tt-=y;y-- >0;){const d=Math.random()*ee|0,j=m(),Y=.45+.55*Math.random(),se=(.04+Math.random()*.26)/u,O=(.45+Math.random()*.6)/u,$=Math.random();if($<.24){const X=d%h.cols,I=$<.015,ve=Math.min(h.cols-X,I?10+(Math.random()*24|0):2+(Math.random()*7|0)),be=(I?.012:.028)/u;for(let te=0;te<ve;te++)W(d+te,Y,se,O,j,te*be)}else W(d,Y,se,O,j)}},Mn=i=>{const l=b.current;if(w.presence<.02||_e()||!ee)return;const o=l.cursorRadius*N.ratio;if(o<1)return;const u=Math.max(0,Math.floor((w.sx-o-h.originX)/h.cellW)),y=Math.min(h.cols-1,Math.floor((w.sx+o-h.originX)/h.cellW)),d=Math.max(0,Math.floor((w.sy-o-h.originY)/h.cellH)),j=Math.min(h.rows-1,Math.floor((w.sy+o-h.originY)/h.cellH)),Y=w.presence*(3+9*w.stir)*i;for(let $=d;$<=j;$++){const X=(h.originY+($+.5)*h.cellH-w.sy)/o;for(let I=u;I<=y;I++){const ve=(h.originX+(I+.5)*h.cellW-w.sx)/o,be=ve*ve+X*X;if(be>=1)continue;const te=$*h.cols+I;He[te]<0&&Math.random()<(1-be)*(1-be)*Y&&(H[te*4]=v(),xe=!0)}}const se=Math.PI*o*o/(h.cellW*h.cellH);nt+=se*w.presence*(.15+4*w.stir)*i;let O=Math.min(512,nt|0);for(nt-=O;O-- >0;){const $=Math.random()*Math.PI*2,X=Math.sqrt(Math.random()),I=(1-X*X)**2;if(Math.random()>I)continue;const ve=F(w.sx+Math.cos($)*X*o,w.sy+Math.sin($)*X*o);ve<0||W(ve,(.3+.7*Math.random())*(.45+.55*w.stir),.02+Math.random()*.08,.35+Math.random()*.4,m())}},Rn=i=>{const l=b.current,o=Math.max(l.speed,.5),u=1-Math.exp(-i/.05);for(let y=0;y<Ie;){const d=$e[y];if(Te[d]>0){Te[d]-=i,y++;continue}let j=Ge[d];if(Ae[d]>0?(Ae[d]-=i,j=l.smooth?j+(Se[d]-j)*u:Se[d]):j=l.smooth?j*Math.exp(-i*4/Math.max(Xe[d],.05)):0,j<.012&&Ae[d]<=0){Oe(y),xe=!0;continue}Ge[d]=j,Fe[d]-=i,Fe[d]<=0&&(H[d*4]=v(),Fe[d]=(.045+.45*(1-j)*(1-j))*(.6+.8*Math.random())/o),H[d*4+2]=Math.round(j*255),xe=!0,y++}},An=i=>{if(!Ke)return;const l=b.current;let o=!1;for(let u=0;u<ee;u++){const y=Ve[u];if(y<0)continue;const d=ct-y;if(d<0){o=!0;continue}d<i&&Math.random()<(qe[u]<l.density?.45:.12)&&W(u,.4+.5*Math.random(),.02,.35+Math.random()*.35,m());const j=l.smooth?so(d/.35):1;H[u*4+1]=k(u,j),j>=1?Ve[u]=-1:o=!0}xe=!0,o||(Ke=!1)},Et=i=>{if(ze=0,!Ze||document.hidden)return;const l=i<b.current.liveThemeRef?.current?.fastUntil;if(!un(i,De,l?30:void 0)){ze=requestAnimationFrame(Et);return}const o=b.current,u=_e(),y=De?Ue((i-De)/1e3,.001,.08):1/60;if(De=i,ct+=y,u||(ft+=y*o.speed),Ut(),vn(),o.density!==Je){Je=o.density;for(let I=0;I<ee;I++)Ve[I]<0&&(H[I*4+1]=k(I));xe=!0}const d=o.interactive&&w.inside&&!u?1:0;w.presence+=(d-w.presence)*(1-Math.exp(-y/.25)),Math.abs(d-w.presence)<.002&&(w.presence=d);const j=w.sx,Y=w.sy,se=1-Math.exp(-y/.07);w.sx+=(w.x-w.sx)*se,w.sy+=(w.y-w.sy)*se;const O=Math.hypot(w.sx-j,w.sy-Y)/N.ratio/y;w.stir+=(Ue(O/1400,0,1)-w.stir)*(1-Math.exp(-y/.12)),w.stir<.001&&(w.stir=0),An(y),Tn(y),Mn(y),wn(y),Rn(y),a.viewport(0,0,L.width,L.height),a.disable(a.BLEND),a.useProgram(t.program),a.bindVertexArray(fe),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,je),xe&&(a.texSubImage2D(a.TEXTURE_2D,0,0,0,h.cols,h.rows,a.RGBA,a.UNSIGNED_BYTE,H),xe=!1),a.uniform1i(x.uState,1),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,Le),a.uniform1i(x.uAtlas,0),a.uniform2i(x.uCell,h.cellW,h.cellH),a.uniform2i(x.uGrid,h.cols,h.rows),a.uniform1i(x.uAtlasColumns,h.atlasColumns),a.uniform2f(x.uResolution,L.width,L.height),a.uniform2f(x.uOrigin,h.originX,h.originY);const $=o.liveThemeRef?.current;if(a.uniform3fv(x.uBase,$?$.glitchBaseRgb:st(o.baseColor)),a.uniform1f(x.uBaseOpacity,o.baseOpacity),a.uniform3fv(x.uColors,ke),a.uniform1f(x.uEdge,o.edgeFade*Math.min(L.width,L.height)),a.uniform1f(x.uCenter,o.centerFade),a.uniform2f(x.uPointer,w.sx,w.sy),a.uniform1f(x.uRadius,Math.max(1,o.cursorRadius*N.ratio)),a.uniform1f(x.uPresence,w.presence),a.uniform1f(x.uReveal,Math.min(1,o.baseOpacity*3.5)),a.uniform1f(x.uTime,ft),a.uniform1f(x.uFlow,o.flow),a.uniform1f(x.uFlowScale,Math.max(L.width,L.height)*.32),a.uniform1f(x.uScroll,o.scrollParallax?window.scrollY*N.ratio*.35:0),o.backgroundColor){const[I,ve,be]=st(o.backgroundColor);a.uniform4f(x.uBackground,I,ve,be,1)}else a.uniform4f(x.uBackground,0,0,0,0);a.drawArrays(a.TRIANGLES,0,3),!u&&o.speed>0||Ie>0||ae.length>0||Ke||w.presence!==0&&w.presence!==1||w.stir>0?ze=requestAnimationFrame(Et):De=0};function We(){!ze&&Ze&&!document.hidden&&(ze=requestAnimationFrame(Et))}let It=!1;const Pt=()=>{const i=b.current,l=Math.max(1,R.clientWidth),o=Math.max(1,R.clientHeight),u=ln(l,o,i.dpr||window.devicePixelRatio||1);It&&l===N.width&&o===N.height&&u===N.ratio||(It=!0,Object.assign(N,{width:l,height:o,ratio:u}),L.width=Math.max(1,Math.round(N.width*N.ratio)),L.height=Math.max(1,Math.round(N.height*N.ratio)),Ut(),h.cols&&Nt(),We())},Dt=i=>{const l=R.getBoundingClientRect(),o=i.clientX-l.left,u=i.clientY-l.top;w.inside=o>=0&&u>=0&&o<=l.width&&u<=l.height,w.x=o*N.ratio,w.y=u*N.ratio,(w.fresh||w.presence<.02)&&(w.sx=w.x,w.sy=w.y,w.fresh=!1)},Ot=i=>{Dt(i),We()},Bt=i=>{Dt(i);const l=b.current;!w.inside||l.clickEffect==="none"||_e()||!ee||(En(w.x,w.y),We())},dt=i=>{i.pointerType!=="mouse"&&(w.inside=!1)},Gt=()=>{w.inside=!1,We()},Xt=()=>{De=0,We()},qt=()=>{Q="",We()},Ht=new ResizeObserver(Pt);Ht.observe(R);const $t=new IntersectionObserver(i=>{Ze=i.some(l=>l.isIntersecting),Ze&&(De=0,We())});return $t.observe(R),window.addEventListener("pointermove",Ot,{passive:!0}),window.addEventListener("pointerdown",Bt,{passive:!0}),window.addEventListener("pointerup",dt,{passive:!0}),window.addEventListener("pointercancel",dt,{passive:!0}),document.documentElement.addEventListener("pointerleave",Gt),document.addEventListener("visibilitychange",Xt),document.fonts?.addEventListener?.("loadingdone",qt),Pt(),S.current=We,()=>{T=!1,cancelAnimationFrame(ze),S.current=null,Ht.disconnect(),$t.disconnect(),window.removeEventListener("pointermove",Ot),window.removeEventListener("pointerdown",Bt),window.removeEventListener("pointerup",dt),window.removeEventListener("pointercancel",dt),document.documentElement.removeEventListener("pointerleave",Gt),document.removeEventListener("visibilitychange",Xt),document.fonts?.removeEventListener?.("loadingdone",qt),a.deleteTexture(Le),a.deleteTexture(je),a.deleteVertexArray(fe),a.deleteProgram(t.program),queueMicrotask(()=>{L.isConnected||a.getExtension("WEBGL_lose_context")?.loseContext()})}},[]),C.useEffect(()=>{S.current?.()}),C.useEffect(()=>{const R=ce?.current;if(!R)return;const L=()=>S.current?.();return R.listeners.add(L),()=>{R.listeners.delete(L)}},[ce]),n.jsx("div",{ref:B,className:`letter-glitch${le?` ${le}`:""}`,style:ue,...Re,children:n.jsx("canvas",{ref:we,className:"letter-glitch-canvas","aria-hidden":"true"})})};function _t(e,r,c){return Math.min(c,Math.max(r,e))}function lo(e,r,c){const s=_t((c-e)/Math.max(1e-6,r-e),0,1);return s*s*(3-2*s)}function uo(e){const r=String(e).trim().replace(/^#/,""),c=r.length===3?r[0]+r[0]+r[1]+r[1]+r[2]+r[2]:r.slice(0,6),s=parseInt(c,16);return Number.isNaN(s)?[0,0,0]:[(s>>16&255)/255,(s>>8&255)/255,(s&255)/255]}function Qe([e,r,c]){const s=p=>Math.round(_t(p,0,1)*255).toString(16).padStart(2,"0");return`#${s(e)}${s(r)}${s(c)}`}function Ct(e){return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function Lt(e){const r=_t(e,0,1);return r<=.0031308?r*12.92:1.055*Math.pow(r,1/2.4)-.055}function fo([e,r,c]){const s=Ct(e),p=Ct(r),M=Ct(c),E=Math.cbrt(.4122214708*s+.5363325363*p+.0514459929*M),A=Math.cbrt(.2119034982*s+.6806995451*p+.1073969566*M),g=Math.cbrt(.0883024619*s+.2817188376*p+.6299787005*M);return[.2104542553*E+.793617785*A-.0040720468*g,1.9779984951*E-2.428592205*A+.4505937099*g,.0259040371*E+.7827717662*A-.808675766*g]}function Be([e,r,c]){const s=e+.3963377774*r+.2158037573*c,p=e-.1055613458*r-.0638541728*c,M=e-.0894841775*r-1.291485548*c,E=s*s*s,A=p*p*p,g=M*M*M;return[Lt(4.0767416621*E-3.3077115913*A+.2309699292*g),Lt(-1.2684380046*E+2.6097574011*A-.3413193965*g),Lt(-.0041960863*E-.7034186147*A+1.707614701*g)]}function St(e,r,c,s=[0,0,0]){return s[0]=e[0]+(r[0]-e[0])*c,s[1]=e[1]+(r[1]-e[1])*c,s[2]=e[2]+(r[2]-e[2])*c,s}function ut(e){return fo(uo(e))}function ho(e,r,c=260){if(!e||!e.length)return null;if(e.length===1||r<=e[0].top)return{from:e[0].theme,to:e[0].theme,weight:0,activeId:e[0].id};const s=e[e.length-1];if(r>=s.bottom)return{from:s.theme,to:s.theme,weight:0,activeId:s.id};for(let p=0;p<e.length-1;p++){const M=e[p],E=e[p+1],A=(M.bottom+E.top)*.5,g=Math.max(48,Math.min(c,(M.bottom-M.top)*.42,(E.bottom-E.top)*.42));if(r<A-g)return{from:M.theme,to:M.theme,weight:0,activeId:M.id};if(r<=A+g){const P=lo(A-g,A+g,r);return{from:M.theme,to:E.theme,weight:P,activeId:P<.5?M.id:E.id}}}return{from:s.theme,to:s.theme,weight:0,activeId:s.id}}const hn={robco:{id:"neutral",presetId:"robco",label:"烟熏磷灰",bg:"#0d1110",surface:"#141a18",fg:"#cfd8d4",muted:"#879690",subtle:"#5e6d67",line:"#25302c",accent:"#b6c8c1",asciiColors:["#141c1a","#8fa39b","#3a4a44"],glitchBase:"#687a73",glitchColors:["#232f2b","#b0c4bc"]},parchment:{id:"neutral",presetId:"parchment",label:"旧纸暖磷灰",bg:"#12100e",surface:"#1b1815",fg:"#ddd6c8",muted:"#948b7d",subtle:"#696156",line:"#302b24",accent:"#cfc4b0",asciiColors:["#1c1814","#b4a892","#524a3f"],glitchBase:"#786f62",glitchColors:["#302a22","#cfc4b0"]},steel:{id:"neutral",presetId:"steel",label:"工业冷钢青",bg:"#0c1014",surface:"#131a20",fg:"#d0dae0",muted:"#7f929e",subtle:"#576873",line:"#23303a",accent:"#9eb3bf",asciiColors:["#121b22","#89a2b0","#384c59"],glitchBase:"#58707e",glitchColors:["#21303a","#9eb3bf"]},titanium:{id:"neutral",presetId:"titanium",label:"压暗钛银灰",bg:"#0b0c0d",surface:"#131517",fg:"#ccd0d5",muted:"#7d838c",subtle:"#565b63",line:"#24272c",accent:"#9da3ab",asciiColors:["#141619","#828891","#3b4047"],glitchBase:"#595f68",glitchColors:["#23262b","#9da3ab"]},moss:{id:"neutral",presetId:"moss",label:"军工暗苔灰",bg:"#0c0f0c",surface:"#141914",fg:"#cfd6cc",muted:"#7e8a7b",subtle:"#566154",line:"#242e23",accent:"#9eab9a",asciiColors:["#141a13","#83917f","#384536"],glitchBase:"#5a6957",glitchColors:["#222c21","#9eab9a"]}},xt={neutral:hn.robco,infodemic:{id:"infodemic",label:"数流 · 靛蓝",bg:"#131627",surface:"#1b1f37",fg:"#e5e8f8",muted:"#99a1c4",subtle:"#6d769c",line:"#333a5c",accent:"#bdc6ff",asciiColors:["#181c36","#9eaaff","#4854a8"],glitchBase:"#6879d0",glitchColors:["#2d356b","#bdc6ff"]},stayhuman:{id:"stayhuman",label:"最后一个人类 · 终端绿",bg:"#09120c",surface:"#121f16",fg:"#dce8dd",muted:"#8da690",subtle:"#5f7962",line:"#243a2a",accent:"#8cff6a",asciiColors:["#122614","#52d63a","#265c21"],glitchBase:"#32a82e",glitchColors:["#163317","#7dff66"]},internship:{id:"internship",label:"封神开天 · 战棋青金",bg:"#0f1823",surface:"#172434",fg:"#e7ebf0",muted:"#95a5b8",subtle:"#65788e",line:"#293c52",accent:"#e2be78",asciiColors:["#162638","#d4ae6a","#3a5a7a"],glitchBase:"#4f769d",glitchColors:["#203850","#e2be78"]}},at=["bg","surface","fg","muted","subtle","line","accent","glitchBase"];function kt(e){const r={};for(const p of at)r[p]=ut(e[p]);const c=(e.asciiColors||xt.neutral.asciiColors).map(ut),s=(e.glitchColors||xt.neutral.glitchColors).map(ut);return{...e,lab:r,asciiLab:c,glitchColorsLab:s}}const gt=Object.fromEntries(Object.entries(hn).map(([e,r])=>[e,kt(r)])),mo=Object.values(gt),mn=Object.fromEntries(Object.entries(xt).map(([e,r])=>[e,kt(r)])),po="neutral",ye=mn[po];function sn(e){return e?typeof e=="string"?mn[e]||ye:e.lab?e:kt({...xt.neutral,...e}):ye}const go=C.memo(function({paused:r,liveThemeRef:c}){const s=C.useRef(null),[p,M]=C.useState(!1);return C.useEffect(()=>{const E=s.current;if(!E||p)return;const A=new IntersectionObserver(g=>{g.some(P=>P.isIntersecting)&&(M(!0),A.disconnect())},{rootMargin:"280px 0px"});return A.observe(E),()=>A.disconnect()},[p]),n.jsx("div",{ref:s,className:"scrolling-background","aria-hidden":"true",children:p&&n.jsx("div",{className:"glitch-background-stage",children:n.jsx(co,{glitchColors:ye.glitchColors,baseColor:ye.glitchBase,liveThemeRef:c,scrollParallax:!0,glitchAmount:1,speed:1,flow:.5,clickEffect:"tear",spacing:.7,baseOpacity:.37,centerFade:.57,fontFamily:"JetBrains, monospace",dpr:1,paused:r,intro:!1})})})}),vt=8,xo=.16,vo=45e-5;function bo(e=ye){const r={version:0,fastUntil:0,activeId:e.id,asciiLab:new Float32Array(vt*3),asciiCount:e.asciiLab.length,glitchBaseRgb:new Float32Array(3),glitchColorsFlat:new Float32Array(vt*3),glitchColorCount:e.glitchColorsLab.length,bgRgb:new Float32Array(3),listeners:new Set};return pn(r,e.lab,e.asciiLab,e.glitchColorsLab),r}function pn(e,r,c,s){const p=Be(r.bg);e.bgRgb[0]=p[0],e.bgRgb[1]=p[1],e.bgRgb[2]=p[2];const M=Be(r.glitchBase);e.glitchBaseRgb[0]=M[0],e.glitchBaseRgb[1]=M[1],e.glitchBaseRgb[2]=M[2],e.asciiCount=Math.min(vt,c.length);for(let E=0;E<e.asciiCount;E++)e.asciiLab[E*3]=c[E][0],e.asciiLab[E*3+1]=c[E][1],e.asciiLab[E*3+2]=c[E][2];e.glitchColorCount=Math.min(vt,s.length);for(let E=0;E<e.glitchColorCount;E++){const A=Be(s[E]);e.glitchColorsFlat[E*3]=A[0],e.glitchColorsFlat[E*3+1]=A[1],e.glitchColorsFlat[E*3+2]=A[2]}e.version+=1}function cn(e){const r={};for(const c of at)r[c]=[...e.lab[c]];return{lab:r,asciiLab:e.asciiLab.map(c=>[...c]),glitchColorsLab:e.glitchColorsLab.map(c=>[...c])}}function yo(e,r){const c=Qe(Be(r.bg));e.style.setProperty("--bg",c),e.style.setProperty("--surface",Qe(Be(r.surface))),e.style.setProperty("--fg",Qe(Be(r.fg))),e.style.setProperty("--muted",Qe(Be(r.muted))),e.style.setProperty("--subtle",Qe(Be(r.subtle))),e.style.setProperty("--line",Qe(Be(r.line))),e.style.setProperty("--accent",Qe(Be(r.accent))),document.documentElement.style.backgroundColor=c}function Eo(e,r={}){const{reduced:c=!1,autoTheme:s=!0,customAccent:p=null,customBackground:M=null,themeRegistry:E=null}=r,A=C.useRef(null);A.current||(A.current=bo(ye));const g=C.useRef(null),P=C.useRef(!1),D=C.useRef({reduced:c,autoTheme:s,customAccent:p,customBackground:M,themeRegistry:E});return D.current={reduced:c,autoTheme:s,customAccent:p,customBackground:M,themeRegistry:E},C.useEffect(()=>{const q=e.current;if(!q)return;const V=A.current;let he=[],re=0,K=0,ie=window.scrollY,me=performance.now();g.current||(g.current=cn(ye));const U=g.current,_=cn(ye),ce=S=>{const G=D.current.themeRegistry;return G&&G[S]?sn(G[S]):sn(S)},Ee=()=>{const S=[...q.querySelectorAll("[data-theme-section]")],G=window.scrollY;he=S.map(f=>{const b=f.getBoundingClientRect(),R=f.getAttribute("data-theme-section")||"neutral";return{id:f.id||R,themeId:R,top:b.top+G,bottom:b.bottom+G,theme:ce(R)}}).sort((f,b)=>f.top-b.top)},Me=()=>{const{autoTheme:S,customAccent:G,customBackground:f}=D.current;let b=null;if(S&&he.length){const t=window.scrollY+window.innerHeight*.48,x=Math.min(340,Math.max(160,window.innerHeight*.38));b=ho(he,t,x)}const R=b?b.from:ye,L=b?b.to:ye,a=b?b.weight:0;V.activeId=b?b.activeId:ye.id;for(const t of at)St(R.lab[t],L.lab[t],a,_.lab[t]);for(let t=0;t<_.asciiLab.length;t++){const x=R.asciiLab[t]||R.asciiLab[R.asciiLab.length-1],fe=L.asciiLab[t]||L.asciiLab[L.asciiLab.length-1];St(x,fe,a,_.asciiLab[t])}for(let t=0;t<_.glitchColorsLab.length;t++){const x=R.glitchColorsLab[t]||R.glitchColorsLab[R.glitchColorsLab.length-1],fe=L.glitchColorsLab[t]||L.glitchColorsLab[L.glitchColorsLab.length-1];St(x,fe,a,_.glitchColorsLab[t])}if(f){const t=ut(f);_.lab.bg[0]=t[0],_.lab.bg[1]=t[1],_.lab.bg[2]=t[2]}if(G){const t=ut(G);_.lab.accent[0]=t[0],_.lab.accent[1]=t[1],_.lab.accent[2]=t[2],_.lab.glitchBase[0]=t[0],_.lab.glitchBase[1]=t[1],_.lab.glitchBase[2]=t[2],_.glitchColorsLab[1]&&(_.glitchColorsLab[1][0]=t[0],_.glitchColorsLab[1][1]=t[1],_.glitchColorsLab[1][2]=t[2]),_.asciiLab[1]&&(_.asciiLab[1][0]=t[0],_.asciiLab[1][1]=t[1],_.asciiLab[1][2]=t[2])}},ne=(S,G,f)=>{let b=0;for(let R=0;R<3;R++){const L=Math.abs(G[R]-S[R]);L>b&&(b=L),S[R]=f>=1?G[R]:S[R]+(G[R]-S[R])*f}return b},le=()=>{yo(q,U.lab),pn(V,U.lab,U.asciiLab,U.glitchColorsLab),V.listeners.forEach(S=>S())},ue=S=>{re=0;const G=window.scrollY,f=Math.max(5,S-me);Math.abs(G-ie)>1.6*f&&(V.fastUntil=S+100),ie=G,me=S;const b=S<V.fastUntil?62:22;if(!D.current.reduced&&K&&S-K<b){re=requestAnimationFrame(ue);return}Me();const R=D.current.reduced,L=K?Math.min(.08,Math.max(.001,(S-K)/1e3)):1/60;K=S;const a=R?1:1-Math.exp(-L/xo);let t=0;for(const x of at)t=Math.max(t,ne(U.lab[x],_.lab[x],a));for(let x=0;x<U.asciiLab.length;x++)t=Math.max(t,ne(U.asciiLab[x],_.asciiLab[x],a));for(let x=0;x<U.glitchColorsLab.length;x++)t=Math.max(t,ne(U.glitchColorsLab[x],_.glitchColorsLab[x],a));if(t===0){K=0;return}if(R||t<vo){for(const x of at)ne(U.lab[x],_.lab[x],1);for(let x=0;x<U.asciiLab.length;x++)ne(U.asciiLab[x],_.asciiLab[x],1);for(let x=0;x<U.glitchColorsLab.length;x++)ne(U.glitchColorsLab[x],_.glitchColorsLab[x],1);le(),K=0;return}le(),re=requestAnimationFrame(ue)},Re=()=>{re||(re=requestAnimationFrame(ue))},B=()=>{Ee(),Re()},we=new ResizeObserver(B);if(we.observe(q),window.addEventListener("scroll",Re,{passive:!0}),window.addEventListener("resize",B,{passive:!0}),window.addEventListener("freeak:layout",B),Ee(),Me(),!P.current||D.current.reduced){P.current=!0;for(const S of at)ne(U.lab[S],_.lab[S],1);for(let S=0;S<U.asciiLab.length;S++)ne(U.asciiLab[S],_.asciiLab[S],1);for(let S=0;S<U.glitchColorsLab.length;S++)ne(U.glitchColorsLab[S],_.glitchColorsLab[S],1);le()}else Re();return()=>{cancelAnimationFrame(re),we.disconnect(),window.removeEventListener("scroll",Re),window.removeEventListener("resize",B),window.removeEventListener("freeak:layout",B)}},[e,c,s,p,M,E]),A}const wo=[["#projects","项目"],["#about","关于我"],["#contact","联系我"]],To=["home","projects","about","contact"];function Ft({number:e,children:r}){return n.jsx("div",{className:"section-title-block",children:n.jsxs("div",{className:"section-heading",children:[n.jsx("span",{className:"section-number",children:e}),n.jsx("h2",{children:r})]})})}function Mo({project:e,close:r}){const c=C.useRef(null);return C.useEffect(()=>{if(!e)return;const s=c.current,p=document.activeElement;s.showModal();const M=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=M,s.close(),p?.focus()}},[e]),n.jsx("dialog",{ref:c,className:"project-dialog","aria-labelledby":"dialog-title",onCancel:r,onClick:s=>{s.target===s.currentTarget&&r()},children:e&&n.jsxs("div",{className:"dialog-content",children:[n.jsxs("button",{className:"dialog-close",onClick:r,"aria-label":"关闭项目预览",children:["关闭 ",n.jsx("span",{children:"×"})]}),n.jsxs("p",{className:"eyebrow",children:[e.date," / ",e.context]}),n.jsxs("h2",{id:"dialog-title",children:[e.title,e.english&&n.jsx("span",{children:e.english})]}),n.jsx("img",{src:e.image,alt:e.title+"作品画面"}),n.jsx("p",{children:e.detail}),e.link&&n.jsxs("a",{className:"text-link",href:e.link,target:"_blank",rel:"noreferrer",children:["在 TapTap 查看游戏 ",n.jsx("span",{"aria-hidden":"true",children:"↗"})]})]})})}function _o(){const e=C.useRef(null),r=Sn(),[c,s]=C.useState(()=>(!location.hash||location.hash==="#home")&&!matchMedia("(prefers-reduced-motion: reduce)").matches),[p,M]=C.useState("home"),[E,A]=C.useState(()=>window.scrollY>24),[g,P]=C.useState(null),[D,q]=C.useState(""),[V,he]=C.useState(!1),[re,K]=C.useState(!0),[ie,me]=C.useState("robco"),[U,_]=C.useState(null),[ce,Ee]=C.useState(null),[Me,ne]=Fn(),le=C.useRef(null),ue=C.useCallback(()=>{window.scrollTo({top:0,behavior:"instant"}),s(!1)},[]),Re=C.useMemo(()=>{const f={neutral:gt[ie]||ye};for(const b of jt)b.theme&&(f[b.themeId||b.id]=b.theme);return f},[ie]),B=r||!Me,we=Eo(e,{reduced:B,autoTheme:re,customAccent:U,customBackground:ce,themeRegistry:Re});C.useEffect(()=>{const f=e.current;if(!f)return;let b=0,R=[],L=window.scrollY>24,a="home";const t=()=>{const je=window.scrollY;R=To.map(de=>{const z=document.getElementById(de);return z?{id:de,top:z.getBoundingClientRect().top+je}:null}).filter(Boolean)},x=()=>{b=0;const je=window.scrollY,de=je>24;de!==L&&(L=de,A(de));const z=je+window.innerHeight*.35;let J=a;for(let oe=R.length-1;oe>=0;oe--)if(R[oe].top<z){J=R[oe].id;break}J!==a&&(a=J,M(J))},fe=()=>{b||(b=requestAnimationFrame(x))},pe=()=>{t(),fe()},Le=new ResizeObserver(pe);return Le.observe(f),window.addEventListener("scroll",fe,{passive:!0}),window.addEventListener("resize",pe,{passive:!0}),window.addEventListener("freeak:layout",pe),t(),x(),()=>{Le.disconnect(),window.removeEventListener("scroll",fe),window.removeEventListener("resize",pe),window.removeEventListener("freeak:layout",pe),cancelAnimationFrame(b),clearTimeout(le.current)}},[]);const S=C.useCallback(f=>{Un(f.id)?location.assign(`/?project=${encodeURIComponent(f.id)}`):P(f)},[]);async function G(f){try{await navigator.clipboard.writeText(f),q(`已复制 ${f}`)}catch{q(`请长按或选中复制：${f}`)}clearTimeout(le.current),le.current=setTimeout(()=>q(""),3200)}return jn(B,!!g||c),_n(e,c,B,ue),kn(e,B),C.useEffect(()=>{const f=location.hash;if(!f.startsWith("#project-"))return;const b=document.getElementById(f.slice(1))?.querySelector(".work-cover");if(!b)return;const R=requestAnimationFrame(()=>{location.hash===f&&b.scrollIntoView({behavior:"instant",block:innerWidth>960?"center":"start"})});return()=>cancelAnimationFrame(R)},[]),n.jsxs("div",{ref:e,className:`app ${c?"is-booting":"is-ready"} ${B?"motion-off":""}`,children:[n.jsx("a",{inert:c||void 0,className:"skip-link",href:"#projects",children:"跳转到作品"}),c&&n.jsxs("div",{className:"opening",role:"dialog","aria-modal":"true","aria-label":"作品集开场",children:[n.jsx("div",{className:"opening-panel opening-panel-top"}),n.jsx("div",{className:"opening-panel opening-panel-bottom"}),n.jsx("div",{className:"opening-word-mask",children:n.jsx("div",{className:"opening-word","aria-hidden":"true",children:"freEak".split("").map((f,b)=>n.jsx("span",{children:f},b))})}),n.jsx("div",{className:"opening-rail"}),n.jsxs("div",{className:"opening-meta",children:[n.jsx("span",{children:"GAME / UI / ART"}),n.jsxs("span",{children:[n.jsx("b",{className:"opening-count",children:"0"})," / 100"]}),n.jsx("span",{children:"PORTFOLIO · 2026"})]}),n.jsx("button",{className:"opening-skip",onClick:ue,autoFocus:!0,children:"跳过开场 ↗"})]}),n.jsx("header",{inert:c||void 0,className:`site-header${E?" is-scrolled":""}`,children:n.jsx(Nn,{homeHref:"#home",links:wo,activeHref:`#${p}`})}),n.jsxs("main",{inert:c||void 0,children:[n.jsxs("section",{id:"home",className:"hero","data-theme-section":"neutral","aria-labelledby":"hero-name",children:[n.jsx("div",{className:"hero-ascii","aria-hidden":"true",children:n.jsx(Jn,{colors:ye.asciiColors,liveThemeRef:we,shape:"horizon",characters:" =+xX0S8#@",cellSize:18,density:.68,glow:1,flicker:.28,softness:.38,speed:.55,gradientOpacity:.82,scrambleRadius:.08,fontFamily:"JetBrains, monospace",dpr:1,paused:B})}),n.jsxs("div",{className:"hero-corners","aria-hidden":"true",children:[n.jsx("i",{className:"hc-tl"}),n.jsx("i",{className:"hc-tr"}),n.jsx("i",{className:"hc-bl"}),n.jsx("i",{className:"hc-br"})]}),n.jsxs("div",{className:"hero-inner wrap",children:[n.jsxs("div",{className:"hero-title",children:[n.jsx("p",{children:"PORTFOLIO"}),n.jsxs("h1",{id:"hero-name",children:[n.jsx("span",{className:"hero-line-mask",children:n.jsx("span",{className:"hero-name-motion hero-name-cn",children:"刘一飞"})}),n.jsx("span",{className:"hero-line-mask",children:n.jsx("strong",{className:"hero-name-motion hero-name-en",children:"freEak"})})]})]}),n.jsxs("div",{className:"hero-intro",children:[n.jsx("p",{className:"hero-role",children:"游戏 UI / UX 设计师"}),n.jsxs("div",{children:[n.jsx("p",{children:"12 个月游戏项目设计制作经验，熟悉并参与游戏制作全流程。"}),n.jsx("p",{children:"擅长游戏 UI / UX 设计、视觉规范与 Unity 引擎界面搭建。"})]})]})]}),n.jsx("a",{className:"scroll-cue",href:"#projects","aria-label":"向下浏览作品",children:n.jsx("span",{})})]}),n.jsxs("div",{className:"post-cover",children:[n.jsx(go,{paused:B,liveThemeRef:we}),n.jsxs("section",{id:"projects",className:"projects wrap","aria-labelledby":"projects-heading",children:[n.jsx(Ft,{number:"01",children:n.jsx("span",{id:"projects-heading",children:"游戏项目"})}),n.jsx("div",{className:"project-list",children:jt.map(f=>n.jsx("article",{className:"project",id:"project-"+f.id,"data-theme-section":f.themeId||"neutral",children:n.jsx(Cn,{id:f.id,onOpen:()=>S(f),children:f.id==="infodemic"&&n.jsx(Ln,{paused:B})})},f.id))})]}),n.jsxs("section",{id:"about",className:"about wrap","data-theme-section":"neutral","aria-labelledby":"about-heading",children:[n.jsx(Ft,{number:"02",children:n.jsx("span",{id:"about-heading",children:"关于我"})}),n.jsxs("div",{className:"about-copy",children:[n.jsxs("p",{children:[n.jsx("span",{className:"copy-line-mask",children:n.jsx("span",{className:"copy-line",children:"电子游戏于我而言，寄托着我对“第九艺术”的期许。"})}),n.jsx("span",{className:"copy-line-mask",children:n.jsx("span",{className:"copy-line",children:"同其他艺术形式不同，电子游戏需要玩家参与体验后，才会变得完整——"})})]}),n.jsxs("p",{children:[n.jsx("span",{className:"copy-line-mask",children:n.jsx("span",{className:"copy-line",children:"通过一次次地经历、思考、抉择……"})}),n.jsx("span",{className:"copy-line-mask",children:n.jsx("span",{className:"copy-line",children:"最终每位玩家都能够构建出独属于自己的体验。"})})]})]}),n.jsx(On,{reduced:B,onProject:S})]}),n.jsx("section",{id:"contact",className:"contact","data-theme-section":"neutral","aria-labelledby":"contact-heading",children:n.jsxs("div",{className:"wrap contact-inner",children:[n.jsxs("div",{className:"contact-main",children:[n.jsx(Ft,{number:"03",children:n.jsx("span",{id:"contact-heading",children:"联系我"})}),n.jsx("div",{className:"contact-grid",children:In.map(f=>n.jsxs("div",{className:"contact-item",children:[n.jsx("span",{className:"contact-label",children:f.label}),f.href?n.jsxs("a",{className:"contact-value",href:f.href,children:[f.value,n.jsx("span",{"aria-hidden":"true",children:"↗"})]}):n.jsxs("button",{className:"contact-value",onClick:()=>G(f.value),"aria-label":`复制${f.label} ${f.value}`,children:[f.value,n.jsx("span",{className:"copy-label",children:"复制"})]})]},f.label))})]}),n.jsxs("footer",{className:"site-footer",children:[n.jsx("a",{href:"#home","aria-label":"回到首页",children:"freEak"}),n.jsx("a",{href:"#home",className:"back-top",children:"返回顶部 ↑"}),n.jsx("span",{children:"2026"})]})]})})]})]}),n.jsxs("div",{inert:c||void 0,className:"display-controls",children:[n.jsxs("button",{className:"settings-toggle",onClick:()=>he(!V),"aria-expanded":V,"aria-controls":"display-panel",children:["显示设置 ",n.jsx("span",{"aria-hidden":"true",children:V?"−":"+"})]}),V&&n.jsxs("div",{id:"display-panel",className:"settings-panel",children:[n.jsxs("div",{className:"preset-group",children:[n.jsx("span",{className:"preset-heading",children:"主页中性主色预设"}),n.jsx("div",{className:"preset-grid",children:mo.map(f=>{const b=re&&!U&&!ce&&ie===f.presetId;return n.jsxs("button",{type:"button",className:`preset-chip${b?" is-selected":""}`,onClick:()=>{me(f.presetId),K(!0),_(null),Ee(null)},children:[n.jsx("i",{className:"preset-swatch",style:{backgroundColor:f.accent,boxShadow:`inset 0 0 0 2px ${f.bg}`},"aria-hidden":"true"}),n.jsx("span",{children:f.label})]},f.presetId)})})]}),n.jsxs("label",{children:["随区块变色",n.jsx("input",{type:"checkbox",checked:re,onChange:f=>{const b=f.target.checked;K(b),b&&(_(null),Ee(null))}})]}),n.jsxs("label",{children:["强调色",n.jsx("input",{type:"color",value:U||(gt[ie]||ye).accent,onChange:f=>{K(!1),_(f.target.value)}})]}),n.jsxs("label",{children:["背景色",n.jsx("input",{type:"color",value:ce||(gt[ie]||ye).bg,onChange:f=>{K(!1),Ee(f.target.value)}})]}),n.jsxs("label",{children:["页面动效",n.jsx("input",{type:"checkbox",checked:Me,onChange:f=>ne(f.target.checked)})]}),n.jsx("button",{onClick:()=>{he(!1),s(!0),window.scrollTo({top:0,behavior:"instant"})},children:"重播开场"}),n.jsx("button",{onClick:()=>{me("robco"),K(!0),_(null),Ee(null),ne(!0)},children:"恢复默认"})]})]}),n.jsx("div",{className:`toast ${D?"visible":""}`,role:"status",children:D}),n.jsx(Mo,{project:g,close:()=>P(null)})]})}export{_o as default};
