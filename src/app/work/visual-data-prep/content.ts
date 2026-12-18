/**
 * Body content ported from the user's standalone case page
 * 「Visual Data Prep｜交互设计案例.html」. Styles live in ./case-study.css
 * (scoped under .vdp-case); the interactive demo script is ported to
 * ./VdpDemo.tsx.
 */
export const CASE_STUDY_HTML = `
<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="/work/visual-data-prep"><span class="brand-mark" aria-hidden="true"></span>Visual Data Prep</a>
    <nav class="site-nav" aria-label="案例章节">
      <a href="#overview">项目背景</a>
      <a href="#workflow">任务流程</a>
      <a href="#design">核心设计</a>
      <a href="#context">引导与恢复</a>
    </nav>
  </div>
</header>

<main id="main">
  <section class="hero" aria-labelledby="case-title">
    <div class="wrap">
      <div class="hero-intro">
        <div>
          <div class="eyebrow">Cognitive Database / Data Factory</div>
          <h1 id="case-title">在画布上构建<br>数据转换</h1>
        </div>
        <div>
          <p>Visual Data Prep 是数据工厂中的可视化数据准备模块。以订单汇总为例，探索用户如何在一张画布上理解数据流、设置转换规则，并验证输出结果。</p>
          <a class="hero-link" href="#design">查看画布交互 <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      <figure class="hero-figure">
        <div class="hero-board">
          <div class="board-top"><span>订单销售额汇总</span><span>数据流方向 →</span></div>
          <ol class="hero-nodes" aria-label="订单表经过筛选和聚合，形成地区销售额">
            <li class="hero-node"><span class="node-icon" aria-hidden="true">▤</span><small>Input</small><strong>订单表</strong></li>
            <li class="hero-node is-focus"><span class="node-icon" aria-hidden="true">≡</span><small>Filter</small><strong>筛选状态</strong></li>
            <li class="hero-node"><span class="node-icon" aria-hidden="true">Σ</span><small>Aggregate</small><strong>按地区求和</strong></li>
            <li class="hero-node"><span class="node-icon" aria-hidden="true">↗</span><small>Output</small><strong>销售额汇总</strong></li>
          </ol>
          <div class="hero-rule"><code>Filter</code><span>状态&nbsp; = &nbsp;已完成</span></div>
        </div>
        <figcaption>订单汇总的示例数据流。画布和配置面板为案例示意。</figcaption>
      </figure>
    </div>
  </section>

  <section class="section white" id="overview" aria-labelledby="overview-title">
    <div class="wrap">
      <div class="section-heading">
        <div class="eyebrow">The problem</div>
        <div>
          <h2 id="overview-title">连上线之后，用户还要判断数据会怎么变</h2>
          <p>在多步转换中，用户需要同时掌握全局依赖和局部规则。一条连线能说明数据从哪里来，筛选条件和聚合字段才决定最后会得到什么。交互需要把这两层信息接起来，让用户能顺着画布核对自己的判断。</p>
        </div>
      </div>
      <dl class="overview">
        <div><dt>业务场景</dt><dd>数据开发人员在项目下创建或继续一项数据准备任务。</dd></div>
        <div><dt>示例任务</dt><dd>筛出已完成订单，再按地区汇总销售额。</dd></div>
        <div><dt>设计范围</dt><dd>画布上的数据依赖、算子配置、结果验证，以及任务的继续与恢复。</dd></div>
      </dl>
    </div>
  </section>

  <section class="section" id="workflow" aria-labelledby="workflow-title">
    <div class="wrap">
      <div class="section-heading">
        <div class="eyebrow">Task flow</div>
        <div>
          <h2 id="workflow-title">从项目进入，到验证和构建</h2>
          <p>以「已完成订单的地区销售额」贯穿流程。配置时检查字段与条件，保存时确认任务状态，预览时核对转换结果。</p>
        </div>
      </div>
      <figure>
        <div class="flow-card">
          <div class="flow-phase" aria-hidden="true"><span>进入任务</span><span>画布与算子配置</span><span>保存与验证</span></div>
          <ol class="flow-steps" aria-label="订单汇总任务主流程">
            <li><small aria-hidden="true">01</small><strong>打开任务</strong><p>从项目创建或继续编辑</p></li>
            <li><small aria-hidden="true">02</small><strong>搭建画布</strong><p>选择输入，连接转换与输出</p></li>
            <li><small aria-hidden="true">03</small><strong>配置算子</strong><p>设置筛选条件、分组和求和字段</p></li>
            <li><small aria-hidden="true">04</small><strong>保存任务</strong><p>确认本次编辑已保存</p></li>
            <li><small aria-hidden="true">05</small><strong>编译、预览与构建</strong><p>核对样例结果，再构建输出</p></li>
          </ol>
          <div class="flow-feedback" aria-label="需要返回的分支">
            <p><strong>配置缺失 · 回到第 3 步</strong>定位问题节点，补齐对应字段后继续。</p>
            <p><strong>保存失败 · 回到第 4 步</strong>保留画布和编辑历史，重试保存。</p>
          </div>
        </div>
        <figcaption>根据项目页引导整理的任务流程。配置缺失分支用于说明设计方案。</figcaption>
      </figure>
    </div>
  </section>

  <section class="section white" id="design" aria-labelledby="design-title">
    <div class="wrap">
      <div class="section-heading">
        <div class="eyebrow">Design decision</div>
        <div>
          <h2 id="design-title">让用户在数据流旁配置算子</h2>
          <p>配置 <code>Filter</code> 时，用户要知道它能读取哪些字段，规则会影响哪个下游节点。侧栏承担详细编辑，画布用节点摘要和连线保留这两类上下文。</p>
        </div>
      </div>
      <div class="decision">
        <article><h3>独立弹窗</h3><p>长表单能获得更多空间，适合需要集中填写的复杂操作。频繁切换节点时，用户需要关闭弹窗才能重新看完整条链路。</p></article>
        <article><h3>侧栏配置 + 节点摘要</h3><p>日常配置随选中节点切换。以筛选为例，侧栏显示字段、比较方式和值，节点只保留一条规则摘要，帮助用户扫读整张画布。</p></article>
      </div>

      <figure>
        <div class="demo">
          <div class="demo-toolbar">
            <div class="demo-title">订单汇总 · 交互示意</div>
            <div class="demo-modes" role="group" aria-label="查看交互步骤">
              <button type="button" data-mode="structure" aria-pressed="false">查看结构</button>
              <button type="button" data-mode="config" aria-pressed="true">配置筛选</button>
              <button type="button" data-mode="preview" aria-pressed="false" aria-controls="preview">对比结果</button>
            </div>
          </div>
          <div class="demo-main">
            <div class="demo-canvas">
              <div class="canvas-label">数据流 · 选择节点查看详情</div>
              <div class="demo-nodes" role="group" aria-label="数据流节点">
                <button class="demo-node" data-node="input" type="button" aria-pressed="false"><strong>Input</strong><span>订单表</span></button>
                <button class="demo-node" data-node="filter" type="button" aria-pressed="true"><strong>Filter</strong><span id="filter-summary">状态 = 已完成</span></button>
                <button class="demo-node" data-node="aggregate" type="button" aria-pressed="false"><strong>Aggregate</strong><span>按地区求和</span></button>
                <button class="demo-node" data-node="output" type="button" aria-pressed="false"><strong>Output</strong><span>地区销售额</span></button>
              </div>
            </div>
            <div class="demo-detail" aria-label="所选算子详情">
              <div data-panel="input" hidden>
                <div class="detail-kicker">Input</div><h4>订单表</h4>
                <p>下游筛选和聚合从输入节点读取字段及其类型。</p>
                <dl class="schema"><div><dt>region</dt><dd>文本</dd></div><div><dt>status</dt><dd>文本</dd></div><div><dt>amount</dt><dd>金额</dd></div></dl>
              </div>
              <div data-panel="filter">
                <div class="detail-kicker">Filter</div><h4>筛选订单</h4>
                <p>从上游字段选择条件。试着切换状态，再比较两张表。</p>
                <form id="filter-form">
                  <label for="status">状态等于</label>
                  <select id="status" name="status"><option value="completed">已完成</option><option value="pending">待处理</option></select>
                  <button class="apply" type="submit">应用并预览</button>
                </form>
              </div>
              <div data-panel="aggregate" hidden>
                <div class="detail-kicker">Aggregate</div><h4>按地区聚合</h4>
                <p>对通过筛选的订单分组，并计算每个地区的销售额。</p>
                <dl class="schema"><div><dt>分组字段</dt><dd>region</dd></div><div><dt>聚合表达式</dt><dd>SUM(amount)</dd></div></dl>
              </div>
              <div data-panel="output" hidden>
                <div class="detail-kicker">Output</div><h4>地区销售额</h4>
                <p>预览示例转换结果，核对输出字段和金额。</p>
                <dl class="schema"><div><dt>region</dt><dd>地区</dd></div><div><dt>sales_total</dt><dd>销售额</dd></div></dl>
              </div>
            </div>
          </div>
          <div id="preview" class="preview" hidden>
            <h4>输入与输出对比</h4>
            <p id="preview-note" role="status"></p>
            <div class="preview-tables">
              <table>
                <caption>输入订单样例</caption>
                <thead><tr><th scope="col">地区</th><th scope="col">状态</th><th scope="col">金额</th></tr></thead>
                <tbody id="input-rows"></tbody>
              </table>
              <table>
                <caption>输出汇总</caption>
                <thead><tr><th scope="col">地区</th><th scope="col">销售额</th></tr></thead>
                <tbody id="result-rows"></tbody>
              </table>
            </div>
          </div>
        </div>
        <figcaption>交互演示使用示例订单。可切换节点、应用筛选条件并核对汇总。</figcaption>
        <noscript><p>启用 JavaScript 可体验交互。按默认条件筛选已完成订单，华东合计 ¥200，华南合计 ¥120。</p></noscript>
      </figure>

      <div class="work-notes">
        <article>
          <h3>连线说明依赖</h3>
          <p>入口到出口采用一致的方向。节点先显示操作名称，再露出关键字段或规则。配置未完成时，状态应跟随出问题的节点，用户可以从画布直接回到对应设置。</p>
          <span class="example">Input → Filter → Aggregate → Output</span>
        </article>
        <article>
          <h3>字段跟随上游</h3>
          <p>算子从上游获取可用字段，再按字段类型提供相应的操作。上游字段被删掉或改名时，原条件保留在当前节点，并提示用户重新选择字段。</p>
          <span class="example">status · 文本 · 等于「已完成」</span>
        </article>
        <article>
          <h3>用预览核对结果</h3>
          <p>并排呈现输入样例与输出汇总，标记参与计算的记录。用户可以追溯某个地区的金额来自哪些订单，规则调整后再核对一次。</p>
          <span class="example">华东 ¥120 + ¥80 → ¥200</span>
        </article>
      </div>
    </div>
  </section>

  <section class="section" id="context" aria-labelledby="context-title">
    <div class="wrap">
      <div class="section-heading">
        <div class="eyebrow">Task context</div>
        <div>
          <h2 id="context-title">让中断后的任务可以接着做</h2>
          <p>首次任务引导负责指向下一步，保存反馈负责交代刚才的编辑到了什么状态。两者都围绕同一条画布任务。</p>
        </div>
      </div>
      <div class="context-pair">
        <article>
          <h3>引导指向当前进度</h3>
          <p>项目页引导在第 3 步提示完成画布，并提供「继续编辑」。进度提示给出下一段操作，具体的节点和字段仍在画布里处理。</p>
          <ol class="context-steps" aria-label="首次任务引导">
            <li>创建项目</li><li aria-hidden="true">→</li><li>创建任务</li><li aria-hidden="true">→</li><li>完成画布</li><li aria-hidden="true">→</li><li>编译、预览和构建</li>
          </ol>
        </article>
        <article>
          <h3>失败时说清保留了什么</h3>
          <p>产品提示写明保存失败，画布和编辑历史已保留。恢复方案在编辑现场提供重试入口，并在重试成功后更新任务状态，给用户一个清楚的结束信号。</p>
          <ol class="context-steps" aria-label="保存恢复流程示意">
            <li>保存失败</li><li aria-hidden="true">→</li><li>保留编辑</li><li aria-hidden="true">→</li><li>重试并确认</li>
          </ol>
        </article>
      </div>
    </div>
  </section>

  <section class="section closing" aria-labelledby="validation-title">
    <div class="wrap">
      <div class="section-heading">
        <div class="eyebrow">Design validation</div>
        <div>
          <h2 id="validation-title">用同一条任务验证三个判断</h2>
          <p>让用户独立完成一次订单汇总，在过程中观察他们能否解释数据流、定位配置问题并核对结果。</p>
        </div>
      </div>
      <ul class="criteria">
        <li><strong>能找到问题节点</strong>当一个字段失效时，记录首次定位和修正是否成功。</li>
        <li><strong>能说清计算口径</strong>预览前询问哪些记录会参与计算，再与输出结果对照。</li>
        <li><strong>能恢复并继续</strong>模拟一次保存失败，观察用户能否判断编辑状态并完成重试。</li>
      </ul>
    </div>
  </section>
</main>

<footer class="footer">
  <div class="wrap footer-inner">
    <span>Visual Data Prep · 交互设计案例</span>
    <a href="https://www.wallofportfolios.in/case-studies/requestly-api-platform/">叙事参考 · Vijay Gupta 的 Requestly API Platform</a>
    <a href="#main">回到顶部 ↑</a>
  </div>
</footer>
`;
