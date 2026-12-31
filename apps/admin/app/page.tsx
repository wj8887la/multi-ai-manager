const metrics = [
  ['AI 账号容量', '0 / 50', '尚未接入账号'],
  ['在线连接', '0', '等待连接配置'],
  ['运行任务', '0', '任务引擎将在后续阶段启用'],
  ['系统状态', '基础架构', 'API 与管理端骨架'],
];

export default function Home() {
  return <main className="shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-mark">M</span><div><b>Multi AI</b><small>MANAGER</small></div></div>
      <div className="nav-label">控制中心</div>
      <a className="nav active">◈　系统总览</a>
      <a className="nav muted">▦　AI 账号管理</a>
      <a className="nav muted">⌘　任务调度</a>
      <a className="nav muted">◷　运行监控</a>
      <a className="nav muted">⚙　系统设置</a>
      <div className="sidebar-foot">PHASE 01 · FOUNDATION</div>
    </aside>
    <section className="content">
      <header><div><p className="eyebrow">CONTROL CENTER / OVERVIEW</p><h1>系统总览</h1><p className="sub">统一管理 AI 连接、任务与运行状态。</p></div><span className="status"><i/> 基础架构预览</span></header>
      <div className="banner"><div><p className="eyebrow">WELCOME TO YOUR AI OPERATIONS HUB</p><h2>一个入口，管理所有 AI。</h2><p>基础工程已就位。账号接入与协同调度将在后续阶段实现。</p></div><div className="orb">AI</div></div>
      <div className="grid">{metrics.map(([label,value,note]) => <article className="metric" key={label}><p>{label}</p><strong>{value}</strong><small>{note}</small></article>)}</div>
      <article className="panel"><div className="panel-head"><h3>模块路线图</h3><span>PHASE 01</span></div><div className="roadmap"><div className="done"><b>01</b><div><strong>基础架构</strong><small>客户端、管理端、API 工程骨架</small></div><em>当前阶段</em></div><div><b>02</b><div><strong>账号与凭证管理</strong><small>安全保存、授权状态、连接检测</small></div><em>待开发</em></div><div><b>03</b><div><strong>AI Provider 接入</strong><small>真实模型调用与请求记录</small></div><em>待开发</em></div></div></article>
      <footer>Multi AI Manager <span>Secure by design · Built for real integrations</span></footer>
    </section>
  </main>;
}
