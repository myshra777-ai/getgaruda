/* Garuda homepage interactions. No dependencies, no remote requests. */
(function(){
  "use strict";

  const CALL_URL = "";
  const BOOK_FALLBACK = "mailto:contact@getgaruda.in?subject=Garuda%20demo";
  const ENGINE_URL = "https://github.com/myshra777-ai/garuda";

  const byId = (id) => document.getElementById(id);
  const all = (selector, root=document) => Array.from(root.querySelectorAll(selector));

  const savedTheme = localStorage.getItem("garuda-theme");
  if(savedTheme === "dark" || savedTheme === "light"){
    document.documentElement.setAttribute("data-theme", savedTheme);
  }
  const themeButton = byId("theme-toggle");
  if(themeButton){
    const syncThemeLabel = () => {
      const dark = document.documentElement.getAttribute("data-theme") === "dark";
      themeButton.setAttribute("aria-label", dark ? "Use light theme" : "Use dark theme");
      themeButton.textContent = dark ? "☼" : "◐";
    };
    syncThemeLabel();
    themeButton.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("garuda-theme", next);
      syncThemeLabel();
    });
  }

  const menuButton = byId("menu-toggle");
  const navLinks = byId("nav-links");
  if(menuButton && navLinks){
    menuButton.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
    });
    all("a", navLinks).forEach((link) => link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    }));
  }

  all("[data-book]").forEach((link) => {
    link.setAttribute("href", CALL_URL || BOOK_FALLBACK);
    if(CALL_URL){
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noreferrer");
    }
  });
  all("[data-engine]").forEach((link) => {
    link.setAttribute("href", ENGINE_URL);
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noreferrer");
  });

  const heroStates = {
    proposed:{
      code:'<span class="minus">- repository.Save(payment)</span><br><span class="plus">+ db.Exec("INSERT INTO payments …")</span>',
      affected:"17", services:"3", owners:"2", rules:"1",
      badge:"BLOCK", badgeClass:"block",
      title:"Architecture boundary crossed",
      body:"Payment code now writes to storage directly instead of using the approved repository path.",
      path:["ProcessPayment","db.Exec","PostgresStore"]
    },
    repaired:{
      code:'<span class="minus">- db.Exec("INSERT INTO payments …")</span><br><span class="plus">+ paymentRepository.Save(payment)</span>',
      affected:"17", services:"3", owners:"2", rules:"0",
      badge:"ALLOW", badgeClass:"allow",
      title:"Approved path restored",
      body:"The change routes storage through the repository boundary and is re-checked against the same rule set.",
      path:["ProcessPayment","PaymentRepository","PostgresStore"]
    },
    evidence:{
      code:'<span class="plus">revision 5806cda · rule payment-no-direct-db</span><br>graph fingerprint bound · receipt saved',
      affected:"17", services:"3", owners:"2", rules:"✓",
      badge:"SEALED", badgeClass:"info",
      title:"Evidence preserved",
      body:"The decision is attached to the revision, rule and graph state so the result can be inspected later.",
      path:["revision","decision","receipt"]
    }
  };
  function renderHero(stateName){
    const s = heroStates[stateName] || heroStates.proposed;
    if(byId("hero-code")) byId("hero-code").innerHTML = s.code;
    [["hero-affected",s.affected],["hero-services",s.services],["hero-owners",s.owners],["hero-rules",s.rules]].forEach(([id,value]) => {
      if(byId(id)) byId(id).textContent = value;
    });
    const badge = byId("hero-verdict-badge");
    if(badge){
      badge.textContent = s.badge;
      badge.className = "status " + s.badgeClass;
    }
    if(byId("hero-verdict-title")) byId("hero-verdict-title").textContent = s.title;
    if(byId("hero-verdict-body")) byId("hero-verdict-body").textContent = s.body;
    const path = byId("hero-path");
    if(path){
      path.innerHTML = s.path.map((item,index) => "<b>"+item+"</b>"+(index<s.path.length-1?"<i>→</i>":"")).join("");
    }
    all("[data-live-state]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.liveState === stateName)));
  }
  all("[data-live-state]").forEach((button) => button.addEventListener("click", () => renderHero(button.dataset.liveState)));
  renderHero("proposed");

  const scenarios = {
    architecture:{
      name:"Architecture guardrail",
      request:"Route charge creation directly to the database.",
      nodes:["HTTP handler","Payment service","Repository","Ledger","Reporting"],
      riskIndex:2, rule:"payment-no-direct-db", verdict:"BLOCK", verdictClass:"block",
      impact:"3 services · 2 owners",
      why:"A new direct database dependency crosses the approved service boundary.",
      evidence:"payment/handler.go:42",
      note:"Configured static boundary; open the full lab to repair and re-check it."
    },
    contract:{
      name:"API contract change",
      request:"Rename a response field used by a dependent client.",
      nodes:["API spec","Route","Client","Consumer","CI gate"],
      riskIndex:3, rule:"declared-contract-match", verdict:"REVIEW", verdictClass:"review",
      impact:"2 consumers · 1 contract",
      why:"The route changed while a declared consumer still depends on the old field.",
      evidence:"api/openapi.yaml",
      note:"Contract evidence is explicit; runtime behavior still belongs to tests and telemetry."
    },
    cloud:{
      name:"Code-to-cloud impact",
      request:"Add a storage operation to a Lambda handler.",
      nodes:["API route","Lambda","IAM role","S3 bucket","Deploy"],
      riskIndex:3, rule:"declared-iam-scope", verdict:"REVIEW", verdictClass:"review",
      impact:"1 function · 1 IAM role",
      why:"The synthetic IaC example lacks a matching declared permission for the new operation.",
      evidence:"infra/function.yaml:28",
      note:"Illustrative AWS static candidate; not a claim about live authorization."
    },
    handoff:{
      name:"Cross-agent continuity",
      request:"Continue a blocked change in a different coding agent.",
      nodes:["Task","Graph revision","Rulebook","Checkpoint","Next agent"],
      riskIndex:1, rule:"checkpoint-freshness", verdict:"BLOCK", verdictClass:"block",
      impact:"1 task · stale revision",
      why:"A changed source revision invalidates the previous execution context.",
      evidence:"checkpoint task-42",
      note:"The checkpoint must be refreshed before another agent resumes the work."
    }
  };
  const nodePositions = [[18,50],[37,27],[51,68],[70,38],[85,64]];
  function renderScenario(name){
    const s = scenarios[name] || scenarios.architecture;
    if(byId("lab-name")) byId("lab-name").textContent = s.name;
    if(byId("lab-request")) byId("lab-request").textContent = s.request;
    s.nodes.forEach((label,index) => {
      const node = byId("graph-node-"+index);
      if(!node) return;
      node.textContent = label;
      node.style.left = nodePositions[index][0] + "%";
      node.style.top = nodePositions[index][1] + "%";
      node.className = "graph-node " + (index===0 ? "primary " : "") + (index===s.riskIndex ? "risk" : "");
    });
    if(byId("lab-rule")) byId("lab-rule").textContent = s.rule;
    const verdict = byId("lab-verdict");
    if(verdict){
      verdict.textContent = s.verdict;
      verdict.className = "status " + s.verdictClass;
    }
    if(byId("lab-impact")) byId("lab-impact").textContent = s.impact;
    if(byId("lab-why")) byId("lab-why").textContent = s.why;
    if(byId("lab-evidence")) byId("lab-evidence").textContent = s.evidence;
    if(byId("lab-note")) byId("lab-note").textContent = s.note;
    const full = byId("lab-full-link");
    if(full) full.setAttribute("href", "demo.html?scenario="+encodeURIComponent(name));
    all("[data-scenario]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.scenario === name)));
  }
  all("[data-scenario]").forEach((button) => button.addEventListener("click", () => renderScenario(button.dataset.scenario)));
  renderScenario("architecture");

  const dashPanels = {
    overview:
      '<div class="dash-summary">'+
        '<div class="dash-metric"><strong>2,669</strong><span>entities</span></div>'+
        '<div class="dash-metric"><strong>12,769</strong><span>relationships</span></div>'+
        '<div class="dash-metric"><strong>13</strong><span>policies evaluated</span></div>'+
        '<div class="dash-metric"><strong>1</strong><span>blocking boundary</span></div>'+
      '</div>'+
      '<div class="dash-content">'+
        '<div class="dash-box"><h3>High-connectivity symbols</h3>'+
          '<div class="table-row"><strong>PostgresStore</strong><span>83 callers</span><span>storage</span></div>'+
          '<div class="table-row"><strong>safePool</strong><span>66 callers</span><span>runtime</span></div>'+
          '<div class="table-row"><strong>Pool</strong><span>56 callers</span><span>database</span></div>'+
          '<div class="table-row"><strong>resolveTenantAndWorkspace</strong><span>55 callers</span><span>tenant</span></div>'+
        '</div>'+
        '<div class="dash-box"><h3>Current gate</h3><p class="small muted">A layered-dependency policy is blocking an upward dependency. Open the graph to see the path rather than reading a generic risk score.</p><span class="status block">BLOCK</span></div>'+
      '</div>',
    graph:
      '<div class="dash-box"><h3>Graph · ProcessPayment</h3><div class="mini-graph">'+
        '<span class="mini-node" style="left:18%;top:48%">HTTP</span>'+
        '<span class="mini-node" style="left:39%;top:28%">ProcessPayment</span>'+
        '<span class="mini-node" style="left:58%;top:58%">Repository</span>'+
        '<span class="mini-node" style="left:79%;top:32%">PostgresStore</span>'+
        '<span class="mini-node" style="left:79%;top:76%">RefundWorker</span>'+
      '</div><p class="small muted">The real product graph is interactive. This homepage view keeps the same dashboard mental model and routes to the full lab for deeper exploration.</p></div>',
    impact:
      '<div class="dash-summary">'+
        '<div class="dash-metric"><strong>17</strong><span>affected symbols</span></div>'+
        '<div class="dash-metric"><strong>3</strong><span>services</span></div>'+
        '<div class="dash-metric"><strong>2</strong><span>owning teams</span></div>'+
        '<div class="dash-metric"><strong>1</strong><span>blocking rule</span></div>'+
      '</div>'+
      '<div class="dash-content"><div class="dash-box"><h3>Potential consequence</h3>'+
        '<div class="table-row"><strong>Payments API</strong><span>direct</span><span>@payments</span></div>'+
        '<div class="table-row"><strong>Refund Worker</strong><span>caller</span><span>@ledger</span></div>'+
        '<div class="table-row"><strong>Settlement Service</strong><span>shared store</span><span>@ledger</span></div>'+
      '</div><div class="dash-box"><h3>Why it matters</h3><p class="small muted">Owners can be relevant even when none of their files appear in the diff. Impact is derived from indexed relationships and configured ownership data.</p></div></div>',
    policies:
      '<div class="dash-box"><h3>Policy evaluation</h3>'+
        '<div class="table-row"><strong>payment-no-direct-db</strong><span>BLOCK</span><span>architecture</span></div>'+
        '<div class="table-row"><strong>tenant-boundary</strong><span>ALLOW</span><span>security</span></div>'+
        '<div class="table-row"><strong>api-contract</strong><span>ALLOW</span><span>contract</span></div>'+
        '<div class="table-row"><strong>owner-review</strong><span>REVIEW</span><span>workflow</span></div>'+
        '<p class="small muted">Policy examples are illustrative of the product surface. Exact checks depend on configured rules and supported analysis.</p></div>',
    evidence:
      '<div class="dash-content" style="margin-top:0"><div class="dash-box"><h3>Decision evidence</h3>'+
        '<div class="table-row"><strong>Revision</strong><span>5806cda</span><span>bound</span></div>'+
        '<div class="table-row"><strong>Rule</strong><span>payment-no-direct-db</span><span>v1</span></div>'+
        '<div class="table-row"><strong>Decision</strong><span>BLOCK</span><span>verified</span></div>'+
        '<div class="table-row"><strong>Receipt</strong><span>sha256…</span><span>sealed</span></div>'+
      '</div><div class="dash-box"><h3>Coverage state</h3><span class="status info">PARTIAL</span><p class="small muted">Garuda distinguishes what it established from what it could not resolve. Evidence integrity is not the same thing as semantic correctness.</p></div></div>'
  };
  function renderDashboard(name){
    const panel = byId("dash-panel");
    if(panel) panel.innerHTML = dashPanels[name] || dashPanels.overview;
    all("[data-dash]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.dash === name)));
  }
  all("[data-dash]").forEach((button) => button.addEventListener("click", () => renderDashboard(button.dataset.dash)));
  renderDashboard("overview");

  const revealItems = all(".reveal");
  if("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if(entry.isIntersecting){
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {threshold:.08});
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }
})();