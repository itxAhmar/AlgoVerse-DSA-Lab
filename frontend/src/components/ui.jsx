import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Pause, Play, RotateCcw, SkipBack, SkipForward, FlaskConical } from 'lucide-react';

export function PageMotion({ children }) {
  return <motion.div className="page-motion" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.24, ease: 'easeOut' }}>{children}</motion.div>;
}
export function Glass({ className = '', children }) { return <section className={`glass-panel ${className}`}>{children}</section>; }
export function ActionButton({ children, icon: Icon, variant = 'primary', onClick, disabled = false, size = 'normal', title }) {
  return <button className={`button button-${variant} button-${size}`} onClick={onClick} disabled={disabled} title={title}>{Icon && <Icon size={16} />}{children}</button>;
}
export function SelectField({ label, value, onChange, options }) {
  return <label className="field"><span>{label}</span><div className="select-wrap"><select value={value} onChange={(event) => onChange(event.target.value)}>{options.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</select><ChevronDown size={15} /></div></label>;
}
export function NumberField({ label, value, onChange, placeholder = 'Enter a number', min = -1000000, max = 1000000 }) {
  return <label className="field"><span>{label}</span><input type="number" value={value} min={min} max={max} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} /></label>;
}
export function EmptyState({ title, detail, icon: Icon = FlaskConical }) {
  return <div className="empty-state"><div className="empty-icon"><Icon size={21} /></div><strong>{title}</strong><p>{detail}</p></div>;
}
export function SectionTitle({ title, detail, right }) {
  return <div className="section-title"><div><h2>{title}</h2>{detail && <p>{detail}</p>}</div>{right}</div>;
}
export function StepControls({ count, index, setIndex, playing, setPlaying }) {
  return <div className="step-controls"><button aria-label="Reset steps" onClick={() => { setPlaying(false); setIndex(0); }}><RotateCcw size={15} /></button><button aria-label="Previous step" disabled={index<=0} onClick={() => { setPlaying(false); setIndex((x)=>Math.max(0,x-1)); }}><SkipBack size={15} /></button><button aria-label={playing?'Pause':'Play'} className="step-play" onClick={() => setPlaying(!playing)}>{playing?<Pause size={15}/>:<Play size={15}/>}</button><button aria-label="Next step" disabled={index>=count-1} onClick={() => { setPlaying(false); setIndex((x)=>Math.min(count-1,x+1)); }}><SkipForward size={15} /></button><span className="step-count">{count ? index+1 : 0} <i>/</i> {count}</span></div>;
}
