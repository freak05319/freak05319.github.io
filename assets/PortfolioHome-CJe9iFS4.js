import{r as A,j as e}from"./index-B8OHPVUL.js";import{u as on,e as an,f as rn,h as sn,j as cn,k as ln,i as un}from"./useSmoothScroll-D288-t3o.js";import{b as Xt,c as Gt}from"./backgroundFrames-DQydj7FE.js";const rt=[{id:"infodemic",date:"2026.10",title:"数流",english:"TheInfodemic",image:"/assets/imgRectangle.png",width:1050,height:595,description:"我在 Unity 里搭了电脑桌面和各个窗口，接上程序同学写好的功能。迷宫用 Tilemap 搭建，住户房间和人物动画也由我制作。",context:"TapTap 聚光灯 Game Jam",detail:"游戏的大致流程由大家一起讨论，具体内容和方案由主策划提供。我负责除 CG 外的美术内容，包括界面、场景、人物动画，以及 Unity 里的美术搭建。",link:"https://www.taptap.cn/app/966253?os=pc"},{id:"stayhuman",date:"2025.10",title:"最后一个人类",english:"StayHuman",image:"/assets/imgRectangle2.png",width:1050,height:595,description:"我设计了终端机里的探测环节。玩家靠音效和头像震动，在乱码里找出错误。修复台界面、卡牌消失和日夜切换动画也是我做的。",context:"TapTap 聚光灯 Game Jam 入围",detail:"我参与了游戏前期讨论，并制作 UI、动效等美术资源。程序及引擎接入由团队其他成员完成。"},{id:"internship",date:"2026",title:"游戏 UI 实习作品",image:"/assets/imgRectangle1.png",width:1050,height:595,description:"我在《封神开天》的 Unity 工程里还原界面。武将信息区沿用已有功能和控件，我调整了预制体结构和布局，再进游戏核对效果。",context:"上海光粒网络科技有限公司",detail:"根据团队提供的设计稿，在 Unity 中替换美术素材、重构部分预制体结构、调整布局，并引用已有控件完成界面还原。我也做了横竖屏适配和运行检查。"}],dn=[{label:"微信",value:"FreEak5319",action:"copy"},{label:"手机",value:"18001959541",href:"tel:18001959541"},{label:"邮箱",value:"2286597019@qq.com",href:"mailto:2286597019@qq.com"},{label:"QQ",value:"2286597019",action:"copy"}],Bt=(t,u,x)=>Math.max(u,Math.min(x,t));function fn({step:t=220,gap:u=72,projectHeight:x=230,projectAnchor:c=24,planningHeight:g=140,planningAnchor:T=24,uiAnchor:S=24,humanHeight:C=230}){const w=x-c+T+u,B=g-T+S+u,_=P=>P*t+(P>1?w:0)+(P>=5?B:0);return{months:Array.from({length:14},(P,Q)=>_(Q)),planning:{start:t+w,end:5*t+w,anchor:T},ui:{start:_(5),end:_(10),anchor:S},end:_(13),height:_(13)+C+80}}function hn(t,u,x=!1){return(x?u.start:Bt(t,u.start,u.end))-u.anchor}const mn=["2026.11","2026.10","09","08","07","2026.06","05","04","03","02","2026.01","12","11","2025.10"],pn=[0,1,5,10,13];function lt({project:t,onProject:u}){return e.jsx("button",{className:"timeline-art",onClick:()=>u(t),"aria-label":`查看${t.title}`,children:e.jsx("img",{src:t.image,alt:t.title,loading:"lazy",width:"460",height:"260"})})}const xn=A.memo(function({reduced:u,onProject:x}){const c=A.useRef(null);return A.useEffect(()=>{const g=c.current,T=[...g.querySelectorAll(".timeline-fixed")],S=[...g.querySelectorAll(".timeline-moving")],C=[...g.querySelectorAll(".month-tick")];let w,B=0;const _=k=>k.querySelector("h3").offsetHeight/2,P=()=>{w=fn({step:window.innerWidth<760?178:220,gap:window.innerWidth<760?56:80,projectHeight:T[1].offsetHeight,projectAnchor:_(T[1]),planningHeight:S[0].offsetHeight,planningAnchor:_(S[0]),uiAnchor:_(S[1]),humanHeight:T[2].offsetHeight}),g.style.height=`${w.height}px`,g.style.setProperty("--line-end",`${w.end}px`),C.forEach((k,Z)=>{k.style.top=`${w.months[Z]}px`}),g.querySelector(".june-planning").style.top=`${w.planning.end}px`,g.querySelector(".october-planning").style.top=`${w.planning.start}px`,T.forEach(k=>{k.style.top=`${w.months[+k.dataset.month]-_(k)}px`,k.style.setProperty("--anchor",`${_(k)}px`)}),S.forEach(k=>k.style.setProperty("--anchor",`${_(k)}px`)),window.dispatchEvent(new Event("freeak:layout")),ce()},Q=()=>{if(B=0,!w)return;const Z=window.innerHeight*(window.innerWidth<760?.3:.4)-g.getBoundingClientRect().top;S.forEach((ne,Pe)=>{const fe=Pe===0?w.planning:w.ui;ne.style.transform=`translateY(${hn(Z,fe,u)}px)`,ne.classList.toggle("is-active",Z>=fe.start&&Z<=fe.end)}),T.forEach(ne=>ne.classList.toggle("is-active",Math.abs(Z-w.months[+ne.dataset.month])<150)),g.style.setProperty("--progress-scale",String(Bt(Z/w.end,0,1)))};function ce(){B||(B=requestAnimationFrame(Q))}const Ee=new ResizeObserver(P);[...T,...S].forEach(k=>Ee.observe(k)),window.addEventListener("scroll",ce,{passive:!0}),window.addEventListener("resize",P);let Te=!0;return document.fonts.ready.then(()=>{Te&&P()}),P(),()=>{Te=!1,Ee.disconnect(),cancelAnimationFrame(B),window.removeEventListener("scroll",ce),window.removeEventListener("resize",P)}},[u]),e.jsxs("div",{className:"timeline",ref:c,"aria-label":"个人经历，从 2026 年 11 月到 2025 年 10 月",children:[e.jsx("div",{className:"timeline-axis","aria-hidden":"true",children:e.jsx("span",{})}),mn.map((g,T)=>e.jsxs("div",{className:`month-tick ${pn.includes(T)?"major":""}`,children:[e.jsx("time",{children:g}),e.jsx("i",{"aria-hidden":"true"})]},T)),e.jsxs("div",{className:"extra-tick october-planning",children:[e.jsx("time",{children:"2026.10"}),e.jsx("i",{"aria-hidden":"true"})]}),e.jsxs("div",{className:"extra-tick june-planning",children:[e.jsx("time",{children:"2026.06"}),e.jsx("i",{"aria-hidden":"true"})]}),e.jsxs("article",{className:"timeline-entry timeline-fixed","data-month":"0",children:[e.jsx("i",{className:"timeline-dot","aria-hidden":"true"}),e.jsx("div",{children:e.jsx("h3",{children:"现在"})})]}),e.jsxs("article",{className:"timeline-entry timeline-fixed","data-month":"1",children:[e.jsx("i",{className:"timeline-dot","aria-hidden":"true"}),e.jsxs("div",{children:[e.jsxs("h3",{children:["数流 ",e.jsx("span",{children:"TheInfodemic"})]}),e.jsx("p",{children:"策划、美术与 Unity 搭建。"})]}),e.jsx(lt,{project:rt[0],onProject:x})]}),e.jsxs("article",{className:"timeline-entry timeline-moving planning","aria-label":"游戏策划实习，2026 年 6 月至 10 月",children:[e.jsx("i",{className:"timeline-dot","aria-hidden":"true"}),e.jsxs("div",{children:[e.jsx("h3",{children:"游戏策划实习"}),e.jsxs("p",{children:["参与付费活动、图鉴系统",e.jsx("br",{}),"与既有功能优化。"]})]})]}),e.jsxs("article",{className:"timeline-entry timeline-moving ui-internship","aria-label":"游戏 UI 实习，2026 年 1 月至 6 月",children:[e.jsx("i",{className:"timeline-dot","aria-hidden":"true"}),e.jsxs("div",{children:[e.jsx("h3",{children:"游戏 UI 实习"}),e.jsxs("p",{children:["界面美术、预制体结构调整",e.jsx("br",{}),"与布局还原。"]})]}),e.jsx(lt,{project:rt[2],onProject:x})]}),e.jsxs("article",{className:"timeline-entry timeline-fixed","data-month":"13",children:[e.jsx("i",{className:"timeline-dot","aria-hidden":"true"}),e.jsxs("div",{children:[e.jsxs("h3",{children:["最后一个人类 ",e.jsx("span",{children:"StayHuman"})]}),e.jsx("p",{children:"策划、美术与动效资源制作。"})]}),e.jsx(lt,{project:rt[1],onProject:x})]})]})}),St=8,ut=4,dt=24,Ft=1.2,Ct=.7,Nt=.015,vn=2.4,st=60,Ze=100,gn=16,yn=.78,_t=["#1e3fd8","#f6f8ff","#a5d8ff","#38bdf8"],kt=" =+xX0S8#@",Lt='"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',En={horizon:0,pinch:1,rise:2,eclipse:3},Tn={none:0,wave:1,burst:2},wn=`#version 300 es
out vec2 vUv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,qt=`
float hash12(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
`,bn=`#version 300 es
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
${qt}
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
}`,Ht=`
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
${qt}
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
`,Mn=`#version 300 es
precision highp float;
uniform float uDownscale;
in vec2 vUv;
out vec4 outColor;
${Ht}
void main() {
  outColor = glyphAt(gl_FragCoord.xy * uDownscale);
}`,Rn=`#version 300 es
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
}`,An=`#version 300 es
precision highp float;
uniform sampler2D uHalo;
uniform float uGlow;
uniform float uGradient;
uniform float uGrain;
uniform float uFrame;
in vec2 vUv;
out vec4 outColor;
${Ht}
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
}`,ie=(t,u,x)=>Math.min(x,Math.max(u,t)),ft=t=>t<=.04045?t/12.92:((t+.055)/1.055)**2.4,jn=([t,u,x])=>{const c=ft(t),g=ft(u),T=ft(x),S=Math.cbrt(.4122214708*c+.5363325363*g+.0514459929*T),C=Math.cbrt(.2119034982*c+.6806995451*g+.1073969566*T),w=Math.cbrt(.0883024619*c+.2817188376*g+.6299787005*T);return[.2104542553*S+.793617785*C-.0040720468*w,1.9779984951*S-2.428592205*C+.4505937099*w,.0259040371*S+.7827717662*C-.808675766*w]},Ut=(t,u,x)=>{const c=t.createShader(u);return c?(t.shaderSource(c,x),t.compileShader(c),t.getShaderParameter(c,t.COMPILE_STATUS)?c:(t.deleteShader(c),null)):null},at=(t,u)=>{const x=Ut(t,t.VERTEX_SHADER,wn),c=Ut(t,t.FRAGMENT_SHADER,u),g=t.createProgram();if(!x||!c||!g)return null;if(t.attachShader(g,x),t.attachShader(g,c),t.linkProgram(g),t.deleteShader(x),t.deleteShader(c),!t.getProgramParameter(g,t.LINK_STATUS))return t.deleteProgram(g),null;const T={},S=t.getProgramParameter(g,t.ACTIVE_UNIFORMS);for(let C=0;C<S;C++){const w=t.getActiveUniform(g,C);if(!w)continue;const B=w.name.replace(/\[0\]$/,"");T[B]=t.getUniformLocation(g,B)}return{program:g,uniforms:T}},ht=(t,u)=>({textures:Array.from({length:u},()=>{const c=t.createTexture();return t.bindTexture(t.TEXTURE_2D,c),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),c}),framebuffer:t.createFramebuffer(),width:0,height:0}),mt=(t,u,x,c)=>{u.width===x&&u.height===c||(u.width=x,u.height=c,t.bindFramebuffer(t.FRAMEBUFFER,u.framebuffer),u.textures.forEach((g,T)=>{t.bindTexture(t.TEXTURE_2D,g),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,x,c,0,t.RGBA,t.UNSIGNED_BYTE,null),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+T,t.TEXTURE_2D,g,0)}),t.bindFramebuffer(t.FRAMEBUFFER,null))},Pt=(t,u,x)=>{const c=[...new Set([...u].filter(_=>_!==`
`&&_!=="\r"))];c.length||c.push(" ");const g=`300 ${Math.round(Ze*yn)}px ${x}`,T=Math.min(gn,c.length),S=Math.ceil(c.length/T),C=document.createElement("canvas");C.width=st*T,C.height=Ze*S;const w=C.getContext("2d");w&&(w.font=g,w.textAlign="center",w.textBaseline="middle",w.fillStyle="#fff",c.forEach((_,P)=>{const Q=P%T,ce=Math.floor(P/T);w.fillText(_,Q*st+st/2,ce*Ze+Ze/2+3)}));const B=t.createTexture();return t.bindTexture(t.TEXTURE_2D,B),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,t.RGBA,t.UNSIGNED_BYTE,C),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),{texture:B,count:c.length,grid:[T,S]}},Sn=({colors:t=_t,shape:u="horizon",characters:x=kt,cellSize:c=18,density:g=.8,glyphOpacity:T=.85,glow:S=.2,depthOfField:C=0,flicker:w=.2,softness:B=.5,scale:_=1,flow:P=.5,speed:Q=1,gradientOpacity:ce=.9,grain:Ee=.08,variation:Te=0,mouseInteraction:k=!0,scrambleRadius:Z=.1,clickEffect:ne="wave",intro:Pe=!0,lightMode:fe=!1,fontFamily:He=Lt,dpr:De,paused:Qe=!1,className:oe="",style:v,...we})=>{const be=A.useRef(null),et=A.useRef(null),Me=A.useRef(null),L=(Array.isArray(t)&&t.length?t:_t).slice(0,St),Re={colors:L.length>1?L:[L[0],L[0]],shape:En[u]??0,characters:x||kt,cellSize:ie(c,6,64),density:ie(g,0,1),glyphOpacity:ie(T,0,1),glow:ie(S,0,2),depthOfField:ie(C,0,1),flicker:ie(w,0,1),softness:ie(B,0,1),scale:ie(_,.4,2.5),flow:ie(P,0,2),speed:Math.max(0,Q),gradientOpacity:ie(ce,0,1),grain:ie(Ee,0,.4),variation:Math.max(0,Te),mouseInteraction:k,scrambleRadius:ie(Z,.02,.4),clickEffect:Tn[ne]??1,intro:Pe,lightMode:fe,fontFamily:He||Lt,dpr:De},F=A.useRef(Re);return F.current=Re,A.useEffect(()=>{const r=be.current,G=et.current,n=G?.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!r||!G||!n)return;const Be=at(n,bn),Ie=at(n,Mn),xe=at(n,Rn),Ae=at(n,An);if(!Be||!Ie||!xe||!Ae)return;const tt=n.createVertexArray(),le=ht(n,2),D=ht(n,1),he=ht(n,1),je=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),$e=new Map,Se=m=>{const p=String(m),l=$e.get(p);if(l)return l;let b=[0,0,0];if(je){je.clearRect(0,0,1,1),je.fillStyle="#000000",je.fillStyle=p,je.fillRect(0,0,1,1);const[M,Y,K]=je.getImageData(0,0,1,1).data;b=[M/255,Y/255,K/255]}return $e.set(p,b),b},j=Qe||(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1),i={width:1,height:1,ratio:1},h=new Float32Array(St*3),me=new Float32Array(ut*4),V=[],ze=new Float32Array(dt*4),H=[],$={x:0,y:0,inside:!1};let z=null,Oe="",W="",I=0,Fe=0,ue=F.current.intro&&!j?0:1,ae=0,Ce=0,de=0,ee=0,Ne=!0,Xe=!1;const Ge=()=>{const m=F.current,p=`${m.fontFamily}|${m.characters}`;p===Oe&&z||(Oe=p,z&&n.deleteTexture(z.texture),z=Pt(n,m.characters,m.fontFamily),document.fonts?.load?.(`300 64px ${m.fontFamily}`,m.characters).then(()=>{Xe||Oe!==p||(z&&n.deleteTexture(z.texture),z=Pt(n,m.characters,m.fontFamily),ve())},()=>{}))},_e=()=>{const m=F.current,p=m.colors.join(",");p!==W&&(W=p,m.colors.forEach((l,b)=>h.set(jn(Se(l)),b*3)))},ke=(m,p,l)=>{if(!z)return;const b=F.current,M=m.uniforms,Y=b.cellSize*i.ratio,K=Y*(st/Ze);n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,le.textures[0]),n.uniform1i(M.uField,0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,le.textures[1]),n.uniform1i(M.uAux,1),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,z.texture),n.uniform1i(M.uAtlas,2),n.uniform2f(M.uResolution,p,l),n.uniform2f(M.uCell,K,Y),n.uniform2f(M.uOffset,(p-Math.ceil(p/K)*K)/2,(l-Math.ceil(l/Y)*Y)/2),n.uniform2f(M.uAtlasGrid,z.grid[0],z.grid[1]),n.uniform1f(M.uCount,z.count),n.uniform1f(M.uDensity,b.density),n.uniform1f(M.uOpacity,b.glyphOpacity),n.uniform1f(M.uFlicker,j?0:b.flicker),n.uniform1f(M.uDepth,b.depthOfField),n.uniform1f(M.uGlyphTime,Fe),n.uniform1f(M.uSeedValue,b.variation),n.uniform1f(M.uLight,b.lightMode?1:0)},ve=()=>{const m=F.current,p=i.width/i.height;Ge(),_e(),n.bindVertexArray(tt),n.disable(n.BLEND),n.bindFramebuffer(n.FRAMEBUFFER,le.framebuffer),n.drawBuffers([n.COLOR_ATTACHMENT0,n.COLOR_ATTACHMENT1]),n.viewport(0,0,le.width,le.height),n.useProgram(Be.program);const l=Be.uniforms;n.uniform1f(l.uAspect,p),n.uniform1f(l.uTime,I),n.uniform1i(l.uShape,m.shape),n.uniform3fv(l.uRamp,h),n.uniform1i(l.uCount,m.colors.length),n.uniform1f(l.uScale,m.scale),n.uniform1f(l.uSoftness,m.softness),n.uniform1f(l.uFlow,m.flow),n.uniform2f(l.uSeed,m.variation*3.17,m.variation*1.91),n.uniform4fv(l.uTrail,ze),n.uniform1f(l.uRadius,m.scrambleRadius),n.uniform4fv(l.uClicks,me),n.uniform1i(l.uClickEffect,m.clickEffect),n.uniform1f(l.uIntro,ue),n.uniform1f(l.uFrame,ae),n.drawArrays(n.TRIANGLES,0,3);const b=m.glow>.001;b&&(n.bindFramebuffer(n.FRAMEBUFFER,D.framebuffer),n.drawBuffers([n.COLOR_ATTACHMENT0]),n.viewport(0,0,D.width,D.height),n.useProgram(Ie.program),ke(Ie,G.width,G.height),n.uniform1f(Ie.uniforms.uDownscale,G.width/D.width),n.drawArrays(n.TRIANGLES,0,3),n.useProgram(xe.program),n.activeTexture(n.TEXTURE0),n.uniform1i(xe.uniforms.uSource,0),n.bindFramebuffer(n.FRAMEBUFFER,he.framebuffer),n.bindTexture(n.TEXTURE_2D,D.textures[0]),n.uniform2f(xe.uniforms.uStep,1/D.width,0),n.drawArrays(n.TRIANGLES,0,3),n.bindFramebuffer(n.FRAMEBUFFER,D.framebuffer),n.bindTexture(n.TEXTURE_2D,he.textures[0]),n.uniform2f(xe.uniforms.uStep,0,1/D.height),n.drawArrays(n.TRIANGLES,0,3)),n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,G.width,G.height),n.useProgram(Ae.program),ke(Ae,G.width,G.height);const M=Ae.uniforms;n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,D.textures[0]),n.uniform1i(M.uHalo,3),n.uniform1f(M.uGlow,b?m.glow:0),n.uniform1f(M.uGradient,m.gradientOpacity),n.uniform1f(M.uGrain,m.grain),n.uniform1f(M.uFrame,ae),n.drawArrays(n.TRIANGLES,0,3)},qe=()=>{const m=F.current;i.width=Math.max(1,r.clientWidth),i.height=Math.max(1,r.clientHeight),i.ratio=Xt(i.width,i.height,m.dpr||window.devicePixelRatio||1),G.width=Math.max(1,Math.round(i.width*i.ratio)),G.height=Math.max(1,Math.round(i.height*i.ratio)),mt(n,le,Math.max(1,Math.round(G.width/2)),Math.max(1,Math.round(G.height/2)));const p=Math.max(1,Math.round(G.width/4)),l=Math.max(1,Math.round(G.height/4));mt(n,D,p,l),mt(n,he,p,l),ve(),ge()},nt=m=>{for(H.forEach(p=>{p.age+=m});H.length&&H[H.length-1].age>Ct;)H.pop();for(let p=0;p<dt;p++){const l=H[p];if(!l){ze[p*4+2]=0;continue}const b=1-l.age/Ct;ze.set([l.x,l.y,b*b,0],p*4)}for(V.forEach(p=>{p.age+=m});V.length&&V[V.length-1].age>Ft;)V.pop();for(let p=0;p<ut;p++){const l=V[p];if(!l){me[p*4+3]=0;continue}const b=l.age/Ft,M=Math.min(1,l.age/.08)*(1-b)*(1-b);me.set([l.x,l.y,l.age,M],p*4)}},We=m=>{if(de=0,Xe||!Ne||document.hidden)return;if(!Gt(m,ee)){de=requestAnimationFrame(We);return}const p=F.current,l=ee?ie((m-ee)/1e3,.001,.08):1/24;ee=m,j||(I+=l*p.speed*.5,Fe+=l*Math.max(p.speed,.15)),ue<1&&(ue=Math.min(1,ue+l/vn)),Ce+=l,!j&&Ce>1/24&&(Ce=0,ae=(ae+1)%97),nt(l),ve(),!j||ue<1||V.length>0||H.length>0?de=requestAnimationFrame(We):ee=0};function ge(){!de&&!Xe&&Ne&&!document.hidden&&(de=requestAnimationFrame(We))}const Ve=m=>{const p=r.getBoundingClientRect(),l=(m.clientX-p.left)/Math.max(1,p.width),b=1-(m.clientY-p.top)/Math.max(1,p.height),M=p.width/Math.max(1,p.height);$.inside=l>=0&&l<=1&&b>=0&&b<=1,$.x=(l-.5)*M,$.y=b-.5},Ye=m=>{Ve(m);const p=F.current;if(!$.inside||!p.mouseInteraction||j)return;const l=H[0],b=l?Math.hypot($.x-l.x,$.y-l.y):1/0;if(!(b<Nt)){if(l&&l.age<.1){const M=Math.min(6,Math.floor(b/(Nt*2)));for(let Y=1;Y<=M;Y++){const K=Y/(M+1);H.unshift({x:l.x+($.x-l.x)*K,y:l.y+($.y-l.y)*K,age:0})}}H.unshift({x:$.x,y:$.y,age:0}),H.length=Math.min(H.length,dt),ge()}},Ke=m=>{Ve(m);const p=F.current;!$.inside||!p.clickEffect||j||(V.unshift({x:$.x,y:$.y,age:0}),V.length>ut&&V.pop(),ge())},te=()=>{ee=0,ge()},Le=new ResizeObserver(qe);Le.observe(r);const ye=new IntersectionObserver(m=>{Ne=m.some(p=>p.isIntersecting),Ne&&(ee=0,ge())});return ye.observe(r),window.addEventListener("pointermove",Ye,{passive:!0}),window.addEventListener("pointerdown",Ke,{passive:!0}),document.addEventListener("visibilitychange",te),qe(),Me.current=ge,()=>{Xe=!0,cancelAnimationFrame(de),Me.current=null,Le.disconnect(),ye.disconnect(),window.removeEventListener("pointermove",Ye),window.removeEventListener("pointerdown",Ke),document.removeEventListener("visibilitychange",te),[le,D,he].forEach(m=>{m.textures.forEach(p=>n.deleteTexture(p)),n.deleteFramebuffer(m.framebuffer)}),z&&n.deleteTexture(z.texture),n.deleteVertexArray(tt),[Be,Ie,xe,Ae].forEach(m=>n.deleteProgram(m.program))}},[]),A.useEffect(()=>{Me.current?.()}),e.jsx("div",{ref:be,className:`gradient-ascii-container${oe?` ${oe}`:""}`,style:v,...we,children:e.jsx("canvas",{ref:et,className:"gradient-ascii-canvas","aria-hidden":"true"})})},Dt="ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$&*()-_+=/[]{};:<>.,0123456789",It="ui-monospace, 'SF Mono', 'JetBrains Mono', Menlo, Consolas, 'Liberation Mono', monospace",Fn=["#ffffff","#61dca3"],Cn=["#18181b","#0f9f6e"],pt=8,Nn=1.4,_n=.2,kn=.1,Ln=48,Un=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,Pn=`#version 300 es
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
        vec2 p = center / uFlowScale;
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
}`,pe=(t,u,x)=>Math.min(x,Math.max(u,t)),Dn=t=>{const u=pe(t,0,1);return u*u*u*(u*(u*6-15)+10)},Ot=(t,u,x)=>{const c=t.createShader(u);return c?(t.shaderSource(c,x),t.compileShader(c),t.getShaderParameter(c,t.COMPILE_STATUS)?c:(t.deleteShader(c),null)):null},In=t=>{const u=Ot(t,t.VERTEX_SHADER,Un),x=Ot(t,t.FRAGMENT_SHADER,Pn),c=t.createProgram();if(!u||!x||!c)return null;if(t.attachShader(c,u),t.attachShader(c,x),t.linkProgram(c),t.deleteShader(u),t.deleteShader(x),!t.getProgramParameter(c,t.LINK_STATUS))return t.deleteProgram(c),null;const g={},T=t.getProgramParameter(c,t.ACTIVE_UNIFORMS);for(let S=0;S<T;S++){const C=t.getActiveUniform(c,S);if(!C)continue;const w=C.name.replace(/\[0\]$/,"");g[w]=t.getUniformLocation(c,w)}return{program:c,uniforms:g}},On=({glitchColors:t,baseColor:u,characters:x=Dt,fontFamily:c=It,fontSize:g=14,spacing:T=.6,density:S=.9,baseOpacity:C=.16,glitchAmount:w=.5,speed:B=1,smooth:_=!0,interactive:P=!0,cursorRadius:Q=140,clickEffect:ce="tear",flow:Ee=.5,edgeFade:Te=0,centerFade:k=0,intro:Z=!0,lightMode:ne=!1,backgroundColor:Pe,dpr:fe,paused:He=!1,className:De="",style:Qe,...oe})=>{const v=A.useRef(null),we=A.useRef(null),be=A.useRef(null),Me={colors:((Array.isArray(t)&&t.length?t:null)||(ne?Cn:Fn)).slice(0,pt),baseColor:u||(ne?"#18181b":"#ffffff"),characters:x||Dt,fontFamily:c||It,fontSize:pe(g,6,96),spacing:pe(T,0,2),density:pe(S,0,1),baseOpacity:pe(C,0,1),glitchAmount:pe(w,0,1),speed:Math.max(0,B),smooth:_,interactive:P,cursorRadius:Math.max(0,Q),clickEffect:ce,flow:pe(Ee,0,1),edgeFade:pe(Te,0,.5),centerFade:pe(k,0,1),intro:Z,backgroundColor:Pe,dpr:fe},L=A.useRef(Me);return L.current=Me,A.useEffect(()=>{const Re=v.current,F=we.current,r=F?.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!Re||!F||!r)return;const G=In(r);if(!G)return;const n=G.uniforms,Be=r.createVertexArray(),Ie=()=>{const a=r.createTexture();return r.bindTexture(r.TEXTURE_2D,a),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),a},xe=Ie(),Ae=Ie(),tt=r.getParameter(r.MAX_TEXTURE_SIZE),le=document.createElement("canvas"),D=le.getContext("2d"),he=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});if(!D)return;const je=new Map,$e=a=>{const s=String(a),o=je.get(s);if(o)return o;let d=[1,1,1];if(he){he.clearRect(0,0,1,1),he.fillStyle="#ffffff",he.fillStyle=s,he.fillRect(0,0,1,1);const[y,f,E]=he.getImageData(0,0,1,1).data;d=[y/255,f/255,E/255]}return je.set(s,d),d},Se=He||(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1),j={width:1,height:1,ratio:1},i={cols:0,rows:0,cellW:0,cellH:0,originX:0,originY:0,atlasColumns:1},h={x:0,y:0,sx:0,sy:0,inside:!1,presence:0,stir:0,fresh:!0},me=[],V=new Float32Array(pt*3),ze=new Set;let H=[0],$="",z="",Oe=1,W=0,I=new Uint8Array(0),Fe=new Float32Array(0),ue=new Float32Array(0),ae=new Float32Array(0),Ce=new Float32Array(0),de=new Float32Array(0),ee=new Float32Array(0),Ne=new Float32Array(0),Xe=new Float32Array(0),Ge=new Float32Array(0),_e=new Int32Array(0),ke=new Int32Array(0),ve=0,qe=L.current.intro&&!Se,nt=0,We=0,ge=-1,Ve=0,Ye=0,Ke=0,te=!0,Le=0,ye=0,m=!0,p=!0;const l=()=>H[Math.random()*H.length|0],b=()=>Math.random()*Oe|0,M=(a,s=1)=>Ne[a]<L.current.density?Math.round(Xe[a]*255*s):0,Y=(a,s)=>{const o=Math.floor((a-i.originX)/i.cellW),d=Math.floor((s-i.originY)/i.cellH);return o<0||d<0||o>=i.cols||d>=i.rows?-1:d*i.cols+o},K=(a,s,o,d,y,f=0)=>{if(_e[a]<0){_e[a]=ve,ke[ve++]=a,Fe[a]=0,ae[a]=o,ue[a]=s,Ce[a]=d,de[a]=0,ee[a]=f,I[a*4+3]=y;return}Fe[a]<.15&&(I[a*4+3]=y),ue[a]=ae[a]>0?Math.max(ue[a],s):s,ae[a]=Math.max(ae[a],o),Ce[a]=Math.max(Ce[a],d),ee[a]=Math.min(ee[a],f)},$t=a=>{const s=ke[a],o=ke[--ve];ke[a]=o,_e[o]=a,_e[s]=-1,Fe[s]=0,I[s*4+2]=0},zt=()=>{const a=L.current,s=a.fontSize*j.ratio,o=`${s}px ${a.fontFamily}`,d=Array.from(a.characters),y=Array.from(new Set(d)).slice(0,256);D.font=o;let f=1;y.forEach(q=>{f=Math.max(f,D.measureText(q).width)});const E=D.measureText("M"),O=Math.max(2,Math.ceil(f+s*a.spacing)),J=Math.max(2,Math.ceil(s*(.95+a.spacing))),R=Math.max(1,Math.min(y.length,Math.floor(tt/O)));le.width=R*O,le.height=Math.ceil(y.length/R)*J,D.font=o,D.textAlign="center",D.textBaseline="alphabetic",D.fillStyle="#ffffff";const U=J/2+(E.actualBoundingBoxAscent-E.actualBoundingBoxDescent)/2;y.forEach((q,Je)=>{D.fillText(q,Je%R*O+O/2,Math.floor(Je/R)*J+U)}),r.bindTexture(r.TEXTURE_2D,xe),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,le);const N=new Map(y.map((q,Je)=>[q,Je])),X=d.map(q=>N.get(q)).filter(q=>q!==void 0),re=X.length!==H.length||X.some((q,Je)=>q!==H[Je]);H=X.length?X:[0];const se=O!==i.cellW||J!==i.cellH;return i.cellW=O,i.cellH=J,i.atlasColumns=R,!ze.has(o)&&document.fonts?.load&&(ze.add(o),document.fonts.load(o,a.characters).then(()=>{p&&($="",Ue())}).catch(()=>{})),{resized:se,charsChanged:re}},Wt=(a,s,o,d)=>{const y=(a+.5)/o-.5,f=(s+.5)/d-.5,E=Math.min(1,Math.hypot(y,f*.8)*1.6);return Nn*(.3*E+.7*Math.random()**1.3)},vt=()=>{const a=Math.ceil(F.width/i.cellW)+1,s=Math.ceil(F.height/i.cellH)+1;if(i.originX=Math.floor((F.width-a*i.cellW)/2),i.originY=Math.floor((F.height-s*i.cellH)/2),a===i.cols&&s===i.rows)return;const o=a*s,d=new Uint8Array(o*4),y=new Float32Array(o),f=new Float32Array(o),E=new Float32Array(o),O=Math.floor((i.cols-a)/2),J=Math.floor((i.rows-s)/2);for(let R=0;R<s;R++)for(let U=0;U<a;U++){const N=R*a+U,X=U+O,re=R+J;if(X>=0&&re>=0&&X<i.cols&&re<i.rows){const se=re*i.cols+X;d[N*4]=I[se*4],d[N*4+1]=I[se*4+1],y[N]=Ne[se],f[N]=Xe[se],E[N]=Ge[se]}else d[N*4]=l(),y[N]=Math.random(),f[N]=.55+.45*Math.random(),E[N]=qe?Wt(U,R,a,s):-1}i.cols=a,i.rows=s,W=o,I=d,Ne=y,Xe=f,Ge=E,Fe=new Float32Array(o),ue=new Float32Array(o),ae=new Float32Array(o),Ce=new Float32Array(o),de=new Float32Array(o),ee=new Float32Array(o),_e=new Int32Array(o).fill(-1),ke=new Int32Array(o),ve=0,me.length=0;for(let R=0;R<o;R++)I[R*4+1]=Ge[R]>=0?0:M(R);ge=L.current.density,r.bindTexture(r.TEXTURE_2D,Ae),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,a,s,0,r.RGBA,r.UNSIGNED_BYTE,I),te=!1},gt=()=>{const a=L.current,s=`${a.fontSize*j.ratio}|${a.fontFamily}|${a.spacing}|${a.characters}`;if(s===$)return;$=s;const{resized:o,charsChanged:d}=zt();if((o||!i.cols)&&vt(),d){for(let y=0;y<W;y++)I[y*4]=l();te=!0}},Vt=()=>{const a=L.current,s=a.colors.join(",");if(s!==z){z=s,Oe=Math.max(1,a.colors.length);for(let o=0;o<pt;o++){const d=$e(a.colors[Math.min(o,Oe-1)]??"#ffffff");V[o*3]=d[0],V[o*3+1]=d[1],V[o*3+2]=d[2]}for(let o=0;o<W;o++)I[o*4+3]>=Oe&&(I[o*4+3]=b());te=!0}},it=a=>{me.length<Ln&&me.push({carry:0,after:0,wiggle:0,branch:0,...a})},Yt=(a,s)=>{const o=Y(a,s);if(o<0)return;const d=Math.floor(o/i.cols),y=i.cols*i.cellW;for(let f=-2;f<=2;f++){const E=d+f;if(E<0||E>=i.rows)continue;const O=1-Math.abs(f)/3;if(f!==0&&Math.random()>.3+.6*O)continue;const J=b(),R=i.originY+(E+.5)*i.cellH,U=(Math.random()-.5)*6*i.cellW*(1-O);[0,Math.PI].forEach(N=>{const X=y*(.12+.5*O*(.4+.6*Math.random()));it({x:a+U,y:R,angle:N,life:X,span:X,speed:(2200+Math.random()*1200)*j.ratio,after:Math.abs(f)*.035+Math.random()*.03,color:J})})}},Kt=(a,s)=>{const o=Math.min(j.width,j.height)*j.ratio,d=5+(Math.random()*3|0),y=Math.random()*Math.PI*2;for(let f=0;f<d;f++){const E=o*(.25+Math.random()*.3);it({x:a,y:s,angle:y+f/d*Math.PI*2+(Math.random()-.5)*.4,life:E,span:E,speed:(700+Math.random()*400)*j.ratio,wiggle:.2,branch:.03,color:b()})}},Jt=(a,s)=>{const o=Y(a,s);o<0||(K(o,1,.08,.8,b()),L.current.clickEffect==="burst"?Kt(a,s):Yt(a,s))},Qt=a=>{for(let s=me.length-1;s>=0;s--){const o=me[s];if(o.after>0){o.after-=a;continue}const d=Math.max(1,Math.abs(Math.cos(o.angle))*i.cellW+Math.abs(Math.sin(o.angle))*i.cellH*.6);for(o.carry+=o.speed*a;o.carry>=d&&o.life>0;){o.carry-=d,o.life-=d,o.angle+=(Math.random()-.5)*o.wiggle,o.x+=Math.cos(o.angle)*d,o.y+=Math.sin(o.angle)*d;const y=Y(o.x,o.y);if(y<0){o.life=0;break}const f=o.life/o.span;if(K(y,.5+.5*f,.03+Math.random()*.05,.5+.5*f,o.color),o.branch&&Math.random()<o.branch){const E=Math.random()<.5?-1:1,O=o.life*(.45+Math.random()*.3);it({x:o.x,y:o.y,angle:o.angle+E*(.5+Math.random()*.5),life:O,span:o.span,speed:o.speed,wiggle:o.wiggle,color:o.color})}}o.life<=0&&me.splice(s,1)}},Zt=a=>{const s=L.current;if(Se||s.speed<=0||!W)return;Ve+=W*_n*s.speed*a;let o=Math.min(W,Ve|0);for(Ve-=o;o-- >0;){const f=Math.random()*W|0;_e[f]<0&&(I[f*4]=l(),te=!0)}const d=Math.max(s.speed,.2);Ye+=W*s.glitchAmount**1.6*kn*s.speed*a;let y=Math.min(W,Ye|0);for(Ye-=y;y-- >0;){const f=Math.random()*W|0,E=b(),O=.45+.55*Math.random(),J=(.04+Math.random()*.26)/d,R=(.45+Math.random()*.6)/d,U=Math.random();if(U<.24){const N=f%i.cols,X=U<.015,re=Math.min(i.cols-N,X?10+(Math.random()*24|0):2+(Math.random()*7|0)),se=(X?.012:.028)/d;for(let q=0;q<re;q++)K(f+q,O,J,R,E,q*se)}else K(f,O,J,R,E)}},en=a=>{const s=L.current;if(h.presence<.02||Se||!W)return;const o=s.cursorRadius*j.ratio;if(o<1)return;const d=Math.max(0,Math.floor((h.sx-o-i.originX)/i.cellW)),y=Math.min(i.cols-1,Math.floor((h.sx+o-i.originX)/i.cellW)),f=Math.max(0,Math.floor((h.sy-o-i.originY)/i.cellH)),E=Math.min(i.rows-1,Math.floor((h.sy+o-i.originY)/i.cellH)),O=h.presence*(3+9*h.stir)*a;for(let U=f;U<=E;U++){const N=(i.originY+(U+.5)*i.cellH-h.sy)/o;for(let X=d;X<=y;X++){const re=(i.originX+(X+.5)*i.cellW-h.sx)/o,se=re*re+N*N;if(se>=1)continue;const q=U*i.cols+X;_e[q]<0&&Math.random()<(1-se)*(1-se)*O&&(I[q*4]=l(),te=!0)}}const J=Math.PI*o*o/(i.cellW*i.cellH);Ke+=J*h.presence*(.15+4*h.stir)*a;let R=Math.min(512,Ke|0);for(Ke-=R;R-- >0;){const U=Math.random()*Math.PI*2,N=Math.sqrt(Math.random()),X=(1-N*N)**2;if(Math.random()>X)continue;const re=Y(h.sx+Math.cos(U)*N*o,h.sy+Math.sin(U)*N*o);re<0||K(re,(.3+.7*Math.random())*(.45+.55*h.stir),.02+Math.random()*.08,.35+Math.random()*.4,b())}},tn=a=>{const s=L.current,o=Math.max(s.speed,.5),d=1-Math.exp(-a/.05);for(let y=0;y<ve;){const f=ke[y];if(ee[f]>0){ee[f]-=a,y++;continue}let E=Fe[f];if(ae[f]>0?(ae[f]-=a,E=s.smooth?E+(ue[f]-E)*d:ue[f]):E=s.smooth?E*Math.exp(-a*4/Math.max(Ce[f],.05)):0,E<.012&&ae[f]<=0){$t(y),te=!0;continue}Fe[f]=E,de[f]-=a,de[f]<=0&&(I[f*4]=l(),de[f]=(.045+.45*(1-E)*(1-E))*(.6+.8*Math.random())/o),I[f*4+2]=Math.round(E*255),te=!0,y++}},nn=a=>{if(!qe)return;const s=L.current;let o=!1;for(let d=0;d<W;d++){const y=Ge[d];if(y<0)continue;const f=nt-y;if(f<0){o=!0;continue}f<a&&Math.random()<(Ne[d]<s.density?.45:.12)&&K(d,.4+.5*Math.random(),.02,.35+Math.random()*.35,b());const E=s.smooth?Dn(f/.35):1;I[d*4+1]=M(d,E),E>=1?Ge[d]=-1:o=!0}te=!0,o||(qe=!1)},ct=a=>{if(Le=0,!m||document.hidden)return;if(!Gt(a,ye)){Le=requestAnimationFrame(ct);return}const s=L.current,o=ye?pe((a-ye)/1e3,.001,.08):1/24;if(ye=a,nt+=o,Se||(We+=o*s.speed),gt(),Vt(),s.density!==ge){ge=s.density;for(let R=0;R<W;R++)Ge[R]<0&&(I[R*4+1]=M(R));te=!0}const d=s.interactive&&h.inside&&!Se?1:0;h.presence+=(d-h.presence)*(1-Math.exp(-o/.25)),Math.abs(d-h.presence)<.002&&(h.presence=d);const y=h.sx,f=h.sy,E=1-Math.exp(-o/.07);h.sx+=(h.x-h.sx)*E,h.sy+=(h.y-h.sy)*E;const O=Math.hypot(h.sx-y,h.sy-f)/j.ratio/o;if(h.stir+=(pe(O/1400,0,1)-h.stir)*(1-Math.exp(-o/.12)),h.stir<.001&&(h.stir=0),nn(o),Zt(o),en(o),Qt(o),tn(o),r.viewport(0,0,F.width,F.height),r.disable(r.BLEND),r.useProgram(G.program),r.bindVertexArray(Be),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,Ae),te&&(r.texSubImage2D(r.TEXTURE_2D,0,0,0,i.cols,i.rows,r.RGBA,r.UNSIGNED_BYTE,I),te=!1),r.uniform1i(n.uState,1),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,xe),r.uniform1i(n.uAtlas,0),r.uniform2i(n.uCell,i.cellW,i.cellH),r.uniform2i(n.uGrid,i.cols,i.rows),r.uniform1i(n.uAtlasColumns,i.atlasColumns),r.uniform2f(n.uResolution,F.width,F.height),r.uniform2f(n.uOrigin,i.originX,i.originY),r.uniform3fv(n.uBase,$e(s.baseColor)),r.uniform1f(n.uBaseOpacity,s.baseOpacity),r.uniform3fv(n.uColors,V),r.uniform1f(n.uEdge,s.edgeFade*Math.min(F.width,F.height)),r.uniform1f(n.uCenter,s.centerFade),r.uniform2f(n.uPointer,h.sx,h.sy),r.uniform1f(n.uRadius,Math.max(1,s.cursorRadius*j.ratio)),r.uniform1f(n.uPresence,h.presence),r.uniform1f(n.uReveal,Math.min(1,s.baseOpacity*3.5)),r.uniform1f(n.uTime,We),r.uniform1f(n.uFlow,s.flow),r.uniform1f(n.uFlowScale,Math.max(F.width,F.height)*.32),s.backgroundColor){const[R,U,N]=$e(s.backgroundColor);r.uniform4f(n.uBackground,R,U,N,1)}else r.uniform4f(n.uBackground,0,0,0,0);r.drawArrays(r.TRIANGLES,0,3),!Se&&s.speed>0||ve>0||me.length>0||qe||h.presence!==0&&h.presence!==1||h.stir>0?Le=requestAnimationFrame(ct):ye=0};function Ue(){!Le&&m&&!document.hidden&&(Le=requestAnimationFrame(ct))}const yt=()=>{const a=L.current;j.width=Math.max(1,Re.clientWidth),j.height=Math.max(1,Re.clientHeight),j.ratio=Xt(j.width,j.height,a.dpr||window.devicePixelRatio||1),F.width=Math.max(1,Math.round(j.width*j.ratio)),F.height=Math.max(1,Math.round(j.height*j.ratio)),gt(),i.cols&&vt(),Ue()},Et=a=>{const s=Re.getBoundingClientRect(),o=a.clientX-s.left,d=a.clientY-s.top;h.inside=o>=0&&d>=0&&o<=s.width&&d<=s.height,h.x=o*j.ratio,h.y=d*j.ratio,(h.fresh||h.presence<.02)&&(h.sx=h.x,h.sy=h.y,h.fresh=!1)},Tt=a=>{Et(a),Ue()},wt=a=>{Et(a);const s=L.current;!h.inside||s.clickEffect==="none"||Se||!W||(Jt(h.x,h.y),Ue())},ot=a=>{a.pointerType!=="mouse"&&(h.inside=!1)},bt=()=>{h.inside=!1,Ue()},Mt=()=>{ye=0,Ue()},Rt=()=>{$="",Ue()},At=new ResizeObserver(yt);At.observe(Re);const jt=new IntersectionObserver(a=>{m=a.some(s=>s.isIntersecting),m&&(ye=0,Ue())});return jt.observe(Re),window.addEventListener("pointermove",Tt,{passive:!0}),window.addEventListener("pointerdown",wt,{passive:!0}),window.addEventListener("pointerup",ot,{passive:!0}),window.addEventListener("pointercancel",ot,{passive:!0}),document.documentElement.addEventListener("pointerleave",bt),document.addEventListener("visibilitychange",Mt),document.fonts?.addEventListener?.("loadingdone",Rt),yt(),be.current=Ue,()=>{p=!1,cancelAnimationFrame(Le),be.current=null,At.disconnect(),jt.disconnect(),window.removeEventListener("pointermove",Tt),window.removeEventListener("pointerdown",wt),window.removeEventListener("pointerup",ot),window.removeEventListener("pointercancel",ot),document.documentElement.removeEventListener("pointerleave",bt),document.removeEventListener("visibilitychange",Mt),document.fonts?.removeEventListener?.("loadingdone",Rt),r.deleteTexture(xe),r.deleteTexture(Ae),r.deleteVertexArray(Be),r.deleteProgram(G.program),queueMicrotask(()=>{F.isConnected||r.getExtension("WEBGL_lose_context")?.loseContext()})}},[]),A.useEffect(()=>{be.current?.()}),e.jsx("div",{ref:v,className:`letter-glitch${De?` ${De}`:""}`,style:Qe,...oe,children:e.jsx("canvas",{ref:we,className:"letter-glitch-canvas","aria-hidden":"true"})})},Xn=["#162b0f","#65ff00"],Gn=A.memo(function({paused:u}){const x=A.useRef(null),{mounted:c,offset:g,height:T}=on(x);return e.jsx("div",{ref:x,className:"scrolling-background","aria-hidden":"true",children:c&&e.jsx("div",{className:"glitch-background-tile",style:{top:g,height:T},children:e.jsx(On,{glitchColors:Xn,glitchAmount:1,speed:1,flow:.5,clickEffect:"tear",baseColor:"#3bac00",spacing:.7,baseOpacity:.37,centerFade:.57,fontFamily:"JetBrains, monospace",dpr:1,paused:u,intro:!1},u?"still":"moving")})})}),Bn=[["#projects","项目"],["#about","关于我"],["#contact","联系我"]];function xt({number:t,children:u}){return e.jsx("div",{className:"section-title-block",children:e.jsxs("div",{className:"section-heading",children:[e.jsx("span",{className:"section-number",children:t}),e.jsx("h2",{children:u})]})})}function qn({project:t,close:u}){const x=A.useRef(null);return A.useEffect(()=>{if(!t)return;const c=x.current,g=document.activeElement;c.showModal();const T=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=T,c.close(),g?.focus()}},[t]),e.jsx("dialog",{ref:x,className:"project-dialog","aria-labelledby":"dialog-title",onCancel:u,onClick:c=>{c.target===c.currentTarget&&u()},children:t&&e.jsxs("div",{className:"dialog-content",children:[e.jsxs("button",{className:"dialog-close",onClick:u,"aria-label":"关闭项目预览",children:["关闭 ",e.jsx("span",{children:"×"})]}),e.jsxs("p",{className:"eyebrow",children:[t.date," / ",t.context]}),e.jsxs("h2",{id:"dialog-title",children:[t.title,t.english&&e.jsx("span",{children:t.english})]}),e.jsx("img",{src:t.image,alt:t.title+"作品画面"}),e.jsx("p",{children:t.detail}),t.link&&e.jsxs("a",{className:"text-link",href:t.link,target:"_blank",rel:"noreferrer",children:["在 TapTap 查看游戏 ",e.jsx("span",{"aria-hidden":"true",children:"↗"})]})]})})}function Wn(){const t=A.useRef(null),u=an(),[x,c]=A.useState(()=>(!location.hash||location.hash==="#home")&&!matchMedia("(prefers-reduced-motion: reduce)").matches),[g,T]=A.useState("home"),[S,C]=A.useState(()=>window.scrollY>24),[w,B]=A.useState(null),[_,P]=A.useState(""),[Q,ce]=A.useState(!1),[Ee,Te]=A.useState("#a8ff78"),[k,Z]=A.useState("#0b110e"),[ne,Pe]=rn(),fe=A.useRef(null),He=A.useCallback(()=>{window.scrollTo({top:0,behavior:"instant"}),c(!1)},[]);A.useEffect(()=>{let v=0;const we=()=>{v=0,C(window.scrollY>24);const Me=["home","projects","about","contact"].filter(L=>document.getElementById(L).getBoundingClientRect().top<innerHeight*.35).at(-1);Me&&T(Me)},be=()=>{v||(v=requestAnimationFrame(we))};return window.addEventListener("scroll",be,{passive:!0}),we(),()=>{window.removeEventListener("scroll",be),cancelAnimationFrame(v),clearTimeout(fe.current)}},[]);function De(v){v.id==="infodemic"?location.assign("/?project=infodemic"):B(v)}async function Qe(v){try{await navigator.clipboard.writeText(v),P(`已复制 ${v}`)}catch{P(`请长按或选中复制：${v}`)}clearTimeout(fe.current),fe.current=setTimeout(()=>P(""),3200)}const oe=u||!ne;return sn(oe,!!w||x),cn(t,x,oe,He),ln(t,oe),e.jsxs("div",{ref:t,className:`app ${x?"is-booting":"is-ready"} ${oe?"motion-off":""}`,style:{"--accent":Ee,"--bg":k},children:[e.jsx("a",{inert:x||void 0,className:"skip-link",href:"#projects",children:"跳转到作品"}),x&&e.jsxs("div",{className:"opening",role:"dialog","aria-modal":"true","aria-label":"作品集开场",children:[e.jsx("div",{className:"opening-panel opening-panel-top"}),e.jsx("div",{className:"opening-panel opening-panel-bottom"}),e.jsx("div",{className:"opening-word-mask",children:e.jsx("div",{className:"opening-word","aria-hidden":"true",children:"freEak".split("").map((v,we)=>e.jsx("span",{children:v},we))})}),e.jsx("div",{className:"opening-rail"}),e.jsxs("div",{className:"opening-meta",children:[e.jsx("span",{children:"GAME / UI / ART"}),e.jsxs("span",{children:[e.jsx("b",{className:"opening-count",children:"0"})," / 100"]}),e.jsx("span",{children:"PORTFOLIO · 2026"})]}),e.jsx("button",{className:"opening-skip",onClick:He,autoFocus:!0,children:"跳过开场 ↗"})]}),e.jsx("header",{inert:x||void 0,className:`site-header${S?" is-scrolled":""}`,children:e.jsx(un,{homeHref:"#home",links:Bn,activeHref:`#${g}`})}),e.jsxs("main",{inert:x||void 0,children:[e.jsxs("section",{id:"home",className:"hero","aria-labelledby":"hero-name",children:[e.jsx("div",{className:"hero-surface","aria-hidden":"true",children:e.jsx("img",{src:"/assets/imgFrame2.svg",alt:""})}),e.jsx("div",{className:"hero-ascii","aria-hidden":"true",children:e.jsx(Sn,{colors:["#162b0f","#3bac00","#2d5b0d"],shape:"horizon",characters:" =+xX0S8#@",cellSize:18,density:.68,glow:1,flicker:.28,softness:.38,speed:.55,gradientOpacity:.82,scrambleRadius:.08,fontFamily:"JetBrains, monospace",dpr:1,paused:oe},oe?"still":"animated")}),e.jsx("div",{className:"hero-corners","aria-hidden":"true",children:e.jsx("img",{src:"/assets/imgFrame.svg",alt:""})}),e.jsxs("div",{className:"hero-inner wrap",children:[e.jsxs("div",{className:"hero-title",children:[e.jsx("p",{children:"PORTFOLIO"}),e.jsxs("h1",{id:"hero-name",children:[e.jsx("span",{className:"hero-line-mask",children:e.jsx("span",{className:"hero-name-motion hero-name-cn",children:"刘一飞"})}),e.jsx("span",{className:"hero-line-mask",children:e.jsx("strong",{className:"hero-name-motion hero-name-en",children:"freEak"})})]})]}),e.jsxs("div",{className:"hero-intro",children:[e.jsx("p",{className:"hero-role",children:"游戏UI&UX设计师"}),e.jsxs("div",{children:[e.jsx("p",{children:"12个月的游戏项目设计制作经验，熟悉并参与游戏制作全流程。"}),e.jsx("p",{children:"擅长游戏 UX&UI 设计、引擎搭建。"})]})]})]}),e.jsx("a",{className:"scroll-cue",href:"#projects","aria-label":"向下浏览作品",children:e.jsx("span",{})})]}),e.jsxs("div",{className:"post-cover",children:[e.jsx(Gn,{paused:oe}),e.jsxs("section",{id:"projects",className:"projects wrap","aria-labelledby":"projects-heading",children:[e.jsx(xt,{number:"01",children:e.jsx("span",{id:"projects-heading",children:"游戏项目"})}),e.jsx("div",{className:"project-list",children:rt.map(v=>e.jsxs("article",{className:"project",id:"project-"+v.id,children:[e.jsxs("header",{className:"project-heading",children:[e.jsxs("h3",{children:[v.title,v.english&&e.jsx("span",{children:v.english})]}),e.jsxs("p",{className:"project-meta",children:[v.date," / ",v.context]})]}),e.jsxs("div",{className:"project-layout",children:[e.jsxs("button",{className:"project-art","aria-label":`查看${v.title}作品预览`,onClick:()=>De(v),children:[e.jsx("div",{className:"project-image-plane",children:e.jsx("img",{src:v.image,alt:v.title+"游戏画面",width:v.width,height:v.height,loading:"lazy"})}),e.jsx("span",{className:"art-corner","aria-hidden":"true",children:"↗"})]}),e.jsxs("div",{className:"project-description",children:[e.jsx("p",{children:v.description}),e.jsxs("button",{className:"project-detail-button",onClick:()=>De(v),children:["查看项目详情 ",e.jsx("span",{"aria-hidden":"true",children:"↗"})]})]})]})]},v.id))})]}),e.jsxs("section",{id:"about",className:"about wrap","aria-labelledby":"about-heading",children:[e.jsx(xt,{number:"02",children:e.jsx("span",{id:"about-heading",children:"关于我"})}),e.jsxs("div",{className:"about-copy",children:[e.jsxs("p",{children:[e.jsx("span",{className:"copy-line-mask",children:e.jsx("span",{className:"copy-line",children:"电子游戏于我而言，寄托着我对“第九艺术”的期许"})}),e.jsx("span",{className:"copy-line-mask",children:e.jsx("span",{className:"copy-line",children:"同其他艺术形式不同，电子游戏需要玩家参与体验后，才会变得完整"})})]}),e.jsxs("p",{children:[e.jsx("span",{className:"copy-line-mask",children:e.jsx("span",{className:"copy-line",children:"通过一次次地经历、思考、抉择..."})}),e.jsx("span",{className:"copy-line-mask",children:e.jsx("span",{className:"copy-line",children:"最终每位玩家都能够构建出独属于自己的体验"})})]})]}),e.jsx(xn,{reduced:oe,onProject:De})]}),e.jsx("section",{id:"contact",className:"contact","aria-labelledby":"contact-heading",children:e.jsxs("div",{className:"wrap contact-inner",children:[e.jsxs("div",{className:"contact-main",children:[e.jsx(xt,{number:"03",children:e.jsx("span",{id:"contact-heading",children:"联系我"})}),e.jsx("div",{className:"contact-grid",children:dn.map(v=>e.jsxs("div",{className:"contact-item",children:[e.jsx("span",{className:"contact-label",children:v.label}),v.href?e.jsxs("a",{className:"contact-value",href:v.href,children:[v.value,e.jsx("span",{"aria-hidden":"true",children:"↗"})]}):e.jsxs("button",{className:"contact-value",onClick:()=>Qe(v.value),"aria-label":`复制${v.label} ${v.value}`,children:[v.value,e.jsx("span",{className:"copy-label",children:"复制"})]})]},v.label))})]}),e.jsxs("footer",{className:"site-footer",children:[e.jsx("a",{href:"#home","aria-label":"回到首页",children:"freEak"}),e.jsx("a",{href:"#home",className:"back-top",children:"返回顶部 ↑"}),e.jsx("span",{children:"2026"})]})]})})]})]}),e.jsxs("div",{inert:x||void 0,className:"display-controls",children:[e.jsxs("button",{className:"settings-toggle",onClick:()=>ce(!Q),"aria-expanded":Q,"aria-controls":"display-panel",children:["显示设置 ",e.jsx("span",{"aria-hidden":"true",children:Q?"−":"+"})]}),Q&&e.jsxs("div",{id:"display-panel",className:"settings-panel",children:[e.jsxs("label",{children:["强调色",e.jsx("input",{type:"color",value:Ee,onChange:v=>Te(v.target.value)})]}),e.jsxs("label",{children:["背景色",e.jsx("input",{type:"color",value:k,onChange:v=>Z(v.target.value)})]}),e.jsxs("label",{children:["页面动效",e.jsx("input",{type:"checkbox",checked:ne,onChange:v=>Pe(v.target.checked)})]}),e.jsx("button",{onClick:()=>{ce(!1),c(!0),window.scrollTo({top:0,behavior:"instant"})},children:"重播开场"}),e.jsx("button",{onClick:()=>{Te("#a8ff78"),Z("#0b110e"),Pe(!0)},children:"恢复默认"})]})]}),e.jsx("div",{className:`toast ${_?"visible":""}`,role:"status",children:_}),e.jsx(qn,{project:w,close:()=>B(null)})]})}export{Wn as default};
