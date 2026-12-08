/* Generated from experience-data.json; offline, no remote requests. */
const DATA = {
  "scenarios": [
    {
      "id": "payment",
      "name": "Architecture guardrail",
      "area": "Payments",
      "request": "Route charge creation directly to the database.",
      "nodes": [
        "HTTP handler",
        "Payment service",
        "Repository",
        "Ledger",
        "Reporting"
      ],
      "bad": "handler → database (bypasses repository)",
      "good": "handler → service → repository",
      "rule": "payment-no-direct-db",
      "why": "A new direct database dependency crosses the approved service boundary.",
      "repair": "Use the payment service and repository interface; rerun the scoped check.",
      "owner": "Payments / Platform",
      "evidence": "payment/handler.go:42",
      "note": "Illustrates a configured, statically recognizable boundary."
    },
    {
      "id": "formula",
      "name": "Business logic consistency",
      "area": "Insurance",
      "request": "Change the loss-ratio formula used by reporting.",
      "nodes": [
        "Claims ledger",
        "Premium ledger",
        "Loss ratio",
        "Operations",
        "Finance report"
      ],
      "bad": "loss ratio = claims / written premium",
      "good": "loss ratio = claims / earned premium",
      "rule": "approved-loss-ratio-definition",
      "why": "The proposed denominator differs from the explicitly approved example definition.",
      "repair": "Confirm the approved business definition with Finance and reconcile dependent reports.",
      "owner": "Finance / Actuarial",
      "evidence": "reports/loss_ratio.py:18",
      "note": "Illustrative declared formula; no universal accounting definition or autonomous financial audit claim."
    },
    {
      "id": "handoff",
      "name": "Cross-agent continuity",
      "area": "Engineering",
      "request": "Continue a blocked change in a different coding agent.",
      "nodes": [
        "Task",
        "Graph revision",
        "Rulebook",
        "Checkpoint",
        "Next agent"
      ],
      "bad": "Resume against an outdated revision",
      "good": "Refresh graph; resume authorized checkpoint",
      "rule": "checkpoint-freshness",
      "why": "A changed source revision invalidates the old execution context.",
      "repair": "Refresh evidence at the current revision and use a scoped persisted checkpoint.",
      "owner": "Engineering / Reviewer",
      "evidence": "demo checkpoint: task-42",
      "note": "Engine checkpoint mechanisms exist; multi-provider integrated recovery remains an acceptance gate."
    },
    {
      "id": "cloud",
      "name": "Code-to-cloud impact",
      "area": "AWS / planned commercial",
      "request": "Add a storage operation to a Lambda handler.",
      "nodes": [
        "API route",
        "Lambda",
        "IAM role",
        "S3 bucket",
        "Deployment"
      ],
      "bad": "handler → S3 write without matching declared permission",
      "good": "Review required IAM scope and deployment evidence",
      "rule": "declared-iam-scope",
      "why": "The synthetic IaC example lacks a matching allowed operation.",
      "repair": "Have an owner approve least-privilege scope and verify actual deployment separately.",
      "owner": "Cloud / Security",
      "evidence": "infra/function.yaml:28",
      "note": "Illustrative AWS static candidate; no live AWS or production authorization claim.",
      "review": true
    },
    {
      "id": "contract",
      "name": "API contract change",
      "area": "API platform",
      "request": "Rename a response field used by a dependent client.",
      "nodes": [
        "API spec",
        "Route",
        "Client",
        "Consumer",
        "CI gate"
      ],
      "bad": "route changes without updating the declared contract",
      "good": "Update contract and compatible consumers",
      "rule": "declared-contract-compatibility",
      "why": "The recognizable route and client example no longer match the declared interface.",
      "repair": "Use a compatible migration and verify supported contract paths and tests.",
      "owner": "API / Client team",
      "evidence": "api/openapi.yaml:83",
      "note": "Static recognizable contract paths only; not exhaustive runtime compatibility."
    },
    {
      "id": "revive",
      "name": "Build vs. revive",
      "area": "Knowledge Base / planned",
      "request": "Bring back an automated payment feature disabled years ago.",
      "nodes": [
        "Old decision",
        "Current code",
        "Policy",
        "Runtime evidence",
        "Owner"
      ],
      "bad": "Assume the old feature can be re-enabled safely",
      "good": "Locate current implementation and request missing evidence",
      "rule": "revival-evidence",
      "why": "The historical decision cannot establish current deployment or safety.",
      "repair": "Review owners, dependencies and runtime evidence before approving a revival.",
      "owner": "Product / Payments",
      "evidence": "illustrative decision ADR-17",
      "note": "Planned permission-aware Knowledge Base workflow, not a shipped connector.",
      "review": true
    },
    {
      "id": "ownership",
      "name": "Multi-team PR ownership",
      "area": "Teams / candidate",
      "request": "Modify a shared service used by billing and reporting.",
      "nodes": [
        "Shared service",
        "Billing",
        "Reporting",
        "CODEOWNERS",
        "Approval"
      ],
      "bad": "Merge without required owner review",
      "good": "Route impact brief to the affected owners",
      "rule": "owner-approval-required",
      "why": "The example change affects two owner groups and approval is missing.",
      "repair": "Request the required approvals and bind them to the current change evidence.",
      "owner": "Billing / Reporting",
      "evidence": "services.yaml:12",
      "note": "Teams individual approval identity and receipt trust acceptance remains open.",
      "review": true
    },
    {
      "id": "docs",
      "name": "Document-to-code drift",
      "area": "Architecture",
      "request": "Introduce an import forbidden by an approved ADR.",
      "nodes": [
        "ADR-12",
        "Public API",
        "Internal module",
        "Policy",
        "Evidence"
      ],
      "bad": "public API → internal module",
      "good": "public API → approved interface",
      "rule": "approved-layering-rule",
      "why": "The supported import contradicts an explicit checkable rule.",
      "repair": "Restore the approved interface; unresolved rules remain unverified.",
      "owner": "Architecture",
      "evidence": "src/api.mjs:7",
      "note": "Only checkable extracted and approved rules are evaluated."
    }
  ],
  "series": [
    {
      "id": "rules",
      "label": "Selected rule matches",
      "unit": "/130",
      "max": 130,
      "points": [
        [
          "Run 2",
          121
        ],
        [
          "Run 3",
          126
        ],
        [
          "Run 3 repaired",
          130
        ],
        [
          "Run 4",
          130
        ],
        [
          "AGY-2 candidate",
          130
        ]
      ],
      "note": "Four selected Go/Python rules; not overall accuracy."
    },
    {
      "id": "time",
      "label": "Laptop indexing time",
      "unit": " s",
      "max": 593,
      "points": [
        [
          "Run 1",
          593
        ],
        [
          "Run 2",
          238
        ],
        [
          "Run 4",
          250
        ],
        [
          "#159 confirmation",
          228
        ]
      ],
      "note": "Aggregate reported indexing times, lower is better; not cross-tool end-to-end latency."
    },
    {
      "id": "edges",
      "label": "Indexed relationships",
      "unit": "",
      "max": 1014304,
      "points": [
        [
          "Run 2",
          980810
        ],
        [
          "Run 4",
          1014304
        ]
      ],
      "note": "Same frozen corpus; count growth is not proof of semantic accuracy."
    },
    {
      "id": "mcp",
      "label": "Antigravity schemas accepted",
      "unit": "/60",
      "max": 60,
      "points": [
        [
          "AGY-0",
          0
        ],
        [
          "AGY-1",
          60
        ]
      ],
      "note": "Schema acceptance plus representative live invocations; not execution of every tool."
    },
    {
      "id": "architecture",
      "label": "Architecture lifecycle states",
      "unit": "/12",
      "max": 12,
      "points": [
        [
          "Codex P1",
          4
        ],
        [
          "Codex P2",
          12
        ],
        [
          "RC1",
          12
        ],
        [
          "AGY-2 candidate",
          12
        ]
      ],
      "note": "Three repositories × four selected states; distinct candidate builds."
    }
  ],
  "planes": [
    [
      "Engine",
      "Available · Free",
      "Deterministic graph, policy, Talon, MCP, local receipts and CI gates.",
      "Code and approved rules → inspectable evidence."
    ],
    [
      "Teams",
      "Commercial candidate",
      "Ownership routing, PR briefs, approvals and organizational control.",
      "Evidence → accountable human decisions; scoped identity and receipt trust pending."
    ],
    [
      "Harness",
      "Commercial candidate",
      "Bounded agent roles, tool authorization, budgets and portable manifests.",
      "Approved work → controlled execution; durable recovery pending."
    ],
    [
      "Cloud Intelligence",
      "AWS static candidate",
      "Recognizable IaC, IAM and code-to-cloud dependencies.",
      "Code → declared infrastructure impact; live cloud validation pending."
    ],
    [
      "Knowledge Base",
      "Planned",
      "Permission-aware decision memory, code-linked requirements and build vs revive.",
      "Authorized history → revalidated present-day context; connectors are not shipped."
    ]
  ]
};
function transition(state,action,scenario){
  if(action==="reset")return {phase:"context",recorded:false,agent:0,checkpoint:false,revision:0};
  if(action==="propose"&&state.phase==="context")return {...state,phase:"blocked",revision:state.revision+1,checkpoint:false};
  if(action==="repair"&&state.phase==="blocked")return {...state,phase:scenario.review?"review":"allowed",revision:state.revision+1,checkpoint:false};
  if(action==="record"&&state.phase==="allowed"&&!state.recorded)return {...state,recorded:true};
  if(action==="checkpoint"&&state.agent<3&&!state.checkpoint)return {...state,checkpoint:true};
  if(action==="resume"&&state.checkpoint&&state.agent<3)return {...state,checkpoint:false,agent:state.agent+1};
  return state;
}
function experience(DATA,transition){
  "use strict";
  const q=(s)=>document.querySelector(s),qa=(s)=>[...document.querySelectorAll(s)],esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  const set=(s,v)=>{const e=q(s);if(e)e.textContent=v;};
  const pressed=(nodes,selected,attr)=>nodes.forEach(n=>n.setAttribute("aria-pressed",String(n.getAttribute(attr)===String(selected))));
  const agents=["Claude Code","Codex","Cursor","Gemini / Antigravity"];
  const agentNotes=["Read the graph, applicable policies and affected symbols before proposing an edit.","Review the recorded evidence and scoped diff rather than relying on another model's private session.","Inspect the BLOCK rationale and propose a policy-compliant repair.","Verify the latest revision and applicable rules; unresolved evidence remains visible."];
  if(q("#lab")){
    const selector=q("#scenario"),panel=q("#panel");
    const requested=new URLSearchParams(location.search).get("scenario");
    if(DATA.scenarios.some(s=>s.id===requested))selector.value=requested;
    let scenario=DATA.scenarios.find(s=>s.id===selector.value)||DATA.scenarios[0],state=transition({}, "reset",scenario),tab="Briefing",node=0;
    const label=()=>({context:"CONTEXT",blocked:"BLOCK",review:"REVIEW",allowed:"ALLOW"})[state.phase];
    const rows=(pairs)=>`<dl>${pairs.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("")}</dl>`;
    function render(){
      set("#area",scenario.area);set("#scenario-title",scenario.name);set("#verdict",label());q("#verdict").dataset.state=label();set("#revision","Illustrative revision r"+state.revision);
      q("#propose").disabled=state.phase!=="context";q("#repair").disabled=state.phase!=="blocked";q("#record").disabled=state.phase!=="allowed"||state.recorded;
      set("#status-note",state.recorded?"Mock receipt recorded. No real Merkle proof was generated.":state.phase==="context"?"Inspect the proposed scope before editing.":state.phase==="blocked"?scenario.why:state.phase==="review"?"Repair proposed; additional evidence or human approval is required.":"The illustrated configured rule holds after repair; this is not a real verification.");
      pressed(qa("[data-tab]"),tab,"data-tab");
      let html=`<h3>${esc(tab)}</h3>`;
      switch(tab){
        case "Briefing":html+=rows([["Request",scenario.request],["Owner",scenario.owner],["Applicable rule",scenario.rule],["Evidence",scenario.evidence],["Current state",label()]])+`<p class="fine">${esc(scenario.note)}</p>`;break;
        case "Map":html+=`<p>Select a graph node to inspect its illustrative relationship.</p><div class="graph-nodes">${scenario.nodes.map((n,i)=>`${i?'<span class="graph-link" aria-hidden="true"></span>':""}<button type="button" data-node="${i}" aria-pressed="${node===i}">${esc(n)}</button>`).join("")}</div><div class="card"><h3>${esc(scenario.nodes[node])}</h3>${rows([["Incoming",node?scenario.nodes[node-1]:"Example entrypoint"],["Outgoing",node<scenario.nodes.length-1?scenario.nodes[node+1]:"Example terminal"],["Coverage","Synthetic example only"]])}</div>`;break;
        case "Policies":html+=rows([["Rule",scenario.rule],["Verdict",label()],["Observed",state.phase==="context"?"Not evaluated":state.phase==="blocked"?scenario.bad:scenario.good],["Evidence",scenario.evidence]])+`<p>${esc(scenario.why)}</p><p class="fine">This mock does not run a real policy evaluator.</p>`;break;
        case "Contradictions":html+=rows([["Proposed",scenario.bad],["Approved / repair target",scenario.good],["Resolution",state.phase==="context"?"UNVERIFIED":state.phase==="blocked"?"Illustrative contradiction":state.phase==="review"?"UNVERIFIED — review required":"Illustrative supported result"]]);break;
        case "Workbench":html+=`<p>${esc(scenario.repair)}</p><div class="card">${rows([["Before",scenario.bad],["After",scenario.good],["Reviewer",scenario.owner]])}</div><p class="fine">Apply suggested repair using the action above; no source code is edited.</p>`;break;
        case "Ledger":html+=state.recorded?rows([["Receipt","SIMULATED / task-42-r"+state.revision],["Verdict","ALLOW"],["Verification","Not cryptographically verified"],["Scope","Synthetic data only"]]):"<p>No mock receipt recorded. First resolve the configured example and record a mock receipt. REVIEW cases cannot be sealed as ALLOW.</p>";break;
        case "Handoff":html+=`<div class="handoff-flow">${agents.map((a,i)=>`<span class="card" ${state.agent===i?'aria-current="step"':""}>${esc(a)}${state.agent===i?" · active":""}</span>`).join("")}</div><p>${esc(agentNotes[state.agent])}</p>${rows([["Task","task-42 (mock)"],["Active agent",agents[state.agent]],["Checkpoint",state.checkpoint?"Saved at current illustrative revision":"No pending checkpoint"],["Revision","r"+state.revision]])}<div class="lab-actions"><button type="button" data-action="checkpoint" ${state.checkpoint||state.agent===3?"disabled":""}>Save mock checkpoint</button><button type="button" data-action="resume" ${!state.checkpoint||state.agent===3?"disabled":""}>Resume in next agent</button></div><p class="fine">The simulation preserves the selected scenario and revision, not model conversation history.</p>`;break;
      }
      panel.innerHTML=html;
    }
    function act(action){state=transition(state,action,scenario);if(action==="propose")tab="Policies";if(action==="repair")tab="Workbench";if(action==="record")tab="Ledger";render();}
    selector.addEventListener("change",()=>{scenario=DATA.scenarios.find(s=>s.id===selector.value)||DATA.scenarios[0];state=transition({}, "reset",scenario);tab="Briefing";node=0;render();});
    qa("[data-tab]").forEach(b=>b.addEventListener("click",()=>{tab=b.dataset.tab;render();}));
    ["propose","repair","record"].forEach(a=>q("#"+a).addEventListener("click",()=>act(a)));
    q("#reset").addEventListener("click",()=>{state=transition({}, "reset",scenario);tab="Briefing";node=0;render();});
    panel.addEventListener("click",e=>{const n=e.target.closest("[data-node]"),a=e.target.closest("[data-action]");if(n){node=Number(n.dataset.node);render();panel.querySelector('[data-node="'+node+'"]').focus();}if(a){act(a.dataset.action);const next=panel.querySelector("[data-action]:not(:disabled)");if(next)next.focus();}});
    render();
  }
  qa("[data-plane]").forEach(b=>b.addEventListener("click",()=>{const i=Number(b.dataset.plane),p=DATA.planes[i];pressed(qa("[data-plane]"),i,"data-plane");q("#plane-detail").innerHTML=`<p class="tag">${esc(p[1])}</p><h2>${esc(p[0])}</h2><p>${esc(p[2])}</p><p>${esc(p[3])}</p>`;}));
  qa("[data-agent]").forEach(b=>b.addEventListener("click",()=>{const i=Number(b.dataset.agent);pressed(qa("[data-agent]"),i,"data-agent");set("#agent-title",b.textContent);set("#agent-detail",agentNotes[i]);}));
  qa("[data-series]").forEach(b=>b.addEventListener("click",()=>{const s=DATA.series.find(v=>v.id===b.dataset.series);if(!s)return;pressed(qa("[data-series]"),s.id,"data-series");set("#chart-title",s.label);set("#chart-note",s.note);q("#chart-bars").innerHTML=s.points.map(([k,v])=>`<div class="chart-row"><span>${esc(k)}</span><meter min="0" max="${s.max}" value="${v}" aria-label="${esc(k)}">${v}</meter><strong>${v.toLocaleString("en-US")}${esc(s.unit)}</strong></div>`).join("");}));
  if(q("#corpus-filter"))q("#corpus-filter").addEventListener("input",e=>{const v=e.target.value.trim().toLowerCase(),items=qa(".corpus-item");let n=0;items.forEach(x=>{x.hidden=!x.dataset.search.toLowerCase().includes(v);if(!x.hidden)n++;});set("#corpus-count",n+" of "+items.length+" repositories");});
}
if(typeof module!=="undefined"&&module.exports)module.exports={DATA,transition};
if(typeof document!=="undefined")experience(DATA,transition);
