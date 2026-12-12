import{r as g,j as t}from"./vendor-react-wnQbL4Mc.js";import{P as jt}from"./ProjectCover-RH6dYEVL.js";import{P as At}from"./PixelEyeOrbit-Dd2CWMKo.js";import{u as St,a as Nt,b as Mt,c as Ft,d as kt,S as _t}from"./usePortfolioMotion-DS__Ylxq.js";import{b as It,c as Ut}from"./backgroundFrames-CVPnzYxY.js";import{L as Pt}from"./LetterGlitch-jjdG8cS9.js";import{h as Ot}from"./index-CPFrWhF8.js";import"./vendor-motion-DCOL9Y0z.js";const qe=[{id:"infodemic",themeId:"infodemic",date:"2026.10",title:"数流",english:"TheInfodemic",image:"/assets/imgRectangle.png",width:1050,height:595,context:"TapTap 聚光灯 21 天 Game Jam",meta:"2026.10  ·  TapTap 聚光灯 21 天 Game Jam  ｜  UI/UX 设计 · 玩法策划 · 美术 · Unity 搭建",description:"我在 Unity 里搭建了拟态电脑桌面与多窗口交互系统，对接程序完成功能联调；同时使用 Tilemap 搭建夜间迷宫，并制作住户房间与人物帧动画。",detail:"游戏的大致流程由大家一起讨论，具体内容和方案由主策划提供。我负责除 CG 外的美术内容，包括界面、场景、人物动画，以及 Unity 里的美术搭建。",link:"https://www.taptap.cn/app/966253?os=pc"},{id:"stayhuman",themeId:"stayhuman",date:"2025.10",title:"最后一个人类",english:"StayHuman",image:"/assets/imgRectangle2.png",width:1050,height:595,context:"TapTap 聚光灯 21 天 Game Jam 入围",meta:"2025.10  ·  TapTap 聚光灯 21 天 Game Jam 入围  ｜  UI/UX 设计 · 玩法策划 · 动效美术",description:"我设计了终端机内的异常探测交互——玩家结合音效与头像震动反馈，在乱码中定位错误；修复台界面、卡牌消融及日夜切换动效也由我独立制作。",detail:"我参与了游戏前期讨论，并制作 UI、动效等美术资源。程序及引擎接入由团队其他成员完成。"},{id:"internship",themeId:"internship",date:"2026.01",title:"游戏 UI 实习作品",image:"/assets/imgRectangle1.png",width:1050,height:595,context:"上海光粒网络科技有限公司（实习）",meta:"2026.01  ·  上海光粒网络科技有限公司（实习）  ｜  游戏 UI 美术 · Unity 预制体搭建",description:"我在《封神开天》的 Unity 工程中负责界面还原。武将信息区复用既有功能控件，由我调整预制体（Prefab）层级结构与布局，并进游戏实机核对表现。",detail:"根据团队提供的设计稿，在 Unity 中替换美术素材、重构部分预制体结构、调整布局，并引用已有控件完成界面还原。我也做了横竖屏适配和运行检查。"}],Dt=[{date:"2026.11",title:"现在",subtitle:"求职中 · 游戏 UI / UX 设计师"},{date:"2026.10",title:"数流",english:"TheInfodemic",subtitle:"TapTap 聚光灯 21 天 Game Jam",description:"主导拟态电脑桌面与多窗口协同 UI 设计，完成 Unity 界面、夜间迷宫 Tilemap 搭建及住户帧动画制作。",projectId:"infodemic"},{date:"2026.06",title:"游戏策划实习",subtitle:"商业化活动与系统体验迭代",description:"参与游戏内付费活动方案设计、图鉴系统交互梳理，以及既有功能模块的体验优化与跟进验收。"},{date:"2026.01",title:"游戏 UI 实习",subtitle:"上海光粒网络科技有限公司 ·《封神开天》",description:"负责 SLG 界面美术资源整理、Unity 预制体（Prefab）结构调整与游戏实机布局还原核对。",projectId:"internship"},{date:"2025.10",title:"最后一个人类",english:"StayHuman",subtitle:"TapTap 聚光灯 Game Jam 入围作品",description:"负责终端机异常探测交互设计、修复台界面绘制，以及卡牌消融与日夜切换动效资源制作。",projectId:"stayhuman"}],Bt=[{label:"微信",value:"FreEak5319",action:"copy"},{label:"手机",value:"18001959541",href:"tel:18001959541"},{label:"邮箱",value:"2286597019@qq.com",href:"mailto:2286597019@qq.com"},{label:"QQ",value:"2286597019",action:"copy"}],Gt=(e,n,r)=>Math.max(n,Math.min(r,e)),Xt=g.memo(function({reduced:n,onProject:r}){const a=g.useRef(null),[u,m]=g.useState(1),h=g.useMemo(()=>new Map(qe.map(i=>[i.id,i])),[]);return g.useEffect(()=>{const i=a.current;if(!i)return;let b=0,C=[],L=1;const F=()=>{const T=window.scrollY;C=[...i.querySelectorAll(".tl-dot")].map(v=>v.getBoundingClientRect().top+T+5)},_=()=>{if(b=0,!C.length)return;const v=window.scrollY+window.innerHeight*(window.innerWidth<760?.35:.45),K=C[0],V=C[C.length-1],Q=Math.max(1,V-K),N=n?.25:Gt((v-K)/Q,0,1);if(i.style.setProperty("--progress-scale",String(N)),n){L!==1&&(L=1,m(1));return}let U=0,Z=1/0;for(let P=0;P<C.length;P++){const B=Math.abs(C[P]-v);B<Z&&(Z=B,U=P)}U!==L&&(L=U,m(U))},D=()=>{b||(b=requestAnimationFrame(_))},M=()=>{F(),D()},I=new ResizeObserver(()=>{window.dispatchEvent(new Event("freeak:layout")),M()});return I.observe(i),window.addEventListener("scroll",D,{passive:!0}),window.addEventListener("resize",M,{passive:!0}),window.addEventListener("freeak:layout",M),F(),_(),()=>{I.disconnect(),cancelAnimationFrame(b),window.removeEventListener("scroll",D),window.removeEventListener("resize",M),window.removeEventListener("freeak:layout",M)}},[n]),t.jsxs("div",{className:"timeline-v2",ref:a,"aria-label":"个人经历，从 2026 年 11 月到 2025 年 10 月",children:[t.jsx("div",{className:"tl-axis","aria-hidden":"true",children:t.jsx("span",{})}),t.jsx("div",{className:"tl-rows",children:Dt.map((i,b)=>{const C=b===u,L=i.projectId?h.get(i.projectId):null;return t.jsxs("article",{className:`tl-row timeline-fixed${C?" is-active":""}`,children:[t.jsx("time",{className:"tl-date",children:i.date}),t.jsx("div",{className:"tl-marker","aria-hidden":"true",children:t.jsx("i",{className:"tl-dot"})}),t.jsxs("div",{className:"tl-content",children:[t.jsxs("div",{className:"tl-head",children:[L?t.jsx("button",{type:"button",className:"tl-title-button",onClick:()=>r(L),children:t.jsxs("h3",{children:[i.title,i.english&&t.jsx("span",{lang:"en",children:i.english})]})}):t.jsxs("h3",{children:[i.title,i.english&&t.jsx("span",{lang:"en",children:i.english})]}),t.jsxs("span",{className:"tl-sub",children:["｜ ",i.subtitle]})]}),i.description&&t.jsx("p",{children:i.description})]})]},i.date)})})]})}),rt=8,_e=4,Ie=24,it=1.2,ct=.7,lt=.015,qt=2.4,Te=60,be=100,Ht=16,$t=.78,ut=["#1e3fd8","#f6f8ff","#a5d8ff","#38bdf8"],dt=" =+xX0S8#@",ft='"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',zt={horizon:0,pinch:1,rise:2,eclipse:3},Yt={none:0,wave:1,burst:2},Vt=`#version 300 es
out vec2 vUv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,xt=`
float hash12(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
`,Wt=`#version 300 es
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
${xt}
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
}`,vt=`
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
${xt}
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
`,Jt=`#version 300 es
precision highp float;
uniform float uDownscale;
in vec2 vUv;
out vec4 outColor;
${vt}
void main() {
  outColor = glyphAt(gl_FragCoord.xy * uDownscale);
}`,Kt=`#version 300 es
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
}`,Qt=`#version 300 es
precision highp float;
uniform sampler2D uHalo;
uniform float uGlow;
uniform float uGradient;
uniform float uGrain;
uniform float uFrame;
in vec2 vUv;
out vec4 outColor;
${vt}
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
}`,$=(e,n,r)=>Math.min(r,Math.max(n,e)),Ue=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,Zt=([e,n,r])=>{const a=Ue(e),u=Ue(n),m=Ue(r),h=Math.cbrt(.4122214708*a+.5363325363*u+.0514459929*m),i=Math.cbrt(.2119034982*a+.6806995451*u+.1073969566*m),b=Math.cbrt(.0883024619*a+.2817188376*u+.6299787005*m);return[.2104542553*h+.793617785*i-.0040720468*b,1.9779984951*h-2.428592205*i+.4505937099*b,.0259040371*h+.7827717662*i-.808675766*b]},ht=(e,n,r)=>{const a=e.createShader(n);return a?(e.shaderSource(a,r),e.compileShader(a),e.getShaderParameter(a,e.COMPILE_STATUS)?a:(e.deleteShader(a),null)):null},Ee=(e,n)=>{const r=ht(e,e.VERTEX_SHADER,Vt),a=ht(e,e.FRAGMENT_SHADER,n),u=e.createProgram();if(!r||!a||!u)return null;if(e.attachShader(u,r),e.attachShader(u,a),e.linkProgram(u),e.deleteShader(r),e.deleteShader(a),!e.getProgramParameter(u,e.LINK_STATUS))return e.deleteProgram(u),null;const m={},h=e.getProgramParameter(u,e.ACTIVE_UNIFORMS);for(let i=0;i<h;i++){const b=e.getActiveUniform(u,i);if(!b)continue;const C=b.name.replace(/\[0\]$/,"");m[C]=e.getUniformLocation(u,C)}return{program:u,uniforms:m}},Pe=(e,n)=>({textures:Array.from({length:n},()=>{const a=e.createTexture();return e.bindTexture(e.TEXTURE_2D,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),a}),framebuffer:e.createFramebuffer(),width:0,height:0}),Oe=(e,n,r,a)=>{n.width===r&&n.height===a||(n.width=r,n.height=a,e.bindFramebuffer(e.FRAMEBUFFER,n.framebuffer),n.textures.forEach((u,m)=>{e.bindTexture(e.TEXTURE_2D,u),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,r,a,0,e.RGBA,e.UNSIGNED_BYTE,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+m,e.TEXTURE_2D,u,0)}),e.bindFramebuffer(e.FRAMEBUFFER,null))},mt=(e,n,r)=>{const a=[...new Set([...n].filter(L=>L!==`
`&&L!=="\r"))];a.length||a.push(" ");const u=`300 ${Math.round(be*$t)}px ${r}`,m=Math.min(Ht,a.length),h=Math.ceil(a.length/m),i=document.createElement("canvas");i.width=Te*m,i.height=be*h;const b=i.getContext("2d");b&&(b.font=u,b.textAlign="center",b.textBaseline="middle",b.fillStyle="#fff",a.forEach((L,F)=>{const _=F%m,D=Math.floor(F/m);b.fillText(L,_*Te+Te/2,D*be+be/2+3)}));const C=e.createTexture();return e.bindTexture(e.TEXTURE_2D,C),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE,i),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),{texture:C,count:a.length,grid:[m,h]}},eo=({colors:e=ut,shape:n="horizon",characters:r=dt,cellSize:a=18,density:u=.8,glyphOpacity:m=.85,glow:h=.2,depthOfField:i=0,flicker:b=.2,softness:C=.5,scale:L=1,flow:F=.5,speed:_=1,gradientOpacity:D=.9,grain:M=.08,variation:I=0,mouseInteraction:T=!0,scrambleRadius:v=.1,clickEffect:K="wave",intro:V=!0,lightMode:Q=!1,fontFamily:N=ft,liveThemeRef:U=null,dpr:Z,paused:P=!1,className:B="",style:ue,...x})=>{const A=g.useRef(null),S=g.useRef(null),w=g.useRef(null),s=(Array.isArray(e)&&e.length?e:ut).slice(0,rt),c={colors:s.length>1?s:[s[0],s[0]],shape:zt[n]??0,characters:r||dt,cellSize:$(a,6,64),density:$(u,0,1),glyphOpacity:$(m,0,1),glow:$(h,0,2),depthOfField:$(i,0,1),flicker:$(b,0,1),softness:$(C,0,1),scale:$(L,.4,2.5),flow:$(F,0,2),speed:Math.max(0,_),gradientOpacity:$(D,0,1),grain:$(M,0,.4),variation:Math.max(0,I),mouseInteraction:T,scrambleRadius:$(v,.02,.4),clickEffect:Yt[K]??1,intro:V,lightMode:Q,fontFamily:N||ft,liveThemeRef:U,paused:P,dpr:Z},j=g.useRef(c);return j.current=c,g.useEffect(()=>{const p=A.current,R=S.current,o=R?.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!p||!R||!o)return;const re=Ee(o,Wt),oe=Ee(o,Jt),z=Ee(o,Kt),ae=Ee(o,Qt);if(!re||!oe||!z||!ae)return;const ie=o.createVertexArray(),G=Pe(o,2),k=Pe(o,1),ne=Pe(o,1),W=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),ze=new Map,Tt=f=>{const d=String(f),l=ze.get(d);if(l)return l;let y=[0,0,0];if(W){W.clearRect(0,0,1,1),W.fillStyle="#000000",W.fillStyle=d,W.fillRect(0,0,1,1);const[E,H,se]=W.getImageData(0,0,1,1).data;y=[E/255,H/255,se/255]}return ze.set(d,y),y},wt=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,me=()=>j.current.paused||wt,J={width:1,height:1,ratio:1},Le=new Float32Array(rt*3),je=new Float32Array(_e*4),ee=[],Ae=new Float32Array(Ie*4),Y=[],q={x:0,y:0,inside:!1};let X=null,Se="",Ye="",Ve=-1,Ne=2,We=0,Je=0,pe=j.current.intro&&!me()?0:1,ve=0,Me=0,de=0,ce=0,ge=!0,ye=!1;const Rt=()=>{const f=j.current,d=`${f.fontFamily}|${f.characters}`;d===Se&&X||(Se=d,X&&o.deleteTexture(X.texture),X=mt(o,f.characters,f.fontFamily),document.fonts?.load?.(`300 64px ${f.fontFamily}`,f.characters).then(()=>{ye||Se!==d||(X&&o.deleteTexture(X.texture),X=mt(o,f.characters,f.fontFamily),Fe())},()=>{}))},Ct=()=>{const f=j.current,d=f.liveThemeRef?.current;if(d){if(d.version===Ve)return;Ve=d.version,Ne=Math.max(2,d.asciiCount),Le.set(d.asciiLab);return}const l=f.colors.join(",");l!==Ye&&(Ye=l,Ne=f.colors.length,f.colors.forEach((y,E)=>Le.set(Zt(Tt(y)),E*3)))},Ke=(f,d,l)=>{if(!X)return;const y=j.current,E=f.uniforms,H=y.cellSize*J.ratio,se=H*(Te/be);o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,G.textures[0]),o.uniform1i(E.uField,0),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,G.textures[1]),o.uniform1i(E.uAux,1),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,X.texture),o.uniform1i(E.uAtlas,2),o.uniform2f(E.uResolution,d,l),o.uniform2f(E.uCell,se,H),o.uniform2f(E.uOffset,(d-Math.ceil(d/se)*se)/2,(l-Math.ceil(l/H)*H)/2),o.uniform2f(E.uAtlasGrid,X.grid[0],X.grid[1]),o.uniform1f(E.uCount,X.count),o.uniform1f(E.uDensity,y.density),o.uniform1f(E.uOpacity,y.glyphOpacity),o.uniform1f(E.uFlicker,me()?0:y.flicker),o.uniform1f(E.uDepth,y.depthOfField),o.uniform1f(E.uGlyphTime,Je),o.uniform1f(E.uSeedValue,y.variation),o.uniform1f(E.uLight,y.lightMode?1:0)},Fe=()=>{const f=j.current,d=J.width/J.height;Rt(),Ct(),o.bindVertexArray(ie),o.disable(o.BLEND),o.bindFramebuffer(o.FRAMEBUFFER,G.framebuffer),o.drawBuffers([o.COLOR_ATTACHMENT0,o.COLOR_ATTACHMENT1]),o.viewport(0,0,G.width,G.height),o.useProgram(re.program);const l=re.uniforms;o.uniform1f(l.uAspect,d),o.uniform1f(l.uTime,We),o.uniform1i(l.uShape,f.shape),o.uniform3fv(l.uRamp,Le),o.uniform1i(l.uCount,Ne),o.uniform1f(l.uScale,f.scale),o.uniform1f(l.uSoftness,f.softness),o.uniform1f(l.uFlow,f.flow),o.uniform2f(l.uSeed,f.variation*3.17,f.variation*1.91),o.uniform4fv(l.uTrail,Ae),o.uniform1f(l.uRadius,f.scrambleRadius),o.uniform4fv(l.uClicks,je),o.uniform1i(l.uClickEffect,f.clickEffect),o.uniform1f(l.uIntro,pe),o.uniform1f(l.uFrame,ve),o.drawArrays(o.TRIANGLES,0,3);const y=f.glow>.001;y&&(o.bindFramebuffer(o.FRAMEBUFFER,k.framebuffer),o.drawBuffers([o.COLOR_ATTACHMENT0]),o.viewport(0,0,k.width,k.height),o.useProgram(oe.program),Ke(oe,R.width,R.height),o.uniform1f(oe.uniforms.uDownscale,R.width/k.width),o.drawArrays(o.TRIANGLES,0,3),o.useProgram(z.program),o.activeTexture(o.TEXTURE0),o.uniform1i(z.uniforms.uSource,0),o.bindFramebuffer(o.FRAMEBUFFER,ne.framebuffer),o.bindTexture(o.TEXTURE_2D,k.textures[0]),o.uniform2f(z.uniforms.uStep,1/k.width,0),o.drawArrays(o.TRIANGLES,0,3),o.bindFramebuffer(o.FRAMEBUFFER,k.framebuffer),o.bindTexture(o.TEXTURE_2D,ne.textures[0]),o.uniform2f(z.uniforms.uStep,0,1/k.height),o.drawArrays(o.TRIANGLES,0,3)),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,R.width,R.height),o.useProgram(ae.program),Ke(ae,R.width,R.height);const E=ae.uniforms;o.activeTexture(o.TEXTURE3),o.bindTexture(o.TEXTURE_2D,k.textures[0]),o.uniform1i(E.uHalo,3),o.uniform1f(E.uGlow,y?f.glow:0),o.uniform1f(E.uGradient,f.gradientOpacity),o.uniform1f(E.uGrain,f.grain),o.uniform1f(E.uFrame,ve),o.drawArrays(o.TRIANGLES,0,3)};let Qe=!1;const Ze=()=>{const f=j.current,d=Math.max(1,p.clientWidth),l=Math.max(1,p.clientHeight),y=It(d,l,f.dpr||window.devicePixelRatio||1);if(Qe&&d===J.width&&l===J.height&&y===J.ratio)return;Qe=!0,Object.assign(J,{width:d,height:l,ratio:y}),R.width=Math.max(1,Math.round(J.width*J.ratio)),R.height=Math.max(1,Math.round(J.height*J.ratio)),Oe(o,G,Math.max(1,Math.round(R.width/2)),Math.max(1,Math.round(R.height/2)));const E=Math.max(1,Math.round(R.width/4)),H=Math.max(1,Math.round(R.height/4));Oe(o,k,E,H),Oe(o,ne,E,H),Fe(),fe()},Lt=f=>{for(Y.forEach(d=>{d.age+=f});Y.length&&Y[Y.length-1].age>ct;)Y.pop();for(let d=0;d<Ie;d++){const l=Y[d];if(!l){Ae[d*4+2]=0;continue}const y=1-l.age/ct;Ae.set([l.x,l.y,y*y,0],d*4)}for(ee.forEach(d=>{d.age+=f});ee.length&&ee[ee.length-1].age>it;)ee.pop();for(let d=0;d<_e;d++){const l=ee[d];if(!l){je[d*4+3]=0;continue}const y=l.age/it,E=Math.min(1,l.age/.08)*(1-y)*(1-y);je.set([l.x,l.y,l.age,E],d*4)}},ke=f=>{if(de=0,ye||!ge||document.hidden)return;if(!Ut(f,ce)){de=requestAnimationFrame(ke);return}const d=j.current,l=me(),y=ce?$((f-ce)/1e3,.001,.08):1/60;ce=f,l||(We+=y*d.speed*.5,Je+=y*Math.max(d.speed,.15)),pe<1&&(pe=Math.min(1,pe+y/qt)),Me+=y,!l&&Me>1/24&&(Me=0,ve=(ve+1)%97),Lt(y),Fe(),!l||pe<1||ee.length>0||Y.length>0?de=requestAnimationFrame(ke):ce=0};function fe(){!de&&!ye&&ge&&!document.hidden&&(de=requestAnimationFrame(ke))}const et=f=>{const d=p.getBoundingClientRect(),l=(f.clientX-d.left)/Math.max(1,d.width),y=1-(f.clientY-d.top)/Math.max(1,d.height),E=d.width/Math.max(1,d.height);q.inside=l>=0&&l<=1&&y>=0&&y<=1,q.x=(l-.5)*E,q.y=y-.5},tt=f=>{et(f);const d=j.current;if(!q.inside||!d.mouseInteraction||me())return;const l=Y[0],y=l?Math.hypot(q.x-l.x,q.y-l.y):1/0;if(!(y<lt)){if(l&&l.age<.1){const E=Math.min(6,Math.floor(y/(lt*2)));for(let H=1;H<=E;H++){const se=H/(E+1);Y.unshift({x:l.x+(q.x-l.x)*se,y:l.y+(q.y-l.y)*se,age:0})}}Y.unshift({x:q.x,y:q.y,age:0}),Y.length=Math.min(Y.length,Ie),fe()}},ot=f=>{et(f);const d=j.current;!q.inside||!d.clickEffect||me()||(ee.unshift({x:q.x,y:q.y,age:0}),ee.length>_e&&ee.pop(),fe())},nt=()=>{ce=0,fe()},at=new ResizeObserver(Ze);at.observe(p);const st=new IntersectionObserver(f=>{ge=f.some(d=>d.isIntersecting),ge&&(ce=0,fe())});return st.observe(p),window.addEventListener("pointermove",tt,{passive:!0}),window.addEventListener("pointerdown",ot,{passive:!0}),document.addEventListener("visibilitychange",nt),Ze(),w.current=fe,()=>{ye=!0,cancelAnimationFrame(de),w.current=null,at.disconnect(),st.disconnect(),window.removeEventListener("pointermove",tt),window.removeEventListener("pointerdown",ot),document.removeEventListener("visibilitychange",nt),[G,k,ne].forEach(f=>{f.textures.forEach(d=>o.deleteTexture(d)),o.deleteFramebuffer(f.framebuffer)}),X&&o.deleteTexture(X.texture),o.deleteVertexArray(ie),[re,oe,z,ae].forEach(f=>o.deleteProgram(f.program)),queueMicrotask(()=>{R.isConnected||o.getExtension("WEBGL_lose_context")?.loseContext()})}},[]),g.useEffect(()=>{w.current?.()}),g.useEffect(()=>{const p=U?.current;if(!p)return;const R=()=>w.current?.();return p.listeners.add(R),()=>{p.listeners.delete(R)}},[U]),t.jsx("div",{ref:A,className:`gradient-ascii-container${B?` ${B}`:""}`,style:ue,...x,children:t.jsx("canvas",{ref:S,className:"gradient-ascii-canvas","aria-hidden":"true"})})};function He(e,n,r){return Math.min(r,Math.max(n,e))}function to(e,n,r){const a=He((r-e)/Math.max(1e-6,n-e),0,1);return a*a*(3-2*a)}function oo(e){const n=String(e).trim().replace(/^#/,""),r=n.length===3?n[0]+n[0]+n[1]+n[1]+n[2]+n[2]:n.slice(0,6),a=parseInt(r,16);return Number.isNaN(a)?[0,0,0]:[(a>>16&255)/255,(a>>8&255)/255,(a&255)/255]}function le([e,n,r]){const a=u=>Math.round(He(u,0,1)*255).toString(16).padStart(2,"0");return`#${a(e)}${a(n)}${a(r)}`}function De(e){return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function Be(e){const n=He(e,0,1);return n<=.0031308?n*12.92:1.055*Math.pow(n,1/2.4)-.055}function no([e,n,r]){const a=De(e),u=De(n),m=De(r),h=Math.cbrt(.4122214708*a+.5363325363*u+.0514459929*m),i=Math.cbrt(.2119034982*a+.6806995451*u+.1073969566*m),b=Math.cbrt(.0883024619*a+.2817188376*u+.6299787005*m);return[.2104542553*h+.793617785*i-.0040720468*b,1.9779984951*h-2.428592205*i+.4505937099*b,.0259040371*h+.7827717662*i-.808675766*b]}function te([e,n,r]){const a=e+.3963377774*n+.2158037573*r,u=e-.1055613458*n-.0638541728*r,m=e-.0894841775*n-1.291485548*r,h=a*a*a,i=u*u*u,b=m*m*m;return[Be(4.0767416621*h-3.3077115913*i+.2309699292*b),Be(-1.2684380046*h+2.6097574011*i-.3413193965*b),Be(-.0041960863*h-.7034186147*i+1.707614701*b)]}function Ge(e,n,r,a=[0,0,0]){return a[0]=e[0]+(n[0]-e[0])*r,a[1]=e[1]+(n[1]-e[1])*r,a[2]=e[2]+(n[2]-e[2])*r,a}function xe(e){return no(oo(e))}function ao(e,n,r=260){if(!e||!e.length)return null;if(e.length===1||n<=e[0].top)return{from:e[0].theme,to:e[0].theme,weight:0,activeId:e[0].id};const a=e[e.length-1];if(n>=a.bottom)return{from:a.theme,to:a.theme,weight:0,activeId:a.id};for(let u=0;u<e.length-1;u++){const m=e[u],h=e[u+1],i=(m.bottom+h.top)*.5,b=Math.max(48,Math.min(r,(m.bottom-m.top)*.42,(h.bottom-h.top)*.42));if(n<i-b)return{from:m.theme,to:m.theme,weight:0,activeId:m.id};if(n<=i+b){const C=to(i-b,i+b,n);return{from:m.theme,to:h.theme,weight:C,activeId:C<.5?m.id:h.id}}}return{from:a.theme,to:a.theme,weight:0,activeId:a.id}}const gt={robco:{id:"neutral",presetId:"robco",label:"烟熏磷灰",bg:"#0d1110",surface:"#141a18",fg:"#cfd8d4",muted:"#879690",subtle:"#5e6d67",line:"#25302c",accent:"#b6c8c1",asciiColors:["#141c1a","#8fa39b","#3a4a44"],glitchBase:"#687a73",glitchColors:["#232f2b","#b0c4bc"]},parchment:{id:"neutral",presetId:"parchment",label:"旧纸暖磷灰",bg:"#12100e",surface:"#1b1815",fg:"#ddd6c8",muted:"#948b7d",subtle:"#696156",line:"#302b24",accent:"#cfc4b0",asciiColors:["#1c1814","#b4a892","#524a3f"],glitchBase:"#786f62",glitchColors:["#302a22","#cfc4b0"]},steel:{id:"neutral",presetId:"steel",label:"工业冷钢青",bg:"#0c1014",surface:"#131a20",fg:"#d0dae0",muted:"#7f929e",subtle:"#576873",line:"#23303a",accent:"#9eb3bf",asciiColors:["#121b22","#89a2b0","#384c59"],glitchBase:"#58707e",glitchColors:["#21303a","#9eb3bf"]},titanium:{id:"neutral",presetId:"titanium",label:"压暗钛银灰",bg:"#0b0c0d",surface:"#131517",fg:"#ccd0d5",muted:"#7d838c",subtle:"#565b63",line:"#24272c",accent:"#9da3ab",asciiColors:["#141619","#828891","#3b4047"],glitchBase:"#595f68",glitchColors:["#23262b","#9da3ab"]},moss:{id:"neutral",presetId:"moss",label:"军工暗苔灰",bg:"#0c0f0c",surface:"#141914",fg:"#cfd6cc",muted:"#7e8a7b",subtle:"#566154",line:"#242e23",accent:"#9eab9a",asciiColors:["#141a13","#83917f","#384536"],glitchBase:"#5a6957",glitchColors:["#222c21","#9eab9a"]}},Re={neutral:gt.robco,infodemic:{id:"infodemic",label:"数流 · 靛蓝",bg:"#131627",surface:"#1b1f37",fg:"#e5e8f8",muted:"#99a1c4",subtle:"#6d769c",line:"#333a5c",accent:"#bdc6ff",asciiColors:["#181c36","#9eaaff","#4854a8"],glitchBase:"#6879d0",glitchColors:["#2d356b","#bdc6ff"]},stayhuman:{id:"stayhuman",label:"最后一个人类 · 终端绿",bg:"#09120c",surface:"#121f16",fg:"#dce8dd",muted:"#8da690",subtle:"#5f7962",line:"#243a2a",accent:"#8cff6a",asciiColors:["#122614","#52d63a","#265c21"],glitchBase:"#32a82e",glitchColors:["#163317","#7dff66"]},internship:{id:"internship",label:"封神开天 · 战棋青金",bg:"#0f1823",surface:"#172434",fg:"#e7ebf0",muted:"#95a5b8",subtle:"#65788e",line:"#293c52",accent:"#e2be78",asciiColors:["#162638","#d4ae6a","#3a5a7a"],glitchBase:"#4f769d",glitchColors:["#203850","#e2be78"]}},he=["bg","surface","fg","muted","subtle","line","accent","glitchBase"];function $e(e){const n={};for(const u of he)n[u]=xe(e[u]);const r=(e.asciiColors||Re.neutral.asciiColors).map(xe),a=(e.glitchColors||Re.neutral.glitchColors).map(xe);return{...e,lab:n,asciiLab:r,glitchColorsLab:a}}const we=Object.fromEntries(Object.entries(gt).map(([e,n])=>[e,$e(n)])),so=Object.values(we),yt=Object.fromEntries(Object.entries(Re).map(([e,n])=>[e,$e(n)])),ro="neutral",O=yt[ro];function pt(e){return e?typeof e=="string"?yt[e]||O:e.lab?e:$e({...Re.neutral,...e}):O}const io=g.memo(function({paused:n,liveThemeRef:r}){const a=g.useRef(null),[u,m]=g.useState(!1);return g.useEffect(()=>{const h=a.current;if(!h||u)return;const i=new IntersectionObserver(b=>{b.some(C=>C.isIntersecting)&&(m(!0),i.disconnect())},{rootMargin:"280px 0px"});return i.observe(h),()=>i.disconnect()},[u]),t.jsx("div",{ref:a,className:"scrolling-background","aria-hidden":"true",children:u&&t.jsx("div",{className:"glitch-background-stage",children:t.jsx(Pt,{glitchColors:O.glitchColors,baseColor:O.glitchBase,liveThemeRef:r,scrollParallax:!0,glitchAmount:1,speed:1,flow:.5,clickEffect:"tear",spacing:.7,baseOpacity:.37,centerFade:.57,fontFamily:"JetBrains, monospace",dpr:1,paused:n,intro:!1})})})}),Ce=8,co=.16,lo=45e-5;function uo(e=O){const n={version:0,activeId:e.id,asciiLab:new Float32Array(Ce*3),asciiCount:e.asciiLab.length,glitchBaseRgb:new Float32Array(3),glitchColorsFlat:new Float32Array(Ce*3),glitchColorCount:e.glitchColorsLab.length,bgRgb:new Float32Array(3),listeners:new Set};return Et(n,e.lab,e.asciiLab,e.glitchColorsLab),n}function Et(e,n,r,a){const u=te(n.bg);e.bgRgb[0]=u[0],e.bgRgb[1]=u[1],e.bgRgb[2]=u[2];const m=te(n.glitchBase);e.glitchBaseRgb[0]=m[0],e.glitchBaseRgb[1]=m[1],e.glitchBaseRgb[2]=m[2],e.asciiCount=Math.min(Ce,r.length);for(let h=0;h<e.asciiCount;h++)e.asciiLab[h*3]=r[h][0],e.asciiLab[h*3+1]=r[h][1],e.asciiLab[h*3+2]=r[h][2];e.glitchColorCount=Math.min(Ce,a.length);for(let h=0;h<e.glitchColorCount;h++){const i=te(a[h]);e.glitchColorsFlat[h*3]=i[0],e.glitchColorsFlat[h*3+1]=i[1],e.glitchColorsFlat[h*3+2]=i[2]}e.version+=1}function bt(e){const n={};for(const r of he)n[r]=[...e.lab[r]];return{lab:n,asciiLab:e.asciiLab.map(r=>[...r]),glitchColorsLab:e.glitchColorsLab.map(r=>[...r])}}function fo(e,n){const r=le(te(n.bg));e.style.setProperty("--bg",r),e.style.setProperty("--surface",le(te(n.surface))),e.style.setProperty("--fg",le(te(n.fg))),e.style.setProperty("--muted",le(te(n.muted))),e.style.setProperty("--subtle",le(te(n.subtle))),e.style.setProperty("--line",le(te(n.line))),e.style.setProperty("--accent",le(te(n.accent))),document.documentElement.style.backgroundColor=r}function ho(e,n={}){const{reduced:r=!1,autoTheme:a=!0,customAccent:u=null,customBackground:m=null,themeRegistry:h=null}=n,i=g.useRef(null);i.current||(i.current=uo(O));const b=g.useRef(null),C=g.useRef(!1),L=g.useRef({reduced:r,autoTheme:a,customAccent:u,customBackground:m,themeRegistry:h});return L.current={reduced:r,autoTheme:a,customAccent:u,customBackground:m,themeRegistry:h},g.useEffect(()=>{const F=e.current;if(!F)return;const _=i.current;let D=[],M=0,I=0;b.current||(b.current=bt(O));const T=b.current,v=bt(O),K=x=>{const A=L.current.themeRegistry;return A&&A[x]?pt(A[x]):pt(x)},V=()=>{const x=[...F.querySelectorAll("[data-theme-section]")],A=window.scrollY;D=x.map(S=>{const w=S.getBoundingClientRect(),s=S.getAttribute("data-theme-section")||"neutral";return{id:S.id||s,themeId:s,top:w.top+A,bottom:w.bottom+A,theme:K(s)}}).sort((S,w)=>S.top-w.top)},Q=()=>{const{autoTheme:x,customAccent:A,customBackground:S}=L.current;let w=null;if(x&&D.length){const p=window.scrollY+window.innerHeight*.48,R=Math.min(340,Math.max(160,window.innerHeight*.38));w=ao(D,p,R)}const s=w?w.from:O,c=w?w.to:O,j=w?w.weight:0;_.activeId=w?w.activeId:O.id;for(const p of he)Ge(s.lab[p],c.lab[p],j,v.lab[p]);for(let p=0;p<v.asciiLab.length;p++){const R=s.asciiLab[p]||s.asciiLab[s.asciiLab.length-1],o=c.asciiLab[p]||c.asciiLab[c.asciiLab.length-1];Ge(R,o,j,v.asciiLab[p])}for(let p=0;p<v.glitchColorsLab.length;p++){const R=s.glitchColorsLab[p]||s.glitchColorsLab[s.glitchColorsLab.length-1],o=c.glitchColorsLab[p]||c.glitchColorsLab[c.glitchColorsLab.length-1];Ge(R,o,j,v.glitchColorsLab[p])}if(S){const p=xe(S);v.lab.bg[0]=p[0],v.lab.bg[1]=p[1],v.lab.bg[2]=p[2]}if(A){const p=xe(A);v.lab.accent[0]=p[0],v.lab.accent[1]=p[1],v.lab.accent[2]=p[2],v.lab.glitchBase[0]=p[0],v.lab.glitchBase[1]=p[1],v.lab.glitchBase[2]=p[2],v.glitchColorsLab[1]&&(v.glitchColorsLab[1][0]=p[0],v.glitchColorsLab[1][1]=p[1],v.glitchColorsLab[1][2]=p[2]),v.asciiLab[1]&&(v.asciiLab[1][0]=p[0],v.asciiLab[1][1]=p[1],v.asciiLab[1][2]=p[2])}},N=(x,A,S)=>{let w=0;for(let s=0;s<3;s++){const c=Math.abs(A[s]-x[s]);c>w&&(w=c),x[s]=S>=1?A[s]:x[s]+(A[s]-x[s])*S}return w},U=()=>{fo(F,T.lab),Et(_,T.lab,T.asciiLab,T.glitchColorsLab),_.listeners.forEach(x=>x())},Z=x=>{M=0,Q();const A=L.current.reduced,S=I?Math.min(.08,Math.max(.001,(x-I)/1e3)):1/60;I=x;const w=A?1:1-Math.exp(-S/co);let s=0;for(const c of he)s=Math.max(s,N(T.lab[c],v.lab[c],w));for(let c=0;c<T.asciiLab.length;c++)s=Math.max(s,N(T.asciiLab[c],v.asciiLab[c],w));for(let c=0;c<T.glitchColorsLab.length;c++)s=Math.max(s,N(T.glitchColorsLab[c],v.glitchColorsLab[c],w));if(s<lo){for(const c of he)N(T.lab[c],v.lab[c],1);for(let c=0;c<T.asciiLab.length;c++)N(T.asciiLab[c],v.asciiLab[c],1);for(let c=0;c<T.glitchColorsLab.length;c++)N(T.glitchColorsLab[c],v.glitchColorsLab[c],1);U(),I=0;return}U(),M=requestAnimationFrame(Z)},P=()=>{M||(M=requestAnimationFrame(Z))},B=()=>{V(),P()},ue=new ResizeObserver(B);if(ue.observe(F),window.addEventListener("scroll",P,{passive:!0}),window.addEventListener("resize",B,{passive:!0}),window.addEventListener("freeak:layout",B),V(),Q(),!C.current||L.current.reduced){C.current=!0;for(const x of he)N(T.lab[x],v.lab[x],1);for(let x=0;x<T.asciiLab.length;x++)N(T.asciiLab[x],v.asciiLab[x],1);for(let x=0;x<T.glitchColorsLab.length;x++)N(T.glitchColorsLab[x],v.glitchColorsLab[x],1);U()}else P();return()=>{cancelAnimationFrame(M),ue.disconnect(),window.removeEventListener("scroll",P),window.removeEventListener("resize",B),window.removeEventListener("freeak:layout",B)}},[e,r,a,u,m,h]),i}const mo=[["#projects","项目"],["#about","关于我"],["#contact","联系我"]],po=["home","projects","about","contact"];function Xe({number:e,children:n}){return t.jsx("div",{className:"section-title-block",children:t.jsxs("div",{className:"section-heading",children:[t.jsx("span",{className:"section-number",children:e}),t.jsx("h2",{children:n})]})})}function bo({project:e,close:n}){const r=g.useRef(null);return g.useEffect(()=>{if(!e)return;const a=r.current,u=document.activeElement;a.showModal();const m=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=m,a.close(),u?.focus()}},[e]),t.jsx("dialog",{ref:r,className:"project-dialog","aria-labelledby":"dialog-title",onCancel:n,onClick:a=>{a.target===a.currentTarget&&n()},children:e&&t.jsxs("div",{className:"dialog-content",children:[t.jsxs("button",{className:"dialog-close",onClick:n,"aria-label":"关闭项目预览",children:["关闭 ",t.jsx("span",{children:"×"})]}),t.jsxs("p",{className:"eyebrow",children:[e.date," / ",e.context]}),t.jsxs("h2",{id:"dialog-title",children:[e.title,e.english&&t.jsx("span",{children:e.english})]}),t.jsx("img",{src:e.image,alt:e.title+"作品画面"}),t.jsx("p",{children:e.detail}),e.link&&t.jsxs("a",{className:"text-link",href:e.link,target:"_blank",rel:"noreferrer",children:["在 TapTap 查看游戏 ",t.jsx("span",{"aria-hidden":"true",children:"↗"})]})]})})}function Co(){const e=g.useRef(null),n=St(),[r,a]=g.useState(()=>(!location.hash||location.hash==="#home")&&!matchMedia("(prefers-reduced-motion: reduce)").matches),[u,m]=g.useState("home"),[h,i]=g.useState(()=>window.scrollY>24),[b,C]=g.useState(null),[L,F]=g.useState(""),[_,D]=g.useState(!1),[M,I]=g.useState(!0),[T,v]=g.useState("robco"),[K,V]=g.useState(null),[Q,N]=g.useState(null),[U,Z]=Nt(),P=g.useRef(null),B=g.useCallback(()=>{window.scrollTo({top:0,behavior:"instant"}),a(!1)},[]),ue=g.useMemo(()=>{const s={neutral:we[T]||O};for(const c of qe)c.theme&&(s[c.themeId||c.id]=c.theme);return s},[T]),x=n||!U,A=ho(e,{reduced:x,autoTheme:M,customAccent:K,customBackground:Q,themeRegistry:ue});g.useEffect(()=>{const s=e.current;if(!s)return;let c=0,j=[],p=window.scrollY>24,R="home";const o=()=>{const ie=window.scrollY;j=po.map(G=>{const k=document.getElementById(G);return k?{id:G,top:k.getBoundingClientRect().top+ie}:null}).filter(Boolean)},re=()=>{c=0;const ie=window.scrollY,G=ie>24;G!==p&&(p=G,i(G));const k=ie+window.innerHeight*.35;let ne=R;for(let W=j.length-1;W>=0;W--)if(j[W].top<k){ne=j[W].id;break}ne!==R&&(R=ne,m(ne))},oe=()=>{c||(c=requestAnimationFrame(re))},z=()=>{o(),oe()},ae=new ResizeObserver(z);return ae.observe(s),window.addEventListener("scroll",oe,{passive:!0}),window.addEventListener("resize",z,{passive:!0}),window.addEventListener("freeak:layout",z),o(),re(),()=>{ae.disconnect(),window.removeEventListener("scroll",oe),window.removeEventListener("resize",z),window.removeEventListener("freeak:layout",z),cancelAnimationFrame(c),clearTimeout(P.current)}},[]);const S=g.useCallback(s=>{Ot(s.id)?location.assign(`/?project=${encodeURIComponent(s.id)}`):C(s)},[]);async function w(s){try{await navigator.clipboard.writeText(s),F(`已复制 ${s}`)}catch{F(`请长按或选中复制：${s}`)}clearTimeout(P.current),P.current=setTimeout(()=>F(""),3200)}return Mt(x,!!b||r),Ft(e,r,x,B),kt(e,x),g.useEffect(()=>{const s=location.hash;if(!s.startsWith("#project-"))return;const c=document.getElementById(s.slice(1))?.querySelector(".work-cover");if(!c)return;const j=requestAnimationFrame(()=>{location.hash===s&&c.scrollIntoView({behavior:"instant",block:innerWidth>960?"center":"start"})});return()=>cancelAnimationFrame(j)},[]),t.jsxs("div",{ref:e,className:`app ${r?"is-booting":"is-ready"} ${x?"motion-off":""}`,children:[t.jsx("a",{inert:r||void 0,className:"skip-link",href:"#projects",children:"跳转到作品"}),r&&t.jsxs("div",{className:"opening",role:"dialog","aria-modal":"true","aria-label":"作品集开场",children:[t.jsx("div",{className:"opening-panel opening-panel-top"}),t.jsx("div",{className:"opening-panel opening-panel-bottom"}),t.jsx("div",{className:"opening-word-mask",children:t.jsx("div",{className:"opening-word","aria-hidden":"true",children:"freEak".split("").map((s,c)=>t.jsx("span",{children:s},c))})}),t.jsx("div",{className:"opening-rail"}),t.jsxs("div",{className:"opening-meta",children:[t.jsx("span",{children:"GAME / UI / ART"}),t.jsxs("span",{children:[t.jsx("b",{className:"opening-count",children:"0"})," / 100"]}),t.jsx("span",{children:"PORTFOLIO · 2026"})]}),t.jsx("button",{className:"opening-skip",onClick:B,autoFocus:!0,children:"跳过开场 ↗"})]}),t.jsx("header",{inert:r||void 0,className:`site-header${h?" is-scrolled":""}`,children:t.jsx(_t,{homeHref:"#home",links:mo,activeHref:`#${u}`})}),t.jsxs("main",{inert:r||void 0,children:[t.jsxs("section",{id:"home",className:"hero","data-theme-section":"neutral","aria-labelledby":"hero-name",children:[t.jsx("div",{className:"hero-ascii","aria-hidden":"true",children:t.jsx(eo,{colors:O.asciiColors,liveThemeRef:A,shape:"horizon",characters:" =+xX0S8#@",cellSize:18,density:.68,glow:1,flicker:.28,softness:.38,speed:.55,gradientOpacity:.82,scrambleRadius:.08,fontFamily:"JetBrains, monospace",dpr:1,paused:x})}),t.jsxs("div",{className:"hero-corners","aria-hidden":"true",children:[t.jsx("i",{className:"hc-tl"}),t.jsx("i",{className:"hc-tr"}),t.jsx("i",{className:"hc-bl"}),t.jsx("i",{className:"hc-br"})]}),t.jsxs("div",{className:"hero-inner wrap",children:[t.jsxs("div",{className:"hero-title",children:[t.jsx("p",{children:"PORTFOLIO"}),t.jsxs("h1",{id:"hero-name",children:[t.jsx("span",{className:"hero-line-mask",children:t.jsx("span",{className:"hero-name-motion hero-name-cn",children:"刘一飞"})}),t.jsx("span",{className:"hero-line-mask",children:t.jsx("strong",{className:"hero-name-motion hero-name-en",children:"freEak"})})]})]}),t.jsxs("div",{className:"hero-intro",children:[t.jsx("p",{className:"hero-role",children:"游戏 UI / UX 设计师"}),t.jsxs("div",{children:[t.jsx("p",{children:"12 个月游戏项目设计制作经验，熟悉并参与游戏制作全流程。"}),t.jsx("p",{children:"擅长游戏 UI / UX 设计、视觉规范与 Unity 引擎界面搭建。"})]})]})]}),t.jsx("a",{className:"scroll-cue",href:"#projects","aria-label":"向下浏览作品",children:t.jsx("span",{})})]}),t.jsxs("div",{className:"post-cover",children:[t.jsx(io,{paused:x,liveThemeRef:A}),t.jsxs("section",{id:"projects",className:"projects wrap","aria-labelledby":"projects-heading",children:[t.jsx(Xe,{number:"01",children:t.jsx("span",{id:"projects-heading",children:"游戏项目"})}),t.jsx("div",{className:"project-list",children:qe.map(s=>t.jsx("article",{className:"project",id:"project-"+s.id,"data-theme-section":s.themeId||"neutral",children:t.jsx(jt,{id:s.id,onOpen:()=>S(s),children:s.id==="infodemic"&&t.jsx(At,{paused:x})})},s.id))})]}),t.jsxs("section",{id:"about",className:"about wrap","data-theme-section":"neutral","aria-labelledby":"about-heading",children:[t.jsx(Xe,{number:"02",children:t.jsx("span",{id:"about-heading",children:"关于我"})}),t.jsxs("div",{className:"about-copy",children:[t.jsxs("p",{children:[t.jsx("span",{className:"copy-line-mask",children:t.jsx("span",{className:"copy-line",children:"电子游戏于我而言，寄托着我对“第九艺术”的期许。"})}),t.jsx("span",{className:"copy-line-mask",children:t.jsx("span",{className:"copy-line",children:"同其他艺术形式不同，电子游戏需要玩家参与体验后，才会变得完整——"})})]}),t.jsxs("p",{children:[t.jsx("span",{className:"copy-line-mask",children:t.jsx("span",{className:"copy-line",children:"通过一次次地经历、思考、抉择……"})}),t.jsx("span",{className:"copy-line-mask",children:t.jsx("span",{className:"copy-line",children:"最终每位玩家都能够构建出独属于自己的体验。"})})]})]}),t.jsx(Xt,{reduced:x,onProject:S})]}),t.jsx("section",{id:"contact",className:"contact","data-theme-section":"neutral","aria-labelledby":"contact-heading",children:t.jsxs("div",{className:"wrap contact-inner",children:[t.jsxs("div",{className:"contact-main",children:[t.jsx(Xe,{number:"03",children:t.jsx("span",{id:"contact-heading",children:"联系我"})}),t.jsx("div",{className:"contact-grid",children:Bt.map(s=>t.jsxs("div",{className:"contact-item",children:[t.jsx("span",{className:"contact-label",children:s.label}),s.href?t.jsxs("a",{className:"contact-value",href:s.href,children:[s.value,t.jsx("span",{"aria-hidden":"true",children:"↗"})]}):t.jsxs("button",{className:"contact-value",onClick:()=>w(s.value),"aria-label":`复制${s.label} ${s.value}`,children:[s.value,t.jsx("span",{className:"copy-label",children:"复制"})]})]},s.label))})]}),t.jsxs("footer",{className:"site-footer",children:[t.jsx("a",{href:"#home","aria-label":"回到首页",children:"freEak"}),t.jsx("a",{href:"#home",className:"back-top",children:"返回顶部 ↑"}),t.jsx("span",{children:"2026"})]})]})})]})]}),t.jsxs("div",{inert:r||void 0,className:"display-controls",children:[t.jsxs("button",{className:"settings-toggle",onClick:()=>D(!_),"aria-expanded":_,"aria-controls":"display-panel",children:["显示设置 ",t.jsx("span",{"aria-hidden":"true",children:_?"−":"+"})]}),_&&t.jsxs("div",{id:"display-panel",className:"settings-panel",children:[t.jsxs("div",{className:"preset-group",children:[t.jsx("span",{className:"preset-heading",children:"主页中性主色预设"}),t.jsx("div",{className:"preset-grid",children:so.map(s=>{const c=M&&!K&&!Q&&T===s.presetId;return t.jsxs("button",{type:"button",className:`preset-chip${c?" is-selected":""}`,onClick:()=>{v(s.presetId),I(!0),V(null),N(null)},children:[t.jsx("i",{className:"preset-swatch",style:{backgroundColor:s.accent,boxShadow:`inset 0 0 0 2px ${s.bg}`},"aria-hidden":"true"}),t.jsx("span",{children:s.label})]},s.presetId)})})]}),t.jsxs("label",{children:["随区块变色",t.jsx("input",{type:"checkbox",checked:M,onChange:s=>{const c=s.target.checked;I(c),c&&(V(null),N(null))}})]}),t.jsxs("label",{children:["强调色",t.jsx("input",{type:"color",value:K||(we[T]||O).accent,onChange:s=>{I(!1),V(s.target.value)}})]}),t.jsxs("label",{children:["背景色",t.jsx("input",{type:"color",value:Q||(we[T]||O).bg,onChange:s=>{I(!1),N(s.target.value)}})]}),t.jsxs("label",{children:["页面动效",t.jsx("input",{type:"checkbox",checked:U,onChange:s=>Z(s.target.checked)})]}),t.jsx("button",{onClick:()=>{D(!1),a(!0),window.scrollTo({top:0,behavior:"instant"})},children:"重播开场"}),t.jsx("button",{onClick:()=>{v("robco"),I(!0),V(null),N(null),Z(!0)},children:"恢复默认"})]})]}),t.jsx("div",{className:`toast ${L?"visible":""}`,role:"status",children:L}),t.jsx(bo,{project:b,close:()=>C(null)})]})}export{Co as default};
