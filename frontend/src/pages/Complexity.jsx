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
import { complexityInfo } from '../lib/complexity.js';

export default function ComplexityPage({ algorithm, setAlgorithm }) {
  const item=complexityInfo[algorithm]||complexityInfo.bubble;
  return <PageMotion><PageHeader eyebrow="KNOWLEDGE BASE / BIG O" title="Complexity Center" description="Connect the algorithm's behavior with its time and space cost."/><div className="complexity-toolbar"><SelectField label="Select algorithm" value={algorithm} onChange={setAlgorithm} options={Object.entries(complexityInfo).map(([value,x])=>({value,label:x.name}))}/><span className="complexity-family">{item.family}</span></div><div className="complexity-main-grid"><Glass className="concept-panel"><div className="eyebrow">ALGORITHM IDEA</div><h2>{item.name}</h2><p className="concept-lead">{item.idea}</p><div className="code-window"><div className="code-window-top"><span/><span/><span/><small>PSEUDOCODE / LOGIC</small></div><div className="code-lines">{item.code.map((line,i)=><div className="code-line" key={i}><b>{String(i+1).padStart(2,'0')}</b><code>{line}</code></div>)}</div></div><div className="concept-pros-cons"><div><span className="eyebrow">STRENGTH</span><p>{item.pros}</p></div><div><span className="eyebrow">TRADE-OFF</span><p>{item.cons}</p></div></div><div className="use-case"><Target size={16}/><span><b>Good fit:</b> {item.use}</span></div></Glass><div className="complexity-side"><Glass><SectionTitle title="Complexity profile" detail="Asymptotic growth characteristics."/><div className="complexity-metrics"><div><span>BEST CASE</span><b>{item.best}</b></div><div><span>AVERAGE CASE</span><b>{item.average}</b></div><div><span>WORST CASE</span><b>{item.worst}</b></div><div><span>SPACE</span><b>{item.space}</b></div></div></Glass><Glass><SectionTitle title="Algorithm properties"/><div className="property-list"><div><span>Stable ordering</span><b className={item.stable==='Yes'?'good-text':'neutral-text'}>{item.stable}</b></div><div><span>In-place</span><b>{item.inplace}</b></div><div><span>Category</span><b>{item.family.split(' · ')[0]}</b></div></div></Glass></div></div><Glass className="big-o-note"><div className="big-o-symbol">O( )</div><div><h3>What does Big O describe?</h3><p>Big O notation describes how an algorithm's resource use grows as input size increases. It focuses on the growth trend rather than one specific machine's measured time.</p></div></Glass></PageMotion>;
}
