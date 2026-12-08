import{r as A,j as t}from"./vendor-react-wnQbL4Mc.js";import{u as Rn,a as Mn,b as An,c as Cn,d as Ln,S as Sn}from"./usePortfolioMotion-DAJ2Nm3t.js";import{b as an,c as rn}from"./backgroundFrames-CVPnzYxY.js";import{h as jn}from"./index-DKn1vASw.js";import"./vendor-motion-DCOL9Y0z.js";const jt=[{id:"infodemic",themeId:"infodemic",date:"2026.10",title:"数流",english:"TheInfodemic",image:"/assets/imgRectangle.png",width:1050,height:595,context:"TapTap 聚光灯 21 天 Game Jam",meta:"2026.10  ·  TapTap 聚光灯 21 天 Game Jam  ｜  UI/UX 设计 · 玩法策划 · 美术 · Unity 搭建",description:"我在 Unity 里搭建了拟态电脑桌面与多窗口交互系统，对接程序完成功能联调；同时使用 Tilemap 搭建夜间迷宫，并制作住户房间与人物帧动画。",detail:"游戏的大致流程由大家一起讨论，具体内容和方案由主策划提供。我负责除 CG 外的美术内容，包括界面、场景、人物动画，以及 Unity 里的美术搭建。",link:"https://www.taptap.cn/app/966253?os=pc"},{id:"stayhuman",themeId:"stayhuman",date:"2025.10",title:"最后一个人类",english:"StayHuman",image:"/assets/imgRectangle2.png",width:1050,height:595,context:"TapTap 聚光灯 21 天 Game Jam 入围",meta:"2025.10  ·  TapTap 聚光灯 21 天 Game Jam 入围  ｜  UI/UX 设计 · 玩法策划 · 动效美术",description:"我设计了终端机内的异常探测交互——玩家结合音效与头像震动反馈，在乱码中定位错误；修复台界面、卡牌消融及日夜切换动效也由我独立制作。",detail:"我参与了游戏前期讨论，并制作 UI、动效等美术资源。程序及引擎接入由团队其他成员完成。"},{id:"internship",themeId:"internship",date:"2026.01",title:"游戏 UI 实习作品",image:"/assets/imgRectangle1.png",width:1050,height:595,context:"上海光粒网络科技有限公司（实习）",meta:"2026.01  ·  上海光粒网络科技有限公司（实习）  ｜  游戏 UI 美术 · Unity 预制体搭建",description:"我在《封神开天》的 Unity 工程中负责界面还原。武将信息区复用既有功能控件，由我调整预制体（Prefab）层级结构与布局，并进游戏实机核对表现。",detail:"根据团队提供的设计稿，在 Unity 中替换美术素材、重构部分预制体结构、调整布局，并引用已有控件完成界面还原。我也做了横竖屏适配和运行检查。"}],Fn=[{date:"2026.11",title:"现在",subtitle:"求职中 · 游戏 UI / UX 设计师"},{date:"2026.10",title:"数流",english:"TheInfodemic",subtitle:"TapTap 聚光灯 21 天 Game Jam",description:"主导拟态电脑桌面与多窗口协同 UI 设计，完成 Unity 界面、夜间迷宫 Tilemap 搭建及住户帧动画制作。",projectId:"infodemic"},{date:"2026.06",title:"游戏策划实习",subtitle:"商业化活动与系统体验迭代",description:"参与游戏内付费活动方案设计、图鉴系统交互梳理，以及既有功能模块的体验优化与跟进验收。"},{date:"2026.01",title:"游戏 UI 实习",subtitle:"上海光粒网络科技有限公司 ·《封神开天》",description:"负责 SLG 界面美术资源整理、Unity 预制体（Prefab）结构调整与游戏实机布局还原核对。",projectId:"internship"},{date:"2025.10",title:"最后一个人类",english:"StayHuman",subtitle:"TapTap 聚光灯 Game Jam 入围作品",description:"负责终端机异常探测交互设计、修复台界面绘制，以及卡牌消融与日夜切换动效资源制作。",projectId:"stayhuman"}],_n=[{label:"微信",value:"FreEak5319",action:"copy"},{label:"手机",value:"18001959541",href:"tel:18001959541"},{label:"邮箱",value:"2286597019@qq.com",href:"mailto:2286597019@qq.com"},{label:"QQ",value:"2286597019",action:"copy"}],Nn=(e,o,u)=>Math.max(o,Math.min(u,e)),kn=A.memo(function({reduced:o,onProject:u}){const i=A.useRef(null),[v,T]=A.useState(1),w=A.useMemo(()=>new Map(jt.map(p=>[p.id,p])),[]);return A.useEffect(()=>{const p=i.current;if(!p)return;let M=0,I=[],B=1;const te=()=>{const N=window.scrollY;I=[...p.querySelectorAll(".tl-dot")].map(j=>j.getBoundingClientRect().top+N+5)},re=()=>{if(M=0,!I.length)return;const j=window.scrollY+window.innerHeight*(window.innerWidth<760?.35:.45),Ee=I[0],we=I[I.length-1],be=Math.max(1,we-Ee),Y=o?.25:Nn((j-Ee)/be,0,1);if(p.style.setProperty("--progress-scale",String(Y)),o){B!==1&&(B=1,T(1));return}let ie=0,Ae=1/0;for(let ne=0;ne<I.length;ne++){const le=Math.abs(I[ne]-j);le<Ae&&(Ae=le,ie=ne)}ie!==B&&(B=ie,T(ie))},ce=()=>{M||(M=requestAnimationFrame(re))},V=()=>{te(),ce()},se=new ResizeObserver(()=>{window.dispatchEvent(new Event("freeak:layout")),V()});return se.observe(p),window.addEventListener("scroll",ce,{passive:!0}),window.addEventListener("resize",V,{passive:!0}),window.addEventListener("freeak:layout",V),te(),re(),()=>{se.disconnect(),cancelAnimationFrame(M),window.removeEventListener("scroll",ce),window.removeEventListener("resize",V),window.removeEventListener("freeak:layout",V)}},[o]),t.jsxs("div",{className:"timeline-v2",ref:i,"aria-label":"个人经历，从 2026 年 11 月到 2025 年 10 月",children:[t.jsx("div",{className:"tl-axis","aria-hidden":"true",children:t.jsx("span",{})}),t.jsx("div",{className:"tl-rows",children:Fn.map((p,M)=>{const I=M===v,B=p.projectId?w.get(p.projectId):null;return t.jsxs("article",{className:`tl-row timeline-fixed${I?" is-active":""}`,children:[t.jsx("time",{className:"tl-date",children:p.date}),t.jsx("div",{className:"tl-marker","aria-hidden":"true",children:t.jsx("i",{className:"tl-dot"})}),t.jsxs("div",{className:"tl-content",children:[t.jsxs("div",{className:"tl-head",children:[B?t.jsx("button",{type:"button",className:"tl-title-button",onClick:()=>u(B),children:t.jsxs("h3",{children:[p.title,p.english&&t.jsx("span",{lang:"en",children:p.english})]})}):t.jsxs("h3",{children:[p.title,p.english&&t.jsx("span",{lang:"en",children:p.english})]}),t.jsxs("span",{className:"tl-sub",children:["｜ ",p.subtitle]})]}),p.description&&t.jsx("p",{children:p.description})]})]},p.date)})})]})}),Ht=8,Et=4,wt=24,$t=1.2,zt=.7,Wt=.015,Un=2.4,mt=60,ct=100,In=16,Pn=.78,Yt=["#1e3fd8","#f6f8ff","#a5d8ff","#38bdf8"],Vt=" =+xX0S8#@",Kt='"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',Dn={horizon:0,pinch:1,rise:2,eclipse:3},On={none:0,wave:1,burst:2},Bn=`#version 300 es
out vec2 vUv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,sn=`
float hash12(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
`,Xn=`#version 300 es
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
${sn}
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
}`,cn=`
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
${sn}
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
`,Gn=`#version 300 es
precision highp float;
uniform float uDownscale;
in vec2 vUv;
out vec4 outColor;
${cn}
void main() {
  outColor = glyphAt(gl_FragCoord.xy * uDownscale);
}`,qn=`#version 300 es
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
}`,Hn=`#version 300 es
precision highp float;
uniform sampler2D uHalo;
uniform float uGlow;
uniform float uGradient;
uniform float uGrain;
uniform float uFrame;
in vec2 vUv;
out vec4 outColor;
${cn}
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
}`,Me=(e,o,u)=>Math.min(u,Math.max(o,e)),Tt=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,$n=([e,o,u])=>{const i=Tt(e),v=Tt(o),T=Tt(u),w=Math.cbrt(.4122214708*i+.5363325363*v+.0514459929*T),p=Math.cbrt(.2119034982*i+.6806995451*v+.1073969566*T),M=Math.cbrt(.0883024619*i+.2817188376*v+.6299787005*T);return[.2104542553*w+.793617785*p-.0040720468*M,1.9779984951*w-2.428592205*p+.4505937099*M,.0259040371*w+.7827717662*p-.808675766*M]},Jt=(e,o,u)=>{const i=e.createShader(o);return i?(e.shaderSource(i,u),e.compileShader(i),e.getShaderParameter(i,e.COMPILE_STATUS)?i:(e.deleteShader(i),null)):null},ft=(e,o)=>{const u=Jt(e,e.VERTEX_SHADER,Bn),i=Jt(e,e.FRAGMENT_SHADER,o),v=e.createProgram();if(!u||!i||!v)return null;if(e.attachShader(v,u),e.attachShader(v,i),e.linkProgram(v),e.deleteShader(u),e.deleteShader(i),!e.getProgramParameter(v,e.LINK_STATUS))return e.deleteProgram(v),null;const T={},w=e.getProgramParameter(v,e.ACTIVE_UNIFORMS);for(let p=0;p<w;p++){const M=e.getActiveUniform(v,p);if(!M)continue;const I=M.name.replace(/\[0\]$/,"");T[I]=e.getUniformLocation(v,I)}return{program:v,uniforms:T}},Rt=(e,o)=>({textures:Array.from({length:o},()=>{const i=e.createTexture();return e.bindTexture(e.TEXTURE_2D,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),i}),framebuffer:e.createFramebuffer(),width:0,height:0}),Mt=(e,o,u,i)=>{o.width===u&&o.height===i||(o.width=u,o.height=i,e.bindFramebuffer(e.FRAMEBUFFER,o.framebuffer),o.textures.forEach((v,T)=>{e.bindTexture(e.TEXTURE_2D,v),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,u,i,0,e.RGBA,e.UNSIGNED_BYTE,null),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+T,e.TEXTURE_2D,v,0)}),e.bindFramebuffer(e.FRAMEBUFFER,null))},Zt=(e,o,u)=>{const i=[...new Set([...o].filter(B=>B!==`
`&&B!=="\r"))];i.length||i.push(" ");const v=`300 ${Math.round(ct*Pn)}px ${u}`,T=Math.min(In,i.length),w=Math.ceil(i.length/T),p=document.createElement("canvas");p.width=mt*T,p.height=ct*w;const M=p.getContext("2d");M&&(M.font=v,M.textAlign="center",M.textBaseline="middle",M.fillStyle="#fff",i.forEach((B,te)=>{const re=te%T,ce=Math.floor(te/T);M.fillText(B,re*mt+mt/2,ce*ct+ct/2+3)}));const I=e.createTexture();return e.bindTexture(e.TEXTURE_2D,I),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,e.RGBA,e.UNSIGNED_BYTE,p),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),{texture:I,count:i.length,grid:[T,w]}},zn=({colors:e=Yt,shape:o="horizon",characters:u=Vt,cellSize:i=18,density:v=.8,glyphOpacity:T=.85,glow:w=.2,depthOfField:p=0,flicker:M=.2,softness:I=.5,scale:B=1,flow:te=.5,speed:re=1,gradientOpacity:ce=.9,grain:V=.08,variation:se=0,mouseInteraction:N=!0,scrambleRadius:j=.1,clickEffect:Ee="wave",intro:we=!0,lightMode:be=!1,fontFamily:Y=Kt,liveThemeRef:ie=null,dpr:Ae,paused:ne=!1,className:le="",style:We,...C})=>{const G=A.useRef(null),X=A.useRef(null),P=A.useRef(null),l=(Array.isArray(e)&&e.length?e:Yt).slice(0,Ht),f={colors:l.length>1?l:[l[0],l[0]],shape:Dn[o]??0,characters:u||Vt,cellSize:Me(i,6,64),density:Me(v,0,1),glyphOpacity:Me(T,0,1),glow:Me(w,0,2),depthOfField:Me(p,0,1),flicker:Me(M,0,1),softness:Me(I,0,1),scale:Me(B,.4,2.5),flow:Me(te,0,2),speed:Math.max(0,re),gradientOpacity:Me(ce,0,1),grain:Me(V,0,.4),variation:Math.max(0,se),mouseInteraction:N,scrambleRadius:Me(j,.02,.4),clickEffect:On[Ee]??1,intro:we,lightMode:be,fontFamily:Y||Kt,liveThemeRef:ie,paused:ne,dpr:Ae},k=A.useRef(f);return k.current=f,A.useEffect(()=>{const g=G.current,a=X.current,n=a?.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!g||!a||!n)return;const D=ft(n,Xn),Ce=ft(n,Gn),fe=ft(n,qn),Le=ft(n,Hn);if(!D||!Ce||!fe||!Le)return;const Fe=n.createVertexArray(),ue=Rt(n,2),z=Rt(n,1),K=Rt(n,1),oe=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),rt=new Map,st=E=>{const b=String(E),x=rt.get(b);if(x)return x;let L=[0,0,0];if(oe){oe.clearRect(0,0,1,1),oe.fillStyle="#000000",oe.fillStyle=b,oe.fillRect(0,0,1,1);const[F,pe,ge]=oe.getImageData(0,0,1,1).data;L=[F/255,pe/255,ge/255]}return rt.set(b,L),L},vt=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,_e=()=>k.current.paused||vt,_={width:1,height:1,ratio:1},m=new Float32Array(Ht*3),y=new Float32Array(Et*4),ae=[],Ne=new Float32Array(wt*4),he=[],J={x:0,y:0,inside:!1};let Z=null,Ze="",it="",ke=-1,Q=2,q=0,Be=0,Se=k.current.intro&&!_e()?0:1,Te=0,Xe=0,je=0,ye=0,Ge=!0,Ye=!1;const Ve=()=>{const E=k.current,b=`${E.fontFamily}|${E.characters}`;b===Ze&&Z||(Ze=b,Z&&n.deleteTexture(Z.texture),Z=Zt(n,E.characters,E.fontFamily),document.fonts?.load?.(`300 64px ${E.fontFamily}`,E.characters).then(()=>{Ye||Ze!==b||(Z&&n.deleteTexture(Z.texture),Z=Zt(n,E.characters,E.fontFamily),Ie())},()=>{}))},qe=()=>{const E=k.current,b=E.liveThemeRef?.current;if(b){if(b.version===ke)return;ke=b.version,Q=Math.max(2,b.asciiCount),m.set(b.asciiLab);return}const x=E.colors.join(",");x!==it&&(it=x,Q=E.colors.length,E.colors.forEach((L,F)=>m.set($n(st(L)),F*3)))},He=(E,b,x)=>{if(!Z)return;const L=k.current,F=E.uniforms,pe=L.cellSize*_.ratio,ge=pe*(mt/ct);n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,ue.textures[0]),n.uniform1i(F.uField,0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,ue.textures[1]),n.uniform1i(F.uAux,1),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,Z.texture),n.uniform1i(F.uAtlas,2),n.uniform2f(F.uResolution,b,x),n.uniform2f(F.uCell,ge,pe),n.uniform2f(F.uOffset,(b-Math.ceil(b/ge)*ge)/2,(x-Math.ceil(x/pe)*pe)/2),n.uniform2f(F.uAtlasGrid,Z.grid[0],Z.grid[1]),n.uniform1f(F.uCount,Z.count),n.uniform1f(F.uDensity,L.density),n.uniform1f(F.uOpacity,L.glyphOpacity),n.uniform1f(F.uFlicker,_e()?0:L.flicker),n.uniform1f(F.uDepth,L.depthOfField),n.uniform1f(F.uGlyphTime,Be),n.uniform1f(F.uSeedValue,L.variation),n.uniform1f(F.uLight,L.lightMode?1:0)},Ie=()=>{const E=k.current,b=_.width/_.height;Ve(),qe(),n.bindVertexArray(Fe),n.disable(n.BLEND),n.bindFramebuffer(n.FRAMEBUFFER,ue.framebuffer),n.drawBuffers([n.COLOR_ATTACHMENT0,n.COLOR_ATTACHMENT1]),n.viewport(0,0,ue.width,ue.height),n.useProgram(D.program);const x=D.uniforms;n.uniform1f(x.uAspect,b),n.uniform1f(x.uTime,q),n.uniform1i(x.uShape,E.shape),n.uniform3fv(x.uRamp,m),n.uniform1i(x.uCount,Q),n.uniform1f(x.uScale,E.scale),n.uniform1f(x.uSoftness,E.softness),n.uniform1f(x.uFlow,E.flow),n.uniform2f(x.uSeed,E.variation*3.17,E.variation*1.91),n.uniform4fv(x.uTrail,Ne),n.uniform1f(x.uRadius,E.scrambleRadius),n.uniform4fv(x.uClicks,y),n.uniform1i(x.uClickEffect,E.clickEffect),n.uniform1f(x.uIntro,Se),n.uniform1f(x.uFrame,Te),n.drawArrays(n.TRIANGLES,0,3);const L=E.glow>.001;L&&(n.bindFramebuffer(n.FRAMEBUFFER,z.framebuffer),n.drawBuffers([n.COLOR_ATTACHMENT0]),n.viewport(0,0,z.width,z.height),n.useProgram(Ce.program),He(Ce,a.width,a.height),n.uniform1f(Ce.uniforms.uDownscale,a.width/z.width),n.drawArrays(n.TRIANGLES,0,3),n.useProgram(fe.program),n.activeTexture(n.TEXTURE0),n.uniform1i(fe.uniforms.uSource,0),n.bindFramebuffer(n.FRAMEBUFFER,K.framebuffer),n.bindTexture(n.TEXTURE_2D,z.textures[0]),n.uniform2f(fe.uniforms.uStep,1/z.width,0),n.drawArrays(n.TRIANGLES,0,3),n.bindFramebuffer(n.FRAMEBUFFER,z.framebuffer),n.bindTexture(n.TEXTURE_2D,K.textures[0]),n.uniform2f(fe.uniforms.uStep,0,1/z.height),n.drawArrays(n.TRIANGLES,0,3)),n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,a.width,a.height),n.useProgram(Le.program),He(Le,a.width,a.height);const F=Le.uniforms;n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,z.textures[0]),n.uniform1i(F.uHalo,3),n.uniform1f(F.uGlow,L?E.glow:0),n.uniform1f(F.uGradient,E.gradientOpacity),n.uniform1f(F.uGrain,E.grain),n.uniform1f(F.uFrame,Te),n.drawArrays(n.TRIANGLES,0,3)},Ke=()=>{const E=k.current;_.width=Math.max(1,g.clientWidth),_.height=Math.max(1,g.clientHeight),_.ratio=an(_.width,_.height,E.dpr||window.devicePixelRatio||1),a.width=Math.max(1,Math.round(_.width*_.ratio)),a.height=Math.max(1,Math.round(_.height*_.ratio)),Mt(n,ue,Math.max(1,Math.round(a.width/2)),Math.max(1,Math.round(a.height/2)));const b=Math.max(1,Math.round(a.width/4)),x=Math.max(1,Math.round(a.height/4));Mt(n,z,b,x),Mt(n,K,b,x),Ie(),Pe()},ut=E=>{for(he.forEach(b=>{b.age+=E});he.length&&he[he.length-1].age>zt;)he.pop();for(let b=0;b<wt;b++){const x=he[b];if(!x){Ne[b*4+2]=0;continue}const L=1-x.age/zt;Ne.set([x.x,x.y,L*L,0],b*4)}for(ae.forEach(b=>{b.age+=E});ae.length&&ae[ae.length-1].age>$t;)ae.pop();for(let b=0;b<Et;b++){const x=ae[b];if(!x){y[b*4+3]=0;continue}const L=x.age/$t,F=Math.min(1,x.age/.08)*(1-L)*(1-L);y.set([x.x,x.y,x.age,F],b*4)}},Qe=E=>{if(je=0,Ye||!Ge||document.hidden)return;if(!rn(E,ye)){je=requestAnimationFrame(Qe);return}const b=k.current,x=_e(),L=ye?Me((E-ye)/1e3,.001,.08):1/60;ye=E,x||(q+=L*b.speed*.5,Be+=L*Math.max(b.speed,.15)),Se<1&&(Se=Math.min(1,Se+L/Un)),Xe+=L,!x&&Xe>1/24&&(Xe=0,Te=(Te+1)%97),ut(L),Ie(),!x||Se<1||ae.length>0||he.length>0?je=requestAnimationFrame(Qe):ye=0};function Pe(){!je&&!Ye&&Ge&&!document.hidden&&(je=requestAnimationFrame(Qe))}const et=E=>{const b=g.getBoundingClientRect(),x=(E.clientX-b.left)/Math.max(1,b.width),L=1-(E.clientY-b.top)/Math.max(1,b.height),F=b.width/Math.max(1,b.height);J.inside=x>=0&&x<=1&&L>=0&&L<=1,J.x=(x-.5)*F,J.y=L-.5},tt=E=>{et(E);const b=k.current;if(!J.inside||!b.mouseInteraction||_e())return;const x=he[0],L=x?Math.hypot(J.x-x.x,J.y-x.y):1/0;if(!(L<Wt)){if(x&&x.age<.1){const F=Math.min(6,Math.floor(L/(Wt*2)));for(let pe=1;pe<=F;pe++){const ge=pe/(F+1);he.unshift({x:x.x+(J.x-x.x)*ge,y:x.y+(J.y-x.y)*ge,age:0})}}he.unshift({x:J.x,y:J.y,age:0}),he.length=Math.min(he.length,wt),Pe()}},nt=E=>{et(E);const b=k.current;!J.inside||!b.clickEffect||_e()||(ae.unshift({x:J.x,y:J.y,age:0}),ae.length>Et&&ae.pop(),Pe())},me=()=>{ye=0,Pe()},$e=new ResizeObserver(Ke);$e.observe(g);const De=new IntersectionObserver(E=>{Ge=E.some(b=>b.isIntersecting),Ge&&(ye=0,Pe())});return De.observe(g),window.addEventListener("pointermove",tt,{passive:!0}),window.addEventListener("pointerdown",nt,{passive:!0}),document.addEventListener("visibilitychange",me),Ke(),P.current=Pe,()=>{Ye=!0,cancelAnimationFrame(je),P.current=null,$e.disconnect(),De.disconnect(),window.removeEventListener("pointermove",tt),window.removeEventListener("pointerdown",nt),document.removeEventListener("visibilitychange",me),[ue,z,K].forEach(E=>{E.textures.forEach(b=>n.deleteTexture(b)),n.deleteFramebuffer(E.framebuffer)}),Z&&n.deleteTexture(Z.texture),n.deleteVertexArray(Fe),[D,Ce,fe,Le].forEach(E=>n.deleteProgram(E.program))}},[]),A.useEffect(()=>{P.current?.()}),A.useEffect(()=>{const g=ie?.current;if(!g)return;const a=()=>P.current?.();return g.listeners.add(a),()=>{g.listeners.delete(a)}},[ie]),t.jsx("div",{ref:G,className:`gradient-ascii-container${le?` ${le}`:""}`,style:We,...C,children:t.jsx("canvas",{ref:X,className:"gradient-ascii-canvas","aria-hidden":"true"})})},Qt="ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$&*()-_+=/[]{};:<>.,0123456789",en="ui-monospace, 'SF Mono', 'JetBrains Mono', Menlo, Consolas, 'Liberation Mono', monospace",Wn=["#ffffff","#61dca3"],Yn=["#18181b","#0f9f6e"],ht=8,Vn=1.4,Kn=.2,Jn=.1,Zn=48,Qn=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,eo=`#version 300 es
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
}`,Ue=(e,o,u)=>Math.min(u,Math.max(o,e)),to=e=>{const o=Ue(e,0,1);return o*o*o*(o*(o*6-15)+10)},tn=(e,o,u)=>{const i=e.createShader(o);return i?(e.shaderSource(i,u),e.compileShader(i),e.getShaderParameter(i,e.COMPILE_STATUS)?i:(e.deleteShader(i),null)):null},no=e=>{const o=tn(e,e.VERTEX_SHADER,Qn),u=tn(e,e.FRAGMENT_SHADER,eo),i=e.createProgram();if(!o||!u||!i)return null;if(e.attachShader(i,o),e.attachShader(i,u),e.linkProgram(i),e.deleteShader(o),e.deleteShader(u),!e.getProgramParameter(i,e.LINK_STATUS))return e.deleteProgram(i),null;const v={},T=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let w=0;w<T;w++){const p=e.getActiveUniform(i,w);if(!p)continue;const M=p.name.replace(/\[0\]$/,"");v[M]=e.getUniformLocation(i,M)}return{program:i,uniforms:v}},oo=({glitchColors:e,baseColor:o,characters:u=Qt,fontFamily:i=en,fontSize:v=14,spacing:T=.6,density:w=.9,baseOpacity:p=.16,glitchAmount:M=.5,speed:I=1,smooth:B=!0,interactive:te=!0,cursorRadius:re=140,clickEffect:ce="tear",flow:V=.5,edgeFade:se=0,centerFade:N=0,intro:j=!0,lightMode:Ee=!1,backgroundColor:we,liveThemeRef:be=null,scrollParallax:Y=!1,dpr:ie,paused:Ae=!1,className:ne="",style:le,...We})=>{const C=A.useRef(null),G=A.useRef(null),X=A.useRef(null),l={colors:((Array.isArray(e)&&e.length?e:null)||(Ee?Yn:Wn)).slice(0,ht),baseColor:o||(Ee?"#18181b":"#ffffff"),characters:u||Qt,fontFamily:i||en,fontSize:Ue(v,6,96),spacing:Ue(T,0,2),density:Ue(w,0,1),baseOpacity:Ue(p,0,1),glitchAmount:Ue(M,0,1),speed:Math.max(0,I),smooth:B,interactive:te,cursorRadius:Math.max(0,re),clickEffect:ce,flow:Ue(V,0,1),edgeFade:Ue(se,0,.5),centerFade:Ue(N,0,1),intro:j,backgroundColor:we,liveThemeRef:be,scrollParallax:Y,paused:Ae,dpr:ie},f=A.useRef(l);return f.current=l,A.useEffect(()=>{const k=C.current,g=G.current,a=g?.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!k||!g||!a)return;const n=no(a);if(!n)return;const D=n.uniforms,Ce=a.createVertexArray(),fe=()=>{const s=a.createTexture();return a.bindTexture(a.TEXTURE_2D,s),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),s},Le=fe(),Fe=fe(),ue=a.getParameter(a.MAX_TEXTURE_SIZE),z=document.createElement("canvas"),K=z.getContext("2d"),oe=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});if(!K)return;const rt=new Map,st=s=>{const c=String(s),r=rt.get(c);if(r)return r;let d=[1,1,1];if(oe){oe.clearRect(0,0,1,1),oe.fillStyle="#ffffff",oe.fillStyle=c,oe.fillRect(0,0,1,1);const[R,h,S]=oe.getImageData(0,0,1,1).data;d=[R/255,h/255,S/255]}return rt.set(c,d),d},vt=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,_e=()=>f.current.paused||vt,_={width:1,height:1,ratio:1},m={cols:0,rows:0,cellW:0,cellH:0,originX:0,originY:0,atlasColumns:1},y={x:0,y:0,sx:0,sy:0,inside:!1,presence:0,stir:0,fresh:!0},ae=[],Ne=new Float32Array(ht*3),he=new Set;let J=[0],Z="",Ze="",it=-1,ke=1,Q=0,q=new Uint8Array(0),Be=new Float32Array(0),Se=new Float32Array(0),Te=new Float32Array(0),Xe=new Float32Array(0),je=new Float32Array(0),ye=new Float32Array(0),Ge=new Float32Array(0),Ye=new Float32Array(0),Ve=new Float32Array(0),qe=new Int32Array(0),He=new Int32Array(0),Ie=0,Ke=f.current.intro&&!_e(),ut=0,Qe=0,Pe=-1,et=0,tt=0,nt=0,me=!0,$e=0,De=0,E=!0,b=!0;const x=()=>J[Math.random()*J.length|0],L=()=>Math.random()*ke|0,F=(s,c=1)=>Ge[s]<f.current.density?Math.round(Ye[s]*255*c):0,pe=(s,c)=>{const r=Math.floor((s-m.originX)/m.cellW),d=Math.floor((c-m.originY)/m.cellH);return r<0||d<0||r>=m.cols||d>=m.rows?-1:d*m.cols+r},ge=(s,c,r,d,R,h=0)=>{if(qe[s]<0){qe[s]=Ie,He[Ie++]=s,Be[s]=0,Te[s]=r,Se[s]=c,Xe[s]=d,je[s]=0,ye[s]=h,q[s*4+3]=R;return}Be[s]<.15&&(q[s*4+3]=R),Se[s]=Te[s]>0?Math.max(Se[s],c):c,Te[s]=Math.max(Te[s],r),Xe[s]=Math.max(Xe[s],d),ye[s]=Math.min(ye[s],h)},fn=s=>{const c=He[s],r=He[--Ie];He[s]=r,qe[r]=s,qe[c]=-1,Be[c]=0,q[c*4+2]=0},hn=()=>{const s=f.current,c=s.fontSize*_.ratio,r=`${c}px ${s.fontFamily}`,d=Array.from(s.characters),R=Array.from(new Set(d)).slice(0,256);K.font=r;let h=1;R.forEach(ee=>{h=Math.max(h,K.measureText(ee).width)});const S=K.measureText("M"),$=Math.max(2,Math.ceil(h+c*s.spacing)),de=Math.max(2,Math.ceil(c*(.95+s.spacing))),O=Math.max(1,Math.min(R.length,Math.floor(ue/$)));z.width=O*$,z.height=Math.ceil(R.length/O)*de,K.font=r,K.textAlign="center",K.textBaseline="alphabetic",K.fillStyle="#ffffff";const W=de/2+(S.actualBoundingBoxAscent-S.actualBoundingBoxDescent)/2;R.forEach((ee,ot)=>{K.fillText(ee,ot%O*$+$/2,Math.floor(ot/O)*de+W)}),a.bindTexture(a.TEXTURE_2D,Le),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,z);const U=new Map(R.map((ee,ot)=>[ee,ot])),H=d.map(ee=>U.get(ee)).filter(ee=>ee!==void 0),xe=H.length!==J.length||H.some((ee,ot)=>ee!==J[ot]);J=H.length?H:[0];const Re=$!==m.cellW||de!==m.cellH;return m.cellW=$,m.cellH=de,m.atlasColumns=O,!he.has(r)&&document.fonts?.load&&(he.add(r),document.fonts.load(r,s.characters).then(()=>{b&&(Z="",ze())}).catch(()=>{})),{resized:Re,charsChanged:xe}},mn=(s,c,r,d)=>{const R=(s+.5)/r-.5,h=(c+.5)/d-.5,S=Math.min(1,Math.hypot(R,h*.8)*1.6);return Vn*(.3*S+.7*Math.random()**1.3)},Nt=()=>{const s=Math.ceil(g.width/m.cellW)+1,c=Math.ceil(g.height/m.cellH)+1;if(m.originX=Math.floor((g.width-s*m.cellW)/2),m.originY=Math.floor((g.height-c*m.cellH)/2),s===m.cols&&c===m.rows)return;const r=s*c,d=new Uint8Array(r*4),R=new Float32Array(r),h=new Float32Array(r),S=new Float32Array(r),$=Math.floor((m.cols-s)/2),de=Math.floor((m.rows-c)/2);for(let O=0;O<c;O++)for(let W=0;W<s;W++){const U=O*s+W,H=W+$,xe=O+de;if(H>=0&&xe>=0&&H<m.cols&&xe<m.rows){const Re=xe*m.cols+H;d[U*4]=q[Re*4],d[U*4+1]=q[Re*4+1],R[U]=Ge[Re],h[U]=Ye[Re],S[U]=Ve[Re]}else d[U*4]=x(),R[U]=Math.random(),h[U]=.55+.45*Math.random(),S[U]=Ke?mn(W,O,s,c):-1}m.cols=s,m.rows=c,Q=r,q=d,Ge=R,Ye=h,Ve=S,Be=new Float32Array(r),Se=new Float32Array(r),Te=new Float32Array(r),Xe=new Float32Array(r),je=new Float32Array(r),ye=new Float32Array(r),qe=new Int32Array(r).fill(-1),He=new Int32Array(r),Ie=0,ae.length=0;for(let O=0;O<r;O++)q[O*4+1]=Ve[O]>=0?0:F(O);Pe=f.current.density,a.bindTexture(a.TEXTURE_2D,Fe),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,s,c,0,a.RGBA,a.UNSIGNED_BYTE,q),me=!1},kt=()=>{const s=f.current,c=`${s.fontSize*_.ratio}|${s.fontFamily}|${s.spacing}|${s.characters}`;if(c===Z)return;Z=c;const{resized:r,charsChanged:d}=hn();if((r||!m.cols)&&Nt(),d){for(let R=0;R<Q;R++)q[R*4]=x();me=!0}},pn=()=>{const s=f.current,c=s.liveThemeRef?.current;if(c){if(c.version===it)return;it=c.version;const d=Math.max(1,c.glitchColorCount),R=d<ke;ke=d;for(let h=0;h<ht;h++){const S=Math.min(h,ke-1)*3;Ne[h*3]=c.glitchColorsFlat[S],Ne[h*3+1]=c.glitchColorsFlat[S+1],Ne[h*3+2]=c.glitchColorsFlat[S+2]}if(R){for(let h=0;h<Q;h++)q[h*4+3]>=ke&&(q[h*4+3]=L());me=!0}return}const r=s.colors.join(",");if(r!==Ze){Ze=r,ke=Math.max(1,s.colors.length);for(let d=0;d<ht;d++){const R=st(s.colors[Math.min(d,ke-1)]??"#ffffff");Ne[d*3]=R[0],Ne[d*3+1]=R[1],Ne[d*3+2]=R[2]}for(let d=0;d<Q;d++)q[d*4+3]>=ke&&(q[d*4+3]=L());me=!0}},bt=s=>{ae.length<Zn&&ae.push({carry:0,after:0,wiggle:0,branch:0,...s})},gn=(s,c)=>{const r=pe(s,c);if(r<0)return;const d=Math.floor(r/m.cols),R=m.cols*m.cellW;for(let h=-2;h<=2;h++){const S=d+h;if(S<0||S>=m.rows)continue;const $=1-Math.abs(h)/3;if(h!==0&&Math.random()>.3+.6*$)continue;const de=L(),O=m.originY+(S+.5)*m.cellH,W=(Math.random()-.5)*6*m.cellW*(1-$);[0,Math.PI].forEach(U=>{const H=R*(.12+.5*$*(.4+.6*Math.random()));bt({x:s+W,y:O,angle:U,life:H,span:H,speed:(2200+Math.random()*1200)*_.ratio,after:Math.abs(h)*.035+Math.random()*.03,color:de})})}},xn=(s,c)=>{const r=Math.min(_.width,_.height)*_.ratio,d=5+(Math.random()*3|0),R=Math.random()*Math.PI*2;for(let h=0;h<d;h++){const S=r*(.25+Math.random()*.3);bt({x:s,y:c,angle:R+h/d*Math.PI*2+(Math.random()-.5)*.4,life:S,span:S,speed:(700+Math.random()*400)*_.ratio,wiggle:.2,branch:.03,color:L()})}},vn=(s,c)=>{const r=pe(s,c);r<0||(ge(r,1,.08,.8,L()),f.current.clickEffect==="burst"?xn(s,c):gn(s,c))},bn=s=>{for(let c=ae.length-1;c>=0;c--){const r=ae[c];if(r.after>0){r.after-=s;continue}const d=Math.max(1,Math.abs(Math.cos(r.angle))*m.cellW+Math.abs(Math.sin(r.angle))*m.cellH*.6);for(r.carry+=r.speed*s;r.carry>=d&&r.life>0;){r.carry-=d,r.life-=d,r.angle+=(Math.random()-.5)*r.wiggle,r.x+=Math.cos(r.angle)*d,r.y+=Math.sin(r.angle)*d;const R=pe(r.x,r.y);if(R<0){r.life=0;break}const h=r.life/r.span;if(ge(R,.5+.5*h,.03+Math.random()*.05,.5+.5*h,r.color),r.branch&&Math.random()<r.branch){const S=Math.random()<.5?-1:1,$=r.life*(.45+Math.random()*.3);bt({x:r.x,y:r.y,angle:r.angle+S*(.5+Math.random()*.5),life:$,span:r.span,speed:r.speed,wiggle:r.wiggle,color:r.color})}}r.life<=0&&ae.splice(c,1)}},yn=s=>{const c=f.current;if(_e()||c.speed<=0||!Q)return;et+=Q*Kn*c.speed*s;let r=Math.min(Q,et|0);for(et-=r;r-- >0;){const h=Math.random()*Q|0;qe[h]<0&&(q[h*4]=x(),me=!0)}const d=Math.max(c.speed,.2);tt+=Q*c.glitchAmount**1.6*Jn*c.speed*s;let R=Math.min(Q,tt|0);for(tt-=R;R-- >0;){const h=Math.random()*Q|0,S=L(),$=.45+.55*Math.random(),de=(.04+Math.random()*.26)/d,O=(.45+Math.random()*.6)/d,W=Math.random();if(W<.24){const U=h%m.cols,H=W<.015,xe=Math.min(m.cols-U,H?10+(Math.random()*24|0):2+(Math.random()*7|0)),Re=(H?.012:.028)/d;for(let ee=0;ee<xe;ee++)ge(h+ee,$,de,O,S,ee*Re)}else ge(h,$,de,O,S)}},En=s=>{const c=f.current;if(y.presence<.02||_e()||!Q)return;const r=c.cursorRadius*_.ratio;if(r<1)return;const d=Math.max(0,Math.floor((y.sx-r-m.originX)/m.cellW)),R=Math.min(m.cols-1,Math.floor((y.sx+r-m.originX)/m.cellW)),h=Math.max(0,Math.floor((y.sy-r-m.originY)/m.cellH)),S=Math.min(m.rows-1,Math.floor((y.sy+r-m.originY)/m.cellH)),$=y.presence*(3+9*y.stir)*s;for(let W=h;W<=S;W++){const U=(m.originY+(W+.5)*m.cellH-y.sy)/r;for(let H=d;H<=R;H++){const xe=(m.originX+(H+.5)*m.cellW-y.sx)/r,Re=xe*xe+U*U;if(Re>=1)continue;const ee=W*m.cols+H;qe[ee]<0&&Math.random()<(1-Re)*(1-Re)*$&&(q[ee*4]=x(),me=!0)}}const de=Math.PI*r*r/(m.cellW*m.cellH);nt+=de*y.presence*(.15+4*y.stir)*s;let O=Math.min(512,nt|0);for(nt-=O;O-- >0;){const W=Math.random()*Math.PI*2,U=Math.sqrt(Math.random()),H=(1-U*U)**2;if(Math.random()>H)continue;const xe=pe(y.sx+Math.cos(W)*U*r,y.sy+Math.sin(W)*U*r);xe<0||ge(xe,(.3+.7*Math.random())*(.45+.55*y.stir),.02+Math.random()*.08,.35+Math.random()*.4,L())}},wn=s=>{const c=f.current,r=Math.max(c.speed,.5),d=1-Math.exp(-s/.05);for(let R=0;R<Ie;){const h=He[R];if(ye[h]>0){ye[h]-=s,R++;continue}let S=Be[h];if(Te[h]>0?(Te[h]-=s,S=c.smooth?S+(Se[h]-S)*d:Se[h]):S=c.smooth?S*Math.exp(-s*4/Math.max(Xe[h],.05)):0,S<.012&&Te[h]<=0){fn(R),me=!0;continue}Be[h]=S,je[h]-=s,je[h]<=0&&(q[h*4]=x(),je[h]=(.045+.45*(1-S)*(1-S))*(.6+.8*Math.random())/r),q[h*4+2]=Math.round(S*255),me=!0,R++}},Tn=s=>{if(!Ke)return;const c=f.current;let r=!1;for(let d=0;d<Q;d++){const R=Ve[d];if(R<0)continue;const h=ut-R;if(h<0){r=!0;continue}h<s&&Math.random()<(Ge[d]<c.density?.45:.12)&&ge(d,.4+.5*Math.random(),.02,.35+Math.random()*.35,L());const S=c.smooth?to(h/.35):1;q[d*4+1]=F(d,S),S>=1?Ve[d]=-1:r=!0}me=!0,r||(Ke=!1)},yt=s=>{if($e=0,!E||document.hidden)return;if(!rn(s,De)){$e=requestAnimationFrame(yt);return}const c=f.current,r=_e(),d=De?Ue((s-De)/1e3,.001,.08):1/60;if(De=s,ut+=d,r||(Qe+=d*c.speed),kt(),pn(),c.density!==Pe){Pe=c.density;for(let U=0;U<Q;U++)Ve[U]<0&&(q[U*4+1]=F(U));me=!0}const R=c.interactive&&y.inside&&!r?1:0;y.presence+=(R-y.presence)*(1-Math.exp(-d/.25)),Math.abs(R-y.presence)<.002&&(y.presence=R);const h=y.sx,S=y.sy,$=1-Math.exp(-d/.07);y.sx+=(y.x-y.sx)*$,y.sy+=(y.y-y.sy)*$;const de=Math.hypot(y.sx-h,y.sy-S)/_.ratio/d;y.stir+=(Ue(de/1400,0,1)-y.stir)*(1-Math.exp(-d/.12)),y.stir<.001&&(y.stir=0),Tn(d),yn(d),En(d),bn(d),wn(d),a.viewport(0,0,g.width,g.height),a.disable(a.BLEND),a.useProgram(n.program),a.bindVertexArray(Ce),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,Fe),me&&(a.texSubImage2D(a.TEXTURE_2D,0,0,0,m.cols,m.rows,a.RGBA,a.UNSIGNED_BYTE,q),me=!1),a.uniform1i(D.uState,1),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,Le),a.uniform1i(D.uAtlas,0),a.uniform2i(D.uCell,m.cellW,m.cellH),a.uniform2i(D.uGrid,m.cols,m.rows),a.uniform1i(D.uAtlasColumns,m.atlasColumns),a.uniform2f(D.uResolution,g.width,g.height),a.uniform2f(D.uOrigin,m.originX,m.originY);const O=c.liveThemeRef?.current;if(a.uniform3fv(D.uBase,O?O.glitchBaseRgb:st(c.baseColor)),a.uniform1f(D.uBaseOpacity,c.baseOpacity),a.uniform3fv(D.uColors,Ne),a.uniform1f(D.uEdge,c.edgeFade*Math.min(g.width,g.height)),a.uniform1f(D.uCenter,c.centerFade),a.uniform2f(D.uPointer,y.sx,y.sy),a.uniform1f(D.uRadius,Math.max(1,c.cursorRadius*_.ratio)),a.uniform1f(D.uPresence,y.presence),a.uniform1f(D.uReveal,Math.min(1,c.baseOpacity*3.5)),a.uniform1f(D.uTime,Qe),a.uniform1f(D.uFlow,c.flow),a.uniform1f(D.uFlowScale,Math.max(g.width,g.height)*.32),a.uniform1f(D.uScroll,c.scrollParallax?window.scrollY*_.ratio*.35:0),c.backgroundColor){const[U,H,xe]=st(c.backgroundColor);a.uniform4f(D.uBackground,U,H,xe,1)}else a.uniform4f(D.uBackground,0,0,0,0);a.drawArrays(a.TRIANGLES,0,3),!r&&c.speed>0||Ie>0||ae.length>0||Ke||y.presence!==0&&y.presence!==1||y.stir>0?$e=requestAnimationFrame(yt):De=0};function ze(){!$e&&E&&!document.hidden&&($e=requestAnimationFrame(yt))}const Ut=()=>{const s=f.current;_.width=Math.max(1,k.clientWidth),_.height=Math.max(1,k.clientHeight),_.ratio=an(_.width,_.height,s.dpr||window.devicePixelRatio||1),g.width=Math.max(1,Math.round(_.width*_.ratio)),g.height=Math.max(1,Math.round(_.height*_.ratio)),kt(),m.cols&&Nt(),ze()},It=s=>{const c=k.getBoundingClientRect(),r=s.clientX-c.left,d=s.clientY-c.top;y.inside=r>=0&&d>=0&&r<=c.width&&d<=c.height,y.x=r*_.ratio,y.y=d*_.ratio,(y.fresh||y.presence<.02)&&(y.sx=y.x,y.sy=y.y,y.fresh=!1)},Pt=s=>{It(s),ze()},Dt=s=>{It(s);const c=f.current;!y.inside||c.clickEffect==="none"||_e()||!Q||(vn(y.x,y.y),ze())},dt=s=>{s.pointerType!=="mouse"&&(y.inside=!1)},Ot=()=>{y.inside=!1,ze()},Bt=()=>{De=0,ze()},Xt=()=>{Z="",ze()},Gt=new ResizeObserver(Ut);Gt.observe(k);const qt=new IntersectionObserver(s=>{E=s.some(c=>c.isIntersecting),E&&(De=0,ze())});return qt.observe(k),window.addEventListener("pointermove",Pt,{passive:!0}),window.addEventListener("pointerdown",Dt,{passive:!0}),window.addEventListener("pointerup",dt,{passive:!0}),window.addEventListener("pointercancel",dt,{passive:!0}),document.documentElement.addEventListener("pointerleave",Ot),document.addEventListener("visibilitychange",Bt),document.fonts?.addEventListener?.("loadingdone",Xt),Ut(),X.current=ze,()=>{b=!1,cancelAnimationFrame($e),X.current=null,Gt.disconnect(),qt.disconnect(),window.removeEventListener("pointermove",Pt),window.removeEventListener("pointerdown",Dt),window.removeEventListener("pointerup",dt),window.removeEventListener("pointercancel",dt),document.documentElement.removeEventListener("pointerleave",Ot),document.removeEventListener("visibilitychange",Bt),document.fonts?.removeEventListener?.("loadingdone",Xt),a.deleteTexture(Le),a.deleteTexture(Fe),a.deleteVertexArray(Ce),a.deleteProgram(n.program),queueMicrotask(()=>{g.isConnected||a.getExtension("WEBGL_lose_context")?.loseContext()})}},[]),A.useEffect(()=>{X.current?.()}),A.useEffect(()=>{const k=be?.current;if(!k)return;const g=()=>X.current?.();return k.listeners.add(g),()=>{k.listeners.delete(g)}},[be]),t.jsx("div",{ref:C,className:`letter-glitch${ne?` ${ne}`:""}`,style:le,...We,children:t.jsx("canvas",{ref:G,className:"letter-glitch-canvas","aria-hidden":"true"})})};function Ft(e,o,u){return Math.min(u,Math.max(o,e))}function ao(e,o,u){const i=Ft((u-e)/Math.max(1e-6,o-e),0,1);return i*i*(3-2*i)}function ro(e){const o=String(e).trim().replace(/^#/,""),u=o.length===3?o[0]+o[0]+o[1]+o[1]+o[2]+o[2]:o.slice(0,6),i=parseInt(u,16);return Number.isNaN(i)?[0,0,0]:[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255]}function Je([e,o,u]){const i=v=>Math.round(Ft(v,0,1)*255).toString(16).padStart(2,"0");return`#${i(e)}${i(o)}${i(u)}`}function At(e){return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function Ct(e){const o=Ft(e,0,1);return o<=.0031308?o*12.92:1.055*Math.pow(o,1/2.4)-.055}function so([e,o,u]){const i=At(e),v=At(o),T=At(u),w=Math.cbrt(.4122214708*i+.5363325363*v+.0514459929*T),p=Math.cbrt(.2119034982*i+.6806995451*v+.1073969566*T),M=Math.cbrt(.0883024619*i+.2817188376*v+.6299787005*T);return[.2104542553*w+.793617785*p-.0040720468*M,1.9779984951*w-2.428592205*p+.4505937099*M,.0259040371*w+.7827717662*p-.808675766*M]}function Oe([e,o,u]){const i=e+.3963377774*o+.2158037573*u,v=e-.1055613458*o-.0638541728*u,T=e-.0894841775*o-1.291485548*u,w=i*i*i,p=v*v*v,M=T*T*T;return[Ct(4.0767416621*w-3.3077115913*p+.2309699292*M),Ct(-1.2684380046*w+2.6097574011*p-.3413193965*M),Ct(-.0041960863*w-.7034186147*p+1.707614701*M)]}function Lt(e,o,u,i=[0,0,0]){return i[0]=e[0]+(o[0]-e[0])*u,i[1]=e[1]+(o[1]-e[1])*u,i[2]=e[2]+(o[2]-e[2])*u,i}function lt(e){return so(ro(e))}function io(e,o,u=260){if(!e||!e.length)return null;if(e.length===1||o<=e[0].top)return{from:e[0].theme,to:e[0].theme,weight:0,activeId:e[0].id};const i=e[e.length-1];if(o>=i.bottom)return{from:i.theme,to:i.theme,weight:0,activeId:i.id};for(let v=0;v<e.length-1;v++){const T=e[v],w=e[v+1],p=(T.bottom+w.top)*.5,M=Math.max(48,Math.min(u,(T.bottom-T.top)*.42,(w.bottom-w.top)*.42));if(o<p-M)return{from:T.theme,to:T.theme,weight:0,activeId:T.id};if(o<=p+M){const I=ao(p-M,p+M,o);return{from:T.theme,to:w.theme,weight:I,activeId:I<.5?T.id:w.id}}}return{from:i.theme,to:i.theme,weight:0,activeId:i.id}}const ln={robco:{id:"neutral",presetId:"robco",label:"烟熏磷灰",bg:"#0d1110",surface:"#141a18",fg:"#cfd8d4",muted:"#879690",subtle:"#5e6d67",line:"#25302c",accent:"#b6c8c1",asciiColors:["#141c1a","#8fa39b","#3a4a44"],glitchBase:"#687a73",glitchColors:["#232f2b","#b0c4bc"]},parchment:{id:"neutral",presetId:"parchment",label:"旧纸暖磷灰",bg:"#12100e",surface:"#1b1815",fg:"#ddd6c8",muted:"#948b7d",subtle:"#696156",line:"#302b24",accent:"#cfc4b0",asciiColors:["#1c1814","#b4a892","#524a3f"],glitchBase:"#786f62",glitchColors:["#302a22","#cfc4b0"]},steel:{id:"neutral",presetId:"steel",label:"工业冷钢青",bg:"#0c1014",surface:"#131a20",fg:"#d0dae0",muted:"#7f929e",subtle:"#576873",line:"#23303a",accent:"#9eb3bf",asciiColors:["#121b22","#89a2b0","#384c59"],glitchBase:"#58707e",glitchColors:["#21303a","#9eb3bf"]},titanium:{id:"neutral",presetId:"titanium",label:"压暗钛银灰",bg:"#0b0c0d",surface:"#131517",fg:"#ccd0d5",muted:"#7d838c",subtle:"#565b63",line:"#24272c",accent:"#9da3ab",asciiColors:["#141619","#828891","#3b4047"],glitchBase:"#595f68",glitchColors:["#23262b","#9da3ab"]},moss:{id:"neutral",presetId:"moss",label:"军工暗苔灰",bg:"#0c0f0c",surface:"#141914",fg:"#cfd6cc",muted:"#7e8a7b",subtle:"#566154",line:"#242e23",accent:"#9eab9a",asciiColors:["#141a13","#83917f","#384536"],glitchBase:"#5a6957",glitchColors:["#222c21","#9eab9a"]}},gt={neutral:ln.robco,infodemic:{id:"infodemic",label:"数流 · 靛蓝",bg:"#131627",surface:"#1b1f37",fg:"#e5e8f8",muted:"#99a1c4",subtle:"#6d769c",line:"#333a5c",accent:"#bdc6ff",asciiColors:["#181c36","#9eaaff","#4854a8"],glitchBase:"#6879d0",glitchColors:["#2d356b","#bdc6ff"]},stayhuman:{id:"stayhuman",label:"最后一个人类 · 终端绿",bg:"#09120c",surface:"#121f16",fg:"#dce8dd",muted:"#8da690",subtle:"#5f7962",line:"#243a2a",accent:"#8cff6a",asciiColors:["#122614","#52d63a","#265c21"],glitchBase:"#32a82e",glitchColors:["#163317","#7dff66"]},internship:{id:"internship",label:"封神开天 · 战棋青金",bg:"#0f1823",surface:"#172434",fg:"#e7ebf0",muted:"#95a5b8",subtle:"#65788e",line:"#293c52",accent:"#e2be78",asciiColors:["#162638","#d4ae6a","#3a5a7a"],glitchBase:"#4f769d",glitchColors:["#203850","#e2be78"]}},at=["bg","surface","fg","muted","subtle","line","accent","glitchBase"];function _t(e){const o={};for(const v of at)o[v]=lt(e[v]);const u=(e.asciiColors||gt.neutral.asciiColors).map(lt),i=(e.glitchColors||gt.neutral.glitchColors).map(lt);return{...e,lab:o,asciiLab:u,glitchColorsLab:i}}const pt=Object.fromEntries(Object.entries(ln).map(([e,o])=>[e,_t(o)])),co=Object.values(pt),un=Object.fromEntries(Object.entries(gt).map(([e,o])=>[e,_t(o)])),lo="neutral",ve=un[lo];function nn(e){return e?typeof e=="string"?un[e]||ve:e.lab?e:_t({...gt.neutral,...e}):ve}const uo=A.memo(function({paused:o,liveThemeRef:u}){const i=A.useRef(null),[v,T]=A.useState(!1);return A.useEffect(()=>{const w=i.current;if(!w||v)return;const p=new IntersectionObserver(M=>{M.some(I=>I.isIntersecting)&&(T(!0),p.disconnect())},{rootMargin:"280px 0px"});return p.observe(w),()=>p.disconnect()},[v]),t.jsx("div",{ref:i,className:"scrolling-background","aria-hidden":"true",children:v&&t.jsx("div",{className:"glitch-background-stage",children:t.jsx(oo,{glitchColors:ve.glitchColors,baseColor:ve.glitchBase,liveThemeRef:u,scrollParallax:!0,glitchAmount:1,speed:1,flow:.5,clickEffect:"tear",spacing:.7,baseOpacity:.37,centerFade:.57,fontFamily:"JetBrains, monospace",dpr:1,paused:o,intro:!1})})})}),xt=8,fo=.16,ho=45e-5;function mo(e=ve){const o={version:0,activeId:e.id,asciiLab:new Float32Array(xt*3),asciiCount:e.asciiLab.length,glitchBaseRgb:new Float32Array(3),glitchColorsFlat:new Float32Array(xt*3),glitchColorCount:e.glitchColorsLab.length,bgRgb:new Float32Array(3),listeners:new Set};return dn(o,e.lab,e.asciiLab,e.glitchColorsLab),o}function dn(e,o,u,i){const v=Oe(o.bg);e.bgRgb[0]=v[0],e.bgRgb[1]=v[1],e.bgRgb[2]=v[2];const T=Oe(o.glitchBase);e.glitchBaseRgb[0]=T[0],e.glitchBaseRgb[1]=T[1],e.glitchBaseRgb[2]=T[2],e.asciiCount=Math.min(xt,u.length);for(let w=0;w<e.asciiCount;w++)e.asciiLab[w*3]=u[w][0],e.asciiLab[w*3+1]=u[w][1],e.asciiLab[w*3+2]=u[w][2];e.glitchColorCount=Math.min(xt,i.length);for(let w=0;w<e.glitchColorCount;w++){const p=Oe(i[w]);e.glitchColorsFlat[w*3]=p[0],e.glitchColorsFlat[w*3+1]=p[1],e.glitchColorsFlat[w*3+2]=p[2]}e.version+=1}function on(e){const o={};for(const u of at)o[u]=[...e.lab[u]];return{lab:o,asciiLab:e.asciiLab.map(u=>[...u]),glitchColorsLab:e.glitchColorsLab.map(u=>[...u])}}function po(e,o){const u=Je(Oe(o.bg));e.style.setProperty("--bg",u),e.style.setProperty("--surface",Je(Oe(o.surface))),e.style.setProperty("--fg",Je(Oe(o.fg))),e.style.setProperty("--muted",Je(Oe(o.muted))),e.style.setProperty("--subtle",Je(Oe(o.subtle))),e.style.setProperty("--line",Je(Oe(o.line))),e.style.setProperty("--accent",Je(Oe(o.accent))),document.documentElement.style.backgroundColor=u}function go(e,o={}){const{reduced:u=!1,autoTheme:i=!0,customAccent:v=null,customBackground:T=null,themeRegistry:w=null}=o,p=A.useRef(null);p.current||(p.current=mo(ve));const M=A.useRef(null),I=A.useRef(!1),B=A.useRef({reduced:u,autoTheme:i,customAccent:v,customBackground:T,themeRegistry:w});return B.current={reduced:u,autoTheme:i,customAccent:v,customBackground:T,themeRegistry:w},A.useEffect(()=>{const te=e.current;if(!te)return;const re=p.current;let ce=[],V=0,se=0;M.current||(M.current=on(ve));const N=M.current,j=on(ve),Ee=C=>{const G=B.current.themeRegistry;return G&&G[C]?nn(G[C]):nn(C)},we=()=>{const C=[...te.querySelectorAll("[data-theme-section]")],G=window.scrollY;ce=C.map(X=>{const P=X.getBoundingClientRect(),l=X.getAttribute("data-theme-section")||"neutral";return{id:X.id||l,themeId:l,top:P.top+G,bottom:P.bottom+G,theme:Ee(l)}}).sort((X,P)=>X.top-P.top)},be=()=>{const{autoTheme:C,customAccent:G,customBackground:X}=B.current;let P=null;if(C&&ce.length){const g=window.scrollY+window.innerHeight*.48,a=Math.min(340,Math.max(160,window.innerHeight*.38));P=io(ce,g,a)}const l=P?P.from:ve,f=P?P.to:ve,k=P?P.weight:0;re.activeId=P?P.activeId:ve.id;for(const g of at)Lt(l.lab[g],f.lab[g],k,j.lab[g]);for(let g=0;g<j.asciiLab.length;g++){const a=l.asciiLab[g]||l.asciiLab[l.asciiLab.length-1],n=f.asciiLab[g]||f.asciiLab[f.asciiLab.length-1];Lt(a,n,k,j.asciiLab[g])}for(let g=0;g<j.glitchColorsLab.length;g++){const a=l.glitchColorsLab[g]||l.glitchColorsLab[l.glitchColorsLab.length-1],n=f.glitchColorsLab[g]||f.glitchColorsLab[f.glitchColorsLab.length-1];Lt(a,n,k,j.glitchColorsLab[g])}if(X){const g=lt(X);j.lab.bg[0]=g[0],j.lab.bg[1]=g[1],j.lab.bg[2]=g[2]}if(G){const g=lt(G);j.lab.accent[0]=g[0],j.lab.accent[1]=g[1],j.lab.accent[2]=g[2],j.lab.glitchBase[0]=g[0],j.lab.glitchBase[1]=g[1],j.lab.glitchBase[2]=g[2],j.glitchColorsLab[1]&&(j.glitchColorsLab[1][0]=g[0],j.glitchColorsLab[1][1]=g[1],j.glitchColorsLab[1][2]=g[2]),j.asciiLab[1]&&(j.asciiLab[1][0]=g[0],j.asciiLab[1][1]=g[1],j.asciiLab[1][2]=g[2])}},Y=(C,G,X)=>{let P=0;for(let l=0;l<3;l++){const f=Math.abs(G[l]-C[l]);f>P&&(P=f),C[l]=X>=1?G[l]:C[l]+(G[l]-C[l])*X}return P},ie=()=>{po(te,N.lab),dn(re,N.lab,N.asciiLab,N.glitchColorsLab),re.listeners.forEach(C=>C())},Ae=C=>{V=0,be();const G=B.current.reduced,X=se?Math.min(.08,Math.max(.001,(C-se)/1e3)):1/60;se=C;const P=G?1:1-Math.exp(-X/fo);let l=0;for(const f of at)l=Math.max(l,Y(N.lab[f],j.lab[f],P));for(let f=0;f<N.asciiLab.length;f++)l=Math.max(l,Y(N.asciiLab[f],j.asciiLab[f],P));for(let f=0;f<N.glitchColorsLab.length;f++)l=Math.max(l,Y(N.glitchColorsLab[f],j.glitchColorsLab[f],P));if(l<ho){for(const f of at)Y(N.lab[f],j.lab[f],1);for(let f=0;f<N.asciiLab.length;f++)Y(N.asciiLab[f],j.asciiLab[f],1);for(let f=0;f<N.glitchColorsLab.length;f++)Y(N.glitchColorsLab[f],j.glitchColorsLab[f],1);ie(),se=0;return}ie(),V=requestAnimationFrame(Ae)},ne=()=>{V||(V=requestAnimationFrame(Ae))},le=()=>{we(),ne()},We=new ResizeObserver(le);if(We.observe(te),window.addEventListener("scroll",ne,{passive:!0}),window.addEventListener("resize",le,{passive:!0}),window.addEventListener("freeak:layout",le),we(),be(),!I.current||B.current.reduced){I.current=!0;for(const C of at)Y(N.lab[C],j.lab[C],1);for(let C=0;C<N.asciiLab.length;C++)Y(N.asciiLab[C],j.asciiLab[C],1);for(let C=0;C<N.glitchColorsLab.length;C++)Y(N.glitchColorsLab[C],j.glitchColorsLab[C],1);ie()}else ne();return()=>{cancelAnimationFrame(V),We.disconnect(),window.removeEventListener("scroll",ne),window.removeEventListener("resize",le),window.removeEventListener("freeak:layout",le)}},[e,u,i,v,T,w]),p}const xo=[["#projects","项目"],["#about","关于我"],["#contact","联系我"]],vo=["home","projects","about","contact"];function St({number:e,children:o}){return t.jsx("div",{className:"section-title-block",children:t.jsxs("div",{className:"section-heading",children:[t.jsx("span",{className:"section-number",children:e}),t.jsx("h2",{children:o})]})})}function bo({project:e,close:o}){const u=A.useRef(null);return A.useEffect(()=>{if(!e)return;const i=u.current,v=document.activeElement;i.showModal();const T=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=T,i.close(),v?.focus()}},[e]),t.jsx("dialog",{ref:u,className:"project-dialog","aria-labelledby":"dialog-title",onCancel:o,onClick:i=>{i.target===i.currentTarget&&o()},children:e&&t.jsxs("div",{className:"dialog-content",children:[t.jsxs("button",{className:"dialog-close",onClick:o,"aria-label":"关闭项目预览",children:["关闭 ",t.jsx("span",{children:"×"})]}),t.jsxs("p",{className:"eyebrow",children:[e.date," / ",e.context]}),t.jsxs("h2",{id:"dialog-title",children:[e.title,e.english&&t.jsx("span",{children:e.english})]}),t.jsx("img",{src:e.image,alt:e.title+"作品画面"}),t.jsx("p",{children:e.detail}),e.link&&t.jsxs("a",{className:"text-link",href:e.link,target:"_blank",rel:"noreferrer",children:["在 TapTap 查看游戏 ",t.jsx("span",{"aria-hidden":"true",children:"↗"})]})]})})}function Mo(){const e=A.useRef(null),o=Rn(),[u,i]=A.useState(()=>(!location.hash||location.hash==="#home")&&!matchMedia("(prefers-reduced-motion: reduce)").matches),[v,T]=A.useState("home"),[w,p]=A.useState(()=>window.scrollY>24),[M,I]=A.useState(null),[B,te]=A.useState(""),[re,ce]=A.useState(!1),[V,se]=A.useState(!0),[N,j]=A.useState("robco"),[Ee,we]=A.useState(null),[be,Y]=A.useState(null),[ie,Ae]=Mn(),ne=A.useRef(null),le=A.useCallback(()=>{window.scrollTo({top:0,behavior:"instant"}),i(!1)},[]),We=A.useMemo(()=>{const l={neutral:pt[N]||ve};for(const f of jt)f.theme&&(l[f.themeId||f.id]=f.theme);return l},[N]),C=o||!ie,G=go(e,{reduced:C,autoTheme:V,customAccent:Ee,customBackground:be,themeRegistry:We});A.useEffect(()=>{const l=e.current;if(!l)return;let f=0,k=[],g=window.scrollY>24,a="home";const n=()=>{const Fe=window.scrollY;k=vo.map(ue=>{const z=document.getElementById(ue);return z?{id:ue,top:z.getBoundingClientRect().top+Fe}:null}).filter(Boolean)},D=()=>{f=0;const Fe=window.scrollY,ue=Fe>24;ue!==g&&(g=ue,p(ue));const z=Fe+window.innerHeight*.35;let K=a;for(let oe=k.length-1;oe>=0;oe--)if(k[oe].top<z){K=k[oe].id;break}K!==a&&(a=K,T(K))},Ce=()=>{f||(f=requestAnimationFrame(D))},fe=()=>{n(),Ce()},Le=new ResizeObserver(fe);return Le.observe(l),window.addEventListener("scroll",Ce,{passive:!0}),window.addEventListener("resize",fe,{passive:!0}),window.addEventListener("freeak:layout",fe),n(),D(),()=>{Le.disconnect(),window.removeEventListener("scroll",Ce),window.removeEventListener("resize",fe),window.removeEventListener("freeak:layout",fe),cancelAnimationFrame(f),clearTimeout(ne.current)}},[]);const X=A.useCallback(l=>{jn(l.id)?location.assign(`/?project=${encodeURIComponent(l.id)}`):I(l)},[]);async function P(l){try{await navigator.clipboard.writeText(l),te(`已复制 ${l}`)}catch{te(`请长按或选中复制：${l}`)}clearTimeout(ne.current),ne.current=setTimeout(()=>te(""),3200)}return An(C,!!M||u),Cn(e,u,C,le),Ln(e,C),t.jsxs("div",{ref:e,className:`app ${u?"is-booting":"is-ready"} ${C?"motion-off":""}`,children:[t.jsx("a",{inert:u||void 0,className:"skip-link",href:"#projects",children:"跳转到作品"}),u&&t.jsxs("div",{className:"opening",role:"dialog","aria-modal":"true","aria-label":"作品集开场",children:[t.jsx("div",{className:"opening-panel opening-panel-top"}),t.jsx("div",{className:"opening-panel opening-panel-bottom"}),t.jsx("div",{className:"opening-word-mask",children:t.jsx("div",{className:"opening-word","aria-hidden":"true",children:"freEak".split("").map((l,f)=>t.jsx("span",{children:l},f))})}),t.jsx("div",{className:"opening-rail"}),t.jsxs("div",{className:"opening-meta",children:[t.jsx("span",{children:"GAME / UI / ART"}),t.jsxs("span",{children:[t.jsx("b",{className:"opening-count",children:"0"})," / 100"]}),t.jsx("span",{children:"PORTFOLIO · 2026"})]}),t.jsx("button",{className:"opening-skip",onClick:le,autoFocus:!0,children:"跳过开场 ↗"})]}),t.jsx("header",{inert:u||void 0,className:`site-header${w?" is-scrolled":""}`,children:t.jsx(Sn,{homeHref:"#home",links:xo,activeHref:`#${v}`})}),t.jsxs("main",{inert:u||void 0,children:[t.jsxs("section",{id:"home",className:"hero","data-theme-section":"neutral","aria-labelledby":"hero-name",children:[t.jsx("div",{className:"hero-ascii","aria-hidden":"true",children:t.jsx(zn,{colors:ve.asciiColors,liveThemeRef:G,shape:"horizon",characters:" =+xX0S8#@",cellSize:18,density:.68,glow:1,flicker:.28,softness:.38,speed:.55,gradientOpacity:.82,scrambleRadius:.08,fontFamily:"JetBrains, monospace",dpr:1,paused:C})}),t.jsxs("div",{className:"hero-corners","aria-hidden":"true",children:[t.jsx("i",{className:"hc-tl"}),t.jsx("i",{className:"hc-tr"}),t.jsx("i",{className:"hc-bl"}),t.jsx("i",{className:"hc-br"})]}),t.jsxs("div",{className:"hero-inner wrap",children:[t.jsxs("div",{className:"hero-title",children:[t.jsx("p",{children:"PORTFOLIO"}),t.jsxs("h1",{id:"hero-name",children:[t.jsx("span",{className:"hero-line-mask",children:t.jsx("span",{className:"hero-name-motion hero-name-cn",children:"刘一飞"})}),t.jsx("span",{className:"hero-line-mask",children:t.jsx("strong",{className:"hero-name-motion hero-name-en",children:"freEak"})})]})]}),t.jsxs("div",{className:"hero-intro",children:[t.jsx("p",{className:"hero-role",children:"游戏 UI / UX 设计师"}),t.jsxs("div",{children:[t.jsx("p",{children:"12 个月游戏项目设计制作经验，熟悉并参与游戏制作全流程。"}),t.jsx("p",{children:"擅长游戏 UI / UX 设计、视觉规范与 Unity 引擎界面搭建。"})]})]})]}),t.jsx("a",{className:"scroll-cue",href:"#projects","aria-label":"向下浏览作品",children:t.jsx("span",{})})]}),t.jsxs("div",{className:"post-cover",children:[t.jsx(uo,{paused:C,liveThemeRef:G}),t.jsxs("section",{id:"projects",className:"projects wrap","aria-labelledby":"projects-heading",children:[t.jsx(St,{number:"01",children:t.jsx("span",{id:"projects-heading",children:"游戏项目"})}),t.jsx("div",{className:"project-list",children:jt.map((l,f)=>t.jsxs("article",{className:"project",id:"project-"+l.id,"data-theme-section":l.themeId||"neutral",children:[t.jsxs("header",{className:"project-heading",children:[t.jsxs("h3",{children:[l.title,l.english&&t.jsx("span",{children:l.english})]}),t.jsx("p",{className:"project-meta",children:l.meta})]}),t.jsxs("div",{className:"project-layout",children:[t.jsxs("button",{className:"project-art","aria-label":`查看${l.title}作品预览`,onClick:()=>X(l),children:[t.jsx("div",{className:"project-image-plane",children:t.jsx("img",{src:l.image,alt:l.title+"游戏画面",width:l.width,height:l.height,loading:f===0?"eager":"lazy",decoding:"async"})}),t.jsx("span",{className:"art-corner","aria-hidden":"true",children:"↗"})]}),t.jsxs("div",{className:"project-description",children:[t.jsx("p",{children:l.description}),t.jsxs("button",{className:"project-detail-button",onClick:()=>X(l),children:["查看项目详情 ",t.jsx("span",{"aria-hidden":"true",children:"↗"})]})]})]})]},l.id))})]}),t.jsxs("section",{id:"about",className:"about wrap","data-theme-section":"neutral","aria-labelledby":"about-heading",children:[t.jsx(St,{number:"02",children:t.jsx("span",{id:"about-heading",children:"关于我"})}),t.jsxs("div",{className:"about-copy",children:[t.jsxs("p",{children:[t.jsx("span",{className:"copy-line-mask",children:t.jsx("span",{className:"copy-line",children:"电子游戏于我而言，寄托着我对“第九艺术”的期许。"})}),t.jsx("span",{className:"copy-line-mask",children:t.jsx("span",{className:"copy-line",children:"同其他艺术形式不同，电子游戏需要玩家参与体验后，才会变得完整——"})})]}),t.jsxs("p",{children:[t.jsx("span",{className:"copy-line-mask",children:t.jsx("span",{className:"copy-line",children:"通过一次次地经历、思考、抉择……"})}),t.jsx("span",{className:"copy-line-mask",children:t.jsx("span",{className:"copy-line",children:"最终每位玩家都能够构建出独属于自己的体验。"})})]})]}),t.jsx(kn,{reduced:C,onProject:X})]}),t.jsx("section",{id:"contact",className:"contact","data-theme-section":"neutral","aria-labelledby":"contact-heading",children:t.jsxs("div",{className:"wrap contact-inner",children:[t.jsxs("div",{className:"contact-main",children:[t.jsx(St,{number:"03",children:t.jsx("span",{id:"contact-heading",children:"联系我"})}),t.jsx("div",{className:"contact-grid",children:_n.map(l=>t.jsxs("div",{className:"contact-item",children:[t.jsx("span",{className:"contact-label",children:l.label}),l.href?t.jsxs("a",{className:"contact-value",href:l.href,children:[l.value,t.jsx("span",{"aria-hidden":"true",children:"↗"})]}):t.jsxs("button",{className:"contact-value",onClick:()=>P(l.value),"aria-label":`复制${l.label} ${l.value}`,children:[l.value,t.jsx("span",{className:"copy-label",children:"复制"})]})]},l.label))})]}),t.jsxs("footer",{className:"site-footer",children:[t.jsx("a",{href:"#home","aria-label":"回到首页",children:"freEak"}),t.jsx("a",{href:"#home",className:"back-top",children:"返回顶部 ↑"}),t.jsx("span",{children:"2026"})]})]})})]})]}),t.jsxs("div",{inert:u||void 0,className:"display-controls",children:[t.jsxs("button",{className:"settings-toggle",onClick:()=>ce(!re),"aria-expanded":re,"aria-controls":"display-panel",children:["显示设置 ",t.jsx("span",{"aria-hidden":"true",children:re?"−":"+"})]}),re&&t.jsxs("div",{id:"display-panel",className:"settings-panel",children:[t.jsxs("div",{className:"preset-group",children:[t.jsx("span",{className:"preset-heading",children:"主页中性主色预设"}),t.jsx("div",{className:"preset-grid",children:co.map(l=>{const f=V&&!Ee&&!be&&N===l.presetId;return t.jsxs("button",{type:"button",className:`preset-chip${f?" is-selected":""}`,onClick:()=>{j(l.presetId),se(!0),we(null),Y(null)},children:[t.jsx("i",{className:"preset-swatch",style:{backgroundColor:l.accent,boxShadow:`inset 0 0 0 2px ${l.bg}`},"aria-hidden":"true"}),t.jsx("span",{children:l.label})]},l.presetId)})})]}),t.jsxs("label",{children:["随区块变色",t.jsx("input",{type:"checkbox",checked:V,onChange:l=>{const f=l.target.checked;se(f),f&&(we(null),Y(null))}})]}),t.jsxs("label",{children:["强调色",t.jsx("input",{type:"color",value:Ee||(pt[N]||ve).accent,onChange:l=>{se(!1),we(l.target.value)}})]}),t.jsxs("label",{children:["背景色",t.jsx("input",{type:"color",value:be||(pt[N]||ve).bg,onChange:l=>{se(!1),Y(l.target.value)}})]}),t.jsxs("label",{children:["页面动效",t.jsx("input",{type:"checkbox",checked:ie,onChange:l=>Ae(l.target.checked)})]}),t.jsx("button",{onClick:()=>{ce(!1),i(!0),window.scrollTo({top:0,behavior:"instant"})},children:"重播开场"}),t.jsx("button",{onClick:()=>{j("robco"),se(!0),we(null),Y(null),Ae(!0)},children:"恢复默认"})]})]}),t.jsx("div",{className:`toast ${B?"visible":""}`,role:"status",children:B}),t.jsx(bo,{project:M,close:()=>I(null)})]})}export{Mo as default};
