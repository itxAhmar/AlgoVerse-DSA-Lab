import React, { Suspense, lazy } from 'react';
import {
  Activity, ArrowRight, ArrowUpRight, BarChart3, BookOpen, Boxes, BrainCircuit,
  Github, Linkedin, Mail, Play, Search, SlidersHorizontal, Sparkles, UserRound,
  Workflow, Terminal, Zap,
} from 'lucide-react';
import { ActionButton, Glass, SectionTitle } from '../components/ui.jsx';
import { DEVELOPER } from '../lib/profile.js';

// Three.js scenes are lazy-loaded so the first paint stays light.
const Hero3D = lazy(() => import('../components/three/Hero3D.jsx'));
const MuseGuide = lazy(() => import('../components/three/MuseGuide.jsx'));

const FEATURES = [
  { id: 'search', icon: Search, tone: 'violet', title: 'Searching Lab', text: 'Trace linear and binary search step by step, with real comparisons from the Python engine.' },
  { id: 'sorting', icon: SlidersHorizontal, tone: 'cyan', title: 'Sorting Lab', text: 'Watch bubble, selection, merge and quick sort in 2D and real 3D, one recorded operation at a time.' },
  { id: 'race', icon: Zap, tone: 'amber', title: 'Algorithm Race', text: 'Same dataset, independent copies, measured winner — never a hardcoded result.' },
  { id: 'structures', icon: Boxes, tone: 'mint', title: 'Data Structures', text: 'Arrays, linked lists, stacks, queues, trees and graphs with operations that really change state.' },
  { id: 'analytics', icon: BarChart3, tone: 'violet', title: 'Analytics', text: 'Charts built only from your actual executions, with CSV export of every run.' },
  { id: 'quiz', icon: BrainCircuit, tone: 'cyan', title: 'Quiz & Challenges', text: 'Predict the next swap, the next midpoint, the pivot — and track your streak.' },
];

const ALGORITHMS = [
  { name: 'Linear Search', kind: 'Searching · O(n)', id: 'search' },
  { name: 'Binary Search', kind: 'Searching · O(log n)', id: 'search' },
  { name: 'Bubble Sort', kind: 'Sorting · O(n²)', id: 'sorting' },
  { name: 'Selection Sort', kind: 'Sorting · O(n²)', id: 'sorting' },
  { name: 'Merge Sort', kind: 'Sorting · O(n log n)', id: 'sorting' },
  { name: 'Quick Sort', kind: 'Sorting · O(n log n) avg', id: 'sorting' },
];

const STRUCTURES = [
  { name: 'Arrays', text: 'Insert, delete, update, search, traverse.' },
  { name: 'Linked Lists', text: 'Singly, doubly and circular — with real pointers.' },
  { name: 'Stack', text: 'Push, pop, peek. Overflow and underflow handled.' },
  { name: 'Queue', text: 'Enqueue, dequeue, front, rear — plus deque ends.' },
  { name: 'Trees', text: 'Binary search tree with inorder, preorder, postorder.' },
  { name: 'Graphs', text: 'Vertices, edges, BFS and DFS traversals.' },
];

const OBJECTIVES = [
  'Read an algorithm as a sequence of decisions, not just code.',
  'Explain why binary search needs sorted input — and prove it.',
  'Compare sorting strategies using measured comparisons, swaps and time.',
  'Operate real data structures and see their state change.',
  'Connect Big O notation to behaviour you observed yourself.',
];

export default function HomePage({ values, onNavigate }) {
  return <div className="home-page">
    <div className="home-topline"><span className="live-indicator" /> INTERACTIVE DSA LEARNING ENVIRONMENT <span className="topline-version">ENGINE / PYTHON</span></div>
    <section className="hero-grid">
      <div className="hero-copy">
        <div className="hero-kicker"><Sparkles size={14} /> THE ALGORITHM LEARNING LAB</div>
        <h1>Visualize the logic.<br /><span>Master the algorithm.</span></h1>
        <p>AlgoVerse is an interactive data structures and algorithms learning lab. Create a dataset, run a real Python algorithm, and watch every comparison, swap and partition happen — in 2D and in real 3D.</p>
        <div className="hero-actions"><ActionButton icon={Play} onClick={() => onNavigate('dashboard')}>Enter the lab <ArrowRight size={16} /></ActionButton><ActionButton variant="ghost" icon={BookOpen} onClick={() => onNavigate('complexity')}>Explore algorithms</ActionButton></div>
        <div className="hero-proof"><div className="avatar-stack"><i>A</i><i>D</i><i>S</i></div><span>Built for curious minds <b>·</b> Learn by doing</span></div>
      </div>
      <div className="hero-visual">
        <Suspense fallback={<div className="hero3d-fallback" aria-hidden="true"><div className="fallback-orb orb-a" /><div className="fallback-orb orb-b" /><div className="fallback-core">A<span>V</span></div></div>}><Hero3D /></Suspense>
        <div className="hero-guide" title="Muse, your AlgoVerse guide — its eyes follow your work">
          <Suspense fallback={null}><MuseGuide mood="happy" /></Suspense>
          <span className="hero-guide-label">Muse · your guide</span>
        </div>
        <div className="float-chip chip-steps"><Workflow size={14} /><span>Step-by-step</span></div>
        <div className="float-chip chip-metrics"><Activity size={14} /><span>Live metrics</span></div>
        <div className="float-chip chip-python"><Terminal size={14} /><span>Python engine</span></div>
      </div>
    </section>
    <div className="hero-foot"><div><strong>02</strong><span>SEARCH ALGORITHMS</span></div><div><strong>04</strong><span>SORTING ALGORITHMS</span></div><div><strong>06</strong><span>DATA STRUCTURES</span></div><div><strong>{values.length}</strong><span>ACTIVE DATA POINTS</span></div></div>

    <div className="supervisor-strip">
      <div className="supervisor-mark">UL</div>
      <div><strong>University of Layyah</strong><span>Project Supervisor: Muhammad Irshad</span></div>
      <a href="https://www.ul.edu.pk/" target="_blank" rel="noreferrer">ul.edu.pk <ArrowUpRight size={13} /></a>
    </div>

    <section className="home-section">
      <div className="home-feature-intro"><div className="eyebrow">ABOUT ALGOVERSE</div><h2>From abstract steps<br />to visible understanding.</h2><p>Move beyond memorizing definitions. Change inputs, run algorithms, inspect every decision, and compare what actually happened — measured by a Python engine, not by animation tricks.</p></div>
      <div className="preview-grid">
        {FEATURES.map((f) => (
          <button key={f.id + f.title} className="feature-tile preview-tile" onClick={() => onNavigate(f.id)}>
            <div className={`feature-icon ${f.tone}`}><f.icon /></div><h3>{f.title}</h3><p>{f.text}</p><span>OPEN →</span>
          </button>
        ))}
      </div>
    </section>

    <section className="home-section">
      <SectionTitle title="Algorithms in the lab" detail="Two searching and four sorting algorithms, all executed in Python with full step histories." />
      <div className="algo-preview-grid">
        {ALGORITHMS.map((a) => (
          <button key={a.name} className="algo-preview-card" onClick={() => onNavigate(a.id)}>
            <strong>{a.name}</strong><span>{a.kind}</span><ArrowUpRight size={15} />
          </button>
        ))}
      </div>
    </section>

    <section className="home-section">
      <SectionTitle title="Data structures in the hub" detail="Every module is operable — operations change the real structure through the Python backend." />
      <div className="preview-grid three">
        {STRUCTURES.map((s) => (
          <div key={s.name} className="feature-tile"><div className="feature-icon violet"><Boxes /></div><h3>{s.name}</h3><p>{s.text}</p></div>
        ))}
      </div>
    </section>

    <section className="home-section objectives-section">
      <div className="home-feature-intro"><div className="eyebrow">LEARNING OBJECTIVES</div><h2>What you will be able to do.</h2></div>
      <ul className="objectives-list">
        {OBJECTIVES.map((o, i) => <li key={o}><span>{String(i + 1).padStart(2, '0')}</span>{o}</li>)}
      </ul>
    </section>

    <section className="home-section developer-preview">
      <Glass className="dev-preview-card">
        <img src={DEVELOPER.photo} alt="Muhammad Ahmar, developer of AlgoVerse" className="dev-preview-photo" />
        <div>
          <div className="eyebrow">DEVELOPER</div>
          <h2>{DEVELOPER.name}</h2>
          <p>{DEVELOPER.university} · Project Supervisor: {DEVELOPER.supervisor}</p>
          <p className="dev-preview-bio">Built AlgoVerse to make algorithmic thinking tangible — every operation visible, every result measured.</p>
          <div className="profile-links dev-preview-links">
            <a href={DEVELOPER.github} target="_blank" rel="noreferrer"><Github size={15} />GitHub</a>
            <a href={DEVELOPER.linkedin} target="_blank" rel="noreferrer"><Linkedin size={15} />LinkedIn</a>
            <a href={`mailto:${DEVELOPER.email}`}><Mail size={15} />Contact</a>
          </div>
        </div>
        <ActionButton variant="outline" icon={UserRound} onClick={() => onNavigate('about')}>About the developer</ActionButton>
      </Glass>
    </section>

    <div className="home-bottom-cta"><div><span className="eyebrow">YOUR NEXT EXPERIMENT STARTS HERE</span><h2>Make the invisible, visible.</h2></div><ActionButton icon={ArrowRight} onClick={() => onNavigate('data')}>Open Data Lab</ActionButton></div>
  </div>;
}
