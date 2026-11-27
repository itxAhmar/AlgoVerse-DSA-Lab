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
import { BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, Legend, AreaChart, Area } from 'recharts';
import ArrayViz from '../components/ArrayViz.jsx';
import Metric from '../components/Metric.jsx';
import PageHeader from '../components/PageHeader.jsx';
import { api, algorithmNames } from '../lib/api.js';
import { PageMotion, Glass, ActionButton, SelectField, NumberField, EmptyState, SectionTitle, StepControls } from '../components/ui.jsx';
import { complexityInfo } from '../lib/complexity.js';

const Array3D = lazy(() => import('../components/three/Array3D.jsx'));

export default function SortingLabPage({ values, algorithm, setAlgorithm, runSort, activeRun, stepIndex, setStepIndex, playing, setPlaying, busy, onExplore }) {
  const result=activeRun?.kind==='sort'?activeRun.result:null;
  const step=result?.steps?.[stepIndex];
  const [viewMode, setViewMode] = useState('2d');
  const codeLines = complexityInfo[algorithm]?.code || [];
  return <PageMotion><PageHeader eyebrow="ALGORITHM STUDIO / SORT" title="Sorting Lab" description="Watch disorder turn into order, one operation at a time." action={<span className="data-count-pill"><SlidersHorizontal size={14}/>{values.length} elements</span>} />
    <div className="lab-toolbar"><SelectField label="Sorting algorithm" value={algorithm} onChange={setAlgorithm} options={[{value:'bubble',label:'Bubble sort'},{value:'selection',label:'Selection sort'},{value:'merge',label:'Merge sort'},{value:'quick',label:'Quick sort'}]} /><div className="toolbar-readonly"><span>INPUT DATASET</span><b>{values.join(' · ') || 'Empty'}</b></div><div className="toolbar-action"><ActionButton icon={Play} onClick={runSort} disabled={busy || !values.length}>{busy?'Processing…':'Run algorithm'}</ActionButton></div></div>
    <div className="lab-two-column"><Glass className="visualizer-panel"><SectionTitle title="Sorting visualization" detail={result?`${algorithmNames[result.algorithm]} · step ${stepIndex+1}`:'Choose an algorithm and run it.'} right={<div className="viz-toggle" role="group" aria-label="Visualization mode"><button className={viewMode==='2d'?'active':''} onClick={()=>setViewMode('2d')}>2D bars</button><button className={viewMode==='3d'?'active':''} onClick={()=>setViewMode('3d')}>3D blocks</button></div>} />{viewMode==='3d' ? <Suspense fallback={<ArrayViz values={step?.array || result?.sortedArray || values} active={step?.indices || []} />}><Array3D values={step?.array || result?.sortedArray || values} active={step?.indices || []} /></Suspense> : <ArrayViz values={step?.array || result?.sortedArray || values} active={step?.indices || []} />}<div className="visual-legend"><span><i className="legend-dot violet-dot"/>Compared / active</span><span><i className="legend-dot cyan-dot"/>Pivot / selected</span><span><i className="legend-dot mint-dot"/>Finalized position</span></div>{result?<><div className="step-message"><span className="step-tag">{step?.type || 'COMPLETE'}</span><p>{step?.message || 'Sorting is complete.'}</p></div><StepControls count={result.steps.length} index={stepIndex} setIndex={setStepIndex} playing={playing} setPlaying={setPlaying}/><div className="control-row"><ActionButton variant="outline" icon={Workflow} onClick={onExplore}>Open Step Explorer</ActionButton><span className="subtle-note">{result.steps.length} recorded states</span></div></>:<EmptyState title="Ready to sort" detail="Your array will update after each comparison, swap, merge, or partition."/>}
      <div className="code-window lab-code"><div className="code-window-top"><span/><span/><span/><small>PSEUDOCODE / {algorithmNames[algorithm]?.toUpperCase()}</small></div><div className="code-lines">{codeLines.map((line,i)=><div className="code-line" key={i}><b>{String(i+1).padStart(2,'0')}</b><code>{line}</code></div>)}</div></div></Glass>
      <Glass className="sorting-metrics"><SectionTitle title="Execution metrics" detail="Measured by the Python algorithm engine." />{result?<><div className="metric-grid two"><Metric label="COMPARISONS" value={result.metrics.comparisons} icon={Target}/><Metric label="SWAPS" value={result.metrics.swaps} icon={RefreshCw} tone="cyan"/><Metric label="ARRAY WRITES" value={result.metrics.arrayWrites} icon={Database} tone="mint"/><Metric label="ITERATIONS" value={result.metrics.iterations} icon={Activity} tone="amber"/></div><div className="result-banner result-success"><CheckCircle2 size={18}/><div><strong>Sorted output ready</strong><span>{result.sortedArray.join(', ')}</span></div></div><div className="metric-detail-list"><div><span>Execution time</span><b>{result.metrics.executionTimeMs} ms</b></div><div><span>Maximum recursion depth</span><b>{result.metrics.maxRecursionDepth ?? '—'}</b></div><div><span>Auxiliary space estimate</span><b>{result.metrics.auxiliarySpace ?? 0} units</b></div></div></>:<EmptyState title="Metrics are waiting" detail="Run a sorting algorithm to collect real operation counts." icon={BarChart3}/>}</Glass></div>
  </PageMotion>;
}
