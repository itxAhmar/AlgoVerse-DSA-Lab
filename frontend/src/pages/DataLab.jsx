import React, { useEffect, useState } from 'react';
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
import { safeRead } from '../lib/data.js';

export default function DataLabPage({ values, setValues, notify }) {
  // The original dataset is preserved separately from the working copy, so
  // sorting / shuffling in the labs never destroys the input you started with.
  const [original, setOriginal] = useState(() => safeRead('av-dataset-original', values));
  useEffect(() => { localStorage.setItem('av-dataset-original', JSON.stringify(original)); }, [original]);
  const [manual, setManual] = useState(values.join(', '));
  const [randomCount, setRandomCount] = useState('12');
  const [randomMin, setRandomMin] = useState('-10');
  const [randomMax, setRandomMax] = useState('50');
  const [entry, setEntry] = useState('');
  useEffect(() => setManual(values.join(', ')), [values]);
  const replace = (next) => { setValues(next); setManual(next.join(', ')); };
  const parseManual = () => {
    const parts = manual.split(/[ ,;\n\t]+/).filter(Boolean);
    const parsed = parts.map(Number);
    if (!parsed.length || parsed.some((n) => !Number.isInteger(n) || Math.abs(n) > 1000000)) { notify('Enter a comma-separated list of whole numbers.', 'error'); return; }
    if (parsed.length > 500) { notify('The lab supports up to 500 values per dataset.', 'error'); return; }
    replace(parsed); notify(`Loaded ${parsed.length} values into the Data Lab.`);
  };
  const add = () => { const n = Number(entry); if (entry.trim() === '' || !Number.isInteger(n)) return notify('Enter a whole number to add.', 'error'); if (values.length >= 500) return notify('Dataset limit reached (500).', 'error'); replace([...values, n]); setEntry(''); };
  const randomize = () => { const count = Math.max(1, Math.min(100, Number(randomCount) || 12)); let min = Number(randomMin), max = Number(randomMax); if (!Number.isFinite(min) || !Number.isFinite(max) || min > max) return notify('Check the random range: minimum must not exceed maximum.', 'error'); replace(Array.from({length:count}, () => Math.floor(Math.random()*(max-min+1))+min)); notify(`Generated ${count} random values.`); };
  const presets = {
    random: [24, 9, 37, 12, 5, 31, 18, 42], sorted: [3, 7, 11, 16, 21, 28, 34, 41], reversed: [41, 34, 28, 21, 16, 11, 7, 3], duplicates: [8, 3, 8, 1, 3, 8, 5, 1], negative: [-18, 7, -3, 14, 0, -9, 22, -1], nearly: [2, 4, 3, 8, 10, 9, 14, 17],
  };
  return <PageMotion><PageHeader eyebrow="INPUT STUDIO / DATASET" title="Data Lab" description="Shape the exact input your algorithms will work on." action={<span className="data-count-pill"><Database size={14} />{values.length} / 500 values</span>} />
    <div className="data-lab-grid">
      <div className="data-main-column">
        <Glass><SectionTitle title="Your working dataset" detail="Values are shared with the searching, sorting, and race labs." right={<button className="icon-button danger-hover" aria-label="Clear dataset" onClick={() => { replace([]); notify('Dataset cleared.'); }}><Trash2 size={16} /></button>} />
          <ArrayViz values={values} />
          <div className="dataset-meta"><span><b>{values.length}</b> elements</span><span><b>{values.length ? Math.min(...values) : '—'}</b> min</span><span><b>{values.length ? Math.max(...values) : '—'}</b> max</span><span><b>{values.length ? (values.reduce((a,b)=>a+b,0)/values.length).toFixed(1) : '—'}</b> average</span></div>
        </Glass>
        <Glass><SectionTitle title="Manual input" detail="Use commas, spaces, or new lines between whole numbers." /><label className="field"><span>Dataset values</span><textarea rows="4" value={manual} onChange={(e) => setManual(e.target.value)} placeholder="e.g. 24, 9, 37, 12, 5" /></label><div className="control-row"><ActionButton icon={Upload} onClick={parseManual}>Load dataset</ActionButton><ActionButton variant="outline" icon={RotateCcw} onClick={() => setManual(values.join(', '))}>Revert draft</ActionButton></div>
        </Glass>
        <Glass><SectionTitle title="Element controls" detail="Append a value or remove an element by index." /><div className="inline-controls"><div className="field-grow"><NumberField label="New value" value={entry} onChange={setEntry} placeholder="e.g. 27" /></div><ActionButton icon={Plus} onClick={add}>Add value</ActionButton></div><div className="element-chips">{values.map((v,i)=><span className="element-chip" key={`${i}-${v}`}><b>{v}</b><small>#{i}</small><button onClick={() => { replace(values.filter((_,idx)=>idx!==i)); notify(`Removed item at index ${i}.`); }} aria-label={`Remove value at index ${i}`}><X size={12} /></button></span>)}</div></Glass>
      </div>
      <div className="data-side-column">
        <Glass><SectionTitle title="Random generator" detail="Build a custom dataset in seconds." /><div className="form-stack"><NumberField label="Number of elements" value={randomCount} onChange={setRandomCount} min={1} max={100} /><div className="two-fields"><NumberField label="Minimum" value={randomMin} onChange={setRandomMin} /><NumberField label="Maximum" value={randomMax} onChange={setRandomMax} /></div><ActionButton icon={Shuffle} onClick={randomize}>Generate random data</ActionButton></div></Glass>
        <Glass><SectionTitle title="Dataset presets" detail="Test algorithms against known patterns." /><div className="preset-list">{Object.entries(presets).map(([key,arr])=><button key={key} className="preset-row" onClick={() => { replace(arr); notify(`${key[0].toUpperCase()+key.slice(1)} dataset loaded.`); }}><div><strong>{key[0].toUpperCase()+key.slice(1)}</strong><span>{arr.length} elements · {key==='duplicates'?'Repeated values':key==='negative'?'Includes negatives':key==='nearly'?'Nearly ordered':'Patterned input'}</span></div><ArrowRight size={15} /></button>)}</div></Glass>
        <Glass><SectionTitle title="Arrange & reset" detail="Transform the current values." /><div className="preset-actions"><ActionButton size="small" variant="outline" icon={ArrowUpRight} onClick={() => replace([...values].sort((a,b)=>a-b))}>Sort ascending</ActionButton><ActionButton size="small" variant="outline" icon={ArrowDownRight} onClick={() => replace([...values].sort((a,b)=>b-a))}>Sort descending</ActionButton><ActionButton size="small" variant="outline" icon={Shuffle} onClick={() => replace([...values].sort(()=>Math.random()-.5))}>Shuffle</ActionButton><ActionButton size="small" variant="ghost" icon={RotateCcw} onClick={() => replace([24,11,42,7,31,18,36])}>Reset sample</ActionButton></div></Glass>
        <Glass><SectionTitle title="Original dataset" detail="Preserved separately from the working copy — labs never mutate it." /><p className="subtle-note">Original: {original.length ? original.join(', ') : '—'}</p><div className="preset-actions"><ActionButton size="small" variant="outline" icon={RotateCcw} onClick={() => { replace([...original]); notify('Restored the original dataset.'); }}>Restore original</ActionButton><ActionButton size="small" variant="ghost" icon={Save} onClick={() => { setOriginal([...values]); notify('Current values saved as the original dataset.'); }}>Save current as original</ActionButton></div></Glass>
      </div>
    </div>
  </PageMotion>;
}
