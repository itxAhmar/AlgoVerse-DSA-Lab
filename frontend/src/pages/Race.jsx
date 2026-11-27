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

export default function RacePage({ values, runRace, raceResult, selected, setSelected, busy, history }) {
  const options=['bubble','selection','merge','quick'];
  return <PageMotion><PageHeader eyebrow="ALGORITHM STUDIO / BENCHMARK" title="Algorithm Race" description="Same dataset. Independent copies. Different strategies." action={<span className="data-count-pill"><Trophy size={14}/>Live benchmark</span>} />
    <Glass className="race-setup"><div className="race-setup-copy"><div className="eyebrow">BENCHMARK CONFIGURATION</div><h2>Who finishes the work?</h2><p>Choose at least two sorting algorithms. Each receives an identical copy of the same input.</p></div><div className="race-algorithm-picks">{options.map((id)=>{const Icon=id==='bubble'?CircleDot:id==='selection'?Target:id==='merge'?GitBranch:Zap;return <label key={id} className={`race-pick ${selected.includes(id)?'chosen':''}`}><input type="checkbox" checked={selected.includes(id)} onChange={(e)=>setSelected(e.target.checked?[...selected,id]:selected.filter(x=>x!==id))}/><Icon size={17}/><span>{algorithmNames[id]}</span>{selected.includes(id)&&<Check size={15}/>}</label>;})}</div><div className="race-setup-footer"><span>{values.length} values · {selected.length} algorithms selected</span><ActionButton icon={Zap} onClick={runRace} disabled={busy||selected.length<2||!values.length}>{busy?'Benchmarking…':'Start race'}</ActionButton></div></Glass>
    {raceResult?<><div className="race-winner"><div className="winner-emblem"><Trophy size={23}/></div><div><span className="eyebrow">LOWEST MEAN EXECUTION TIME IN THIS RUN</span><h2>{algorithmNames[raceResult.winner]}</h2><p>Winner for this measured run. Timings can vary with system load and dataset size.</p></div><div className="winner-ribbon">WINNER</div></div><div className="race-results-grid">{raceResult.results.map((r,index)=><Glass className={`race-result-card ${r.algorithm===raceResult.winner?'race-result-winner':''}`} key={r.algorithm}><div className="race-rank">{r.algorithm===raceResult.winner?<Trophy size={15}/>:`0${index+1}`}<span>{r.algorithm===raceResult.winner?'FASTEST':'RUNNER'}</span></div><h3>{algorithmNames[r.algorithm]}</h3><div className="race-time">{r.metrics.meanExecutionTimeMs}<small>ms avg</small></div><div className="race-bars"><div style={{width:`${Math.max(4,100*r.metrics.meanExecutionTimeMs/Math.max(...raceResult.results.map(x=>x.metrics.meanExecutionTimeMs),0.001))}%`}}/></div><div className="race-stat-grid"><span>Comparisons <b>{r.metrics.comparisons}</b></span><span>Swaps <b>{r.metrics.swaps}</b></span><span>Writes <b>{r.metrics.arrayWrites}</b></span><span>Run samples <b>{r.metrics.benchmarkRuns}</b></span></div></Glass>)}</div><div className="inline-info"><AlertTriangle size={15}/><span>{raceResult.note}</span></div></>:<Glass><EmptyState title="The track is ready" detail="Select algorithms and start a race to see measured results, operation counts, and the run winner." icon={Trophy}/></Glass>}
  </PageMotion>;
}
