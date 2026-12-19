import{r as A,j as t}from"./vendor-react-wnQbL4Mc.js";import{u as Ln,a as Sn,b as jn,c as Fn,d as _n,S as kn,P as In}from"./usePortfolioMotion-BTiyNIG4.js";import{P as Nn}from"./PixelEyeOrbit-CESTX4rJ.js";import{b as un,c as fn}from"./backgroundFrames-CVPnzYxY.js";import{h as Un}from"./index-Bv-MvQs_.js";import"./vendor-motion-DCOL9Y0z.js";const Ft=[{id:"infodemic",themeId:"infodemic",date:"2026.10",title:"数流",english:"TheInfodemic",image:"/assets/imgRectangle.png",width:1050,height:595,context:"TapTap 聚光灯 21 天 Game Jam",meta:"2026.10  ·  TapTap 聚光灯 21 天 Game Jam  ｜  玩法讨论 · UI 与美术 · Unity 搭建",description:"我在 Unity 里搭建了拟态电脑桌面与多窗口交互系统，对接程序完成功能联调；同时使用 Tilemap 搭建夜间迷宫，并制作住户房间与人物帧动画。",detail:"游戏的大致流程由大家一起讨论，具体内容和方案由主策划提供。我负责除 CG 外的美术内容，包括界面、场景、人物动画，以及 Unity 里的美术搭建。",link:"https://www.taptap.cn/app/966253?os=pc"},{id:"stayhuman",themeId:"stayhuman",date:"2025.10",title:"最后一个人类",english:"StayHuman",image:"/assets/imgRectangle2.png",width:1050,height:595,context:"TapTap 聚光灯 21 天 Game Jam 入围",meta:"2025.10  ·  TapTap 聚光灯 21 天 Game Jam 入围  ｜  主美 · 探测玩法 · 界面与动效",description:"我设计了终端机内的异常探测交互——玩家结合音效与头像震动反馈，在乱码中定位错误；修复台界面、卡牌消融及日夜切换动效也由我独立制作。",detail:"我参与了游戏前期讨论，并制作 UI、动效等美术资源。程序及引擎接入由团队其他成员完成。"},{id:"internship",themeId:"internship",date:"2026.01",title:"游戏 UI 实习作品",image:"/assets/imgRectangle1.png",width:1050,height:595,context:"上海光粒网络科技有限公司（实习）",meta:"2026.01 – 2026.06  ·  上海光粒网络科技有限公司（实习）  ｜  游戏 UI 美术 · Unity 预制体搭建",description:"我在《封神开天》的 Unity 工程中负责界面还原。武将信息区复用既有功能控件，由我调整预制体（Prefab）层级结构与布局，并进游戏实机核对表现。",detail:"根据团队提供的设计稿，在 Unity 中替换美术素材、重构部分预制体结构、调整布局，并引用已有控件完成界面还原。我也做了横竖屏适配和运行检查。"}],zt=[{date:null,title:"现在",subtitle:"求职中 · 游戏 UI / UX 设计师"},{date:"2026.10",title:"数流",english:"TheInfodemic",subtitle:"TapTap 聚光灯 21 天 Game Jam",description:"主导拟态电脑桌面与多窗口协同 UI 设计，完成 Unity 界面、夜间迷宫 Tilemap 搭建及住户帧动画制作。",projectId:"infodemic"},{date:"2026.06",title:"游戏策划实习",subtitle:"商业化活动与系统体验迭代",description:"参与游戏内付费活动方案设计、图鉴系统交互梳理，以及既有功能模块的体验优化与跟进验收。"},{date:"2026.01",title:"游戏 UI 实习",subtitle:"上海光粒网络科技有限公司 ·《封神开天》",description:"负责 SLG 界面美术资源整理、Unity 预制体（Prefab）结构调整与游戏实机布局还原核对。",projectId:"internship"},{date:"2025.10",title:"最后一个人类",english:"StayHuman",subtitle:"TapTap 聚光灯 Game Jam 入围作品",description:"负责终端机异常探测交互设计、修复台界面绘制，以及卡牌消融与日夜切换动效资源制作。",projectId:"stayhuman"}],Pn=[{label:"微信",value:"FreEak5319",action:"copy"},{label:"手机",value:"18001959541",href:"tel:18001959541"},{label:"邮箱",value:"2286597019@qq.com",href:"mailto:2286597019@qq.com"},{label:"QQ",value:"2286597019",action:"copy"}],Dn=(e,r,l)=>Math.max(r,Math.min(l,e));function Wt(e=Date.now()){return new Date(e+8*36e5).toISOString().slice(0,7).replace("-",".")}function On(){const[e,r]=A.useState(()=>Wt());return A.useEffect(()=>{let l;const s=()=>{clearTimeout(l);const g=Date.now();r(Wt(g));const M=864e5;l=setTimeout(s,M-(g+288e5)%M)};return s(),document.addEventListener("visibilitychange",s),window.addEventListener("pageshow",s),()=>{clearTimeout(l),document.removeEventListener("visibilitychange",s),window.removeEventListener("pageshow",s)}},[]),e}const Bn=A.memo(function({reduced:r,onProject:l}){const s=A.useRef(null),g=On(),[M,E]=A.useState(1),C=A.useMemo(()=>new Map(Ft.map(v=>[v.id,v])),[]);return A.useEffect(()=>{const v=s.current;if(!v)return;let P=0,I=[],G=1;const V=v.querySelector(".tl-axis span");let pe=-1;const de=()=>{const F=window.scrollY;I=[...v.querySelectorAll(".tl-dot")].map(oe=>oe.getBoundingClientRect().top+F+5)},K=()=>{if(P=0,!I.length)return;const oe=window.scrollY+window.innerHeight*(window.innerWidth<760?.35:.45),we=I[0],me=I[I.length-1],ae=Math.max(1,me-we),ge=r?.25:Dn((oe-we)/ae,0,1);if(ge!==pe&&(V.style.transform="scaleY("+ge+")",pe=ge),r){G!==1&&(G=1,E(1));return}let ie=0,Te=1/0;for(let ce=0;ce<I.length;ce++){const z=Math.abs(I[ce]-oe);z<Te&&(Te=z,ie=ce)}ie!==G&&(G=ie,E(ie))},J=()=>{P||(P=requestAnimationFrame(K))},he=()=>{de(),J()},N=new ResizeObserver(()=>{window.dispatchEvent(new Event("freeak:layout")),he()});return N.observe(v),window.addEventListener("scroll",J,{passive:!0}),window.addEventListener("resize",he,{passive:!0}),window.addEventListener("freeak:layout",he),de(),K(),()=>{N.disconnect(),cancelAnimationFrame(P),window.removeEventListener("scroll",J),window.removeEventListener("resize",he),window.removeEventListener("freeak:layout",he)}},[r]),t.jsxs("div",{className:"timeline-v2",ref:s,"aria-label":`个人经历，从 ${g.replace("."," 年 ")} 月到 2025 年 10 月`,children:[t.jsx("div",{className:"tl-axis","aria-hidden":"true",children:t.jsx("span",{})}),t.jsx("div",{className:"tl-rows",children:zt.map((v,P)=>{const I=P===M,G=v.projectId?C.get(v.projectId):null,V=P/Math.max(1,zt.length-1);return t.jsxs("article",{style:{"--tl-age":V*100+"%"},className:`tl-row timeline-fixed${I?" is-active":""}`,children:[t.jsx("time",{className:"tl-date",children:v.date??g}),t.jsx("div",{className:"tl-marker","aria-hidden":"true",children:t.jsx("i",{className:"tl-dot"})}),t.jsxs("div",{className:"tl-content",children:[t.jsxs("div",{className:"tl-head",children:[G?t.jsx("button",{type:"button",className:"tl-title-button",onClick:()=>l(G),children:t.jsxs("h3",{children:[v.title,v.english&&t.jsx("span",{lang:"en",children:v.english})]})}):t.jsxs("h3",{children:[v.title,v.english&&t.jsx("span",{lang:"en",children:v.english})]}),t.jsxs("span",{className:"tl-sub",children:["｜ ",v.subtitle]})]}),v.description&&t.jsx("p",{children:v.description})]})]},v.date??"current")})})]})}),Yt=8,wt=4,Tt=24,Vt=1.2,Kt=.7,Jt=.015,Gn=2.4,gt=60,lt=100,Xn=16,qn=.78,Zt=["#1e3fd8","#f6f8ff","#a5d8ff","#38bdf8"],Qt=" =+xX0S8#@",en='"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',Hn={horizon:0,pinch:1,rise:2,eclipse:3},$n={none:0,wave:1,burst:2},zn=`#version 300 es
out vec2 vUv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,dn=`
float hash12(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
`,Wn=`#version 300 es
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
${dn}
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
}`,hn=`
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
${dn}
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
`,Yn=`#version 300 es
precision highp float;
uniform float uDownscale;
in vec2 vUv;
out vec4 outColor;
${hn}
void main() {
  outColor = glyphAt(gl_FragCoord.xy * uDownscale);
}`,Vn=`#version 300 es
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
}`,Kn=`#version 300 es
precision highp float;
uniform sampler2D uHalo;
uniform float uGlow;
uniform float uGradient;
uniform float uGrain;
uniform float uFrame;
in vec2 vUv;
out vec4 outColor;
${hn}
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
}`,Le=(e,r,l)=>Math.min(l,Math.max(r,e)),Mt=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,Jn=([e,r,l])=>{const s=Mt(e),g=Mt(r),M=Mt(l),E=Math.cbrt(.4122214708*s+.5363325363*g+.0514459929*M),C=Math.cbrt(.2119034982*s+.6806995451*g+.1073969566*M),v=Math.cbrt(.0883024619*s+.2817188376*g+.6299787005*M);return[.2104542553*E+.793617785*C-.0040720468*v,1.9779984951*E-2.428592205*C+.4505937099*v,.0259040371*E+.7827717662*C-.808675766*v]},tn=(e,r,l)=>{const s=e.createShader(r);return s?(e.shaderSource(s,l),e.compileShader(s),e.getShaderParameter(s,e.COMPILE_STATUS)?s:(e.deleteShader(s),null)):null},mt=(e,r)=>{const l=tn(e,e.VERTEX_SHADER,zn),s=tn(e,e.FRAGMENT_SHADER,r),g=e.createProgram();if(!l||!s||!g)return null;if(e.attachShader(g,l),e.attachShader(g,s),e.linkProgram(g),e.deleteShader(l),e.deleteShader(s),!e.getProgramParameter(g,e.LINK_STATUS))return e.deleteProgram(g),null;const M={},E=e.getProgramParameter(g,e.ACTIVE_UNIFORMS);for(let C=0;C<E;C++){const v=e.getActiveUniform(g,C);if(!v)continue;const P=v.name.replace(/\[0\]$/,"");M[P]=e.getUniformLocation(g,P)}return{program:g,uniforms:M}},Rt=(e,r)=>({textures:Array.from({length:r},()=>{const s=e.createTexture();return e.bindTexture(e.TEXTURE_2D,s),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),s}),framebuffer:e.createFramebuffer(),width:0,height:0}),At=(e,r,l,s)=>{r.width===l&&r.height===s||(r.width=l,r.height=s,e.bindFramebuffer(e.FRAMEBUFFER,r.framebuffer),r.textures.forEach((g,M)=>{e.bindTexture(e.TEXTURE_2D,g),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,l,s,0,e.RGBA,e.UNSIGNED_BYTE,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+M,e.TEXTURE_2D,g,0)}),e.bindFramebuffer(e.FRAMEBUFFER,null))},nn=(e,r,l)=>{const s=[...new Set([...r].filter(I=>I!==`
`&&I!=="\r"))];s.length||s.push(" ");const g=`300 ${Math.round(lt*qn)}px ${l}`,M=Math.min(Xn,s.length),E=Math.ceil(s.length/M),C=document.createElement("canvas");C.width=gt*M,C.height=lt*E;const v=C.getContext("2d");v&&(v.font=g,v.textAlign="center",v.textBaseline="middle",v.fillStyle="#fff",s.forEach((I,G)=>{const V=G%M,pe=Math.floor(G/M);v.fillText(I,V*gt+gt/2,pe*lt+lt/2+3)}));const P=e.createTexture();return e.bindTexture(e.TEXTURE_2D,P),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE,C),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),{texture:P,count:s.length,grid:[M,E]}},Zn=({colors:e=Zt,shape:r="horizon",characters:l=Qt,cellSize:s=18,density:g=.8,glyphOpacity:M=.85,glow:E=.2,depthOfField:C=0,flicker:v=.2,softness:P=.5,scale:I=1,flow:G=.5,speed:V=1,gradientOpacity:pe=.9,grain:de=.08,variation:K=0,mouseInteraction:J=!0,scrambleRadius:he=.1,clickEffect:N="wave",intro:F=!0,lightMode:oe=!1,fontFamily:we=en,liveThemeRef:me=null,dpr:ae,paused:ge=!1,className:ie="",style:Te,...ce})=>{const z=A.useRef(null),L=A.useRef(null),O=A.useRef(null),X=(Array.isArray(e)&&e.length?e:Zt).slice(0,Yt),i={colors:X.length>1?X:[X[0],X[0]],shape:Hn[r]??0,characters:l||Qt,cellSize:Le(s,6,64),density:Le(g,0,1),glyphOpacity:Le(M,0,1),glow:Le(E,0,2),depthOfField:Le(C,0,1),flicker:Le(v,0,1),softness:Le(P,0,1),scale:Le(I,.4,2.5),flow:Le(G,0,2),speed:Math.max(0,V),gradientOpacity:Le(pe,0,1),grain:Le(de,0,.4),variation:Math.max(0,K),mouseInteraction:J,scrambleRadius:Le(he,.02,.4),clickEffect:$n[N]??1,intro:F,lightMode:oe,fontFamily:we||en,liveThemeRef:me,paused:ge,dpr:ae},x=A.useRef(i);return x.current=i,A.useEffect(()=>{const R=z.current,a=L.current,n=a?.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!R||!a||!n)return;const u=mt(n,Wn),le=mt(n,Yn),ue=mt(n,Vn),ve=mt(n,Kn);if(!u||!le||!ue||!ve)return;const Ge=n.createVertexArray(),Me=Rt(n,2),q=Rt(n,1),Z=Rt(n,1),re=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),Ne=new Map,st=T=>{const b=String(T),p=Ne.get(b);if(p)return p;let _=[0,0,0];if(re){re.clearRect(0,0,1,1),re.fillStyle="#000000",re.fillStyle=b,re.fillRect(0,0,1,1);const[S,W,Oe]=re.getImageData(0,0,1,1).data;_=[S/255,W/255,Oe/255]}return Ne.set(b,_),_},bt=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,Fe=()=>x.current.paused||bt,k={width:1,height:1,ratio:1},m=new Float32Array(Yt*3),w=new Float32Array(wt*4),se=[],_e=new Float32Array(Tt*4),xe=[],Q={x:0,y:0,inside:!1};let ee=null,tt="",it="",ke=-1,te=2,H=0,Xe=0,Se=x.current.intro&&!Fe()?0:1,Ce=0,qe=0,je=0,Re=0,He=!0,Ve=!1;const Ke=()=>{const T=x.current,b=`${T.fontFamily}|${T.characters}`;b===tt&&ee||(tt=b,ee&&n.deleteTexture(ee.texture),ee=nn(n,T.characters,T.fontFamily),document.fonts?.load?.(`300 64px ${T.fontFamily}`,T.characters).then(()=>{Ve||tt!==b||(ee&&n.deleteTexture(ee.texture),ee=nn(n,T.characters,T.fontFamily),Ue())},()=>{}))},$e=()=>{const T=x.current,b=T.liveThemeRef?.current;if(b){if(b.version===ke)return;ke=b.version,te=Math.max(2,b.asciiCount),m.set(b.asciiLab);return}const p=T.colors.join(",");p!==it&&(it=p,te=T.colors.length,T.colors.forEach((_,S)=>m.set(Jn(st(_)),S*3)))},ze=(T,b,p)=>{if(!ee)return;const _=x.current,S=T.uniforms,W=_.cellSize*k.ratio,Oe=W*(gt/lt);n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,Me.textures[0]),n.uniform1i(S.uField,0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,Me.textures[1]),n.uniform1i(S.uAux,1),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,ee.texture),n.uniform1i(S.uAtlas,2),n.uniform2f(S.uResolution,b,p),n.uniform2f(S.uCell,Oe,W),n.uniform2f(S.uOffset,(b-Math.ceil(b/Oe)*Oe)/2,(p-Math.ceil(p/W)*W)/2),n.uniform2f(S.uAtlasGrid,ee.grid[0],ee.grid[1]),n.uniform1f(S.uCount,ee.count),n.uniform1f(S.uDensity,_.density),n.uniform1f(S.uOpacity,_.glyphOpacity),n.uniform1f(S.uFlicker,Fe()?0:_.flicker),n.uniform1f(S.uDepth,_.depthOfField),n.uniform1f(S.uGlyphTime,Xe),n.uniform1f(S.uSeedValue,_.variation),n.uniform1f(S.uLight,_.lightMode?1:0)},Ue=()=>{const T=x.current,b=k.width/k.height;Ke(),$e(),n.bindVertexArray(Ge),n.disable(n.BLEND),n.bindFramebuffer(n.FRAMEBUFFER,Me.framebuffer),n.drawBuffers([n.COLOR_ATTACHMENT0,n.COLOR_ATTACHMENT1]),n.viewport(0,0,Me.width,Me.height),n.useProgram(u.program);const p=u.uniforms;n.uniform1f(p.uAspect,b),n.uniform1f(p.uTime,H),n.uniform1i(p.uShape,T.shape),n.uniform3fv(p.uRamp,m),n.uniform1i(p.uCount,te),n.uniform1f(p.uScale,T.scale),n.uniform1f(p.uSoftness,T.softness),n.uniform1f(p.uFlow,T.flow),n.uniform2f(p.uSeed,T.variation*3.17,T.variation*1.91),n.uniform4fv(p.uTrail,_e),n.uniform1f(p.uRadius,T.scrambleRadius),n.uniform4fv(p.uClicks,w),n.uniform1i(p.uClickEffect,T.clickEffect),n.uniform1f(p.uIntro,Se),n.uniform1f(p.uFrame,Ce),n.drawArrays(n.TRIANGLES,0,3);const _=T.glow>.001;_&&(n.bindFramebuffer(n.FRAMEBUFFER,q.framebuffer),n.drawBuffers([n.COLOR_ATTACHMENT0]),n.viewport(0,0,q.width,q.height),n.useProgram(le.program),ze(le,a.width,a.height),n.uniform1f(le.uniforms.uDownscale,a.width/q.width),n.drawArrays(n.TRIANGLES,0,3),n.useProgram(ue.program),n.activeTexture(n.TEXTURE0),n.uniform1i(ue.uniforms.uSource,0),n.bindFramebuffer(n.FRAMEBUFFER,Z.framebuffer),n.bindTexture(n.TEXTURE_2D,q.textures[0]),n.uniform2f(ue.uniforms.uStep,1/q.width,0),n.drawArrays(n.TRIANGLES,0,3),n.bindFramebuffer(n.FRAMEBUFFER,q.framebuffer),n.bindTexture(n.TEXTURE_2D,Z.textures[0]),n.uniform2f(ue.uniforms.uStep,0,1/q.height),n.drawArrays(n.TRIANGLES,0,3)),n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,a.width,a.height),n.useProgram(ve.program),ze(ve,a.width,a.height);const S=ve.uniforms;n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,q.textures[0]),n.uniform1i(S.uHalo,3),n.uniform1f(S.uGlow,_?T.glow:0),n.uniform1f(S.uGradient,T.gradientOpacity),n.uniform1f(S.uGrain,T.grain),n.uniform1f(S.uFrame,Ce),n.drawArrays(n.TRIANGLES,0,3)};let Je=!1;const ct=()=>{const T=x.current,b=Math.max(1,R.clientWidth),p=Math.max(1,R.clientHeight),_=un(b,p,T.dpr||window.devicePixelRatio||1);if(Je&&b===k.width&&p===k.height&&_===k.ratio)return;Je=!0,Object.assign(k,{width:b,height:p,ratio:_}),a.width=Math.max(1,Math.round(k.width*k.ratio)),a.height=Math.max(1,Math.round(k.height*k.ratio)),At(n,Me,Math.max(1,Math.round(a.width/2)),Math.max(1,Math.round(a.height/2)));const S=Math.max(1,Math.round(a.width/4)),W=Math.max(1,Math.round(a.height/4));At(n,q,S,W),At(n,Z,S,W),Ue(),Pe()},dt=T=>{for(xe.forEach(b=>{b.age+=T});xe.length&&xe[xe.length-1].age>Kt;)xe.pop();for(let b=0;b<Tt;b++){const p=xe[b];if(!p){_e[b*4+2]=0;continue}const _=1-p.age/Kt;_e.set([p.x,p.y,_*_,0],b*4)}for(se.forEach(b=>{b.age+=T});se.length&&se[se.length-1].age>Vt;)se.pop();for(let b=0;b<wt;b++){const p=se[b];if(!p){w[b*4+3]=0;continue}const _=p.age/Vt,S=Math.min(1,p.age/.08)*(1-_)*(1-_);w.set([p.x,p.y,p.age,S],b*4)}},Ze=T=>{if(je=0,Ve||!He||document.hidden)return;const b=T<x.current.liveThemeRef?.current?.fastUntil;if(!fn(T,Re,b?30:void 0)){je=requestAnimationFrame(Ze);return}const p=x.current,_=Fe(),S=Re?Le((T-Re)/1e3,.001,.08):1/60;Re=T,_||(H+=S*p.speed*.5,Xe+=S*Math.max(p.speed,.15)),Se<1&&(Se=Math.min(1,Se+S/Gn)),qe+=S,!_&&qe>1/24&&(qe=0,Ce=(Ce+1)%97),dt(S),Ue(),!_||Se<1||se.length>0||xe.length>0?je=requestAnimationFrame(Ze):Re=0};function Pe(){!je&&!Ve&&He&&!document.hidden&&(je=requestAnimationFrame(Ze))}const nt=T=>{const b=R.getBoundingClientRect(),p=(T.clientX-b.left)/Math.max(1,b.width),_=1-(T.clientY-b.top)/Math.max(1,b.height),S=b.width/Math.max(1,b.height);Q.inside=p>=0&&p<=1&&_>=0&&_<=1,Q.x=(p-.5)*S,Q.y=_-.5},ot=T=>{nt(T);const b=x.current;if(!Q.inside||!b.mouseInteraction||Fe())return;const p=xe[0],_=p?Math.hypot(Q.x-p.x,Q.y-p.y):1/0;if(!(_<Jt)){if(p&&p.age<.1){const S=Math.min(6,Math.floor(_/(Jt*2)));for(let W=1;W<=S;W++){const Oe=W/(S+1);xe.unshift({x:p.x+(Q.x-p.x)*Oe,y:p.y+(Q.y-p.y)*Oe,age:0})}}xe.unshift({x:Q.x,y:Q.y,age:0}),xe.length=Math.min(xe.length,Tt),Pe()}},be=T=>{nt(T);const b=x.current;!Q.inside||!b.clickEffect||Fe()||(se.unshift({x:Q.x,y:Q.y,age:0}),se.length>wt&&se.pop(),Pe())},We=()=>{Re=0,Pe()},De=new ResizeObserver(ct);De.observe(R);const Qe=new IntersectionObserver(T=>{He=T.some(b=>b.isIntersecting),He&&(Re=0,Pe())});return Qe.observe(R),window.addEventListener("pointermove",ot,{passive:!0}),window.addEventListener("pointerdown",be,{passive:!0}),document.addEventListener("visibilitychange",We),ct(),O.current=Pe,()=>{Ve=!0,cancelAnimationFrame(je),O.current=null,De.disconnect(),Qe.disconnect(),window.removeEventListener("pointermove",ot),window.removeEventListener("pointerdown",be),document.removeEventListener("visibilitychange",We),[Me,q,Z].forEach(T=>{T.textures.forEach(b=>n.deleteTexture(b)),n.deleteFramebuffer(T.framebuffer)}),ee&&n.deleteTexture(ee.texture),n.deleteVertexArray(Ge),[u,le,ue,ve].forEach(T=>n.deleteProgram(T.program)),queueMicrotask(()=>{a.isConnected||n.getExtension("WEBGL_lose_context")?.loseContext()})}},[]),A.useEffect(()=>{O.current?.()}),A.useEffect(()=>{const R=me?.current;if(!R)return;const a=()=>O.current?.();return R.listeners.add(a),()=>{R.listeners.delete(a)}},[me]),t.jsx("div",{ref:z,className:`gradient-ascii-container${ie?` ${ie}`:""}`,style:Te,...ce,children:t.jsx("canvas",{ref:L,className:"gradient-ascii-canvas","aria-hidden":"true"})})},on="ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$&*()-_+=/[]{};:<>.,0123456789",an="ui-monospace, 'SF Mono', 'JetBrains Mono', Menlo, Consolas, 'Liberation Mono', monospace",Qn=["#ffffff","#61dca3"],eo=["#18181b","#0f9f6e"],pt=8,to=1.4,no=.2,oo=.1,ao=48,ro=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,so=`#version 300 es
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
}`,Ie=(e,r,l)=>Math.min(l,Math.max(r,e)),io=e=>{const r=Ie(e,0,1);return r*r*r*(r*(r*6-15)+10)},rn=(e,r,l)=>{const s=e.createShader(r);return s?(e.shaderSource(s,l),e.compileShader(s),e.getShaderParameter(s,e.COMPILE_STATUS)?s:(e.deleteShader(s),null)):null},co=e=>{const r=rn(e,e.VERTEX_SHADER,ro),l=rn(e,e.FRAGMENT_SHADER,so),s=e.createProgram();if(!r||!l||!s)return null;if(e.attachShader(s,r),e.attachShader(s,l),e.linkProgram(s),e.deleteShader(r),e.deleteShader(l),!e.getProgramParameter(s,e.LINK_STATUS))return e.deleteProgram(s),null;const g={},M=e.getProgramParameter(s,e.ACTIVE_UNIFORMS);for(let E=0;E<M;E++){const C=e.getActiveUniform(s,E);if(!C)continue;const v=C.name.replace(/\[0\]$/,"");g[v]=e.getUniformLocation(s,v)}return{program:s,uniforms:g}},lo=({glitchColors:e,baseColor:r,characters:l=on,fontFamily:s=an,fontSize:g=14,spacing:M=.6,density:E=.9,baseOpacity:C=.16,glitchAmount:v=.5,speed:P=1,smooth:I=!0,interactive:G=!0,cursorRadius:V=140,clickEffect:pe="tear",flow:de=.5,edgeFade:K=0,centerFade:J=0,intro:he=!0,lightMode:N=!1,backgroundColor:F,liveThemeRef:oe=null,scrollParallax:we=!1,dpr:me,paused:ae=!1,className:ge="",style:ie,...Te})=>{const ce=A.useRef(null),z=A.useRef(null),L=A.useRef(null),X={colors:((Array.isArray(e)&&e.length?e:null)||(N?eo:Qn)).slice(0,pt),baseColor:r||(N?"#18181b":"#ffffff"),characters:l||on,fontFamily:s||an,fontSize:Ie(g,6,96),spacing:Ie(M,0,2),density:Ie(E,0,1),baseOpacity:Ie(C,0,1),glitchAmount:Ie(v,0,1),speed:Math.max(0,P),smooth:I,interactive:G,cursorRadius:Math.max(0,V),clickEffect:pe,flow:Ie(de,0,1),edgeFade:Ie(K,0,.5),centerFade:Ie(J,0,1),intro:he,backgroundColor:F,liveThemeRef:oe,scrollParallax:we,paused:ae,dpr:me},i=A.useRef(X);return i.current=X,A.useEffect(()=>{const x=ce.current,R=z.current,a=R?.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!x||!R||!a)return;const n=co(a);if(!n)return;const u=n.uniforms,le=a.createVertexArray(),ue=()=>{const c=a.createTexture();return a.bindTexture(a.TEXTURE_2D,c),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),c},ve=ue(),Ge=ue(),Me=a.getParameter(a.MAX_TEXTURE_SIZE),q=document.createElement("canvas"),Z=q.getContext("2d"),re=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});if(!Z)return;const Ne=new Map,st=c=>{const f=String(c),o=Ne.get(f);if(o)return o;let d=[1,1,1];if(re){re.clearRect(0,0,1,1),re.fillStyle="#ffffff",re.fillStyle=f,re.fillRect(0,0,1,1);const[y,h,j]=re.getImageData(0,0,1,1).data;d=[y/255,h/255,j/255]}return Ne.set(f,d),d},bt=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,Fe=()=>i.current.paused||bt,k={width:1,height:1,ratio:1},m={cols:0,rows:0,cellW:0,cellH:0,originX:0,originY:0,atlasColumns:1},w={x:0,y:0,sx:0,sy:0,inside:!1,presence:0,stir:0,fresh:!0},se=[],_e=new Float32Array(pt*3),xe=new Set;let Q=[0],ee="",tt="",it=-1,ke=1,te=0,H=new Uint8Array(0),Xe=new Float32Array(0),Se=new Float32Array(0),Ce=new Float32Array(0),qe=new Float32Array(0),je=new Float32Array(0),Re=new Float32Array(0),He=new Float32Array(0),Ve=new Float32Array(0),Ke=new Float32Array(0),$e=new Int32Array(0),ze=new Int32Array(0),Ue=0,Je=i.current.intro&&!Fe(),ct=0,dt=0,Ze=-1,Pe=0,nt=0,ot=0,be=!0,We=0,De=0,Qe=!0,T=!0;const b=()=>Q[Math.random()*Q.length|0],p=()=>Math.random()*ke|0,_=(c,f=1)=>He[c]<i.current.density?Math.round(Ve[c]*255*f):0,S=(c,f)=>{const o=Math.floor((c-m.originX)/m.cellW),d=Math.floor((f-m.originY)/m.cellH);return o<0||d<0||o>=m.cols||d>=m.rows?-1:d*m.cols+o},W=(c,f,o,d,y,h=0)=>{if($e[c]<0){$e[c]=Ue,ze[Ue++]=c,Xe[c]=0,Ce[c]=o,Se[c]=f,qe[c]=d,je[c]=0,Re[c]=h,H[c*4+3]=y;return}Xe[c]<.15&&(H[c*4+3]=y),Se[c]=Ce[c]>0?Math.max(Se[c],f):f,Ce[c]=Math.max(Ce[c],o),qe[c]=Math.max(qe[c],d),Re[c]=Math.min(Re[c],h)},Oe=c=>{const f=ze[c],o=ze[--Ue];ze[c]=o,$e[o]=c,$e[f]=-1,Xe[f]=0,H[f*4+2]=0},vn=()=>{const c=i.current,f=c.fontSize*k.ratio,o=`${f}px ${c.fontFamily}`,d=Array.from(c.characters),y=Array.from(new Set(d)).slice(0,256);Z.font=o;let h=1;y.forEach(ne=>{h=Math.max(h,Z.measureText(ne).width)});const j=Z.measureText("M"),Y=Math.max(2,Math.ceil(h+f*c.spacing)),fe=Math.max(2,Math.ceil(f*(.95+c.spacing))),D=Math.max(1,Math.min(y.length,Math.floor(Me/Y)));q.width=D*Y,q.height=Math.ceil(y.length/D)*fe,Z.font=o,Z.textAlign="center",Z.textBaseline="alphabetic",Z.fillStyle="#ffffff";const $=fe/2+(j.actualBoundingBoxAscent-j.actualBoundingBoxDescent)/2;y.forEach((ne,at)=>{Z.fillText(ne,at%D*Y+Y/2,Math.floor(at/D)*fe+$)}),a.bindTexture(a.TEXTURE_2D,ve),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,q);const B=new Map(y.map((ne,at)=>[ne,at])),U=d.map(ne=>B.get(ne)).filter(ne=>ne!==void 0),ye=U.length!==Q.length||U.some((ne,at)=>ne!==Q[at]);Q=U.length?U:[0];const Ee=Y!==m.cellW||fe!==m.cellH;return m.cellW=Y,m.cellH=fe,m.atlasColumns=D,!xe.has(o)&&document.fonts?.load&&(xe.add(o),document.fonts.load(o,c.characters).then(()=>{T&&(ee="",Ye())}).catch(()=>{})),{resized:Ee,charsChanged:ye}},xn=(c,f,o,d)=>{const y=(c+.5)/o-.5,h=(f+.5)/d-.5,j=Math.min(1,Math.hypot(y,h*.8)*1.6);return to*(.3*j+.7*Math.random()**1.3)},It=()=>{const c=Math.ceil(R.width/m.cellW)+1,f=Math.ceil(R.height/m.cellH)+1;if(m.originX=Math.floor((R.width-c*m.cellW)/2),m.originY=Math.floor((R.height-f*m.cellH)/2),c===m.cols&&f===m.rows)return;const o=c*f,d=new Uint8Array(o*4),y=new Float32Array(o),h=new Float32Array(o),j=new Float32Array(o),Y=Math.floor((m.cols-c)/2),fe=Math.floor((m.rows-f)/2);for(let D=0;D<f;D++)for(let $=0;$<c;$++){const B=D*c+$,U=$+Y,ye=D+fe;if(U>=0&&ye>=0&&U<m.cols&&ye<m.rows){const Ee=ye*m.cols+U;d[B*4]=H[Ee*4],d[B*4+1]=H[Ee*4+1],y[B]=He[Ee],h[B]=Ve[Ee],j[B]=Ke[Ee]}else d[B*4]=b(),y[B]=Math.random(),h[B]=.55+.45*Math.random(),j[B]=Je?xn($,D,c,f):-1}m.cols=c,m.rows=f,te=o,H=d,He=y,Ve=h,Ke=j,Xe=new Float32Array(o),Se=new Float32Array(o),Ce=new Float32Array(o),qe=new Float32Array(o),je=new Float32Array(o),Re=new Float32Array(o),$e=new Int32Array(o).fill(-1),ze=new Int32Array(o),Ue=0,se.length=0;for(let D=0;D<o;D++)H[D*4+1]=Ke[D]>=0?0:_(D);Ze=i.current.density,a.bindTexture(a.TEXTURE_2D,Ge),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,c,f,0,a.RGBA,a.UNSIGNED_BYTE,H),be=!1},Nt=()=>{const c=i.current,f=`${c.fontSize*k.ratio}|${c.fontFamily}|${c.spacing}|${c.characters}`;if(f===ee)return;ee=f;const{resized:o,charsChanged:d}=vn();if((o||!m.cols)&&It(),d){for(let y=0;y<te;y++)H[y*4]=b();be=!0}},bn=()=>{const c=i.current,f=c.liveThemeRef?.current;if(f){if(f.version===it)return;it=f.version;const d=Math.max(1,f.glitchColorCount),y=d<ke;ke=d;for(let h=0;h<pt;h++){const j=Math.min(h,ke-1)*3;_e[h*3]=f.glitchColorsFlat[j],_e[h*3+1]=f.glitchColorsFlat[j+1],_e[h*3+2]=f.glitchColorsFlat[j+2]}if(y){for(let h=0;h<te;h++)H[h*4+3]>=ke&&(H[h*4+3]=p());be=!0}return}const o=c.colors.join(",");if(o!==tt){tt=o,ke=Math.max(1,c.colors.length);for(let d=0;d<pt;d++){const y=st(c.colors[Math.min(d,ke-1)]??"#ffffff");_e[d*3]=y[0],_e[d*3+1]=y[1],_e[d*3+2]=y[2]}for(let d=0;d<te;d++)H[d*4+3]>=ke&&(H[d*4+3]=p());be=!0}},yt=c=>{se.length<ao&&se.push({carry:0,after:0,wiggle:0,branch:0,...c})},yn=(c,f)=>{const o=S(c,f);if(o<0)return;const d=Math.floor(o/m.cols),y=m.cols*m.cellW;for(let h=-2;h<=2;h++){const j=d+h;if(j<0||j>=m.rows)continue;const Y=1-Math.abs(h)/3;if(h!==0&&Math.random()>.3+.6*Y)continue;const fe=p(),D=m.originY+(j+.5)*m.cellH,$=(Math.random()-.5)*6*m.cellW*(1-Y);[0,Math.PI].forEach(B=>{const U=y*(.12+.5*Y*(.4+.6*Math.random()));yt({x:c+$,y:D,angle:B,life:U,span:U,speed:(2200+Math.random()*1200)*k.ratio,after:Math.abs(h)*.035+Math.random()*.03,color:fe})})}},En=(c,f)=>{const o=Math.min(k.width,k.height)*k.ratio,d=5+(Math.random()*3|0),y=Math.random()*Math.PI*2;for(let h=0;h<d;h++){const j=o*(.25+Math.random()*.3);yt({x:c,y:f,angle:y+h/d*Math.PI*2+(Math.random()-.5)*.4,life:j,span:j,speed:(700+Math.random()*400)*k.ratio,wiggle:.2,branch:.03,color:p()})}},wn=(c,f)=>{const o=S(c,f);o<0||(W(o,1,.08,.8,p()),i.current.clickEffect==="burst"?En(c,f):yn(c,f))},Tn=c=>{for(let f=se.length-1;f>=0;f--){const o=se[f];if(o.after>0){o.after-=c;continue}const d=Math.max(1,Math.abs(Math.cos(o.angle))*m.cellW+Math.abs(Math.sin(o.angle))*m.cellH*.6);for(o.carry+=o.speed*c;o.carry>=d&&o.life>0;){o.carry-=d,o.life-=d,o.angle+=(Math.random()-.5)*o.wiggle,o.x+=Math.cos(o.angle)*d,o.y+=Math.sin(o.angle)*d;const y=S(o.x,o.y);if(y<0){o.life=0;break}const h=o.life/o.span;if(W(y,.5+.5*h,.03+Math.random()*.05,.5+.5*h,o.color),o.branch&&Math.random()<o.branch){const j=Math.random()<.5?-1:1,Y=o.life*(.45+Math.random()*.3);yt({x:o.x,y:o.y,angle:o.angle+j*(.5+Math.random()*.5),life:Y,span:o.span,speed:o.speed,wiggle:o.wiggle,color:o.color})}}o.life<=0&&se.splice(f,1)}},Mn=c=>{const f=i.current;if(Fe()||f.speed<=0||!te)return;Pe+=te*no*f.speed*c;let o=Math.min(te,Pe|0);for(Pe-=o;o-- >0;){const h=Math.random()*te|0;$e[h]<0&&(H[h*4]=b(),be=!0)}const d=Math.max(f.speed,.2);nt+=te*f.glitchAmount**1.6*oo*f.speed*c;let y=Math.min(te,nt|0);for(nt-=y;y-- >0;){const h=Math.random()*te|0,j=p(),Y=.45+.55*Math.random(),fe=(.04+Math.random()*.26)/d,D=(.45+Math.random()*.6)/d,$=Math.random();if($<.24){const B=h%m.cols,U=$<.015,ye=Math.min(m.cols-B,U?10+(Math.random()*24|0):2+(Math.random()*7|0)),Ee=(U?.012:.028)/d;for(let ne=0;ne<ye;ne++)W(h+ne,Y,fe,D,j,ne*Ee)}else W(h,Y,fe,D,j)}},Rn=c=>{const f=i.current;if(w.presence<.02||Fe()||!te)return;const o=f.cursorRadius*k.ratio;if(o<1)return;const d=Math.max(0,Math.floor((w.sx-o-m.originX)/m.cellW)),y=Math.min(m.cols-1,Math.floor((w.sx+o-m.originX)/m.cellW)),h=Math.max(0,Math.floor((w.sy-o-m.originY)/m.cellH)),j=Math.min(m.rows-1,Math.floor((w.sy+o-m.originY)/m.cellH)),Y=w.presence*(3+9*w.stir)*c;for(let $=h;$<=j;$++){const B=(m.originY+($+.5)*m.cellH-w.sy)/o;for(let U=d;U<=y;U++){const ye=(m.originX+(U+.5)*m.cellW-w.sx)/o,Ee=ye*ye+B*B;if(Ee>=1)continue;const ne=$*m.cols+U;$e[ne]<0&&Math.random()<(1-Ee)*(1-Ee)*Y&&(H[ne*4]=b(),be=!0)}}const fe=Math.PI*o*o/(m.cellW*m.cellH);ot+=fe*w.presence*(.15+4*w.stir)*c;let D=Math.min(512,ot|0);for(ot-=D;D-- >0;){const $=Math.random()*Math.PI*2,B=Math.sqrt(Math.random()),U=(1-B*B)**2;if(Math.random()>U)continue;const ye=S(w.sx+Math.cos($)*B*o,w.sy+Math.sin($)*B*o);ye<0||W(ye,(.3+.7*Math.random())*(.45+.55*w.stir),.02+Math.random()*.08,.35+Math.random()*.4,p())}},An=c=>{const f=i.current,o=Math.max(f.speed,.5),d=1-Math.exp(-c/.05);for(let y=0;y<Ue;){const h=ze[y];if(Re[h]>0){Re[h]-=c,y++;continue}let j=Xe[h];if(Ce[h]>0?(Ce[h]-=c,j=f.smooth?j+(Se[h]-j)*d:Se[h]):j=f.smooth?j*Math.exp(-c*4/Math.max(qe[h],.05)):0,j<.012&&Ce[h]<=0){Oe(y),be=!0;continue}Xe[h]=j,je[h]-=c,je[h]<=0&&(H[h*4]=b(),je[h]=(.045+.45*(1-j)*(1-j))*(.6+.8*Math.random())/o),H[h*4+2]=Math.round(j*255),be=!0,y++}},Cn=c=>{if(!Je)return;const f=i.current;let o=!1;for(let d=0;d<te;d++){const y=Ke[d];if(y<0)continue;const h=ct-y;if(h<0){o=!0;continue}h<c&&Math.random()<(He[d]<f.density?.45:.12)&&W(d,.4+.5*Math.random(),.02,.35+Math.random()*.35,p());const j=f.smooth?io(h/.35):1;H[d*4+1]=_(d,j),j>=1?Ke[d]=-1:o=!0}be=!0,o||(Je=!1)},Et=c=>{if(We=0,!Qe||document.hidden)return;const f=c<i.current.liveThemeRef?.current?.fastUntil;if(!fn(c,De,f?30:void 0)){We=requestAnimationFrame(Et);return}const o=i.current,d=Fe(),y=De?Ie((c-De)/1e3,.001,.08):1/60;if(De=c,ct+=y,d||(dt+=y*o.speed),Nt(),bn(),o.density!==Ze){Ze=o.density;for(let U=0;U<te;U++)Ke[U]<0&&(H[U*4+1]=_(U));be=!0}const h=o.interactive&&w.inside&&!d?1:0;w.presence+=(h-w.presence)*(1-Math.exp(-y/.25)),Math.abs(h-w.presence)<.002&&(w.presence=h);const j=w.sx,Y=w.sy,fe=1-Math.exp(-y/.07);w.sx+=(w.x-w.sx)*fe,w.sy+=(w.y-w.sy)*fe;const D=Math.hypot(w.sx-j,w.sy-Y)/k.ratio/y;w.stir+=(Ie(D/1400,0,1)-w.stir)*(1-Math.exp(-y/.12)),w.stir<.001&&(w.stir=0),Cn(y),Mn(y),Rn(y),Tn(y),An(y),a.viewport(0,0,R.width,R.height),a.disable(a.BLEND),a.useProgram(n.program),a.bindVertexArray(le),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,Ge),be&&(a.texSubImage2D(a.TEXTURE_2D,0,0,0,m.cols,m.rows,a.RGBA,a.UNSIGNED_BYTE,H),be=!1),a.uniform1i(u.uState,1),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,ve),a.uniform1i(u.uAtlas,0),a.uniform2i(u.uCell,m.cellW,m.cellH),a.uniform2i(u.uGrid,m.cols,m.rows),a.uniform1i(u.uAtlasColumns,m.atlasColumns),a.uniform2f(u.uResolution,R.width,R.height),a.uniform2f(u.uOrigin,m.originX,m.originY);const $=o.liveThemeRef?.current;if(a.uniform3fv(u.uBase,$?$.glitchBaseRgb:st(o.baseColor)),a.uniform1f(u.uBaseOpacity,o.baseOpacity),a.uniform3fv(u.uColors,_e),a.uniform1f(u.uEdge,o.edgeFade*Math.min(R.width,R.height)),a.uniform1f(u.uCenter,o.centerFade),a.uniform2f(u.uPointer,w.sx,w.sy),a.uniform1f(u.uRadius,Math.max(1,o.cursorRadius*k.ratio)),a.uniform1f(u.uPresence,w.presence),a.uniform1f(u.uReveal,Math.min(1,o.baseOpacity*3.5)),a.uniform1f(u.uTime,dt),a.uniform1f(u.uFlow,o.flow),a.uniform1f(u.uFlowScale,Math.max(R.width,R.height)*.32),a.uniform1f(u.uScroll,o.scrollParallax?window.scrollY*k.ratio*.35:0),o.backgroundColor){const[U,ye,Ee]=st(o.backgroundColor);a.uniform4f(u.uBackground,U,ye,Ee,1)}else a.uniform4f(u.uBackground,0,0,0,0);a.drawArrays(a.TRIANGLES,0,3),!d&&o.speed>0||Ue>0||se.length>0||Je||w.presence!==0&&w.presence!==1||w.stir>0?We=requestAnimationFrame(Et):De=0};function Ye(){!We&&Qe&&!document.hidden&&(We=requestAnimationFrame(Et))}let Ut=!1;const Pt=()=>{const c=i.current,f=Math.max(1,x.clientWidth),o=Math.max(1,x.clientHeight),d=un(f,o,c.dpr||window.devicePixelRatio||1);Ut&&f===k.width&&o===k.height&&d===k.ratio||(Ut=!0,Object.assign(k,{width:f,height:o,ratio:d}),R.width=Math.max(1,Math.round(k.width*k.ratio)),R.height=Math.max(1,Math.round(k.height*k.ratio)),Nt(),m.cols&&It(),Ye())},Dt=c=>{const f=x.getBoundingClientRect(),o=c.clientX-f.left,d=c.clientY-f.top;w.inside=o>=0&&d>=0&&o<=f.width&&d<=f.height,w.x=o*k.ratio,w.y=d*k.ratio,(w.fresh||w.presence<.02)&&(w.sx=w.x,w.sy=w.y,w.fresh=!1)},Ot=c=>{Dt(c),Ye()},Bt=c=>{Dt(c);const f=i.current;!w.inside||f.clickEffect==="none"||Fe()||!te||(wn(w.x,w.y),Ye())},ht=c=>{c.pointerType!=="mouse"&&(w.inside=!1)},Gt=()=>{w.inside=!1,Ye()},Xt=()=>{De=0,Ye()},qt=()=>{ee="",Ye()},Ht=new ResizeObserver(Pt);Ht.observe(x);const $t=new IntersectionObserver(c=>{Qe=c.some(f=>f.isIntersecting),Qe&&(De=0,Ye())});return $t.observe(x),window.addEventListener("pointermove",Ot,{passive:!0}),window.addEventListener("pointerdown",Bt,{passive:!0}),window.addEventListener("pointerup",ht,{passive:!0}),window.addEventListener("pointercancel",ht,{passive:!0}),document.documentElement.addEventListener("pointerleave",Gt),document.addEventListener("visibilitychange",Xt),document.fonts?.addEventListener?.("loadingdone",qt),Pt(),L.current=Ye,()=>{T=!1,cancelAnimationFrame(We),L.current=null,Ht.disconnect(),$t.disconnect(),window.removeEventListener("pointermove",Ot),window.removeEventListener("pointerdown",Bt),window.removeEventListener("pointerup",ht),window.removeEventListener("pointercancel",ht),document.documentElement.removeEventListener("pointerleave",Gt),document.removeEventListener("visibilitychange",Xt),document.fonts?.removeEventListener?.("loadingdone",qt),a.deleteTexture(ve),a.deleteTexture(Ge),a.deleteVertexArray(le),a.deleteProgram(n.program),queueMicrotask(()=>{R.isConnected||a.getExtension("WEBGL_lose_context")?.loseContext()})}},[]),A.useEffect(()=>{L.current?.()}),A.useEffect(()=>{const x=oe?.current;if(!x)return;const R=()=>L.current?.();return x.listeners.add(R),()=>{x.listeners.delete(R)}},[oe]),t.jsx("div",{ref:ce,className:`letter-glitch${ge?` ${ge}`:""}`,style:ie,...Te,children:t.jsx("canvas",{ref:z,className:"letter-glitch-canvas","aria-hidden":"true"})})};function _t(e,r,l){return Math.min(l,Math.max(r,e))}function uo(e,r,l){const s=_t((l-e)/Math.max(1e-6,r-e),0,1);return s*s*(3-2*s)}function fo(e){const r=String(e).trim().replace(/^#/,""),l=r.length===3?r[0]+r[0]+r[1]+r[1]+r[2]+r[2]:r.slice(0,6),s=parseInt(l,16);return Number.isNaN(s)?[0,0,0]:[(s>>16&255)/255,(s>>8&255)/255,(s&255)/255]}function et([e,r,l]){const s=g=>Math.round(_t(g,0,1)*255).toString(16).padStart(2,"0");return`#${s(e)}${s(r)}${s(l)}`}function Ct(e){return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function Lt(e){const r=_t(e,0,1);return r<=.0031308?r*12.92:1.055*Math.pow(r,1/2.4)-.055}function ho([e,r,l]){const s=Ct(e),g=Ct(r),M=Ct(l),E=Math.cbrt(.4122214708*s+.5363325363*g+.0514459929*M),C=Math.cbrt(.2119034982*s+.6806995451*g+.1073969566*M),v=Math.cbrt(.0883024619*s+.2817188376*g+.6299787005*M);return[.2104542553*E+.793617785*C-.0040720468*v,1.9779984951*E-2.428592205*C+.4505937099*v,.0259040371*E+.7827717662*C-.808675766*v]}function Be([e,r,l]){const s=e+.3963377774*r+.2158037573*l,g=e-.1055613458*r-.0638541728*l,M=e-.0894841775*r-1.291485548*l,E=s*s*s,C=g*g*g,v=M*M*M;return[Lt(4.0767416621*E-3.3077115913*C+.2309699292*v),Lt(-1.2684380046*E+2.6097574011*C-.3413193965*v),Lt(-.0041960863*E-.7034186147*C+1.707614701*v)]}function St(e,r,l,s=[0,0,0]){return s[0]=e[0]+(r[0]-e[0])*l,s[1]=e[1]+(r[1]-e[1])*l,s[2]=e[2]+(r[2]-e[2])*l,s}function ft(e){return ho(fo(e))}function mo(e,r,l=260){if(!e||!e.length)return null;if(e.length===1||r<=e[0].top)return{from:e[0].theme,to:e[0].theme,weight:0,activeId:e[0].id};const s=e[e.length-1];if(r>=s.bottom)return{from:s.theme,to:s.theme,weight:0,activeId:s.id};for(let g=0;g<e.length-1;g++){const M=e[g],E=e[g+1],C=(M.bottom+E.top)*.5,v=Math.max(48,Math.min(l,(M.bottom-M.top)*.42,(E.bottom-E.top)*.42));if(r<C-v)return{from:M.theme,to:M.theme,weight:0,activeId:M.id};if(r<=C+v){const P=uo(C-v,C+v,r);return{from:M.theme,to:E.theme,weight:P,activeId:P<.5?M.id:E.id}}}return{from:s.theme,to:s.theme,weight:0,activeId:s.id}}const mn={robco:{id:"neutral",presetId:"robco",label:"烟熏磷灰",bg:"#0d1110",surface:"#141a18",fg:"#cfd8d4",muted:"#879690",subtle:"#5e6d67",line:"#25302c",accent:"#b6c8c1",asciiColors:["#141c1a","#8fa39b","#3a4a44"],glitchBase:"#687a73",glitchColors:["#232f2b","#b0c4bc"]},scope:{id:"neutral",presetId:"scope",letter:"A",label:"老式示波器",bg:"#090e0c",fg:"#dcece1",muted:"#a2b7ab",accent:"#91ff91",surface:"#15251a",subtle:"#65866d",line:"#304c39",asciiColors:["#15251a","#92ce99","#233c30"],glitchBase:"#65866d",glitchColors:["#233c30","#91ff91"]},amber:{id:"neutral",presetId:"amber",letter:"B",label:"琥珀终端",bg:"#100e0a",fg:"#f1e8d4",muted:"#beb29b",accent:"#ffb84d",surface:"#231b0f",subtle:"#917a59",line:"#503c22",asciiColors:["#231b0f","#d79f59","#44351e"],glitchBase:"#917a59",glitchColors:["#44351e","#ffb84d"]},ice:{id:"neutral",presetId:"ice",letter:"C",label:"冰蓝终端",bg:"#090d12",fg:"#e2ebef",muted:"#9fafb9",accent:"#70e4ff",surface:"#121e29",subtle:"#597789",line:"#284657",asciiColors:["#121e29","#86c6de","#203441"],glitchBase:"#597789",glitchColors:["#203441","#70e4ff"]},lime:{id:"neutral",presetId:"lime",letter:"D",label:"黑白荧光",bg:"#0b0c0b",fg:"#f0f0e9",muted:"#acb0a8",accent:"#c0ff58",surface:"#171916",subtle:"#71776c",line:"#343a32",asciiColors:["#171916","#abb7a5","#282d28"],glitchBase:"#71776c",glitchColors:["#282d28","#c0ff58"]},parchment:{id:"neutral",presetId:"parchment",label:"旧纸暖磷灰",bg:"#12100e",surface:"#1b1815",fg:"#ddd6c8",muted:"#948b7d",subtle:"#696156",line:"#302b24",accent:"#cfc4b0",asciiColors:["#1c1814","#b4a892","#524a3f"],glitchBase:"#786f62",glitchColors:["#302a22","#cfc4b0"]},steel:{id:"neutral",presetId:"steel",label:"工业冷钢青",bg:"#0c1014",surface:"#131a20",fg:"#d0dae0",muted:"#7f929e",subtle:"#576873",line:"#23303a",accent:"#9eb3bf",asciiColors:["#121b22","#89a2b0","#384c59"],glitchBase:"#58707e",glitchColors:["#21303a","#9eb3bf"]},titanium:{id:"neutral",presetId:"titanium",label:"压暗钛银灰",bg:"#0b0c0d",surface:"#131517",fg:"#ccd0d5",muted:"#7d838c",subtle:"#565b63",line:"#24272c",accent:"#9da3ab",asciiColors:["#141619","#828891","#3b4047"],glitchBase:"#595f68",glitchColors:["#23262b","#9da3ab"]},moss:{id:"neutral",presetId:"moss",label:"军工暗苔灰",bg:"#0c0f0c",surface:"#141914",fg:"#cfd6cc",muted:"#7e8a7b",subtle:"#566154",line:"#242e23",accent:"#9eab9a",asciiColors:["#141a13","#83917f","#384536"],glitchBase:"#5a6957",glitchColors:["#222c21","#9eab9a"]}},vt={neutral:mn.robco,infodemic:{id:"infodemic",label:"数流 · 靛蓝",bg:"#131627",surface:"#1b1f37",fg:"#e5e8f8",muted:"#99a1c4",subtle:"#6d769c",line:"#333a5c",accent:"#bdc6ff",asciiColors:["#181c36","#9eaaff","#4854a8"],glitchBase:"#6879d0",glitchColors:["#2d356b","#bdc6ff"]},stayhuman:{id:"stayhuman",label:"最后一个人类 · 终端绿",bg:"#09120c",surface:"#121f16",fg:"#dce8dd",muted:"#8da690",subtle:"#5f7962",line:"#243a2a",accent:"#8cff6a",asciiColors:["#122614","#52d63a","#265c21"],glitchBase:"#32a82e",glitchColors:["#163317","#7dff66"]},internship:{id:"internship",label:"封神开天 · 战棋青金",bg:"#0f1823",surface:"#172434",fg:"#e7ebf0",muted:"#95a5b8",subtle:"#65788e",line:"#293c52",accent:"#e2be78",asciiColors:["#162638","#d4ae6a","#3a5a7a"],glitchBase:"#4f769d",glitchColors:["#203850","#e2be78"]}},rt=["bg","surface","fg","muted","subtle","line","accent","glitchBase"];function kt(e){const r={};for(const g of rt)r[g]=ft(e[g]);const l=(e.asciiColors||vt.neutral.asciiColors).map(ft),s=(e.glitchColors||vt.neutral.glitchColors).map(ft);return{...e,lab:r,asciiLab:l,glitchColorsLab:s}}const ut=Object.fromEntries(Object.entries(mn).map(([e,r])=>[e,kt(r)])),sn=Object.values(ut),pn=Object.fromEntries(Object.entries(vt).map(([e,r])=>[e,kt(r)])),po="neutral",Ae=pn[po];function cn(e){return e?typeof e=="string"?pn[e]||Ae:e.lab?e:kt({...vt.neutral,...e}):Ae}const go=A.memo(function({paused:r,liveThemeRef:l}){const s=A.useRef(null),[g,M]=A.useState(!1);return A.useEffect(()=>{const E=s.current;if(!E||g)return;const C=new IntersectionObserver(v=>{v.some(P=>P.isIntersecting)&&(M(!0),C.disconnect())},{rootMargin:"280px 0px"});return C.observe(E),()=>C.disconnect()},[g]),t.jsx("div",{ref:s,className:"scrolling-background","aria-hidden":"true",children:g&&t.jsx("div",{className:"glitch-background-stage",children:t.jsx(lo,{glitchColors:Ae.glitchColors,baseColor:Ae.glitchBase,liveThemeRef:l,scrollParallax:!0,glitchAmount:1,speed:1,flow:.5,clickEffect:"tear",spacing:.7,baseOpacity:.37,centerFade:.57,fontFamily:"JetBrains, monospace",dpr:1,paused:r,intro:!1})})})}),xt=8,vo=.16,xo=45e-5;function bo(e=Ae){const r={version:0,fastUntil:0,activeId:e.id,asciiLab:new Float32Array(xt*3),asciiCount:e.asciiLab.length,glitchBaseRgb:new Float32Array(3),glitchColorsFlat:new Float32Array(xt*3),glitchColorCount:e.glitchColorsLab.length,bgRgb:new Float32Array(3),listeners:new Set};return gn(r,e.lab,e.asciiLab,e.glitchColorsLab),r}function gn(e,r,l,s){const g=Be(r.bg);e.bgRgb[0]=g[0],e.bgRgb[1]=g[1],e.bgRgb[2]=g[2];const M=Be(r.glitchBase);e.glitchBaseRgb[0]=M[0],e.glitchBaseRgb[1]=M[1],e.glitchBaseRgb[2]=M[2],e.asciiCount=Math.min(xt,l.length);for(let E=0;E<e.asciiCount;E++)e.asciiLab[E*3]=l[E][0],e.asciiLab[E*3+1]=l[E][1],e.asciiLab[E*3+2]=l[E][2];e.glitchColorCount=Math.min(xt,s.length);for(let E=0;E<e.glitchColorCount;E++){const C=Be(s[E]);e.glitchColorsFlat[E*3]=C[0],e.glitchColorsFlat[E*3+1]=C[1],e.glitchColorsFlat[E*3+2]=C[2]}e.version+=1}function ln(e){const r={};for(const l of rt)r[l]=[...e.lab[l]];return{lab:r,asciiLab:e.asciiLab.map(l=>[...l]),glitchColorsLab:e.glitchColorsLab.map(l=>[...l])}}function yo(e,r){const l=et(Be(r.bg));e.style.setProperty("--bg",l),e.style.setProperty("--surface",et(Be(r.surface))),e.style.setProperty("--fg",et(Be(r.fg))),e.style.setProperty("--muted",et(Be(r.muted))),e.style.setProperty("--subtle",et(Be(r.subtle))),e.style.setProperty("--line",et(Be(r.line))),e.style.setProperty("--accent",et(Be(r.accent))),document.documentElement.style.backgroundColor=l}function Eo(e,r={}){const{reduced:l=!1,autoTheme:s=!0,customAccent:g=null,customBackground:M=null,themeRegistry:E=null}=r,C=A.useRef(null);C.current||(C.current=bo(Ae));const v=A.useRef(null),P=A.useRef(!1),I=A.useRef({reduced:l,autoTheme:s,customAccent:g,customBackground:M,themeRegistry:E});return I.current={reduced:l,autoTheme:s,customAccent:g,customBackground:M,themeRegistry:E},A.useEffect(()=>{const G=e.current;if(!G)return;const V=C.current;let pe=[],de=0,K=0,J=window.scrollY,he=performance.now();v.current||(v.current=ln(Ae));const N=v.current,F=ln(Ae),oe=L=>{const O=I.current.themeRegistry;return O&&O[L]?cn(O[L]):cn(L)},we=()=>{const L=[...G.querySelectorAll("[data-theme-section]")],O=window.scrollY;pe=L.map(X=>{const i=X.getBoundingClientRect(),x=X.getAttribute("data-theme-section")||"neutral";return{id:X.id||x,themeId:x,top:i.top+O,bottom:i.bottom+O,theme:oe(x)}}).sort((X,i)=>X.top-i.top)},me=()=>{const{autoTheme:L,customAccent:O,customBackground:X}=I.current;let i=null;if(L&&pe.length){const u=window.scrollY+window.innerHeight*.48,le=Math.min(340,Math.max(160,window.innerHeight*.38));i=mo(pe,u,le)}const x=I.current.themeRegistry?.neutral||Ae,R=i?i.from:x,a=i?i.to:x,n=i?i.weight:0;V.activeId=i?i.activeId:Ae.id;for(const u of rt)St(R.lab[u],a.lab[u],n,F.lab[u]);for(let u=0;u<F.asciiLab.length;u++){const le=R.asciiLab[u]||R.asciiLab[R.asciiLab.length-1],ue=a.asciiLab[u]||a.asciiLab[a.asciiLab.length-1];St(le,ue,n,F.asciiLab[u])}for(let u=0;u<F.glitchColorsLab.length;u++){const le=R.glitchColorsLab[u]||R.glitchColorsLab[R.glitchColorsLab.length-1],ue=a.glitchColorsLab[u]||a.glitchColorsLab[a.glitchColorsLab.length-1];St(le,ue,n,F.glitchColorsLab[u])}if(X){const u=ft(X);F.lab.bg[0]=u[0],F.lab.bg[1]=u[1],F.lab.bg[2]=u[2]}if(O){const u=ft(O);F.lab.accent[0]=u[0],F.lab.accent[1]=u[1],F.lab.accent[2]=u[2],F.lab.glitchBase[0]=u[0],F.lab.glitchBase[1]=u[1],F.lab.glitchBase[2]=u[2],F.glitchColorsLab[1]&&(F.glitchColorsLab[1][0]=u[0],F.glitchColorsLab[1][1]=u[1],F.glitchColorsLab[1][2]=u[2]),F.asciiLab[1]&&(F.asciiLab[1][0]=u[0],F.asciiLab[1][1]=u[1],F.asciiLab[1][2]=u[2])}},ae=(L,O,X)=>{let i=0;for(let x=0;x<3;x++){const R=Math.abs(O[x]-L[x]);R>i&&(i=R),L[x]=X>=1?O[x]:L[x]+(O[x]-L[x])*X}return i},ge=()=>{yo(G,N.lab),gn(V,N.lab,N.asciiLab,N.glitchColorsLab),V.listeners.forEach(L=>L())},ie=L=>{de=0;const O=window.scrollY,X=Math.max(5,L-he);Math.abs(O-J)>1.6*X&&(V.fastUntil=L+100),J=O,he=L;const i=L<V.fastUntil?62:22;if(!I.current.reduced&&K&&L-K<i){de=requestAnimationFrame(ie);return}me();const x=I.current.reduced,R=K?Math.min(.08,Math.max(.001,(L-K)/1e3)):1/60;K=L;const a=x?1:1-Math.exp(-R/vo);let n=0;for(const u of rt)n=Math.max(n,ae(N.lab[u],F.lab[u],a));for(let u=0;u<N.asciiLab.length;u++)n=Math.max(n,ae(N.asciiLab[u],F.asciiLab[u],a));for(let u=0;u<N.glitchColorsLab.length;u++)n=Math.max(n,ae(N.glitchColorsLab[u],F.glitchColorsLab[u],a));if(n===0){K=0;return}if(x||n<xo){for(const u of rt)ae(N.lab[u],F.lab[u],1);for(let u=0;u<N.asciiLab.length;u++)ae(N.asciiLab[u],F.asciiLab[u],1);for(let u=0;u<N.glitchColorsLab.length;u++)ae(N.glitchColorsLab[u],F.glitchColorsLab[u],1);ge(),K=0;return}ge(),de=requestAnimationFrame(ie)},Te=()=>{de||(de=requestAnimationFrame(ie))},ce=()=>{we(),Te()},z=new ResizeObserver(ce);if(z.observe(G),window.addEventListener("scroll",Te,{passive:!0}),window.addEventListener("resize",ce,{passive:!0}),window.addEventListener("freeak:layout",ce),we(),me(),!P.current||I.current.reduced){P.current=!0;for(const L of rt)ae(N.lab[L],F.lab[L],1);for(let L=0;L<N.asciiLab.length;L++)ae(N.asciiLab[L],F.asciiLab[L],1);for(let L=0;L<N.glitchColorsLab.length;L++)ae(N.glitchColorsLab[L],F.glitchColorsLab[L],1);ge()}else Te();return()=>{cancelAnimationFrame(de),z.disconnect(),window.removeEventListener("scroll",Te),window.removeEventListener("resize",ce),window.removeEventListener("freeak:layout",ce)}},[e,l,s,g,M,E]),C}const wo=[["#projects","项目"],["#about","关于我"],["#contact","联系我"]],To=["home","projects","about","contact"];function jt({number:e,children:r}){return t.jsx("div",{className:"section-title-block",children:t.jsxs("div",{className:"section-heading",children:[t.jsx("span",{className:"section-number",children:e}),t.jsx("h2",{children:r})]})})}function Mo({project:e,close:r}){const l=A.useRef(null);return A.useEffect(()=>{if(!e)return;const s=l.current,g=document.activeElement;s.showModal();const M=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=M,s.close(),g?.focus()}},[e]),t.jsx("dialog",{ref:l,className:"project-dialog","aria-labelledby":"dialog-title",onCancel:r,onClick:s=>{s.target===s.currentTarget&&r()},children:e&&t.jsxs("div",{className:"dialog-content",children:[t.jsxs("button",{className:"dialog-close",onClick:r,"aria-label":"关闭项目预览",children:["关闭 ",t.jsx("span",{children:"×"})]}),t.jsxs("p",{className:"eyebrow",children:[e.date," / ",e.context]}),t.jsxs("h2",{id:"dialog-title",children:[e.title,e.english&&t.jsx("span",{children:e.english})]}),t.jsx("img",{src:e.image,alt:e.title+"作品画面"}),t.jsx("p",{children:e.detail}),e.link&&t.jsxs("a",{className:"text-link",href:e.link,target:"_blank",rel:"noreferrer",children:["在 TapTap 查看游戏 ",t.jsx("span",{"aria-hidden":"true",children:"↗"})]})]})})}function Fo(){const e=A.useRef(null),r=Ln(),[l,s]=A.useState(()=>(!location.hash||location.hash==="#home")&&!matchMedia("(prefers-reduced-motion: reduce)").matches),[g,M]=A.useState("home"),[E,C]=A.useState(()=>window.scrollY>24),[v,P]=A.useState(null),[I,G]=A.useState(""),[V,pe]=A.useState(!1),[de,K]=A.useState(!0),[J,he]=A.useState(()=>{const i=new URLSearchParams(location.search).get("palette");return Object.hasOwn(ut,i)?i:"robco"}),N=i=>{he(i),oe(null),me(null)};A.useEffect(()=>{const i=new URL(location.href);i.searchParams.set("palette",J),history.replaceState(history.state,"",i)},[J]);const[F,oe]=A.useState(null),[we,me]=A.useState(null),[ae,ge]=Sn(),ie=A.useRef(null),Te=A.useCallback(()=>{window.scrollTo({top:0,behavior:"instant"}),s(!1)},[]),ce=A.useMemo(()=>{const i={neutral:ut[J]||Ae};for(const x of Ft)x.theme&&(i[x.themeId||x.id]=x.theme);return i},[J]),z=r||!ae,L=Eo(e,{reduced:z,autoTheme:de,customAccent:F,customBackground:we,themeRegistry:ce});A.useEffect(()=>{const i=e.current;if(!i)return;let x=0,R=[],a=window.scrollY>24,n="home";const u=()=>{const Me=window.scrollY;R=To.map(q=>{const Z=document.getElementById(q);return Z?{id:q,top:Z.getBoundingClientRect().top+Me}:null}).filter(Boolean)},le=()=>{x=0;const Me=window.scrollY,q=Me>24;q!==a&&(a=q,C(q));const Z=Me+window.innerHeight*.35;let re=n;for(let Ne=R.length-1;Ne>=0;Ne--)if(R[Ne].top<Z){re=R[Ne].id;break}re!==n&&(n=re,M(re))},ue=()=>{x||(x=requestAnimationFrame(le))},ve=()=>{u(),ue()},Ge=new ResizeObserver(ve);return Ge.observe(i),window.addEventListener("scroll",ue,{passive:!0}),window.addEventListener("resize",ve,{passive:!0}),window.addEventListener("freeak:layout",ve),u(),le(),()=>{Ge.disconnect(),window.removeEventListener("scroll",ue),window.removeEventListener("resize",ve),window.removeEventListener("freeak:layout",ve),cancelAnimationFrame(x),clearTimeout(ie.current)}},[]);const O=A.useCallback(i=>{Un(i.id)?location.assign(`/?project=${encodeURIComponent(i.id)}`):P(i)},[]);async function X(i){try{await navigator.clipboard.writeText(i),G(`已复制 ${i}`)}catch{G(`请长按或选中复制：${i}`)}clearTimeout(ie.current),ie.current=setTimeout(()=>G(""),3200)}return jn(z,!!v||l),Fn(e,l,z,Te),_n(e,z),A.useEffect(()=>{const i=location.hash;if(!i.startsWith("#project-"))return;const x=document.getElementById(i.slice(1))?.querySelector(".work-cover");if(!x)return;const R=requestAnimationFrame(()=>{location.hash===i&&x.scrollIntoView({behavior:"instant",block:innerWidth>960?"center":"start"})});return()=>cancelAnimationFrame(R)},[]),t.jsxs("div",{"data-palette":J,ref:e,className:`app ${l?"is-booting":"is-ready"} ${z?"motion-off":""}`,children:[t.jsx("a",{inert:l||void 0,className:"skip-link",href:"#projects",children:"跳转到作品"}),l&&t.jsxs("div",{className:"opening",role:"dialog","aria-modal":"true","aria-label":"作品集开场",children:[t.jsx("div",{className:"opening-panel opening-panel-top"}),t.jsx("div",{className:"opening-panel opening-panel-bottom"}),t.jsx("div",{className:"opening-word-mask",children:t.jsx("div",{className:"opening-word","aria-hidden":"true",children:"freEak".split("").map((i,x)=>t.jsx("span",{children:i},x))})}),t.jsx("div",{className:"opening-rail"}),t.jsxs("div",{className:"opening-meta",children:[t.jsx("span",{children:"GAME / UI / ART"}),t.jsxs("span",{children:[t.jsx("b",{className:"opening-count",children:"0"})," / 100"]}),t.jsx("span",{children:"PORTFOLIO · 2026"})]}),t.jsx("button",{className:"opening-skip",onClick:Te,autoFocus:!0,children:"跳过开场 ↗"})]}),t.jsx("header",{inert:l||void 0,className:`site-header${E?" is-scrolled":""}`,children:t.jsx(kn,{homeHref:"#home",links:wo,activeHref:`#${g}`})}),t.jsxs("main",{inert:l||void 0,children:[t.jsxs("section",{id:"home",className:"hero","data-theme-section":"neutral","aria-labelledby":"hero-name",children:[t.jsx("div",{className:"hero-ascii","aria-hidden":"true",children:t.jsx(Zn,{colors:Ae.asciiColors,liveThemeRef:L,shape:"horizon",characters:" =+xX0S8#@",cellSize:18,density:.68,glow:1,flicker:.28,softness:.38,speed:.55,gradientOpacity:.82,scrambleRadius:.08,fontFamily:"JetBrains, monospace",dpr:1,paused:z})}),t.jsxs("div",{className:"hero-corners","aria-hidden":"true",children:[t.jsx("i",{className:"hc-tl"}),t.jsx("i",{className:"hc-tr"}),t.jsx("i",{className:"hc-bl"}),t.jsx("i",{className:"hc-br"})]}),t.jsxs("div",{className:"hero-inner wrap",children:[t.jsxs("div",{className:"hero-title",children:[t.jsx("p",{children:"PORTFOLIO"}),t.jsxs("h1",{id:"hero-name",children:[t.jsx("span",{className:"hero-line-mask",children:t.jsx("span",{className:"hero-name-motion hero-name-cn",children:"刘一飞"})}),t.jsx("span",{className:"hero-line-mask",children:t.jsx("strong",{className:"hero-name-motion hero-name-en",children:"freEak"})})]})]}),t.jsxs("div",{className:"hero-intro",children:[t.jsx("p",{className:"hero-role",children:"游戏 UI / UX 设计师"}),t.jsxs("div",{children:[t.jsx("p",{children:"12 个月游戏项目设计制作经验，熟悉并参与游戏制作全流程。"}),t.jsx("p",{children:"擅长游戏 UI / UX 设计、视觉规范与 Unity 引擎界面搭建。"})]})]})]}),t.jsx("a",{className:"scroll-cue",href:"#projects","aria-label":"向下浏览作品",children:t.jsx("span",{})})]}),t.jsxs("div",{className:"post-cover",children:[t.jsx(go,{paused:z,liveThemeRef:L}),t.jsxs("section",{id:"projects",className:"projects wrap","aria-labelledby":"projects-heading",children:[t.jsx(jt,{number:"01",children:t.jsx("span",{id:"projects-heading",children:"游戏项目"})}),t.jsx("div",{className:"project-list",children:Ft.map(i=>t.jsx("article",{className:"project",id:"project-"+i.id,"data-theme-section":i.themeId||"neutral",children:t.jsx(In,{id:i.id,onOpen:()=>O(i),children:i.id==="infodemic"&&t.jsx(Nn,{paused:z})})},i.id))})]}),t.jsxs("section",{id:"about",className:"about wrap","data-theme-section":"neutral","aria-labelledby":"about-heading",children:[t.jsx(jt,{number:"02",children:t.jsx("span",{id:"about-heading",children:"关于我"})}),t.jsxs("div",{className:"about-copy",children:[t.jsxs("p",{children:[t.jsx("span",{className:"copy-line-mask",children:t.jsx("span",{className:"copy-line",children:"电子游戏于我而言，寄托着我对“第九艺术”的期许。"})}),t.jsx("span",{className:"copy-line-mask",children:t.jsx("span",{className:"copy-line",children:"同其他艺术形式不同，电子游戏需要玩家参与体验后，才会变得完整——"})})]}),t.jsxs("p",{children:[t.jsx("span",{className:"copy-line-mask",children:t.jsx("span",{className:"copy-line",children:"通过一次次地经历、思考、抉择……"})}),t.jsx("span",{className:"copy-line-mask",children:t.jsx("span",{className:"copy-line",children:"最终每位玩家都能够构建出独属于自己的体验。"})})]})]}),t.jsx(Bn,{reduced:z,onProject:O})]}),t.jsx("section",{id:"contact",className:"contact","data-theme-section":"neutral","aria-labelledby":"contact-heading",children:t.jsxs("div",{className:"wrap contact-inner",children:[t.jsxs("div",{className:"contact-main",children:[t.jsx(jt,{number:"03",children:t.jsx("span",{id:"contact-heading",children:"联系我"})}),t.jsx("div",{className:"contact-grid",children:Pn.map(i=>t.jsxs("div",{className:"contact-item",children:[t.jsx("span",{className:"contact-label",children:i.label}),i.href?t.jsxs("a",{className:"contact-value",href:i.href,children:[i.value,t.jsx("span",{"aria-hidden":"true",children:"↗"})]}):t.jsxs("button",{className:"contact-value",onClick:()=>X(i.value),"aria-label":`复制${i.label} ${i.value}`,children:[i.value,t.jsx("span",{className:"copy-label",children:"复制"})]})]},i.label))})]}),t.jsxs("footer",{className:"site-footer",children:[t.jsx("a",{href:"#home","aria-label":"回到首页",children:"freEak"}),t.jsx("a",{href:"#home",className:"back-top",children:"返回顶部 ↑"}),t.jsx("span",{children:"2026"})]})]})})]})]}),t.jsxs("div",{inert:l||void 0,className:"display-controls",children:[t.jsx("div",{className:"palette-dock",role:"group","aria-label":"主页配色",children:sn.filter(i=>i.letter||i.presetId==="robco").map(i=>t.jsxs("button",{type:"button",title:i.label,"aria-label":(i.letter||"原版")+" "+i.label,"aria-pressed":i.presetId===J&&!F&&!we,onClick:()=>N(i.presetId),style:{"--ink":i.accent},children:[t.jsx("i",{"aria-hidden":"true"}),i.letter||"原版"]},i.presetId))}),t.jsxs("button",{className:"settings-toggle",onClick:()=>pe(!V),"aria-expanded":V,"aria-controls":"display-panel",children:["显示设置 ",t.jsx("span",{"aria-hidden":"true",children:V?"−":"+"})]}),V&&t.jsxs("div",{id:"display-panel",className:"settings-panel",children:[t.jsxs("div",{className:"preset-group",children:[t.jsx("span",{className:"preset-heading",children:"主页配色"}),t.jsx("div",{className:"preset-grid",children:sn.map(i=>{const x=!F&&!we&&J===i.presetId;return t.jsxs("button",{type:"button",className:`preset-chip${x?" is-selected":""}`,onClick:()=>{he(i.presetId),K(!0),oe(null),me(null)},children:[t.jsx("i",{className:"preset-swatch",style:{backgroundColor:i.accent,boxShadow:`inset 0 0 0 2px ${i.bg}`},"aria-hidden":"true"}),t.jsxs("span",{children:[i.letter&&i.letter+" ",i.label]})]},i.presetId)})})]}),t.jsxs("label",{children:["随区块变色",t.jsx("input",{type:"checkbox",checked:de,onChange:i=>{const x=i.target.checked;K(x),x&&(oe(null),me(null))}})]}),t.jsxs("label",{children:["强调色",t.jsx("input",{type:"color",value:F||(ut[J]||Ae).accent,onChange:i=>{K(!1),oe(i.target.value)}})]}),t.jsxs("label",{children:["背景色",t.jsx("input",{type:"color",value:we||(ut[J]||Ae).bg,onChange:i=>{K(!1),me(i.target.value)}})]}),t.jsxs("label",{children:["页面动效",t.jsx("input",{type:"checkbox",checked:ae,onChange:i=>ge(i.target.checked)})]}),t.jsx("button",{onClick:()=>{pe(!1),s(!0),window.scrollTo({top:0,behavior:"instant"})},children:"重播开场"}),t.jsx("button",{onClick:()=>{he("robco"),K(!0),oe(null),me(null),ge(!0)},children:"恢复默认"})]})]}),t.jsx("div",{className:`toast ${I?"visible":""}`,role:"status",children:I}),t.jsx(Mo,{project:v,close:()=>P(null)})]})}export{Fo as default};
