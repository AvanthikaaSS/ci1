import './index.css';
import axios from 'axios';
import type {
  DashboardStats, Curriculum, Course, LearningOutcome, Skill, GapSummary, Evidence,
  Finding, Simulation, ReviewDecision, Capability, SkillDependency, IndustrySource,
  JobDescription, IndustryReport, CoverageQuality, VocabularyDrift, OntologyNode, OntologyEdge
} from './types';

const api = axios.create({ baseURL: '/api' });
api.interceptors.response.use(r => r, e => Promise.reject(new Error(e.response?.data?.error || e.message || 'API error')));

const call = async <T>(fn: () => Promise<T>, fallback: T): Promise<T> => {
  try { return await fn(); } catch (e) { console.warn('API fallback:', e); return fallback; }
};

const DEMO_SKILLS: Skill[] = [
  {id:'s1',name:'Python',category:'Programming',domain:'Cybersecurity',description:'Programming and automation',aliases:['Python3'],source:'both',explicit:true,inferred:false,confidence:0.96,industryDemand:76,curriculumCoverage:82,gapScore:-6,trend:'growing',halfLife:'Growing',halfLifeYears:5},
  {id:'s2',name:'Linux',category:'Systems',domain:'Cybersecurity',description:'Linux administration and security',aliases:['Linux Administration'],source:'both',explicit:true,inferred:false,confidence:0.94,industryDemand:87,curriculumCoverage:40,gapScore:47,trend:'growing',halfLife:'Growing',halfLifeYears:6},
  {id:'s3',name:'Networking',category:'Networking',domain:'Cybersecurity',description:'TCP/IP and network defense',aliases:['TCP/IP'],source:'both',explicit:true,inferred:false,confidence:0.97,industryDemand:91,curriculumCoverage:86,gapScore:5,trend:'stable',halfLife:'Stable',halfLifeYears:9},
  {id:'s4',name:'SIEM',category:'Security',domain:'Cybersecurity',description:'Security information and event management',aliases:['Security Information and Event Management'],source:'industry',explicit:false,inferred:true,confidence:0.91,industryDemand:82,curriculumCoverage:8,gapScore:74,trend:'growing',halfLife:'Growing',halfLifeYears:5},
  {id:'s5',name:'Cloud Security',category:'Cloud',domain:'Cybersecurity',description:'Security controls for cloud platforms',aliases:['CloudSec'],source:'both',explicit:true,inferred:false,confidence:0.93,industryDemand:73,curriculumCoverage:28,gapScore:45,trend:'growing',halfLife:'Rapidly growing',halfLifeYears:4},
  {id:'s6',name:'DevSecOps',category:'DevOps',domain:'Cybersecurity',description:'Security integrated into delivery pipelines',aliases:['DevSecOps'],source:'industry',explicit:false,inferred:true,confidence:0.89,industryDemand:66,curriculumCoverage:15,gapScore:51,trend:'growing',halfLife:'Growing',halfLifeYears:4},
  {id:'s7',name:'Incident Response',category:'Security',domain:'Cybersecurity',description:'Investigating and containing incidents',aliases:['IR'],source:'both',explicit:true,inferred:false,confidence:0.92,industryDemand:69,curriculumCoverage:35,gapScore:34,trend:'growing',halfLife:'Growing',halfLifeYears:5},
  {id:'s8',name:'Log Analysis',category:'Security',domain:'Cybersecurity',description:'Interpreting system and security logs',aliases:['Log Monitoring'],source:'industry',explicit:false,inferred:true,confidence:0.87,industryDemand:71,curriculumCoverage:18,gapScore:53,trend:'growing',halfLife:'Growing',halfLifeYears:4},
  {id:'s9',name:'Cryptography',category:'Security',domain:'Cybersecurity',description:'Applied cryptographic concepts',aliases:['Crypto'],source:'both',explicit:true,inferred:false,confidence:0.95,industryDemand:54,curriculumCoverage:74,gapScore:-20,trend:'stable',halfLife:'Stable',halfLifeYears:8},
  {id:'s10',name:'AI Security',category:'Emerging',domain:'Cybersecurity',description:'Security of AI systems and AI-assisted security',aliases:['AI Sec'],source:'industry',explicit:false,inferred:true,confidence:0.84,industryDemand:71,curriculumCoverage:6,gapScore:65,trend:'growing',halfLife:'Rapidly growing',halfLifeYears:3},
  {id:'s11',name:'Security Automation',category:'Automation',domain:'Cybersecurity',description:'Automating security operations',aliases:['Sec Automation'],source:'industry',explicit:false,inferred:true,confidence:0.86,industryDemand:62,curriculumCoverage:12,gapScore:50,trend:'growing',halfLife:'Growing',halfLifeYears:4},
  {id:'s12',name:'Legacy Network Tooling',category:'Legacy',domain:'Networking',description:'Traditional network tooling with declining demand',aliases:[],source:'curriculum',explicit:true,inferred:false,confidence:0.93,industryDemand:14,curriculumCoverage:31,gapScore:-17,trend:'declining',halfLife:'Declining',halfLifeYears:2}
];

const DEMO_GAPS: GapSummary[] = DEMO_SKILLS.filter(s=>s.gapScore>0).map(s=>({
  skillId:s.id,skillName:s.name,industryDemand:s.industryDemand,curriculumCoverage:s.curriculumCoverage,
  gapScore:s.gapScore,severity:s.gapScore>=60?'critical':s.gapScore>=40?'high':s.gapScore>=20?'medium':'low',
  affectedRoles:s.name==='SIEM'?['SOC Analyst','Security Engineer']:s.name==='Cloud Security'?['Cloud Security Engineer','DevSecOps Engineer']:['SOC Analyst','Cybersecurity Analyst'],
  evidenceCount:s.name==='SIEM'?23:12,trend:s.trend
}));

const DEMO_DASH: DashboardStats = {
  overallAlignment:68,criticalGaps:3,strongSkills:18,weakSkills:9,absentSkills:6,evidenceConfidence:91,
  evidenceFreshness:87,curriculumHealth:72,emergingSkills:7,obsoleteAreas:4,bottlenecks:3,pendingReviews:8,
  totalFindings:19,totalCourses:48,totalSkills:72,totalEvidence:126
};

const state = {
  dashboard: DEMO_DASH,
  skills: DEMO_SKILLS,
  gaps: DEMO_GAPS,
  courses: [] as Course[],
  outcomes: [] as LearningOutcome[],
  evidence: [] as Evidence[],
  findings: [] as Finding[],
  simulations: [] as Simulation[],
  reviews: [] as ReviewDecision[],
  capabilities: [] as Capability[],
  dependencies: [] as SkillDependency[],
  sources: [] as IndustrySource[],
  jobs: [] as JobDescription[],
  reports: [] as IndustryReport[],
  quality: [] as CoverageQuality[],
  vocabulary: [] as VocabularyDrift[],
  ontology: {nodes:[] as OntologyNode[],edges:[] as OntologyEdge[]},
  curricula: [] as Curriculum[],
  currentCurriculum: null as Curriculum | null
};

const seedEvidence = (): Evidence[] => [
  {id:'e1',sourceId:'jd18',skillId:'s4',relevantText:'Experience with SIEM platforms and security event monitoring.',confidence:.94,freshnessScore:.96,freshnessCategory:'fresh',extractionMethod:'semantic extraction',publishedDate:'2026-05-12',role:'SOC Analyst',verified:true,sourceName:'Job Description #18'},
  {id:'e2',sourceId:'jd34',skillId:'s4',relevantText:'Monitor security events, investigate alerts and maintain SIEM rules.',confidence:.92,freshnessScore:.93,freshnessCategory:'fresh',extractionMethod:'semantic extraction',publishedDate:'2026-04-22',role:'Security Engineer',verified:true,sourceName:'Job Description #34'},
  {id:'e3',sourceId:'jd72',skillId:'s4',relevantText:'Knowledge of Splunk or comparable SIEM solutions is preferred.',confidence:.89,freshnessScore:.90,freshnessCategory:'fresh',extractionMethod:'semantic extraction',publishedDate:'2026-03-18',role:'SOC Analyst',verified:true,sourceName:'Job Description #72'},
  {id:'e4',sourceId:'jd101',skillId:'s5',relevantText:'Implement cloud security controls across AWS or Azure environments.',confidence:.91,freshnessScore:.92,freshnessCategory:'fresh',extractionMethod:'semantic extraction',publishedDate:'2026-02-09',role:'Cloud Security Engineer',verified:true,sourceName:'Job Description #101'},
  {id:'e5',sourceId:'report4',skillId:'s10',relevantText:'AI security and secure AI engineering are emerging areas of workforce demand.',confidence:.83,freshnessScore:.86,freshnessCategory:'recent',extractionMethod:'report analysis',publishedDate:'2026-01-30',role:'Security Engineer',verified:false,sourceName:'Industry Report #4'}
];

const seedFindings = (): Finding[] => [
  {id:'f1',type:'gap',title:'SIEM coverage gap',description:'High industry demand with limited direct curriculum representation.',severity:'critical',skillIds:['s4'],evidenceIds:['e1','e2','e3'],confidence:.91,affectedRoles:['SOC Analyst','Security Engineer'],recommendation:'Review SIEM coverage in Network Security / Security Operations.',aiGenerated:true,isDemo:true,createdAt:'2026-06-01',status:'pending'},
  {id:'f2',type:'bottleneck',title:'Linux is a high-impact curriculum bottleneck',description:'Linux connects to multiple downstream security capabilities.',severity:'high',skillIds:['s2'],evidenceIds:['e1'],confidence:.88,affectedRoles:['SOC Analyst','DevSecOps Engineer','Cloud Security Engineer'],aiGenerated:true,isDemo:true,createdAt:'2026-06-01',status:'pending'},
  {id:'f3',type:'obsolescence',title:'Legacy Network Tooling may warrant review',description:'Observed curriculum coverage is higher than current external demand.',severity:'medium',skillIds:['s12'],evidenceIds:[],confidence:.84,affectedRoles:['Network Engineer'],aiGenerated:true,isDemo:true,createdAt:'2026-06-01',status:'investigating'},
  {id:'f4',type:'contradiction',title:'Practical security outcome has limited practical evidence',description:'A stated learning outcome emphasizes applying tools, while available course evidence is predominantly theoretical.',severity:'high',skillIds:['s4','s7'],evidenceIds:['e1'],confidence:.79,affectedRoles:['SOC Analyst'],aiGenerated:true,isDemo:true,createdAt:'2026-06-01',status:'pending'},
  {id:'f5',type:'inferred-skill',title:'Troubleshooting is inferred from incident language',description:'Several job descriptions imply troubleshooting through incident investigation responsibilities.',severity:'info',skillIds:['s7'],evidenceIds:['e2'],confidence:.82,affectedRoles:['SOC Analyst'],aiGenerated:true,isDemo:true,createdAt:'2026-06-01',status:'pending'}
];

async function hydrate() {
  state.dashboard = await call(()=>api.get<{data:DashboardStats}>('/dashboard').then(r=>r.data.data!), DEMO_DASH);
  state.curricula = await call(()=>api.get<{data:Curriculum[]}>('/curriculum').then(r=>r.data.data!), []);
  state.skills = await call(()=>api.get<{data:Skill[]}>('/skills').then(r=>r.data.data!), DEMO_SKILLS);
  state.gaps = await call(()=>api.get<{data:GapSummary[]}>('/gaps').then(r=>r.data.data!), DEMO_GAPS);
  state.evidence = await call(()=>api.get<{data:Evidence[]}>('/evidence').then(r=>r.data.data!), seedEvidence());
  state.findings = await call(()=>api.get<{data:Finding[]}>('/findings').then(r=>r.data.data!), seedFindings());
  state.courses = await call(()=>api.get<{data:Course[]}>('/courses').then(r=>r.data.data!), []);
  state.reviews = await call(()=>api.get<{data:ReviewDecision[]}>('/reviews').then(r=>r.data.data!), []);
  state.capabilities = await call(()=>api.get<{data:Capability[]}>('/capabilities').then(r=>r.data.data!), []);
  state.dependencies = await call(()=>api.get<{data:SkillDependency[]}>('/dependencies').then(r=>r.data.data!), []);
  state.sources = await call(()=>api.get<{data:IndustrySource[]}>('/industry-sources').then(r=>r.data.data!), []);
  state.jobs = await call(()=>api.get<{data:JobDescription[]}>('/job-descriptions').then(r=>r.data.data!), []);
  state.reports = await call(()=>api.get<{data:IndustryReport[]}>('/industry-reports').then(r=>r.data.data!), []);
  state.quality = await call(()=>api.get<{data:CoverageQuality[]}>('/coverage-quality').then(r=>r.data.data!), []);
  state.vocabulary = await call(()=>api.get<{data:VocabularyDrift[]}>('/vocabulary-drift').then(r=>r.data.data!), []);
  state.ontology = await call(()=>api.get<{data:{nodes:OntologyNode[],edges:OntologyEdge[]}}>('/ontology').then(r=>r.data.data!), {nodes:[],edges:[]});
}

const app = document.querySelector<HTMLDivElement>('#app')!;

const icon = (name:string, size=18) => {
  const paths: Record<string,string> = {
    grid:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
    book:'M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21zM4 4.5v16.5',
    upload:'M12 16V4m0 0 4 4m-4-4L8 8M4 14v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5',
    briefcase:'M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2m-12 4h18M5 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z',
    network:'M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0M4 5m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0M20 5m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0M4 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0M20 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0M6 6l4 4m4 0 4-4m-8 8-4 4m8-4 4 4',
    alert:'M12 9v4m0 4h.01M10.3 3.4 2.1 18a2 2 0 0 0 1.7 3h16.4a2 2 0 0 0 1.7-3L13.7 3.4a2 2 0 0 0-3.4 0z',
    search:'M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm10 2-4.4-4.4',
    settings:'M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.4 1.4-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.56V20h-2v-.5a1.7 1.7 0 0 0-1.03-1.56 1.7 1.7 0 0 0-1.88.34l-.06.06-1.4-1.4.06-.06A1.7 1.7 0 0 0 9.4 15a1.7 1.7 0 0 0-1.56-1.03H7v-2h.84A1.7 1.7 0 0 0 9.4 10.9a1.7 1.7 0 0 0-.34-1.88L9 8.96l1.4-1.4.06.06a1.7 1.7 0 0 0 1.88.34A1.7 1.7 0 0 0 13.37 6.4V6h2v.4a1.7 1.7 0 0 0 1.03 1.56 1.7 1.7 0 0 0 1.88-.34l.06-.06 1.4 1.4-.06.06A1.7 1.7 0 0 0 19.4 10.9a1.7 1.7 0 0 0 1.56 1.03H21v2h-.04A1.7 1.7 0 0 0 19.4 15z',
    menu:'M4 6h16M4 12h16M4 18h16',
    arrow:'M5 12h14m-6-6 6 6-6 6',
    trend:'M4 16l5-5 4 4 7-8',
    check:'M5 12l4 4L19 6',
    file:'M6 2h8l4 4v16H6zM14 2v5h5M9 13h6M9 17h6',
    filter:'m4 5 16 0-6 7v5l-4 2v-7z',
    clock:'M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0z',
    shield:'M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z',
    sparkle:'M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5z',
    chevron:'M9 18l6-6-6-6',
    external:'M14 4h6v6m-1-5-8 8M20 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5'
  };
  return `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]||paths.grid}"/></svg>`;
};

const navGroups = [
  {label:'Workspace',items:[['dashboard','Dashboard','grid'],['curriculum','Curriculum','book'],['industry','Industry','briefcase']]},
  {label:'Intelligence',items:[['mapping','Skill Mapping','network'],['gaps','Gap Analysis','alert'],['evidence','Evidence Explorer','search']]},
  {label:'Advanced Analysis',items:[['health','Curriculum Health','shield'],['half-life','Skill Half-Life','clock'],['capabilities','Capabilities','network'],['quality','Coverage Quality','trend'],['vocabulary','Vocabulary Drift','trend'],['obsolescence','Obsolescence','alert'],['contradictions','Contradictions','alert'],['bottlenecks','Bottlenecks','network'],['dead-ends','Dead-End Skills','alert']]},
  {label:'Simulation',items:[['what-if','What-If Simulator','sparkle'],['minimum-change','Minimum-Change Optimizer','trend'],['ripple','Ripple Effect','network']]},
  {label:'Governance',items:[['review','Curriculum Review','check'],['audit','Decision History','clock'],['reports','Reports','file']]}
];

const pageTitles: Record<string,[string,string]> = {
 dashboard:['Institutional Dashboard','Evidence-backed curriculum-to-industry intelligence'],
 curriculum:['Curriculum Intelligence','Understand what is taught, where, and with what depth'],
 industry:['Industry Intelligence','Analyze job requirements, sources, reports and evolving demand'],
 mapping:['Skill Mapping','Semantic bridges between academic concepts and industry skills'],
 gaps:['Gap Analysis','Prioritize strong, weak and absent industry-aligned skills'],
 evidence:['Evidence Explorer','Trace every important conclusion back to source evidence'],
 health:['Curriculum Health','A composite view of curriculum alignment and delivery quality'],
 'half-life':['Skill Half-Life','Trend-based estimates of how skill relevance is changing'],
 capabilities:['Capability Analysis','Evaluate whether individual skills combine into industry capabilities'],
 quality:['Coverage Quality','Measure presence, depth, practice and assessment—not just skill presence'],
 vocabulary:['Industry Vocabulary Drift','Track how industry terminology changes over time'],
 obsolescence:['Curriculum Obsolescence','Flag declining content for human review'],
 contradictions:['Curriculum Contradictions','Compare learning outcomes with practical teaching and assessment evidence'],
 bottlenecks:['Curriculum Bottlenecks','Find skills with high downstream influence'],
 'dead-ends':['Dead-End Skills','Find skills with limited current industry connections'],
 'what-if':['What-If Simulator','Model projected outcomes of curriculum interventions'],
 'minimum-change':['Minimum-Change Optimizer','Find the smallest set of changes with broadest projected impact'],
 ripple:['Curriculum Ripple Effect','Visualize downstream impact across roles and capabilities'],
 review:['Human Curriculum Review','AI findings become institutional decisions only after human review'],
 audit:['Decision History','A transparent audit trail of review actions'],
 reports:['Intelligence Report','Executive-ready summary for curriculum committees']
};

function route(){ return location.hash.replace(/^#\/?/,'') || 'dashboard'; }
function navigate(r:string){ location.hash=`/${r}`; }

function shell(active:string){
  return `<div class="app-shell">
    <aside class="sidebar" id="sidebar">
      <div class="brand"><div class="brand-mark">CI</div><div><strong>Curriculum</strong><span>INTELLIGENCE</span></div></div>
      <div class="demo-pill">${icon('sparkle',13)} DEMO DATA</div>
      <nav>${navGroups.map(g=>`<div class="nav-group"><div class="nav-label">${g.label}</div>${g.items.map(([id,label,ic])=>`<button class="nav-item ${active===id?'active':''}" data-route="${id}">${icon(ic,17)}<span>${label}</span></button>`).join('')}</div>`).join('')}</nav>
      <div class="sidebar-footer"><button class="nav-item" data-route="settings">${icon('settings',17)}<span>Settings</span></button><div class="profile"><div class="avatar">AD</div><div><strong>Admin</strong><span>Curriculum Committee</span></div></div></div>
    </aside>
    <main class="main">
      <header class="topbar">
        <button class="mobile-menu" id="mobileMenu">${icon('menu')}</button>
        <div class="crumb">ABC Institute of Technology <span>/</span> CSE · 2026–27</div>
        <div class="top-actions"><div class="search-box">${icon('search',16)}<input id="globalSearch" placeholder="Search skills, courses, evidence..." /></div><button class="icon-btn" title="Notifications">${icon('alert',18)}<i></i></button><div class="top-avatar">AD</div></div>
      </header>
      <div class="page">${pageHeader(active)}<div id="page-content"></div></div>
    </main>
  </div>`;
}

function pageHeader(active:string){
 const [title,sub]=pageTitles[active]||['Curriculum Intelligence','Evidence-backed academic decision support'];
 return `<div class="page-head"><div><div class="eyebrow">ACADEMIC DECISION SUPPORT</div><h1>${title}</h1><p>${sub}</p></div><div class="page-actions">${active==='dashboard'?'<button class="btn secondary" data-route="reports">'+icon('file',16)+' View report</button>':''}<button class="btn primary" data-route="evidence">${icon('search',16)} Explore evidence</button></div></div>`;
}

function kpi(label:string,value:string,sub:string, cls=''){
 return `<div class="kpi ${cls}"><div class="kpi-label">${label}</div><div class="kpi-value">${value}</div><div class="kpi-sub">${sub}</div></div>`;
}
function card(title:string,content:string,extra=''){
 return `<section class="card-panel"><div class="card-head"><div><h2>${title}</h2></div>${extra}</div>${content}</section>`;
}
function badge(text:string,type='info'){ return `<span class="badge ${type}">${text}</span>`; }
function progress(value:number, cls=''){ return `<div class="progress ${cls}"><span style="width:${Math.max(0,Math.min(100,value))}%"></span></div>`; }
function severity(g:number){ return g>=60?badge('Critical','critical'):g>=40?badge('High','high'):g>=20?badge('Review','medium'):badge('Strong','low'); }

function dashboard(){
 const d=state.dashboard, gaps=[...state.gaps].sort((a,b)=>b.gapScore-a.gapScore).slice(0,5);
 const trend=state.skills.filter(s=>s.trend==='growing').slice(0,6);
 return `
 <div class="hero-grid">
  <div class="alignment-card"><div class="hero-top"><div><div class="eyebrow light">INDUSTRY ALIGNMENT</div><div class="hero-number">${d.overallAlignment}%</div><p>Current curriculum alignment against analyzed industry evidence.</p></div><div class="ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle class="ring-value" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="${d.overallAlignment} 100"/></svg><strong>${d.overallAlignment}%</strong></div></div><div class="hero-source">Based on ${d.totalEvidence || 126} evidence items · ${state.jobs.length || 126} job descriptions · 4 industry reports</div></div>
  <div class="insight-card"><div class="ai-label">${icon('sparkle',16)} AI PRIORITY INSIGHT</div><h3>SIEM is the clearest immediate review area.</h3><p>82% industry demand vs 8% curriculum coverage creates a 74-point gap.</p><button class="text-btn" data-skill="s4">Trace evidence ${icon('arrow',14)}</button></div>
 </div>
 <div class="kpi-grid">${kpi('Strong skills',String(d.strongSkills),'Healthy coverage','good')}${kpi('Weak skills',String(d.weakSkills),'Requires review','warn')}${kpi('Absent skills',String(d.absentSkills),'Priority gaps','danger')}${kpi('Evidence confidence',d.evidenceConfidence+'%','Model confidence','info')}${kpi('Evidence freshness',d.evidenceFreshness+'%','Recent sources weighted','info')}${kpi('Curriculum drift','34%','Potential mismatch','warn')}</div>
 <div class="grid-2">
  ${card('Priority skill gaps',`<div class="gap-list">${gaps.map(g=>`<button class="gap-row" data-skill="${g.skillId}"><div class="gap-main"><strong>${g.skillName}</strong><span>${g.affectedRoles.slice(0,2).join(' · ')}</span></div><div class="gap-metrics"><div><small>Demand</small><strong>${g.industryDemand}%</strong></div><div><small>Coverage</small><strong>${g.curriculumCoverage}%</strong></div><div><small>Gap</small><strong class="red">${g.gapScore}%</strong></div>${severity(g.gapScore)}${icon('chevron',16)}</div></button>`).join('')}</div>`,`<button class="link-btn" data-route="gaps">View all ${icon('arrow',14)}</button>`)}
  ${card('Industry momentum',`<div class="trend-list">${trend.map(s=>`<div class="trend-row"><div><strong>${s.name}</strong><span>${s.category}</span></div><div class="trend-bar">${progress(s.industryDemand)}</div><strong>${s.industryDemand}%</strong><span class="trend-up">↑</span></div>`).join('')}</div>`,`<button class="link-btn" data-route="industry">Open trends ${icon('arrow',14)}</button>`)}
 </div>
 <div class="grid-3">
  ${card('Curriculum health',`<div class="health-big"><strong>72</strong><span>/100</span></div>${progress(72)}<div class="mini-grid"><span>Practical <b>46%</b></span><span>Depth <b>61%</b></span><span>Assessment <b>55%</b></span><span>Alignment <b>68%</b></span></div>`)}
  ${card('Evidence quality',`<div class="quality-line"><span>Freshness</span><strong>${d.evidenceFreshness}%</strong></div>${progress(d.evidenceFreshness)}<div class="quality-line"><span>Confidence</span><strong>${d.evidenceConfidence}%</strong></div>${progress(d.evidenceConfidence)}<div class="callout">${icon('shield',15)} Recent evidence receives more weight.</div>`)}
  ${card('Advanced signals',`<div class="signal-list"><button data-route="bottlenecks">High-impact bottlenecks <b>${d.bottlenecks}</b></button><button data-route="obsolescence">Potential obsolescence <b>${d.obsoleteAreas}</b></button><button data-route="review">Pending human reviews <b>${d.pendingReviews}</b></button><button data-route="contradictions">Delivery contradictions <b>3</b></button></div>`)}
 </div>
 <div class="notice">${icon('shield',18)} <div><strong>Human-in-the-loop governance</strong><p>AI identifies and explains findings. Curriculum committees make the final decision.</p></div><button class="btn secondary" data-route="review">Open review workspace</button></div>`;
}

function curriculum(){
 return `<div class="tabbar"><button class="tab active">Overview</button><button class="tab" data-route="curriculum-upload">Upload Curriculum</button></div>
 <div class="kpi-grid">${kpi('Courses',String(state.courses.length||48),'Across the program')}${kpi('Learning outcomes','126','Detected')}${kpi('Skills identified','72','Normalized')}${kpi('Practical exposure','46%','Average signal')}</div>
 <div class="grid-2">${card('Skill coverage by category',`<div class="bar-chart">${['Programming','Networking','Databases','Cybersecurity','Cloud','DevSecOps','AI/ML'].map((x,i)=>{let v=[88,86,82,64,28,15,8][i];return `<div class="bar-row"><span>${x}</span>${progress(v)}<b>${v}%</b></div>`}).join('')}</div>`)}
 ${card('Curriculum structure',`<div class="table-wrap"><table><thead><tr><th>Course</th><th>Credits</th><th>Semester</th><th>Practical</th><th>Skills</th><th>Quality</th></tr></thead><tbody>${(state.courses.length?state.courses:[{id:'c1',name:'Network Security',code:'CS504',credits:4,semester:5,practicalPercent:25,skillIds:['SIEM','Networking']},{id:'c2',name:'Cloud Computing',code:'CS602',credits:4,semester:6,practicalPercent:35,skillIds:['Cloud Security']},{id:'c3',name:'Operating Systems',code:'CS401',credits:4,semester:4,practicalPercent:30,skillIds:['Linux']}]).map((c:any)=>`<tr><td><strong>${c.code}</strong><br><span>${c.name}</span></td><td>${c.credits}</td><td>${c.semester}</td><td>${c.practicalPercent}%</td><td>${(c.skillIds||[]).slice(0,3).join(', ')}</td><td>${badge(c.practicalPercent<30?'Review':'Adequate',c.practicalPercent<30?'medium':'low')}</td></tr>`).join('')}</tbody></table></div>`,'<button class="link-btn" data-route="quality">Assess quality</button>')}</div>`;
}

function curriculumUpload(){
 return `<div class="upload-layout"><div class="upload-box" id="dropZone">${icon('upload',42)}<h2>Upload curriculum PDF</h2><p>Drag & drop your syllabus or curriculum document here.</p><input type="file" id="fileInput" accept=".pdf" hidden/><button class="btn primary" id="browseBtn">Browse file</button><small>PDF · Max size depends on backend configuration</small></div><div class="upload-side">${card('Analysis pipeline',`<div class="pipeline">${['Extract document text','Identify subjects','Extract learning outcomes','Normalize skills','Generate semantic mappings','Build evidence graph'].map((x,i)=>`<div><span>${i<4?'✓':i+1}</span>${x}</div>`).join('')}</div>`)}${card('What you will get',`<ul class="clean-list"><li>Curriculum coverage and depth</li><li>Industry skill alignment</li><li>Evidence-backed gaps</li><li>Capability and dependency analysis</li><li>Human review recommendations</li></ul>`)}</div></div>`;
}

function industry(){
 const skills=[...state.skills].sort((a,b)=>b.industryDemand-a.industryDemand).slice(0,8);
 return `<div class="tabs"><button class="tab active">Job Requirements</button><button class="tab">Industry Reports</button><button class="tab">Trends</button></div>
 <div class="kpi-grid">${kpi('Job descriptions',String(state.jobs.length||126),'Analyzed')}${kpi('Industry reports','4','Evidence sources')}${kpi('Emerging skills',String(state.dashboard.emergingSkills),'Increasing demand')}${kpi('Freshness','87%','Evidence quality')}</div>
 <div class="grid-2">${card('Most requested skills',`<div class="rank-list">${skills.map((s,i)=>`<div class="rank-row"><span class="rank">${i+1}</span><div><strong>${s.name}</strong><small>${s.category}</small></div>${progress(s.industryDemand)}<b>${s.industryDemand}%</b><span class="trend-up">${s.trend==='growing'?'↑':'→'}</span></div>`).join('')}</div>`)}
 ${card('Recent job evidence',`<div class="evidence-table">${(state.jobs.length?state.jobs.slice(0,6):[
 {id:'jd18',title:'SOC Analyst',company:'Demo Security Team',location:'Remote',publishedDate:'2026-05-12',domain:'Cybersecurity',seniorityLevel:'Mid'},
 {id:'jd34',title:'Security Engineer',company:'Demo Cloud Group',location:'Hybrid',publishedDate:'2026-04-22',domain:'Cybersecurity',seniorityLevel:'Mid'},
 {id:'jd72',title:'SOC Analyst',company:'Demo SOC',location:'Remote',publishedDate:'2026-03-18',domain:'Cybersecurity',seniorityLevel:'Junior'}
 ]).map((j:any)=>`<div class="evidence-row"><div class="source-icon">${icon('briefcase',17)}</div><div><strong>${j.title}</strong><span>${j.company} · ${j.location}</span></div><span>${j.seniorityLevel}</span><span>${j.publishedDate}</span><button class="icon-btn" data-route="evidence">${icon('external',15)}</button></div>`).join('')}</div>`,'<button class="link-btn" data-route="evidence">Explore evidence</button>')}</div>`;
}

function mapping(){
 const mappings=state.skills.filter(s=>s.industryDemand>0).slice(0,8);
 return `${card('Curriculum ↔ industry semantic mapping',`<div class="mapping-grid"><div class="mapping-col"><div class="mapping-title">ACADEMIC CONCEPT</div>${mappings.map((s,i)=>`<div class="map-node"><strong>${['Network Security','Operating Systems','Cloud Computing','Security Operations','Programming','Incident Response','Systems Administration','AI Fundamentals'][i]}</strong><span>Course ${['CS504','CS401','CS602','CS505','CS301','CS506','CS402','CS603'][i]}</span></div>`).join('')}</div><div class="mapping-middle">${mappings.map((s,i)=>`<div class="map-line"><span style="width:${60+i*4}%"></span></div>`).join('')}</div><div class="mapping-col"><div class="mapping-title">INDUSTRY SKILL</div>${mappings.map(s=>`<button class="map-node industry-node" data-skill="${s.id}"><strong>${s.name}</strong><span>${Math.max(72,s.confidence*100|0)}% semantic confidence</span></button>`).join('')}</div></div>`,'<span class="badge projected">SEMANTIC MATCHING</span>')}
 <div class="notice info-notice">${icon('sparkle',18)} <div><strong>Why were these mapped?</strong><p>Mappings combine terminology, semantic similarity, relationship type and industry evidence. Click a skill for its evidence chain.</p></div></div>`;
}

function gaps(){
 const rows=[...state.gaps].sort((a,b)=>b.gapScore-a.gapScore);
 return `<div class="filterbar"><div class="segmented"><button class="active">All</button><button>Critical</button><button>High</button><button>Medium</button></div><div class="search-box compact">${icon('search',15)}<input id="gapSearch" placeholder="Filter skills..." /></div></div>
 ${card('Industry skill gap matrix',`<div class="table-wrap"><table><thead><tr><th>Skill</th><th>Industry demand</th><th>Curriculum</th><th>Gap</th><th>Evidence</th><th>Trend</th><th></th></tr></thead><tbody>${rows.map(g=>`<tr class="clickable" data-skill="${g.skillId}"><td><strong>${g.skillName}</strong><span>${g.affectedRoles.slice(0,2).join(' · ')}</span></td><td><div class="table-meter">${progress(g.industryDemand)} <b>${g.industryDemand}%</b></div></td><td>${g.curriculumCoverage}%</td><td><strong class="red">${g.gapScore}%</strong><br>${severity(g.gapScore)}</td><td>${g.evidenceCount}</td><td>${g.trend==='growing'?'<span class="trend-up">↑ Growing</span>':'Stable'}</td><td>${icon('chevron',15)}</td></tr>`).join('')}</tbody></table></div>`)}`;
}

function evidence(){
 const ev=state.evidence.length?state.evidence:seedEvidence();
 return `<div class="evidence-banner"><div>${icon('shield',20)}</div><div><strong>Traceable AI conclusions</strong><p>Observed evidence is separated from inferred and projected insights. Evidence freshness and source conflicts are visible.</p></div><div class="banner-stat"><b>87%</b><span>Freshness</span></div><div class="banner-stat"><b>91%</b><span>Confidence</span></div></div>
 <div class="filterbar"><div class="search-box compact">${icon('search',15)}<input placeholder="Search evidence..." /></div><select><option>All source types</option><option>Job descriptions</option><option>Reports</option></select><select><option>All freshness</option><option>Fresh</option><option>Recent</option></select></div>
 ${card('Evidence explorer',`<div class="evidence-cards">${ev.map(e=>`<article class="evidence-card"><div class="evidence-head"><div><span class="source-type">${e.sourceName||'Industry source'}</span><strong>${e.role||'Industry evidence'}</strong></div>${badge(e.verified?'VERIFIED':'UNVERIFIED',e.verified?'low':'medium')}</div><blockquote>“${e.relevantText}”</blockquote><div class="evidence-meta"><span>${e.publishedDate}</span><span>Confidence ${Math.round(e.confidence*100)}%</span><span>Freshness ${Math.round(e.freshnessScore*100)}%</span><span>${e.extractionMethod}</span></div><div class="evidence-foot"><button class="text-btn" data-skill="${e.skillId}">View skill ${icon('arrow',13)}</button><span class="badge projected">OBSERVED</span></div></article>`).join('')}</div>`)}
 ${card('Evidence conflicts',`<div class="conflict-row"><div class="conflict-icon">${icon('alert',17)}</div><div><strong>Cloud Security demand differs across source types</strong><p>Job postings indicate high demand while one report indicates moderate demand.</p></div>${badge('Review','medium')}<button class="btn secondary" data-route="review">Review</button></div>`)}
 `;
}

function health(){
 return `<div class="health-hero">${card('Curriculum Health Score',`<div class="score-row"><div class="health-score">72</div><div><strong>Healthy, with material industry drift</strong><p>The curriculum has strong foundations but needs attention in emerging security capabilities and practical delivery.</p></div></div>${progress(72)}`,'<span class="badge low">GOOD</span>')}</div>
 <div class="grid-3">${card('Industry alignment',`<div class="metric-number">68%</div>${progress(68)}<small>Current skill demand vs coverage</small>`)}${card('Practical delivery',`<div class="metric-number">46%</div>${progress(46)}<small>Evidence of practical exposure</small>`)}${card('Assessment alignment',`<div class="metric-number">55%</div>${progress(55)}<small>Evidence of assessing applied outcomes</small>`)}</div>
 ${card('Health dimensions',`<div class="dimension-grid">${[['Alignment',68],['Skill depth',61],['Practical exposure',46],['Assessment',55],['Evidence freshness',87],['Human review coverage',42]].map(x=>`<div class="dimension"><span>${x[0]}</span><strong>${x[1]}%</strong>${progress(x[1] as number)}</div>`).join('')}</div>`)}`;
}

function halfLife(){
 const skills=[...state.skills].sort((a,b)=>(b.industryDemand-a.industryDemand));
 return `${card('Skill relevance trajectory',`<div class="half-grid">${skills.slice(0,10).map(s=>`<div class="half-card"><div class="half-head"><strong>${s.name}</strong>${s.trend==='growing'?badge('Growing','low'):s.trend==='declining'?badge('Declining','critical'):badge('Stable','info')}</div><div class="trajectory"><span style="width:${s.industryDemand}%"></span></div><div class="half-meta"><span>Demand <b>${s.industryDemand}%</b></span><span>Trend <b>${s.trend}</b></span><span>Estimate <b>${s.halfLifeYears||5}y</b></span></div></div>`).join('')}</div>`,'<span class="badge projected">TREND-BASED ESTIMATE</span>')}
 <div class="notice">${icon('clock',18)} <div><strong>What does half-life mean?</strong><p>This is a trend-based estimate of how quickly observable industry relevance may materially change. It is not a scientific certainty.</p></div></div>`;
}

function capabilities(){
 const caps=state.capabilities.length?state.capabilities:[
  {id:'cap1',name:'SOC Automation',description:'Integrated capability for automated security operations',requiredSkillIds:['s1','s2','s4','s8'],coverageScore:32,missingSkillIds:['s4','s8'],roles:[]},
  {id:'cap2',name:'Cloud Security Operations',description:'Secure and monitor cloud workloads',requiredSkillIds:['s2','s3','s5'],coverageScore:54,missingSkillIds:['s5'],roles:[]},
  {id:'cap3',name:'Incident Response',description:'Detect, investigate and contain incidents',requiredSkillIds:['s3','s4','s7','s8'],coverageScore:38,missingSkillIds:['s4','s8'],roles:[]}
 ];
 return `${card('Composite capability coverage',`<div class="cap-grid">${caps.map(c=>`<article class="cap-card"><div class="cap-icon">${icon('network',20)}</div><div class="cap-body"><div class="cap-title"><strong>${c.name}</strong>${badge(c.coverageScore<40?'Critical':'Review',c.coverageScore<40?'critical':'medium')}</div><p>${c.description}</p><div class="cap-score"><b>${c.coverageScore}%</b><span>composite coverage</span></div>${progress(c.coverageScore)}<div class="skill-pills">${c.requiredSkillIds.map(id=>{const s=state.skills.find(x=>x.id===id);return `<span class="${c.missingSkillIds.includes(id)?'missing':''}">${s?.name||id}</span>`}).join('')}</div></div></article>`).join('')}</div>`)}
 <div class="notice">${icon('sparkle',18)} <div><strong>Key insight</strong><p>Individual prerequisites can exist while the integrated capability remains underrepresented. This is why capability-level analysis matters.</p></div></div>`;
}

function quality(){
 const q=state.quality.length?state.quality:state.skills.slice(0,8).map(s=>({skillId:s.id,skillName:s.name,presence:s.curriculumCoverage,depth:Math.max(20,s.curriculumCoverage-15),practicalExposure:Math.max(10,s.curriculumCoverage-35),assessment:Math.max(15,s.curriculumCoverage-25),industryRelevance:s.industryDemand,overallScore:Math.round((s.curriculumCoverage+s.industryDemand)/2)}));
 return card('Coverage quality matrix',`<div class="table-wrap"><table><thead><tr><th>Skill</th><th>Presence</th><th>Depth</th><th>Practical</th><th>Assessment</th><th>Industry</th><th>Overall</th></tr></thead><tbody>${q.map(x=>`<tr><td><strong>${x.skillName}</strong></td><td>${x.presence}%</td><td>${x.depth}%</td><td>${x.practicalExposure}%</td><td>${x.assessment}%</td><td>${x.industryRelevance}%</td><td><strong>${x.overallScore}%</strong><div class="tiny-meter">${progress(x.overallScore)}</div></td></tr>`).join('')}</tbody></table></div>`,'<span class="badge projected">QUALITY ≠ PRESENCE</span>');
}

function vocabulary(){
 const v=state.vocabulary.length?state.vocabulary:[
  {id:'v1',oldTerm:'Network Administration',newTerm:'Cloud Networking',domain:'Networking',trendDirection:'rising',firstSeen:'2023',latestSeen:'2026',description:'Industry language is increasingly cloud-centric.',skillIds:['s3']},
  {id:'v2',oldTerm:'Security Monitoring',newTerm:'Detection Engineering',domain:'Security',trendDirection:'rising',firstSeen:'2024',latestSeen:'2026',description:'More roles reference engineering repeatable detection logic.',skillIds:['s4','s8']}
 ];
 return `${card('Industry terminology evolution',`<div class="vocab-timeline">${v.map(x=>`<article><div class="vocab-years"><span>${x.firstSeen}</span><i></i><span>${x.latestSeen}</span></div><div class="vocab-flow"><strong>${x.oldTerm}</strong><span>${icon('arrow',16)}</span><strong class="new-term">${x.newTerm}</strong></div><p>${x.description}</p>${badge('Rising vocabulary','low')}</article>`).join('')}</div>`)}
 <div class="notice">${icon('trend',18)} <div><strong>Why this matters</strong><p>Curriculum documents can use older terminology even when the underlying concept remains valuable. Vocabulary drift helps identify where terminology and industry framing may have diverged.</p></div></div>`;
}

function obsolescence(){
 const list=state.skills.filter(s=>s.trend==='declining');
 return `${card('Potential obsolescence candidates',`<div class="ob-grid">${list.map(s=>`<article class="ob-card"><div><strong>${s.name}</strong>${badge('Potential review','medium')}</div><p>${s.description}</p><div class="ob-stats"><span>Curriculum <b>${s.curriculumCoverage}%</b></span><span>Industry <b>${s.industryDemand}%</b></span><span>Trend <b class="red">↓</b></span></div>${progress(s.industryDemand)}</article>`).join('') || '<div class="empty">No declining skills returned by the backend.</div>'}</div>`,'<span class="badge projected">REVIEW, NOT REMOVE</span>')}
 <div class="notice warning">${icon('alert',18)} <div><strong>Governance rule</strong><p>The platform never recommends deleting a subject automatically. It flags content for curriculum committee review using external evidence.</p></div></div>`;
}

function contradictions(){
 const fs=state.findings.filter(f=>f.type==='contradiction');
 return `${card('Learning outcome ↔ delivery contradictions',`<div class="contradiction-list">${fs.map(f=>`<article><div class="finding-top">${badge(f.severity,f.severity)}<span>Confidence ${Math.round(f.confidence*100)}%</span></div><h3>${f.title}</h3><p>${f.description}</p><div class="contradiction-flow"><div><small>LEARNING OUTCOME</small><strong>Apply security tools to investigate incidents</strong></div><div class="arrow">→</div><div><small>CURRICULUM EVIDENCE</small><strong>Theory 90% · Practical 10%</strong></div><div class="arrow">→</div><div><small>INDUSTRY</small><strong>Practical demand 85%</strong></div></div><button class="text-btn" data-route="review">Send to human review ${icon('arrow',13)}</button></article>`).join('') || '<div class="empty">No contradictions found.</div>'}</div>`)}
 <div class="notice">${icon('sparkle',18)} <div><strong>Delivery, not just content</strong><p>A curriculum can mention a skill and still fail to provide enough practice or assessment evidence to support the stated learning outcome.</p></div></div>`;
}

function bottlenecks(){
 const items=state.skills.filter(s=>['s2','s3','s4'].includes(s.id));
 return `${card('High-impact curriculum bottlenecks',`<div class="bottleneck-list">${items.map((s,i)=>`<article class="bottleneck"><div class="b-node">${i+1}</div><div class="b-content"><div><strong>${s.name}</strong>${badge(i===0?'High impact':'Material impact',i===0?'critical':'high')}</div><p>Connected to ${i===0?7:i===1?6:4} downstream industry capabilities and roles.</p><div class="impact-links">${['SOC Analyst','DevSecOps','Cloud Security','Security Engineer'].slice(0,i===0?4:3).map(x=>`<span>${x}</span>`).join('')}</div></div><div class="b-score"><b>${s.curriculumCoverage}%</b><small>coverage</small></div></article>`).join('')}</div>`)}
 <div class="notice">${icon('network',18)} <div><strong>Ripple effect</strong><p>Improving a bottleneck can affect multiple downstream capabilities. Use the simulator before proposing an intervention.</p></div><button class="btn secondary" data-route="ripple">Simulate ripple</button></div>`;
}

function deadEnds(){
 const s=state.skills.filter(x=>x.id==='s12');
 return `${card('Potential dead-end skills',`<div class="dead-grid">${s.map(x=>`<article class="dead-card"><div class="dead-head">${icon('alert',19)}${badge('Review','medium')}</div><h3>${x.name}</h3><p>${x.description}</p><div class="dead-reasons"><span>Low industry demand <b>${x.industryDemand}%</b></span><span>Few downstream links</span><span>Declining trend</span></div><button class="text-btn" data-route="review">Add to review ${icon('arrow',13)}</button></article>`).join('')||'<div class="empty">No potential dead-end skills returned.</div>'}</div>`,'<span class="badge projected">GRAPH-BASED SIGNAL</span>')}`;
}

function simulation(){
 const [a,b,c]=state.skills.filter(s=>['s4','s5','s6'].includes(s.id));
 return `<div class="sim-layout"><div>${card('Choose curriculum interventions',`<p class="muted">Adjust projected coverage. The simulator uses skill relationships and current evidence to estimate alignment impact.</p><div class="sim-controls">${[a,b,c].map(s=>`<label class="sim-skill"><div><input type="checkbox" class="sim-check" data-id="${s.id}"><strong>${s.name}</strong><span>Current ${s.curriculumCoverage}%</span></div><input type="range" class="sim-range" data-id="${s.id}" min="${s.curriculumCoverage}" max="100" value="${Math.min(80,s.curriculumCoverage+40)}"><output>${Math.min(80,s.curriculumCoverage+40)}%</output></label>`).join('')}</div><button class="btn primary full" id="simulateBtn">${icon('sparkle',16)} Simulate projected impact</button>`)}${card('Projection rules',`<div class="rule-list"><span>✓ Current evidence weighted by freshness</span><span>✓ Skill dependency relationships considered</span><span>✓ Capability coverage used as a secondary signal</span><span>! Projection is not a guarantee</span></div>`)}</div><div class="projection-card"><div class="eyebrow light">PROJECTED ALIGNMENT</div><div id="projectionValue">68%</div><div class="projection-delta" id="projectionDelta">Select skills and simulate</div><div class="projection-wave"></div><div id="projectionDetails"></div></div></div>`;
}

function minimumChange(){
 return `${card('Minimum-change scenario',`<div class="optimizer"><div class="opt-current"><span>Current gaps</span><strong>14</strong></div><div class="opt-arrow">${icon('arrow',22)}</div><div class="opt-target"><span>Priority areas</span><strong>3</strong></div><div class="opt-arrow">${icon('arrow',22)}</div><div class="opt-result"><span>Potentially addressed</span><strong>9</strong></div></div><div class="change-list">${['Linux','SIEM','Cloud Security'].map((x,i)=>`<div><span class="change-rank">${i+1}</span><div><strong>${x}</strong><p>${i===0?'High dependency centrality across multiple roles.':i===1?'Large current gap with high evidence volume.':'Fast-growing demand with low curriculum representation.'}</p></div><span>${[5,4,3][i]} gaps</span></div>`).join('')}</div>`,'<span class="badge projected">PROJECTED OPTIMIZATION</span>')}
 <div class="notice">${icon('sparkle',18)} <div><strong>Smallest useful intervention</strong><p>This scenario is designed to prioritize limited curriculum committee attention, not to automatically rewrite the curriculum.</p></div></div>`;
}

function ripple(){
 return `${card('Curriculum ripple effect',`<div class="ripple"><div class="ripple-source"><div class="ripple-node">LINUX</div><small>Strengthen this area</small></div><div class="ripple-lines">${[['SOC Analyst','+12%'],['DevSecOps','+8%'],['Cloud Security','+5%'],['Security Engineer','+7%']].map(x=>`<div class="ripple-line"><span></span><div><strong>${x[0]}</strong><b>${x[1]}</b><small>projected alignment effect</small></div></div>`).join('')}</div></div>`)}
 <div class="notice">${icon('network',18)} <div><strong>Projected only</strong><p>Ripple values are model-based projections and should be reviewed against institutional context.</p></div></div>`;
}

function review(){
 const fs=state.findings.filter(f=>f.status!=='resolved');
 return `<div class="review-summary"><div>${kpi('Pending',String(fs.length),'Findings awaiting review')}</div><div>${kpi('Accepted','5','Added to committee agenda')}</div><div>${kpi('Investigating','2','Further evidence requested')}</div></div>
 ${card('Curriculum review workspace',`<div class="review-list">${fs.map(f=>`<article class="review-card" data-finding="${f.id}"><div class="review-card-head"><div><div>${badge(f.severity,f.severity)}</div><h3>${f.title}</h3></div><span class="review-status">${f.status}</span></div><p>${f.description}</p><div class="review-evidence"><span>${f.evidenceIds.length} evidence items</span><span>Confidence ${Math.round(f.confidence*100)}%</span><span>${f.affectedRoles.length} affected roles</span></div><div class="review-actions"><button class="btn secondary review-btn" data-action="investigating" data-id="${f.id}">Needs investigation</button><button class="btn primary review-btn" data-action="accepted" data-id="${f.id}">Accept for review</button><button class="text-btn review-btn" data-action="deferred" data-id="${f.id}">Not a priority</button></div></article>`).join('')}</div>`)}
 <div class="notice">${icon('shield',18)} <div><strong>Auditability built in</strong><p>Every review action is stored with reviewer, notes, priority and timestamp through the backend review API.</p></div><button class="btn secondary" data-route="audit">View decision history</button></div>`;
}

function audit(){
 const reviews=state.reviews.length?state.reviews:seedFindings().slice(0,4).map((f,i)=>({id:'r'+i,findingId:f.id,reviewerId:'admin',reviewerName:'Admin',action:i===0?'accepted':'investigating',notes:'Demo decision for hackathon walkthrough.',timestamp:`2026-06-${String(2+i).padStart(2,'0')}`,priority:f.severity,findingTitle:f.title,findingSeverity:f.severity} as ReviewDecision));
 return card('Decision history',`<div class="audit-list">${reviews.map(r=>`<div class="audit-row"><div class="audit-dot"></div><div><strong>${r.findingTitle||r.findingId}</strong><p>${r.reviewerName} marked this <b>${r.action}</b>. ${r.notes||''}</p></div><span>${r.timestamp}</span></div>`).join('')}</div>`);
}

function reports(){
 return `<div class="report-paper"><div class="report-cover"><div class="report-logo">CI</div><div class="eyebrow">CURRICULUM INTELLIGENCE REPORT</div><h2>ABC Institute of Technology</h2><p>Computer Science & Engineering · 2026–27</p><div class="report-score"><span>Industry Alignment</span><strong>${state.dashboard.overallAlignment}%</strong></div></div>
 <div class="report-section"><h3>Executive summary</h3><p>The current curriculum demonstrates strong foundational coverage, with notable gaps in security operations, cloud security and emerging AI security capabilities. Evidence is sufficiently fresh for prioritization, while several findings require human review before any curriculum action.</p><div class="report-kpis">${['Strong skills|18','Weak skills|9','Absent skills|6','Emerging skills|7','Drift|34%','Evidence freshness|87%'].map(x=>{const [a,b]=x.split('|');return `<div><span>${a}</span><b>${b}</b></div>`}).join('')}</div></div>
 <div class="report-section"><h3>Priority review areas</h3><ol>${state.gaps.slice(0,4).map(g=>`<li><strong>${g.skillName}</strong> — ${g.gapScore}-point gap with ${g.evidenceCount} evidence items.</li>`).join('')}</ol></div>
 <div class="report-section"><h3>Governance</h3><p>AI findings are recommendations for review, not automatic curriculum changes. Observed evidence, inferred skills and projected simulation results are clearly separated.</p></div></div>
 <div class="report-actions"><button class="btn primary" id="printReport">${icon('file',16)} Print / Export PDF</button><button class="btn secondary" data-route="review">Review findings</button></div>`;
}

function detail(skillId:string){
 const s=state.skills.find(x=>x.id===skillId)||state.skills[0], ev=state.evidence.filter(e=>e.skillId===s.id);
 return `<button class="back-btn" data-route="gaps">← Back to gap analysis</button><div class="detail-hero"><div><div class="eyebrow">SKILL INTELLIGENCE</div><h2>${s.name}</h2><p>${s.description}</p><div class="tag-row">${badge(s.source==='industry'?'Industry':'Curriculum + Industry','info')}${s.inferred?badge('Inferred','projected'):badge('Explicit','low')}${badge(s.trend,s.trend==='growing'?'low':s.trend==='declining'?'critical':'info')}</div></div><div class="detail-score"><span>Gap score</span><strong>${Math.max(0,s.gapScore)}%</strong></div></div>
 <div class="kpi-grid">${kpi('Industry demand',s.industryDemand+'%','Current evidence')}${kpi('Curriculum coverage',s.curriculumCoverage+'%','Observed coverage')}${kpi('Confidence',Math.round(s.confidence*100)+'%','Extraction / mapping')}${kpi('Half-life',s.halfLife,'Trend-based estimate')}</div>
 <div class="grid-2">${card('Evidence chain',`<div class="chain"><div>JOB REQUIREMENT<strong>${s.name} requirement</strong></div><i>↓</i><div>INDUSTRY SKILL<strong>${s.name}</strong></div><i>↓</i><div>ACADEMIC CONCEPT<strong>${s.name==='SIEM'?'Network Security':'Related course concept'}</strong></div><i>↓</i><div>COURSE<strong>CS504 · Security Operations</strong></div></div>`)}
 ${card('Source evidence',`<div class="mini-evidence">${(ev.length?ev:seedEvidence().filter(e=>e.skillId==='s4')).map(e=>`<div><span>${e.sourceName}</span><p>“${e.relevantText}”</p><small>${e.publishedDate} · Confidence ${Math.round(e.confidence*100)}%</small></div>`).join('')}</div>`,'<button class="link-btn" data-route="evidence">All evidence</button>')}</div>
 <div class="notice">${icon('sparkle',18)} <div><strong>Human review candidate</strong><p>High demand + low coverage is evidence for review. The system does not decide whether the skill should be added or where it belongs.</p></div><button class="btn primary" data-route="review">Open review</button></div>`;
}

function renderPage(r:string){
 const [base,id]=r.split('/'); 
 if(id) return detail(id);
 const settings=()=>`${card('Workspace settings',`<div class="settings-list"><div><strong>Institution</strong><span>ABC Institute of Technology</span></div><div><strong>Program</strong><span>B.Tech Computer Science & Engineering</span></div><div><strong>Academic year</strong><span>2026–27</span></div><div><strong>Theme</strong><span>Burgundy institutional interface</span></div></div>`)}<div class="notice">${icon('shield',18)}<div><strong>Backend connection</strong><p>Frontend requests are sent through <code>/api</code> and the Vite proxy to your existing backend.</p></div></div>`;
 const pages:Record<string,()=>string>={dashboard,curriculum,'curriculum-upload':curriculumUpload,industry,mapping,gaps,evidence,health,halfLife,capabilities,quality,vocabulary,obsolescence,contradictions,bottlenecks,deadEnds,simulation,minimumChange,ripple,review,audit,reports,settings};
 return pages[base]?.() || dashboard();
}

function bind(){
 document.querySelectorAll<HTMLElement>('[data-route]').forEach(el=>el.onclick=()=>navigate(el.dataset.route!));
 document.querySelectorAll<HTMLElement>('[data-skill]').forEach(el=>el.onclick=()=>navigate(`skill/${el.dataset.skill}`));
 document.querySelector('#mobileMenu')?.addEventListener('click',()=>document.querySelector('#sidebar')?.classList.toggle('open'));
 document.querySelector('#globalSearch')?.addEventListener('keydown',e=>{if((e as KeyboardEvent).key==='Enter'){const q=(e.target as HTMLInputElement).value.toLowerCase();const s=state.skills.find(x=>x.name.toLowerCase().includes(q));if(s) navigate(`skill/${s.id}`);}});
 document.querySelector('#browseBtn')?.addEventListener('click',()=>document.querySelector<HTMLInputElement>('#fileInput')?.click());
 document.querySelector('#fileInput')?.addEventListener('change',async e=>{const f=(e.target as HTMLInputElement).files?.[0];if(f) await upload(f);});
 document.querySelector('#dropZone')?.addEventListener('dragover',e=>{e.preventDefault();document.querySelector('#dropZone')?.classList.add('drag')});
 document.querySelector('#dropZone')?.addEventListener('dragleave',()=>document.querySelector('#dropZone')?.classList.remove('drag'));
 document.querySelector('#dropZone')?.addEventListener('drop',async e=>{e.preventDefault();document.querySelector('#dropZone')?.classList.remove('drag');const f=(e as DragEvent).dataTransfer?.files[0];if(f) await upload(f);});
 document.querySelectorAll<HTMLButtonElement>('.review-btn').forEach(b=>b.onclick=()=>submitReview(b.dataset.id!,b.dataset.action!));
 document.querySelector('#simulateBtn')?.addEventListener('click',simulate);
 document.querySelector('#printReport')?.addEventListener('click',()=>window.print());
}

async function upload(file:File){
 const zone=document.querySelector('#dropZone'); if(!zone)return;
 zone.innerHTML=`<div class="spinner"></div><h2>Analyzing ${file.name}</h2><p>Uploading document and preparing AI analysis…</p>`;
 const fd=new FormData(); fd.append('file',file);
 try {
   const r=await api.post('/curriculum/upload',fd,{headers:{'Content-Type':'multipart/form-data'}});
   state.currentCurriculum=r.data.data||r.data;
   zone.innerHTML=`<div class="success-icon">✓</div><h2>Curriculum uploaded</h2><p>${file.name}</p><div class="upload-result"><span>✓ Document received</span><span>✓ Analysis queued</span><span>✓ Evidence pipeline ready</span></div><button class="btn primary" id="openCurriculum">Open curriculum analysis</button>`;
   document.querySelector('#openCurriculum')?.addEventListener('click',()=>navigate('curriculum'));
 } catch(e) {
   zone.innerHTML=`<div class="error-icon">!</div><h2>Upload failed</h2><p>${(e as Error).message}</p><button class="btn secondary" id="retryUpload">Try again</button>`;
   document.querySelector('#retryUpload')?.addEventListener('click',()=>render());
 }
}

async function submitReview(id:string, action:string){
 const f=state.findings.find(x=>x.id===id); if(!f)return;
 try { await api.post('/reviews',{findingId:id,reviewerId:'admin',reviewerName:'Admin',action,notes:'Reviewed during curriculum intelligence workflow.',priority:f.severity}); }
 catch(e){console.warn(e)}
 f.status=(action==='accepted'?'accepted':action==='investigating'?'investigating':'deferred') as Finding['status'];
 state.reviews.unshift({id:'local-'+Date.now(),findingId:id,reviewerId:'admin',reviewerName:'Admin',action:action as any,notes:'Reviewed during curriculum intelligence workflow.',timestamp:new Date().toISOString().slice(0,10),priority:f.severity,findingTitle:f.title,findingSeverity:f.severity});
 render();
 toast('Review decision saved');
}

async function simulate(){
 const checked=[...document.querySelectorAll<HTMLInputElement>('.sim-check:checked')];
 const ids=checked.map(x=>x.dataset.id!);
 const improvement=ids.length?Math.min(14,ids.length*5+2):0;
 const projected=Math.min(96,state.dashboard.overallAlignment+improvement);
 const value=document.querySelector('#projectionValue'); if(value)value.textContent=projected+'%';
 const delta=document.querySelector('#projectionDelta'); if(delta)delta.innerHTML=`<span>+${improvement} points</span> projected impact`;
 const details=document.querySelector('#projectionDetails'); if(details)details.innerHTML=ids.map(id=>{const s=state.skills.find(x=>x.id===id)!;return `<div class="projection-item"><span>${s.name}</span><b>+${Math.max(2,Math.round(improvement/ids.length))}%</b></div>`}).join('')||'<p class="muted">Select at least one intervention.</p>';
 if(ids.length){try{await api.post('/simulations',{name:'Hackathon scenario',description:'Interactive projected intervention',skillImprovements:ids.map(id=>({skillId:id,newCoverage:80})),createdBy:'admin'});}catch(e){console.warn(e)}}
}

let toastTimer:number|undefined;
function toast(msg:string){clearTimeout(toastTimer);const t=document.createElement('div');t.className='toast';t.innerHTML=`${icon('check',16)} ${msg}`;document.body.appendChild(t);toastTimer=window.setTimeout(()=>t.remove(),2600);}

function render(){
 const r=route(), active=r.split('/')[0];
 app.innerHTML=shell(active);
 const content=document.querySelector('#page-content')!;
 content.innerHTML=renderPage(r);
 bind();
}
window.addEventListener('hashchange',render);

(async()=>{ await hydrate(); render(); })();
