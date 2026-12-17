export const CASE_STUDY_HTML = `
<header class="topbar"><div class="topbar-left"><a class="logo" href="/">案例 <b>/ 01</b></a><a class="back-home" href="/">&larr; 返回首页</a></div><nav class="topnav"><a href="#overview">概览</a><a href="#workflow">流程</a><a href="#nodes">节点配置</a><a href="#review">监控复核</a><a href="#transform">数据加工</a><a href="#api">API</a></nav><div class="top-progress" id="progress"></div></header>

<section class="hero" id="top">
 <div class="wrap hero-inner">
  <div><div class="kicker">数据平台 / INGESTION 体验设计</div><h1>从文档，<br>到 <span>结构化数据。</span></h1><p class="hero-copy">文档 ETL 的交互体验设计。围绕合同解析、智能分类、信息抽取、运行监控与人工复核，梳理自动化处理和人工判断之间的协作路径。</p>
   <div class="hero-meta"><div class="meta"><small>项目</small><b>Ingestion · Document ETL</b></div><div class="meta"><small>我的角色</small><b>交互 / 原型 / UI（待按实际补全）</b></div><div class="meta"><small>案例类型</small><b>企业级 SaaS</b></div></div>
  </div>
  <div class="hero-art"><div class="flow-window"><div class="window-head"><span>文档管道 / 全景</span><span class="window-dots"><i></i><i></i><i></i></span></div>
   <div class="flow-canvas"><div class="canvas-col"><div class="canvas-node"><small>01 / 输入</small><b>合同 PDF</b></div><div class="canvas-node"><small>02 / 解析</small><b>文档解析</b></div><div class="canvas-node selected"><small>03 / 分类</small><b>合同类型</b></div></div><div class="canvas-arrow">→</div><div class="branch-col"><div class="branch-node"><span>分支 A</span><b>供货合同提取</b></div><div class="branch-node"><span>分支 B</span><b>服务合同提取</b></div><div class="branch-node"><span>输出</span><b>结构化数据表</b></div></div></div>
  </div><div class="hero-sticker">自动化 + 人工复核</div></div>
 </div>
</section>

<section class="chapter white" id="overview">
 <div class="wrap">
  <div class="section-topline"><span>01 / 项目概览</span><span class="steps"><i class="on"></i><i></i><i></i><i></i></span></div>
  <div class="section-intro"><div class="section-no">背景<br>— 01</div><div><h2>让非结构化文档，变成可理解、可复核的数据结果。</h2><p>Ingestion 聚焦文档接入与处理。用户需要配置文档解析和处理流程，系统自动完成分类与信息抽取；当结果需要进一步判断时，用户还需要定位具体文件、查看结果并进行人工复核。</p><div class="pills"><span class="pill">文档解析</span><span class="pill">智能分类</span><span class="pill">信息抽取</span><span class="pill">人工复核</span></div></div></div>
  <div class="overview-grid"><div class="overview-statement"><strong>设计关注点不是单个算子，而是用户如何理解整条文档处理路径，并在必要时接管结果。</strong><p>案例叙事 / 从任务配置 → 流程理解 → 结果定位 → 人工复核</p></div><div class="facts"><div class="fact"><small>产品领域</small><b>Ingestion</b></div><div class="fact"><small>核心对象</small><b>合同文档</b></div><div class="fact"><small>主流程</small><b>解析 / 分类 / 抽取</b></div><div class="fact"><small>人工环节</small><b>文件复核</b></div></div></div>
  <div class="hero-shot"><div class="placeholder wide" data-slot="overview"><div class="ph-inner"><div class="ph-tag">图 01 / 产品全景</div><strong>放置 Ingestion 模块主界面或任务全景</strong><span>建议使用一张完整工作区截图；突出画布、节点编辑区域和任务入口。图片可后续替换。</span></div></div><div class="figcap">图 01 — INGESTION 工作区 / 图片占位</div></div>
  <details class="notes"><summary>展开备注 / 讲述提示与补充信息</summary><div class="notes-body"><dl><dt>开场讲述</dt><dd>我负责这个数据平台中的 Ingestion、Visual Data Prep 和 APIs。当前项目页聚焦 Ingestion 的文档处理流程。其他模块作为独立案例展示，不默认视为同一条生产链路。</dd><dt>需要补充</dt><dd>项目周期、合作角色、产品阶段、个人负责边界。请明确哪些页面由你负责，哪些环节是团队协作。</dd><dt>截图建议</dt><dd>优先补充可公开的工作台全景或任务流画布，不建议用概念插画替代真实产品界面。</dd></dl></div></details>
 </div>
</section>

<section class="chapter alt" id="workflow">
 <div class="wrap">
  <div class="section-topline"><span>02 / 流程逻辑</span><span class="steps"><i class="on"></i><i class="on"></i><i></i><i></i></span></div>
  <div class="section-intro"><div class="section-no">流程<br>— 02</div><div><h2>一份合同进入处理画布，两条业务分支分别落表。</h2><p>用真实合同任务解释从解析到分类、提取和目标表的节点关系。让读者先理解“数据如何流动”，再进入每个算子的配置界面。</p></div></div>
  <div class="workflow-summary"><div class="process-item"><span class="n">01 / 输入</span><b>合同原文解析</b><p>输入合同文档并读取内容。</p></div><div class="process-item active"><span class="n">02 / CLASSIFY</span><b>合同类型分类</b><p>判断合同属于哪类业务。</p></div><div class="process-item"><span class="n">03 / EXTRACT</span><b>分支信息抽取</b><p>不同类型进入对应提取节点。</p></div><div class="process-item"><span class="n">04 / 输出</span><b>目标表</b><p>分别写入对应结果表。</p></div></div>
  <div class="placeholder xl" data-slot="workflow-canvas"><div class="ph-inner"><div class="ph-tag">图 02 / 完整任务流画布</div><strong>放置真实合同 ETL 任务流画布全景</strong><span>请保留节点、连线、分支标签与目标表；建议使用宽屏原图。用细线标注分类节点、供货合同分支、服务合同分支。</span></div></div>
  <div class="split-image" style="margin-top:24px"><figure><div class="fig-label"><b>分支 A / 供货合同</b><span>图片占位</span></div><div class="placeholder small" data-slot="branch-a"><div class="ph-inner"><div class="ph-tag">局部视图</div><strong>供货合同提取分支</strong><span>节点与目标表的局部放大</span></div></div><figcaption class="figcap">提取节点 → 供货合同要点表</figcaption></figure><figure><div class="fig-label"><b>分支 B / 服务合同</b><span>图片占位</span></div><div class="placeholder small" data-slot="branch-b"><div class="ph-inner"><div class="ph-tag">局部视图</div><strong>服务合同提取分支</strong><span>节点与目标表的局部放大</span></div></div><figcaption class="figcap">提取节点 → 服务合同要点表</figcaption></figure></div>
  <div class="callout"><b>讲述重点：</b>这两类合同的目标字段不同，分类点之后需要走各自的提取路径。沿一条分支往右读，就能从类别找到提取节点和最后写入的表。</div>
  <details class="notes"><summary>展开备注 / 设计决策与素材核对</summary><div class="notes-body"><dl><dt>真实案例</dt><dd>原框架记录的画布从合同原文解析开始，经合同类型分类，分别连接供货合同、服务合同的提取节点和各自目标表。</dd><dt>截图标注</dt><dd>① 标分类节点；② 给两条分支分别加短标签；③ 标出独立目标表。真实截图负责证明产品形态，结构说明图只作阅读辅助。</dd><dt>讲清取舍</dt><dd>回看实际设计稿，选一个真实权衡点：分支标签放在连线还是节点、如何让用户认出当前分支，或者修改分类规则时怎样核对下游。</dd></dl></div></details>
 </div>
</section>

<section class="chapter blue" id="nodes">
 <div class="wrap">
  <div class="section-topline"><span>03 / 节点配置</span><span class="steps"><i class="on"></i><i class="on"></i><i class="on"></i><i></i></span></div>
  <div class="section-intro"><div class="section-no">细节<br>— 03</div><div><h2>分类决定走哪条路，提取决定产出哪些字段。</h2><p>从画布全景进入节点级交互。用并列展示的方式解释 Classify 与 Extract 的配置职责，以及用户如何建立规则和输出字段之间的联系。</p></div></div>
  <div class="split-image">
   <figure><div class="fig-label" style="color:#dedfff"><b style="color:#fff">01 / CLASSIFY</b><span>全局规则</span></div><div class="placeholder tall darkph" data-slot="classify"><div class="ph-inner"><div class="ph-tag">图 03 / 分类算子</div><strong>放置选中分类算子后的画布与配置面板</strong><span>标注全局分类原则、某条分类规则、类别出口，以及该出口对应的下游提取节点。</span></div></div><figcaption class="figcap">Classify — 类别规则与下游分支的映射</figcaption></figure>
   <figure><div class="fig-label" style="color:#dedfff"><b style="color:#fff">02 / EXTRACT</b><span>字段定义</span></div><div class="placeholder tall darkph" data-slot="extract"><div class="ph-inner"><div class="ph-tag">图 04 / 抽取算子</div><strong>放置选中信息抽取算子后的配置面板</strong><span>标注字段名、字段类型、必填状态、提取描述及低置信度时的复核提示。</span></div></div><figcaption class="figcap">Extract — 字段定义与提取要求</figcaption></figure>
  </div>
  <div class="metric-band"><div class="metric"><b>01</b><span>全局分类原则 / 约束类别判断</span></div><div class="metric"><b>02</b><span>分类规则 / 映射对应分支</span></div><div class="metric"><b>03</b><span>字段定义 / 形成结构化抽取结果</span></div></div>
  <div class="callout"><b>方案对照建议：</b>如果保留了早期稿，可将初版与最终版并排，用一条标注解释全局原则与字段级规则的职责边界，或必填信息和复核选项的呈现时机。</div>
  <details class="notes"><summary>展开备注 / 配置内容与个人决策</summary><div class="notes-body"><dl><dt>Classify 画面</dt><dd>截取选中分类节点后的画布与右侧面板。标出全局分类原则、某条分类规则和新增类别入口，再指出规则对应哪条下游连线。</dd><dt>Extract 画面</dt><dd>重点标字段名、字段类型、必填与提取要求，再标低置信度复核提示。以你使用版本的实际配置位置为准。</dd><dt>演示字段</dt><dd>「合同金额 / 数值 / 仅提取文中明确给出的含税总金额」只是示意文案，正式公开前替换为可公开的真实配置。</dd><dt>个人决定</dt><dd>选择一个真实取舍：全局原则与字段规则分别负责什么、必填信息在什么时候提示，或复核选项如何保持可见。最好配一张早期稿与最终稿。</dd></dl></div></details>
 </div>
</section>

<section class="chapter white" id="review">
 <div class="wrap">
  <div class="section-topline"><span>04 / 运行监控与人工复核</span><span class="steps"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i></span></div>
  <div class="section-intro"><div class="section-no">交接<br>— 04</div><div><h2>从运行结果找到待复核文件，让人工接手有明确入口。</h2><p>把任务级运行信息和文件级处理状态放在一起讲。用户先确认文件当前走到哪一步，再识别待复核状态，最后进入结果查看或文件复核。</p></div></div>
  <div class="monitor-top">
   <div class="monitor-ui">
    <div class="monitor-header"><span>文档任务 / 文件列表</span><span>运行详情</span></div>
    <div class="status"><span>已完成</span><span class="pending">待复核</span><span>失败</span></div>
    <table><thead><tr><th>文件</th><th>当前步骤</th><th>状态</th><th>操作</th></tr></thead><tbody><tr><td>Contract_A.pdf</td><td>Classify</td><td>已完成</td><td class="action">查看结果</td></tr><tr><td>Contract_B.pdf</td><td>Extract</td><td class="warn">待复核</td><td class="action">复核文件</td></tr><tr><td>Contract_C.pdf</td><td>Extract</td><td>失败</td><td class="action">查看日志</td></tr></tbody></table>
    <div class="figcap" style="color:#9ca4c2">结构示意 / 非真实运行数据</div>
   </div>
   <div class="review-card"><div><div class="label">人在回路</div><h3>人工复核不是异常出口，而是处理流程中的一个接力点。</h3><p>用户从文件状态识别待处理对象，先查看结果，再决定是否进行复核。</p></div><div class="review-flow"><div><b>01</b><span>当前步骤：确认文件目前处于哪一步</span></div><div><b>02</b><span>状态：定位待复核</span></div><div><b>03</b><span>操作：进入查看结果 / 复核文件</span></div></div></div>
  </div>
  <div class="split-image" style="margin-top:24px"><figure><div class="fig-label"><b>图 05 / 任务监控</b><span>图片占位</span></div><div class="placeholder" data-slot="monitor"><div class="ph-inner"><div class="ph-tag">真实截图</div><strong>替换为真实运行任务 / 文件列表截图</strong><span>请标注当前步骤、状态、操作；使用同一个合同任务。</span></div></div><figcaption class="figcap">从任务执行概览下钻到文件级状态</figcaption></figure><figure><div class="fig-label"><b>图 06 / 复核详情</b><span>图片占位</span></div><div class="placeholder" data-slot="review"><div class="ph-inner"><div class="ph-tag">真实截图</div><strong>替换为同一文件的复核 / 查看结果页面</strong><span>展示待确认内容、用户判断依据、操作按钮和处理后的反馈。</span></div></div><figcaption class="figcap">用户如何检查结果并完成复核</figcaption></figure></div>
  <div class="callout"><b>注意案例边界：</b>数据库接入失败的运行记录属于另一条任务。若作为补充排障案例展示，请单独图注说明“失败记录 → 受影响目标表 → 查看日志 → 错误筛选”，不要与合同 ETL 任务混写。</div>
  <details class="notes"><summary>展开备注 / 同一任务素材核对</summary><div class="notes-body"><dl><dt>同一任务</dt><dd>在合同任务监控页选一条待复核的脱敏文件。标出当前步骤、状态和操作，说明如何从整次运行定位到具体待处理对象。</dd><dt>复核过程</dt><dd>使用同一文件补上查看结果、复核文件和处理后的反馈。指出用户靠什么信息确认、如何判断结果是否已处理。原始框架目前只核对到了列表与两个入口。</dd><dt>口述示例</dt><dd>运行结果告诉我整次任务的情况，文件列表告诉我具体哪份文件走到哪一步。用户找到待复核文件，就可以先看结果，再决定是否接手处理。</dd></dl></div></details>
 </div>
</section>

<section class="chapter alt" id="transform">
 <div class="wrap">
  <div class="section-topline"><span>05 / VISUAL DATA PREP — JOIN</span><span class="steps"><i class="on"></i><i class="on"></i><i></i></span></div>
  <div class="section-intro"><div class="section-no">独立短案例<br>— 05</div><div><h2>双输入 Join：让用户看懂输入关系、匹配条件与结果变化。</h2><p>这一模块作为独立短案例。用订单明细与客户维表的演示关系，说明算子配置如何影响输出行和字段。</p></div></div>
  <div class="data-logic">
   <div>
    <div class="join-box"><div class="join-title">VISUAL DATA PREP / JOIN 节点</div><div class="join-inputs"><div class="join-input"><small>输入 A</small><b>订单明细</b></div><div class="join-input"><small>输入 B</small><b>客户维表</b></div></div><div class="join-op">↓　LEFT JOIN　↓</div><div class="join-output">输出 → 下游加工节点</div></div>
    <div class="data-table"><small>预期结果 / 演示数据</small><table><thead><tr><th>订单</th><th>客户ID</th><th>客户等级</th></tr></thead><tbody><tr><td>O-101</td><td>C-01</td><td>Gold</td></tr><tr><td>O-102</td><td>C-99</td><td>NULL</td></tr></tbody></table></div>
   </div>
   <div class="data-copy"><div class="eyebrow">设计问题</div><h3>当两个输入合并时，如何预判数据会留下什么？</h3><p>用户需要理解输入来源、Join 类型、匹配键与输出字段之间的关系，而不只是完成算子参数填写。</p><div class="data-points"><div><b>JOIN 类型</b><span>如果需要保留全部订单，选择 Left Join。</span></div><div><b>JOIN 键</b><span>分别选择左右输入中的 customer_id。</span></div><div><b>输出</b><span>保留订单侧字段，并从客户表补充 customer_tier。</span></div></div>
   </div>
  </div>
  <div class="placeholder wide" style="margin-top:24px" data-slot="join-canvas"><div class="ph-inner"><div class="ph-tag">图 07 / JOIN 画布与配置</div><strong>放置选中 Join 的真实画布和配置面板</strong><span>框出两个输入、Join 和下游节点；局部标注 Join 类型、左右匹配字段与输出列。</span></div></div>
  <div class="callout"><b>结果解释：</b>示例右表只匹配到 C-01。Left Join 后 O-101 与 O-102 两行都保留；O-102 找不到客户时，customer_tier 为空。请明确标记这是演示数据，并用真实任务截图替换界面占位。</div>
  <details class="notes"><summary>展开备注 / Join 的个人设计证据</summary><div class="notes-body"><dl><dt>画面与示例</dt><dd>放一张选中 Join 的实际画布，框住两个 Input、Join 和它的下游。演示关系为订单明细和客户维表：左表有 O-101/C-01、O-102/C-99，右表只匹配到 C-01。</dd><dt>配置取舍</dt><dd>若业务要保留全部订单，使用 Left Join。左键和右键分别选择 customer_id。保留订单侧订单编号与客户编号，再从客户表补一个 customer_tier；同名字段处理用真实界面说明。</dd><dt>结果核验</dt><dd>预期仍有 O-101、O-102 两行。O-102 找不到客户时，右表 customer_tier 为空，订单本身仍保留。可同时放输出列和预览局部。</dd><dt>个人证据</dt><dd>最适合展开的决策：左右输入如何区分、Join 类型怎样提示行保留差异、输出列与匹配条件如何组织。真实画布与旧方案需要用历史稿补证。</dd></dl></div></details>
 </div>
</section>

<section class="chapter dark" id="validation">
 <div class="wrap">
  <div class="section-topline"><span>06 / 验证流程</span><span class="steps"><i class="on"></i><i class="on"></i><i class="on"></i></span></div>
  <div class="section-intro"><div class="section-no">可验证<br>— 06</div><div><h2>Compile、Preview、Build：三层验证，不是一个结果。</h2><p>沿同一加工任务展示验证顺序。配置完成不等于结果正确，需要分别核对生成逻辑、样本结果和最终输出。</p></div></div>
  <div class="verify-grid">
   <article class="verify-card"><div class="top"><small>01 / COMPILE</small><h3>查看生成语句</h3><p>检查画布配置和生成语句之间是否一致。</p></div><div class="placeholder" data-slot="compile"><div class="ph-inner"><div class="ph-tag">图片占位</div><strong>Compile / SQL 局部</strong><span>标出 LEFT JOIN 及匹配字段。</span></div></div></article>
   <article class="verify-card"><div class="top"><small>02 / PREVIEW</small><h3>核对样本结果</h3><p>观察行和列是否符合业务预期。</p></div><div class="placeholder" data-slot="preview"><div class="ph-inner"><div class="ph-tag">图片占位</div><strong>Preview / 数据预览</strong><span>用相同样本比较 Inner Join 与 Left Join。</span></div></div></article>
   <article class="verify-card"><div class="top"><small>03 / BUILD</small><h3>写出任务输出</h3><p>检查真实执行反馈和输出对象。</p></div><div class="placeholder" data-slot="build"><div class="ph-inner"><div class="ph-tag">图片占位</div><strong>Build / 执行反馈</strong><span>标记输出位置、执行状态和可核对结果。</span></div></div></article>
  </div>
  <div class="callout" style="margin-top:20px"><b>同一组演示样本：</b>Inner Join 时未匹配的 O-102 不会保留；改为 Left Join 后 O-102 应保留，右侧客户等级为空。不要把该演示差异描述成真实运行故障。</div>
  <details class="notes"><summary>展开备注 / 验证逻辑与素材要求</summary><div class="notes-body"><dl><dt>Compile</dt><dd>截取 Compile 结果或生成 SQL 局部，标明 LEFT JOIN 及匹配字段。编译成功只能说明生成与校验通过，样本语义仍需预览。</dd><dt>Preview</dt><dd>用同一组 O-101、O-102，将 Inner Join 中 O-102 缺失与 Left Join 后 O-102 保留、客户等级为空进行对照。不要写成现场发生的失败。</dd><dt>Build</dt><dd>补 Build 状态与输出对象，说明输出写到哪里以及怎样核对字段或样本。若历史版本只有设计稿，可明确展示到预览为止。</dd><dt>实际调试</dt><dd>如有真实失败记录，优先展示“错误或不符预期 → 回到相关节点和配置 → 再跑验证”，保留同一任务标识和数据范围。</dd></dl></div></details>
 </div>
</section>

<section class="chapter white" id="api">
 <div class="wrap">
  <div class="section-topline"><span>07 / APIS — PARAMETERS</span><span class="steps"><i class="on"></i><i class="on"></i></span></div>
  <div class="section-intro"><div class="section-no">服务契约<br>— 07</div><div><h2>把源表字段，组织成清晰的请求与响应契约。</h2><p>以 Easy Builder 的 Parameters 页面为例，展示源列如何成为用户可填写的请求参数，以及哪些字段会作为响应返回。</p></div></div>
  <div class="api-grid">
   <div><div class="placeholder xlarge" data-slot="api-parameters"><div class="ph-inner"><div class="ph-tag">图 11 / EASY BUILDER 参数页</div><strong>放置真实 Easy Builder 参数配置页面</strong><span>建议覆盖请求参数、响应字段、分页与排序。用两种标注区分源字段映射与 API 参数约定。</span></div></div><div class="figcap">请求参数 / 响应字段 / 分页与排序</div></div>
   <div>
    <div class="mapping-board"><div class="eyebrow">字段映射 / 示例</div><h3>源字段如何变成 API 字段</h3><div class="mapping-row"><b>源列 customer_id</b><i>→</i><span>请求参数 customer_id<br>字符串 / 必填</span></div><div class="mapping-row"><b>源列 customer_id</b><i>→</i><span>响应字段 customer_id</span></div><div class="mapping-row"><b>源列 order_count</b><i>→</i><span>响应字段 order_count</span></div></div>
    <div class="api-points" style="margin-top:12px"><div class="api-point"><b>请求 / 调用方输入什么</b><p>哪个源列成为可填写的过滤条件？参数是否必填？</p></div><div class="api-point"><b>响应 / 接口返回什么</b><p>哪些字段对外返回？字段名称是否需要转换？</p></div><div class="api-point"><b>分页与排序</b><p>当返回多条记录时，分页和排序规则如何配置？</p></div></div>
   </div>
  </div>
  <details class="notes"><summary>展开备注 / 已核对配置与演示接口</summary><div class="notes-body"><dl><dt>可见配置</dt><dd>原始框架已核对 Easy Builder 的 Parameters 页。请求侧可见源列、参数代码、数据类型、必填、默认和示例值；响应侧可见返回字段；同页还有分页和排序。</dd><dt>演示接口</dt><dd>以“按客户编号查询订单汇总”演示。请求字段 customer_id，类型字符串，样例 C-01；响应示意为 customer_id 与 order_count。正式展示请替换成你送审或交付过的接口。</dd><dt>截图标注</dt><dd>一张实际参数页截图即可。用两种对照标记区分源列如何成为过滤条件，以及哪些字段对外返回。分页和排序用一句说明即可。</dd><dt>个人决定</dt><dd>选择真实约束解释取舍：为什么某项参数必填、为什么限制返回字段，或为什么把分页和排序放在参数页。</dd></dl></div></details>
 </div>
</section>

<section class="chapter alt" id="tryit">
 <div class="wrap">
  <div class="section-topline"><span>08 / APIS — TRY IT</span><span class="steps"><i class="on"></i><i class="on"></i><i class="on"></i></span></div>
  <div class="section-intro"><div class="section-no">发布前测试<br>— 08</div><div><h2>发布前，用一次请求验证接口行为。</h2><p>从配置就绪到 Try it，再到响应核对。重点展示测试如何帮助用户确认参数约定和返回结构，而不是把发布按钮当作最终成果。</p></div></div>
  <div class="try-grid">
   <div class="code-panel"><small>请求 / 输入示例</small><div class="code">{
  <span class="key">"customer_id"</span>: <span class="value">"C-01"</span>
}</div><p>请求示例为占位。正式展示时替换成真实测试输入，并遮蔽域名、Token 和敏感数据。</p></div>
   <div class="code-panel"><small>响应 / 结构示例</small><div class="code">{
  <span class="key">"customer_id"</span>: <span class="value">"C-01"</span>,
  <span class="key">"order_count"</span>: 1
}</div><p>仅表示字段结构示意，不代表真实接口响应；以实际测试记录为准。</p></div>
  </div>
  <div class="try-process"><div class="try-step"><small>01 / 就绪</small><b>配置就绪</b><span>确认数据源、必填参数和必要的接口设置。</span></div><div class="try-step"><small>02 / TRY IT</small><b>输入样例参数</b><span>用可公开的值构造一次测试请求。</span></div><div class="try-step"><small>03 / 核对</small><b>核对响应</b><span>对照约定的响应字段和返回结构。</span></div></div>
  <div class="split-image" style="margin-top:24px"><figure><div class="fig-label"><b>图 13 / 就绪状态</b><span>图片占位</span></div><div class="placeholder" data-slot="try-ready"><div class="ph-inner"><div class="ph-tag">真实截图</div><strong>放置配置完成、Try it 可用状态</strong><span>展示真实启用条件与就绪提示。</span></div></div></figure><figure><div class="fig-label"><b>图 14 / 测试结果</b><span>图片占位</span></div><div class="placeholder" data-slot="try-result"><div class="ph-inner"><div class="ph-tag">真实截图</div><strong>放置同一接口的真实请求与响应</strong><span>尽量在一张图内同时呈现输入参数和返回结果。</span></div></div></figure></div>
  <div class="callout"><b>当前核验边界：</b>原框架记录已看到草稿在必填配置完成后启用 Try it，但没有在当前草稿执行测试。正式作品集请补真实测试记录或历史设计稿。</div>
  <details class="notes"><summary>展开备注 / 测试证据与发布前核验</summary><div class="notes-body"><dl><dt>起点</dt><dd>用参数页和就绪提示交代是否可以开始测试；已核对到完成必填配置后启用 Try it。</dd><dt>测试画面</dt><dd>优先补曾运行过的同一草稿。截一组输入与输出，标记请求参数如何对应上一页配置、响应中哪些字段需核对。C-01 / 1 只是示例字段值，响应外层以实际工具为准。</dd><dt>异常对照</dt><dd>如实际版本支持，可补“缺少必填项”的提示与填写后的成功返回。对照时控制同一个接口和相同参数配置，只改变触发异常的条件。测试反馈与发布状态分开讲。</dd><dt>安全处理</dt><dd>截图前遮去真实域名、连接标识、Token 和敏感数据值。</dd></dl></div></details>
 </div>
</section>

<section class="chapter dark" id="outcome">
 <div class="wrap">
  <div class="section-topline"><span>09 / 贡献与证据</span><span class="steps"><i class="on"></i><i class="on"></i></span></div>
  <div class="reflection"><div><div class="section-no">设计影响<br>— 09</div><h2>让流程<br><em>清晰可见。</em></h2><p>用真实设计决策和可追溯的交付证据，说明你如何帮助用户配置复杂流程、理解处理状态并验证数据结果。</p></div><div class="evidence"><div><b>INGESTION</b><span>画布全景、分类与提取节点、同一文件的运行和复核过程。</span></div><div><b>VISUAL DATA PREP</b><span>Join 配置、双输入关系、同一任务的预览与修正记录。</span></div><div><b>APIS</b><span>参数映射、请求响应约定、同一接口的测试结果。</span></div><div><b>成果</b><span>补充真实上线范围、协作交付、业务反馈或可观察的效率变化。</span></div></div></div>
  <div class="metric-band"><div class="metric"><b>—</b><span>上线范围 / 模块覆盖</span></div><div class="metric"><b>—</b><span>设计交付 / 组件规范</span></div><div class="metric"><b>—</b><span>用户反馈 / 效率证据</span></div></div>
  <details class="notes"><summary>展开备注 / 最终素材清单</summary><div class="notes-body"><dl><dt>Ingestion</dt><dd>画布全景、Classify 或 Extract 局部、同一文件的运行和复核切片。图注说明你负责的界面与关键决定。</dd><dt>Visual Data Prep</dt><dd>一张 Join 配置、同一任务的预览修正前后、可选 Build 记录。先保证图之间用同一组数据说明。</dd><dt>APIs</dt><dd>参数配置页和同一接口的测试结果。强调表字段怎样成为契约，以及测试如何帮助判断可以进入下一步。</dd><dt>成果证据</dt><dd>每个模块挑一条可追溯的评审、测试、交付或上线记录。有实际数据时注明时间和口径。团队交付成果与个人贡献分别说明。</dd></dl></div></details>
 </div>
</section>
<footer class="footer"><div class="wrap footer-inner"><div><small>案例结束 / 01</small><br><strong>Ingestion · 文档 ETL 体验设计</strong></div><div class="foot-right">作品集 / 数据产品设计</div></div></footer>
`;
