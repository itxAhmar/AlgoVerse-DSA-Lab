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

export default function WorkspacePage({ values, setValues, history, setHistory, notify }) {
  const [saved,setSaved]=useState(()=>safeRead('av-saved-experiments',[])); const [name,setName]=useState('');
  useEffect(()=>localStorage.setItem('av-saved-experiments',JSON.stringify(saved)),[saved]);
  const save=()=>{const label=name.trim()||`Dataset · ${new Date().toLocaleDateString()}`;const item={id:Date.now(),name:label,values:[...values],createdAt:new Date().toISOString()};setSaved(prev=>[item,...prev]);setName('');notify('Experiment saved to My Workspace.');};
  const load=(item)=>{setValues(item.values);notify(`Loaded “${item.name}” into Data Lab.`);};
  return <PageMotion><PageHeader eyebrow="PERSONAL AREA / LOCAL STORAGE" title="My Workspace" description="Keep useful datasets and review the experiments completed in this browser."/><Glass className="workspace-save"><div><span className="eyebrow">SAVE CURRENT DATASET</span><h2>Keep this experiment close.</h2><p>Saved items stay in this browser's local storage. They are not uploaded to a server.</p></div><div className="save-controls"><label className="field"><span>Experiment name</span><input value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Negative values benchmark"/></label><ActionButton icon={Save} onClick={save}>Save dataset</ActionButton></div></Glass><div className="workspace-columns"><Glass><SectionTitle title="Saved datasets" detail={`${saved.length} saved experiments`}/>{saved.length?<div className="saved-list">{saved.map(item=><div className="saved-row" key={item.id}><div className="saved-symbol"><Database size={17}/></div><div className="saved-info"><strong>{item.name}</strong><span>{item.values.length} values · {new Date(item.createdAt).toLocaleString()}</span><small>{item.values.slice(0,10).join(', ')}{item.values.length>10?'…':''}</small></div><button className="icon-button" aria-label={`Load ${item.name}`} onClick={()=>load(item)}><Upload size={15}/></button><button className="icon-button danger-hover" aria-label={`Delete ${item.name}`} onClick={()=>setSaved(prev=>prev.filter(x=>x.id!==item.id))}><Trash2 size={15}/></button></div>)}</div>:<EmptyState title="No saved datasets" detail="Save your current working dataset to reuse it in another session."/>}</Glass><Glass><SectionTitle title="Learning history" detail={`${history.length} recorded runs`} right={<button className="text-link" onClick={()=>{setHistory([]);notify('Activity history cleared.');}}>Clear history</button>}/>{history.length?<div className="saved-list">{history.slice(0,12).map(item=><div className="saved-row" key={item.id}><div className="saved-symbol"><Activity size={17}/></div><div className="saved-info"><strong>{algorithmNames[item.algorithm]||item.algorithm}</strong><span>{item.kind} · {new Date(item.createdAt).toLocaleString()}</span><small>{item.metrics?.comparisons??0} comparisons · {item.metrics?.executionTimeMs??0} ms</small></div></div>)}</div>:<EmptyState title="Your history starts here" detail="Completed experiments will be listed here."/>}</Glass></div></PageMotion>;
}
