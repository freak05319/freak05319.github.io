import {R as React} from './vendor-react-wnQbL4Mc.js'
import {a as useToc,b as useDetailMotion,C as Shell,R as ReadingBlock,S as Header,c as Table,M as Figure,F as Flow,E as Ending,I as Viewer} from './useDetailMotion-3E477bsM.js'
import {u as useReducedMotion,a as useMotionSetting,b as useSmoothScroll} from './usePortfolioMotion-BTiyNIG4.js'

const h=React.createElement
const frag=(...children)=>h(React.Fragment,null,...children)
const p=text=>h('p',null,text)
const title=(text,id)=>h('h3',{id},text)
const table=rows=>h(Table,{rows})
const flow=steps=>h(Flow,{steps})
const copy={
  "overview": "《封神开天》是一款面向喜欢武将养成、策略配队和多人协作的玩家的策略手游。游戏以《封神演义》为背景，通过经典封神人物与章节剧情吸引玩家，是以即时战场指挥、赛季制联盟攻防为主要定位的沙盘 SLG 手游。我在本次实习项目中负责将美术提供的 PSD 与效果图在 Unity 引擎内高保真还原落地。实习期间我参与调整过的界面总数约 40 张，以下选取其中体量较大、最具代表性的 4 个模块进行重点展示。",
  "assets": "负责主线任务、编队、武将详情、天赋等核心模块在内的 40 多个 Unity 界面拼接。根据美术提供的 PSD 和效果图整理切图、替换素材，并调整控件尺寸、文字与排版。",
  "prefab": "维护已有 Prefab，配合客户端程序确认控件引用与功能接入，完成实装后的联调。",
  "locale": "根据界面结构和内容变化调整排布，检查并优化不同分辨率和多语言本地化后的显示效果。",
  "qa": "在游戏运行状态下核对视觉还原和界面表现，排查并修复布局与显示问题。",
  "formation": "编队界面是玩家战前配置核心阵容的高频系统，涵盖了顶部状态栏、中心布阵区域与底部武将列表。项目组预期新版编队界面不仅要契合全新的国风写实美术基调，还要在保留原有战前布阵逻辑的同时，通过新增的“拖动上阵”交互提升玩家配置阵容的操作效率与直观度；并且能够稳定适配市面上主流的不同比例移动设备，避免在真机上出现按钮无法点击或列表显示不全的线上问题。",
  "formationGoal": "在不破坏原有战前布阵业务逻辑的前提下，完成新版视觉的高保真还原；完成配合拖动上阵所需的底部武将列表与界面结构搭建，并确保复杂的多区域结构在不同比例的移动设备上均不出现裁切或错位。",
  "mistake": "拿到新版效果图后，我先对照旧版 Prefab 梳理改动范围。起初在替换顶部状态栏时，我直接新增了一个新版 Prefab 却未清理旧引用，导致运行时屏幕顶部同时重叠出现两个状态栏；同时，由于新版中心布阵区域的视觉面积比旧版大，我只替换了布阵区域美术素材却没同步放宽容器的显示范围，导致中心交互按钮被意外裁切。",
  "fix": "发现问题后，我确立了优先在原结构上修改的判断标准，在原有 Prefab 内直接替换美术资源，保留原有的程序脚本引用；同时重新校准了中心区域节点的显示范围，解决了双重状态栏和按钮裁切问题。",
  "drag": "在后续迭代新增“拖动上阵”交互时，我先对照策划案确认了滑动与拖拽的交互边界，决定采用 Scroll View 搭配 Layout Group、Slider 和 Dropdown 来承载动态武将列表与筛选逻辑。搭建时，我按功能和位置将界面拆分为顶部、中心与底部三个独立区块，依据各区块的视觉定位特性设置差异化锚点，例如让左上角返回与标题锁定屏幕边距、顶部状态栏自适应屏幕宽度等。",
  "accept": "顺利交付了经历多轮迭代的编队主界面与拖动上阵相关 UI 界面。通过在 Unity 的 Game 视图中切换主流分辨率与屏幕比例进行实测走查，验证了中心布阵区与底部滑动列表在各种比例下均无越界遮挡或边缘内容被裁切的情况，保障了版本稳定上线。",
  "hero": "武将详情及其衍生弹窗（如天赋树、属性总览面板等）是整个游戏信息密度最高、层级最复杂的养成核心系统。在长达四个月的周期内，该模块主要围绕整体美术风格替换进行视觉翻新、排版重构与弹窗扩充。项目组预期该系统能够清晰承载武将养成数值与多层级子界面，在美术风格全面升级的同时保持高信息密度下的视觉呼吸感与阅读秩序。",
  "heroGoal": "在风格替换中保证高信息密度下的排版秩序与信息传达优先级，实现文本与容器的自适应延展。",
  "layout": "面对武将属性长短不一、弹窗内容动态增减的排版难点，我在搭建时判断不能依赖固定尺寸拼图，而是组合了 Content Size Fitter、Layout Group 与 Scroll View 组件，让文本框与列表背景能够随后端下发的运行时动态填充的内容自动撑开或收缩，减少后续反复调版的工作量。",
  "debug": "在调整天赋树界面时，我遇到了一个棘手问题：明明在编辑器里通过 RectTransform 对齐了所有节点位置并保存，但在 Game 中运行检查界面时，画面里的内容却会发生错位。经过反复调试排查问题，我发现预制体内的部分位置不是使用 UGUI 组件控制，而是由之前负责的客户端同学使用了其他脚本组件的参数控制位置、大小等。",
  "sync": "我通过反复运行 Game 视图实时观察脚本参数对坐标的影响，来校准面板参数与初始锚点。在需要改动结构的地方，提前与客户端程序确认好脚本引用与参数接入方式后再动手，确保编辑态与运行态完全一致。",
  "heroDone": "完成了武将详情主界面及全套衍生弹窗的多次视觉与功能迭代，消除了运行时布局错位问题。通过该模块的高强度实战，熟练掌握了 UGUI 核心组件的组合逻辑。",
  "talents": "天赋界面是武将养成体系中用于展示技能与流派的核心模块。在我实习期间，该界面经历了一次从交互形式到视觉结构的完整重构。项目组预期重构后的天赋界面能够通过横向滑动来展示技能节点的连线与层级关系，还要支持红、绿、蓝等不同流派的视觉传达。同时，所有拆分出的图标与标题切图需要具备严格的尺寸与命名规范，以便配置策划直接调用路径完成配表，避免页面切换时出现视觉跳动或资源调用错误。",
  "talentGoal": "独立负责新版天赋界面的 Unity 端重构搭建及多色资产规范化切图，制定统一的切图尺寸、中心点对齐及命名输出规范，消除不同颜色状态切换时的视觉偏移，保障美术资源与策划配置的高效衔接。",
  "scroll": "针对界面重构后的新布局与交互要求，我采用 Scroll View 搭配 Horizontal Layout Group 组件重新搭建了内部天赋树结构，让整条技能脉络能够顺畅地横向滑动浏览。",
  "mask": "在处理不同颜色分支的图标与顶部标题切图时，我注意到美术提供的 PSD 源文件内部分图层使用了不同的遮罩效果。如果直接按常规方式导出，虽然切图画布尺寸一致，但内部图形的实际中心点却存在偏差，导致玩家在游戏内切换不同的天赋树时，标题和图标会出现明显的视觉错位和跳动。",
  "align": "发现这一隐患后，我在 PSD 中将同类型、不同颜色的图标与标题统一新建为智能对象，逐一叠放比对并手动微调内部图形位置，确保所有同类型资产的物理中心点完全重合后再批量导出。同时，我对所有切图进行了规范化命名，将资源路径与图片内容一一梳理对应后交付给配置策划，方便其直接进行配表关联。",
  "talentDone": "顺利完成了天赋界面的整体重构与全套多色状态资产交付。规范化的命名与路径清单也提升了配置策划的配表效率，保障了功能的顺利落地。",
  "review": "在这段实习经历中，我最大的收获是更清晰地认识到 UI 蓝图工程师的责任范围。刚入职时，我认为在 Unity 内把素材重新复刻一遍，就可以顺利完成界面还原；但在经历过各类 Bug 修复后，我认识到界面拼装不仅要精准还原视觉效果，也要调整 Prefab 的层级结构、脚本引用关系，以及不同屏幕比例和动态数据下的显示规范。",
  "collab": "在和策划、程序高频配合的过程中，我也逐渐摸索出了一套少走弯路的工作习惯，比如拿到新需求时，先对照旧 Prefab 梳理改动范围，能直接在原组件上替换调整的就尽量复用；遇到交互细节不明确的地方马上找策划核对，涉及结构变动或脚本挂接就提前和程序确认引用方式；拼装完成后也一定会在 Game 视图里把主流屏幕比例切换检查一遍，确保适配正确。这些实打实的工程经验让我具备了一定承接复杂商业界面落地的能力。",
  "questIntro": "2026.1 · 作为我入职公司接触的第一个界面工作，它着实教了我许多...",
  "questTools": "主要使用的组件：RectTransform、Horizontal Layout Group、Scroll View",
  "questIssue": "由于是第一次接触 Unity 引擎以及真正的引擎内游戏制作工作流程，我简单的把它当做了：在 Unity 内把素材重新复刻一遍。 于是我无视了已有的任务组件，而是另外新建物体，拼出了一套任务组件，导致游戏内实际运行时，由于原有 UI 组件被隐藏，而我新拼接的 UI 没有绑定功能代码，所以界面上只显示了我替换了 Image 素材的背景",
  "questFix": "随后经过客户端程序同学和另一位 UI 同学的指导，我了解了如果要进行 UI 的替换，最好是在原有组件上进行换图、调整排版，而非新建一个没有绑定任何代码的物体。"
}
const toc=[
  ['overview','实习概况','概况','#e2be78'],
  ['quest','主线任务','任务','#e2be78'],
  ['formation','编队界面','编队','#e2be78'],
  ['hero-panel','武将详情','武将','#89b7e2'],
  ['talents','天赋界面','天赋','#c4d498'],
  ['workflow','实习复盘','复盘','#e2be78']
].map(([id,label,nav,color],i)=>({id,label,nav,color,num:'0'+(i+1)}))
const ids=toc.map(item=>item.id)
const navLinks=toc.map(item=>['#'+item.id,item.nav])
const home='/#project-internship'

function Cover({id,children}){
  const meta=(label,a,b)=>h('div',null,h('dt',null,label),h('dd',null,a,h('br'),b))
  return h('div',{className:'work-cover project-layout','data-cover':id},
    h('div',{className:'work-copy cs-hero-copy'},
      h('header',{className:'project-heading'},h('h1',null,'封神开天',h('span',{lang:'en'},'GAME UI INTERNSHIP'))),
      h('div',{className:'project-description'},h('dl',{className:'work-meta'},
        meta('项目背景','2026.01 – 2026.06','上海光粒网络科技有限公司'),
        meta('个人职责','SLG 游戏 UI 蓝图实习生','Unity UGUI 预制体搭建')))),
    h('div',{className:'cs-hero-visual'},children))
}

export default function InternshipDetail(){
  const scope=React.useRef(null)
  const reduced=useReducedMotion()
  const [motion]=useMotionSetting()
  const [preview,setPreview]=React.useState(null)
  const noMotion=reduced||!motion
  const activeSection=useToc(ids)
  useSmoothScroll(noMotion,!!preview,0)
  useDetailMotion(scope,noMotion,true)
  React.useEffect(()=>{
    document.title='封神开天 · SLG 游戏 UI 蓝图实习 · 刘一飞'
    const id=location.hash.slice(1)
    const frame=requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({behavior:'instant'}))
    return ()=>cancelAnimationFrame(frame)
  },[])
  const figure=(src,caption,width,height,eager=false)=>h(Figure,{src:'/internship/'+src+'.png',alt:caption,caption,width,height,eager,onPreview:setPreview})
  const chapter=(i,summary,...detail)=>{
    const {id,num,label,color}=toc[i]
    return h('section',{id,className:'cs-section',style:{'--cs-ch-accent':color}},
      h(Header,{num,title:({overview:'实习项目概况与职责定位',workflow:'实习总结与复盘'})[id]||label}),h(ReadingBlock,{summary},...detail),
      id==='workflow' && h(Ending,{title:'继续浏览',secondaryAction:{label:'下一篇：01 数流 →',href:'/?project=infodemic'},primaryAction:{label:'返回作品集首页',href:home}}))
  }
  const pair=(left,right,cls='')=>h('div',{className:'cs-grid-2 fs-pair '+cls},left,right)
  const quest=pair(figure('quest-target','主线任务 · 团队设计稿',1000,563),figure('quest-final','主线任务 · 引擎还原',1164,661))
  const formation=pair(figure('formation-bug','初次替换 · 顶栏重复，阵位按钮被裁切',791,409),figure('formation-fix','调整后 · 保留原状态栏，放宽布阵范围',943,629),'fs-bug')
  const heroPair=pair(figure('hero-design','武将详情 · 团队设计稿',1000,450),figure('hero-game','武将详情 · 引擎还原',1138,648),'fs-heroes')
  const branches=pair(figure('talent-green','绿色流派',928,524),figure('talent-blue','蓝色流派',930,528))
  const arrow=h('span',{className:'cs-compare-arrow','aria-hidden':true},'→')
  const heroStages=h('div',{className:'cs-compare-3'},
    figure('hero-first','早期版本',268,149),arrow,figure('hero-before','信息区调整前',912,513),arrow,
    figure('hero-after','编辑器搭建 · 数值为占位',855,480))
  const css=h('style',null,`
    .fs-pair .cs-media-frame {aspect-ratio:16/9;display:grid;place-items:center;background:#090d12}
    .fs-pair .cs-media-frame img {width:100%;height:100%;object-fit:contain;min-height:0}
    .fs-pair.fs-heroes .cs-media-frame img {object-fit:contain}
    .fs-pair.fs-bug .cs-media-frame img {object-fit:cover;object-position:center bottom}
    .fs-pair.fs-devices {grid-template-columns:859fr 1517fr}
    .fs-devices .cs-media-frame {aspect-ratio:auto}
    .fs-devices .cs-media-frame img {height:auto}
    @media(max-width:760px){.cs-grid-2.fs-pair {grid-template-columns:1fr}}
  `)
  const role='SLG 游戏 UI 蓝图实习生（2026.01 – 2026.06）'
  const zones=flow([
    ['01','顶部状态栏','返回按钮与标题锁定左上角边距，状态栏随屏幕宽度拉伸。'],
    ['02','中心布阵区','按新版布阵区的尺寸放宽容器范围，检查交互按钮是否完整显示。'],
    ['03','底部武将列表','核对列表滑动与拖动上阵的操作边界，检查末端武将是否被裁切。']
  ])
  return h(Shell,{scopeRef:scope,projectId:'internship',className:noMotion?'motion-off':'',navLinks,navLabel:'封神开天实习案例导航',homeHref:home,
    ambient:h('div',{className:'cs-ambient cs-ambient-internship','aria-hidden':true}),
    overlay:preview&&h(Viewer,{image:preview,onClose:()=>setPreview(null)}),
    tocItems:toc,activeSection,hero:h(Cover,{id:'internship'},figure('menu-unity','Unity 运行画面',1920,1030,true))},
    css,chapter(0,frag(p(role),p('《封神开天》是一款以《封神演义》为背景的沙盘 SLG 手游。实习期间，我按团队提供的 PSD 和效果图，在 Unity 中参与搭建和调整了约 40 张界面，负责预制体维护、客户端联调和多分辨率验收。')),
      p(role),title('项目概述'),p(copy.overview.split('我在本次')[0]),p('我在本次'+copy.overview.split('我在本次')[1]),title('个人职责'),table([
        ['界面搭建与 UI 资产整理',copy.assets],['Prefab 维护与客户端联调',copy.prefab],
        ['本地化与多端适配',copy.locale],['运行验证与问题修复',copy.qa]
      ])),
    chapter(1,frag(p('第一次搭建主线任务时，我新建的组件没有绑定功能代码，运行后只显示了背景。后来我在原组件上换图并调整排版，保留了已有的功能绑定。'),quest),
      p(copy.questIntro),p(copy.questTools),
      ...copy.questIssue.split('\u2028').map(p),
      pair(figure('quest-first','早期任务面板',266,150),figure('quest-empty','首次运行 · 任务列表未显示',266,149)),
      p(copy.questFix),quest),
    chapter(2,frag(p('新版编队增加了“拖动上阵”。第一次换图后，顶部出现了两个状态栏，中心的布阵按钮也被裁掉了一部分。我改回在原 Prefab 上替换资源，保留脚本引用，再按三个区域分别调整锚点和显示范围。'),formation),
      title('需求预期','formation-requirements'),p(copy.formation),figure('formation-start','编队界面 · 初期布局',1600,900),title('设计目标','formation-goal'),p(copy.formationGoal),
      title('设计与迭代','formation-process'),formation,table([['初期修改与踩坑复盘',copy.mistake],['修改与迭代',copy.fix],
      ['新功能落地与多端适配判断',copy.drag]]),figure('formation-drag','拖动上阵 · 布阵区与底部武将列表',1140,642),zones,
      title('验收与交付'),p(copy.accept),
      pair(figure('formation-tablet','较窄屏幕 · 4∶3',859,646),figure('formation-wide','宽屏 · 约 19∶9',1242,580),'fs-devices')),
    chapter(3,frag(p('武将详情改版时，我负责右侧信息区的搭建。属性和弹窗内容会随数据变化，我用布局组件让容器跟随内容伸缩。天赋树在运行时仍有错位，排查后发现部分节点的位置由脚本控制，我在 Game 视图中重新校准了参数与锚点。'),heroPair),
      title('需求预期','hero-requirements'),p(copy.hero),title('设计目标','hero-goal'),p(copy.heroGoal),
      title('设计与迭代','hero-process'),p('这次改版我负责右侧的武将信息区。'),heroStages,heroPair,
      table([['动态自适应布局',copy.layout]]),
      pair(figure('hero-attributes','详细属性弹窗',1147,647),figure('talent-white','武将详情 · 天赋树',1076,607)),
      title('天赋树运行时错位','debug-ui'),table([['开发过程',copy.debug],['调试与协同优化',copy.sync]]),
      title('交付与收获','hero-delivery'),p(copy.heroDone)),
    chapter(4,frag(p('我用 Scroll View 和 Horizontal Layout Group 重新搭建了横向滚动的天赋树。切换流派时，尺寸相同的标题和图标仍然会跳动，原因是 PSD 中不同的遮罩改变了图形在画布中的位置。'),branches),
      title('需求预期','talents-requirements'),p(copy.talents),
      pair(figure('talent-early','早期布局 · 节点与技能说明',993,553),figure('talent-branch','天赋树 · 节点分支与连线',1600,900)),title('设计目标'),p(copy.talentGoal),title('设计与迭代','talents-process'),table([['搭建横向滚动结构',copy.scroll]]),figure('talent-target','横向天赋树 · 蓝色流派设计稿',2000,900),
      table([['开发过程',copy.mask]]),branches,table([['迭代与调整',copy.align]]),title('交付与收获','talents-delivery'),p(copy.talentDone)),
    chapter(5,p('刚入职时，我以为在 Unity 里把效果图还原出来就算完成了。后来我习惯先查原 Prefab 的引用，和策划确认交互边界，再和程序核对脚本控制的部分，最后在 Game 视图里切换屏幕比例逐项验收。'),
      table([['对 UI 蓝图岗位的理解',copy.review],['与策划、程序的配合',copy.collab]])))
}

const fonts=document.createElement('style')
fonts.textContent="@font-face{font-family:QingKe;src:url(/fonts/ZCOOLQingKeHuangYou-intern-167b248d69.woff2) format(\"woff2\");font-display:swap;font-weight:400;unicode-range:U+4E00,U+4E2A,U+4E3B,U+4E8E,U+4EBA,U+4F5C,U+5173,U+5178,U+517B,U+51B5,U+5218,U+521A,U+52A8,U+533A,U+5347,U+5355,U+540E,U+5438,U+547C,U+56DE,U+5751,U+590D,U+5929,U+5B63,U+5B83,U+5C01,U+5C06,U+5DE5,U+5E08,U+5F00,U+5F2F,U+603B,U+60A3,U+620F,U+6211,U+6269,U+62A4,U+62FC,U+6325,U+638C,U+63E1,U+6491,U+653B,U+6548,U+6559,U+6570,U+666F,U+667A,U+6700,U+672F,U+6811,U+68D8,U+6982,U+6B22,U+6B66,U+6D3E,U+6D41,U+6DB5,U+6E38,U+6ED1,U+73A9,U+754C,U+76D8,U+76DF,U+76EE,U+77ED,U+795E,U+7C7B,U+7CFB,U+7EA6,U+7EC3,U+7F69,U+7F8E,U+8054,U+80CC,U+8109,U+867D,U+884D,U+8854,U+8BA1,U+8BBE,U+8BD5,U+8D4B,U+8D8A,U+8E29,U+8F93,U+8FD4,U+9047,U+9501,U+9632,U+9690,U+9762,U+9875,U+9879,U+989C,U+98DE,U+9A6C}@font-face{font-family:NotoSC;src:url(/fonts/NotoSansSC-intern-443a7f540c.woff2) format(\"woff2\");font-display:swap;font-weight:100 900;unicode-range:U+2236,U+5178,U+517B,U+521A,U+5347,U+5438,U+547C,U+5751,U+5B63,U+5B83,U+5F2F,U+603B,U+60A3,U+6269,U+62A4,U+62FC,U+6325,U+638C,U+63E1,U+6491,U+653B,U+6559,U+667A,U+6811,U+68D8,U+6B22,U+6D3E,U+6DB5,U+6ED1,U+76DF,U+77ED,U+7EA6,U+7EC3,U+7F69,U+8109,U+867D,U+884D,U+8854,U+8D4B,U+8D8A,U+8E29,U+8F93,U+9047,U+9501,U+9632,U+9690,U+989C,U+9A6C}"
document.head.append(fonts)
