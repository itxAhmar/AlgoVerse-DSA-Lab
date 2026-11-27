import React, { Suspense, lazy, useState } from 'react';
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

const Array3D = lazy(() => import('../components/three/Array3D.jsx'));

export default function SearchLabPage({ values, runSearch, searchResult, activeRun, stepIndex, setStepIndex, playing, setPlaying, target, setTarget, searchAlgorithm, setSearchAlgorithm, autoSort, setAutoSort, busy }) {
  const result = searchResult;
  const step = result?.steps?.[stepIndex];
  const view = step?.array || result?.arrayUsed || values;
  const [viewMode, setViewMode] = useState('2d');
  const activeIdx = step?.indices?.length ? [step.indices[step.type === 'midpoint' ? 1 : 0]].filter((i) => i >= 0) : [];
  const secondaryIdx = searchAlgorithm === 'binary' && step?.indices?.length === 3 ? [step.indices[0], step.indices[2]] : [];
  const codeLines = complexityInfo[searchAlgorithm]?.code || [];
  return <PageMotion><PageHeader eyebrow="ALGORITHM STUDIO / SEARCH" title="Searching Lab" description="Trace how a target is discovered — or why it is not there." action={<span className="data-count-pill"><Search size={14} />{searchAlgorithm==='linear'?'Sequential':'Divide & conquer'}</span>} />
    <div className="lab-toolbar"><SelectField label="Algorithm" value={searchAlgorithm} onChange={setSearchAlgorithm} options={[{value:'linear',label:'Linear search'},{value:'binary',label:'Binary search'}]} /><NumberField label="Target value" value={target} onChange={setTarget} placeholder="Find a number" /><div className="toolbar-action"><ActionButton icon={Search} onClick={runSearch} disabled={busy || !values.length}>{busy?'Running…':'Run search'}</ActionButton></div></div>
    {searchAlgorithm==='binary' && <div className="inline-info"><AlertTriangle size={15}/><span>Binary search needs sorted input. {autoSort?'The Python engine sorts a copy and preserves your original dataset.':'Auto-sort is off; results are only valid if your data is already sorted.'}</span><label className="toggle-label"><input type="checkbox" checked={autoSort} onChange={(e)=>setAutoSort(e.target.checked)} /> Auto-sort copy</label></div>}
    <div className="lab-two-column"><Glass className="visualizer-panel"><SectionTitle title="Search visualization" detail={result ? `Step ${stepIndex+1} of ${result.steps.length}` : 'Run a search to begin the trace.'} right={<div className="viz-toggle" role="group" aria-label="Visualization mode"><button className={viewMode==='2d'?'active':''} onClick={()=>setViewMode('2d')}>2D bars</button><button className={viewMode==='3d'?'active':''} onClick={()=>setViewMode('3d')}>3D blocks</button></div>} />{viewMode==='3d' ? <Suspense fallback={<ArrayViz values={view} active={activeIdx} secondary={secondaryIdx} />}><Array3D values={view} active={activeIdx} secondary={secondaryIdx} foundIndex={result?.found ? result.index : -1} /></Suspense> : <ArrayViz values={view} active={activeIdx} secondary={secondaryIdx} />}<div className="visual-legend"><span><i className="legend-dot violet-dot"/>Current index</span><span><i className="legend-dot cyan-dot"/>Search boundary</span><span><i className="legend-dot mint-dot"/>Found</span></div>
      {result ? <><div className="step-message"><span className="step-tag">{step?.type || 'READY'}</span><p>{step?.message || 'Search completed.'}</p></div><StepControls count={result.steps.length} index={stepIndex} setIndex={setStepIndex} playing={playing} setPlaying={setPlaying}/></> : <EmptyState title="Waiting for a target" detail="Choose a search method, enter the target, and run the trace." />}
      <div className="code-window lab-code"><div className="code-window-top"><span/><span/><span/><small>PSEUDOCODE / {algorithmNames[searchAlgorithm]?.toUpperCase()}</small></div><div className="code-lines">{codeLines.map((line,i)=><div className="code-line" key={i}><b>{String(i+1).padStart(2,'0')}</b><code>{line}</code></div>)}</div></div>
    </Glass><Glass className="search-readout"><SectionTitle title="Search readout" detail="What the engine found." />{result ? <><div className={`result-banner ${result.found?'result-success':'result-fail'}`}><div>{result.found?<CheckCircle2 size={19}/>:<CircleHelp size={19}/>}</div><div><strong>{result.found?'Target found':'Target not found'}</strong><span>{result.found?`Index ${result.index}${result.sortedForSearch?' in the sorted copy':''}`:'No matching value in the dataset'}</span></div></div><div className="metric-grid two"><Metric label="COMPARISONS" value={result.metrics.comparisons} icon={Target}/><Metric label="ITERATIONS" value={result.metrics.iterations} icon={RefreshCw} tone="cyan"/><Metric label="RUNTIME" value={`${result.metrics.executionTimeMs} ms`} icon={Clock3} tone="mint"/><Metric label="ARRAY WRITES" value={result.metrics.arrayWrites} icon={Database} tone="amber"/></div><div className="trace-list"><strong>Trace log</strong>{result.steps.slice(0,6).map((s,i)=><div className={`trace-row ${i===stepIndex?'selected':''}`} key={i}><b>{String(i+1).padStart(2,'0')}</b><span>{s.message}</span></div>)}</div></> : <EmptyState title="No results yet" detail="The result summary and operation metrics will appear after execution." icon={Activity}/>}</Glass></div>
  </PageMotion>;
}
