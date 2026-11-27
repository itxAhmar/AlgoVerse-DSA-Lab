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

export default function ComparisonPage({ values, selected, setSelected, runComparison, comparisonResult, busy, target, setTarget }) {
  const options=['linear','binary','bubble','selection','merge','quick'];
  const rows=[['Time · best','best'],['Time · average','average'],['Time · worst','worst'],['Auxiliary space','space'],['Stable','stable'],['In-place','inplace']];
  return <PageMotion><PageHeader eyebrow="KNOWLEDGE BASE / SIDE BY SIDE" title="Comparison Center" description="Compare up to six searching and sorting algorithms, their complexity, and measured work."/><Glass className="comparison-config"><SectionTitle title="Choose algorithms" detail="Select between two and six strategies. Search and sort have different goals."/><div className="compare-picks">{options.map((x)=><label className={`compare-chip ${selected.includes(x)?'selected':''}`} key={x}><input type="checkbox" checked={selected.includes(x)} disabled={!selected.includes(x)&&selected.length>=6} onChange={(e)=>setSelected(e.target.checked?[...selected,x]:selected.filter(v=>v!==x))}/><span>{algorithmNames[x]}</span>{selected.includes(x)&&<Check size={14}/>}</label>)}</div><div className="comparison-run-row"><NumberField label="Search target (for search algorithms)" value={target} onChange={setTarget}/><span className="subtle-note">{values.length} values in shared dataset · {selected.length}/6 selected</span><ActionButton icon={Activity} onClick={runComparison} disabled={busy||selected.length<2||!values.length}>{busy?'Measuring…':'Run comparison'}</ActionButton></div></Glass><Glass className="comparison-table-panel"><SectionTitle title="Complexity matrix" detail="Standard theoretical complexity and algorithm properties."/><div className="table-scroll"><table className="data-table"><thead><tr><th>Property</th>{selected.map((x)=><th key={x}>{algorithmNames[x]}</th>)}</tr></thead><tbody>{rows.map(([label,key])=><tr key={key}><td>{label}</td>{selected.map((x)=><td key={x}>{complexityInfo[x][key]}</td>)}</tr>)}</tbody></table></div></Glass>{comparisonResult&&<><Glass className="comparison-table-panel"><SectionTitle title="Measured execution" detail={`Python engine · ${comparisonResult.runs} timing samples per algorithm.`}/><div className="table-scroll"><table className="data-table"><thead><tr><th>Algorithm</th><th>Task</th><th>Comparisons</th><th>Swaps</th><th>Writes</th><th>Memory / depth</th><th>Mean time</th></tr></thead><tbody>{comparisonResult.results.map(r=><tr key={r.algorithm}><td><b>{algorithmNames[r.algorithm]}</b></td><td>{r.taskType}</td><td>{r.metrics.comparisons}</td><td>{r.metrics.swaps}</td><td>{r.metrics.arrayWrites}</td><td>{r.metrics.auxiliarySpace??0} / {r.metrics.maxRecursionDepth??'—'}</td><td>{r.metrics.meanExecutionTimeMs} ms</td></tr>)}</tbody></table></div></Glass><div className="inline-info"><AlertTriangle size={15}/><span>{comparisonResult.note}</span></div></>}</PageMotion>;
}
