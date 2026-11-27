import React from 'react';
import {
  Activity, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, BarChart3, Binary,
  BookOpen, Boxes, BrainCircuit, Braces, Check, ChevronDown, ChevronLeft, ChevronRight,
  CircleHelp, Clock3, Code2, Compass, Cpu, Database, Download, FlaskConical, Gauge,
  GitBranch, Github, GraduationCap, Home, Layers3, LayoutDashboard, List, Menu, Network,
  Pause, Play, Plus, RefreshCw, RotateCcw, Search, Settings2, Shuffle, SkipBack,
  SkipForward, SlidersHorizontal, Sparkles, Square, Trophy, Upload, UserRound, X,
  Zap, Target, FileText, CircleDot, Workflow, Trash2, Eye, EyeOff, Save, CheckCircle2,
  AlertTriangle, Terminal, ChevronUp, MousePointer2, Command, TimerReset, Maximize2,
} from 'lucide-react';
import ArrayViz from '../components/ArrayViz.jsx';
import Metric from '../components/Metric.jsx';
import PageHeader from '../components/PageHeader.jsx';
import { api, algorithmNames } from '../lib/api.js';
import { PageMotion, Glass, ActionButton, SelectField, NumberField, EmptyState, SectionTitle, StepControls } from '../components/ui.jsx';

export default function DashboardPage({ values, history, backendOnline, onNavigate }) {
  const completed = new Set(history.map((item) => item.algorithm)).size;
  const quizStats = (() => { try { return JSON.parse(localStorage.getItem('av-quiz-stats') || '{}'); } catch { return {}; } })();
  const progressPct = Math.round((completed / 6) * 100);
  const quick = [
    { id: 'search', name: 'Search an array', sub: 'Linear & binary search', icon: Search, tone: 'violet' },
    { id: 'sorting', name: 'Sort a dataset', sub: 'Four sorting strategies', icon: SlidersHorizontal, tone: 'cyan' },
    { id: 'race', name: 'Start an algorithm race', sub: 'Compare the same input', icon: Zap, tone: 'amber' },
    { id: 'structures', name: 'Explore structures', sub: 'Nodes, links & operations', icon: Boxes, tone: 'mint' },
  ];
  return <PageMotion><PageHeader eyebrow="CONTROL CENTER / OVERVIEW" title="Your learning space" description="A live workspace for experimenting, measuring, and understanding." action={<span className={`system-status ${backendOnline ? 'online' : 'offline'}`}><i />{backendOnline ? 'Python engine connected' : 'Python engine offline'}</span>} />
    <div className="metric-grid four"><Metric label="DATA POINTS" value={values.length} hint="Current working dataset" icon={Database} /><Metric label="EXPERIMENTS" value={history.length} hint="Saved in this browser" icon={FlaskConical} tone="cyan" /><Metric label="ALGORITHMS USED" value={completed} hint="Unique algorithms tested" icon={Binary} tone="mint" /><Metric label="ENGINE STATUS" value={backendOnline ? 'Ready' : 'Offline'} hint="FastAPI · Python" icon={Cpu} tone="amber" /></div>
    <div className="dashboard-main-grid">
      <Glass className="quick-start-panel"><SectionTitle title="Quick start" detail="Jump straight into an experiment." /><div className="quick-grid">{quick.map((item) => <button key={item.id} className="quick-card" onClick={() => onNavigate(item.id)}><div className={`quick-icon ${item.tone}`}><item.icon size={19} /></div><div><strong>{item.name}</strong><span>{item.sub}</span></div><ArrowUpRight size={16} className="quick-arrow" /></button>)}</div></Glass>
      <Glass className="dataset-panel"><SectionTitle title="Working dataset" detail="Shared across algorithm labs." right={<button className="text-link" onClick={() => onNavigate('data')}>Edit data <ArrowRight size={14} /></button>} /><ArrayViz values={values} compact /><div className="dataset-meta"><span><b>{values.length}</b> elements</span><span><b>{values.length ? Math.min(...values) : '—'}</b> minimum</span><span><b>{values.length ? Math.max(...values) : '—'}</b> maximum</span></div></Glass>
    </div>
    <Glass className="progress-panel"><SectionTitle title="Learning progress" detail="Derived only from your actual activity in this browser." right={<button className="text-link" onClick={() => onNavigate('quiz')}>Take the quiz <ArrowRight size={14} /></button>} />
      <div className="progress-rows">
        <div className="progress-row"><span>Algorithms tried</span><div className="progress-track"><i style={{ width: `${progressPct}%` }} /></div><b>{completed} / 6</b></div>
        <div className="progress-row"><span>Experiments run</span><div className="progress-track"><i style={{ width: `${Math.min(100, history.length * 10)}%` }} /></div><b>{history.length}</b></div>
        <div className="progress-row"><span>Quiz best score</span><div className="progress-track"><i style={{ width: `${((quizStats.best || 0) / 12) * 100}%` }} /></div><b>{quizStats.best ?? 0} / 12</b></div>
      </div>
      <p className="subtle-note">Progress is computed from saved runs and quiz attempts — nothing here is invented. {quizStats.attempts ? `Quiz attempts: ${quizStats.attempts}.` : 'No quiz attempts yet.'}</p>
    </Glass>
    <Glass className="recent-panel"><SectionTitle title="Recent activity" detail="Your latest algorithm runs." right={<button className="text-link" onClick={() => onNavigate('workspace')}>Open workspace <ArrowRight size={14} /></button>} />
      {history.length ? <div className="activity-list">{history.slice(0,5).map((item) => <div className="activity-row" key={item.id}><div className="activity-icon"><Activity size={16} /></div><div className="activity-name"><strong>{algorithmNames[item.algorithm] || item.algorithm}</strong><span>{item.kind} · {new Date(item.createdAt).toLocaleString()}</span></div><div className="activity-stat"><strong>{item.metrics?.comparisons ?? '—'}</strong><span>comparisons</span></div><div className="activity-stat"><strong>{item.metrics?.executionTimeMs ?? '—'}<small>ms</small></strong><span>runtime</span></div></div>)}</div> : <EmptyState title="No experiments yet" detail="Run your first search or sort to create an activity trail." />}
    </Glass>
  </PageMotion>;
}
