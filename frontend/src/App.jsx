import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import {
  AlertTriangle, ArrowRight, CheckCircle2, ChevronDown, ChevronRight, GraduationCap,
  Menu, Terminal, UserRound, X,
} from 'lucide-react';
import { PageMotion } from './components/ui.jsx';
import FloatingGuide from './components/FloatingGuide.jsx';
import { api, algorithmNames } from './lib/api.js';
import { navGroups, PATH_BY_ID, ID_BY_PATH } from './lib/navigation.js';
import { DEVELOPER, UNIVERSITY_NOTE } from './lib/profile.js';
import HomePage from './pages/Home.jsx';
import DashboardPage from './pages/Dashboard.jsx';
import DataLabPage from './pages/DataLab.jsx';
import SearchLabPage from './pages/SearchLab.jsx';
import SortingLabPage from './pages/SortingLab.jsx';
import RacePage from './pages/Race.jsx';
import StepExplorerPage from './pages/StepExplorer.jsx';
import ComplexityPage from './pages/Complexity.jsx';
import ComparisonPage from './pages/Comparison.jsx';
import AnalyticsPage from './pages/Analytics.jsx';
import QuizPage from './pages/Quiz.jsx';
import StructuresPage from './pages/Structures.jsx';
import WorkspacePage from './pages/Workspace.jsx';
import AboutPage from './pages/About.jsx';

function safeRead(key, fallback) {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; }
  catch { return fallback; }
}

function Shell() {
  const location = useLocation();
  const routerNavigate = useNavigate();
  const page = ID_BY_PATH[location.pathname] || 'home';
  const [mobileMenu, setMobileMenu] = useState(false);
  const [backendOnline, setBackendOnline] = useState(false);
  const [values, setValues] = useState(() => safeRead('av-dataset', [24, 11, 42, 7, 31, 18, 36]));
  const [history, setHistory] = useState(() => safeRead('av-history', []));
  const [sortAlgorithm, setSortAlgorithm] = useState('bubble');
  const [searchAlgorithm, setSearchAlgorithm] = useState('linear');
  const [target, setTarget] = useState('31');
  const [autoSort, setAutoSort] = useState(true);
  const [activeRun, setActiveRun] = useState(null);
  const [searchResult, setSearchResult] = useState(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [stepSpeed, setStepSpeed] = useState(1);
  const [showSplash, setShowSplash] = useState(() => !sessionStorage.getItem('av-splash-seen'));
  const [raceSelected, setRaceSelected] = useState(['bubble', 'merge', 'quick']);
  const [raceResult, setRaceResult] = useState(null);
  const [comparisonSelected, setComparisonSelected] = useState(['bubble', 'merge', 'quick']);
  const [comparisonResult, setComparisonResult] = useState(null);
  const [complexityAlgorithm, setComplexityAlgorithm] = useState('bubble');
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);
  const activeItem = navGroups.flatMap((g) => g.items).find((x) => x.id === page);
  const guideMood = searchResult?.found ? 'happy' : activeRun ? 'thinking' : 'neutral';

  const notify = (message, tone = 'success') => { setToast({ message, tone }); if (toastTimer.current) clearTimeout(toastTimer.current); toastTimer.current = setTimeout(() => setToast(null), 3500); };
  useEffect(() => {
    if (!showSplash) return;
    const timer = setTimeout(() => { setShowSplash(false); sessionStorage.setItem('av-splash-seen', '1'); }, 1100);
    return () => clearTimeout(timer);
  }, [showSplash]);
  useEffect(() => { localStorage.setItem('av-dataset', JSON.stringify(values)); }, [values]);
  useEffect(() => { localStorage.setItem('av-history', JSON.stringify(history.slice(0, 100))); }, [history]);
  useEffect(() => {
    api('/api/health').then(() => setBackendOnline(true)).catch(() => setBackendOnline(false));
    const id = setInterval(() => api('/api/health').then(() => setBackendOnline(true)).catch(() => setBackendOnline(false)), 15000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    if (!playing || !activeRun?.result?.steps?.length) return;
    const timer = setInterval(() => setStepIndex((index) => { if (index >= activeRun.result.steps.length - 1) { setPlaying(false); return index; } return index + 1; }), Math.max(180, Math.round(850 / stepSpeed)));
    return () => clearInterval(timer);
  }, [playing, activeRun, stepSpeed]);
  useEffect(() => () => { if (toastTimer.current) clearTimeout(toastTimer.current); }, []);
  useEffect(() => { window.scrollTo?.({ top: 0 }); }, [location.pathname]);

  const recordHistory = (kind, algorithm, metrics) => { setHistory((prev) => [{ id: `${Date.now()}-${Math.random().toString(16).slice(2, 7)}`, kind, algorithm, metrics, createdAt: new Date().toISOString(), datasetSize: values.length }, ...prev].slice(0, 100)); };
  const runSort = async () => {
    setBusy(true); setPlaying(false);
    try {
      const result = await api('/api/lab/sort', { method: 'POST', body: JSON.stringify({ algorithm: sortAlgorithm, values }) });
      setActiveRun({ kind: 'sort', result }); setStepIndex(0); recordHistory('Sorting', sortAlgorithm, result.metrics);
      notify(`${algorithmNames[sortAlgorithm]} completed.`); setBackendOnline(true);
    } catch (err) { notify(err.message, 'error'); setBackendOnline(false); }
    finally { setBusy(false); }
  };
  const runSearch = async () => {
    const parsed = Number(target);
    if (target.trim() === '' || !Number.isInteger(parsed)) return notify('Enter a whole-number target.', 'error');
    setBusy(true); setPlaying(false);
    try {
      const result = await api(`/api/lab/search/${searchAlgorithm}`, { method: 'POST', body: JSON.stringify({ values, target: parsed, autoSort }) });
      setSearchResult(result); setActiveRun({ kind: 'search', result }); setStepIndex(0); recordHistory('Searching', searchAlgorithm, result.metrics);
      notify(result.found ? `Target found at index ${result.index}.` : 'Search completed: target not found.'); setBackendOnline(true);
    } catch (err) { notify(err.message, 'error'); setBackendOnline(false); }
    finally { setBusy(false); }
  };
  const runComparison = async () => {
    if (comparisonSelected.length < 2) return notify('Select at least two algorithms.', 'error');
    const parsed = Number(target);
    if (target.trim() === '' || !Number.isInteger(parsed)) return notify('Enter a whole-number search target.', 'error');
    setBusy(true);
    try {
      const result = await api('/api/lab/compare', { method: 'POST', body: JSON.stringify({ values, algorithms: comparisonSelected, target: parsed, autoSort, runs: 3 }) });
      setComparisonResult(result); result.results.forEach((r) => recordHistory('Comparison', r.algorithm, r.metrics));
      notify('Algorithm comparison completed.'); setBackendOnline(true);
    } catch (err) { notify(err.message, 'error'); setBackendOnline(false); }
    finally { setBusy(false); }
  };
  const runRace = async (algorithms = raceSelected) => {
    if (algorithms.length < 2) return notify('Select at least two algorithms.', 'error');
    setBusy(true);
    try {
      const result = await api('/api/lab/race', { method: 'POST', body: JSON.stringify({ values, algorithms, runs: 3 }) });
      setRaceResult(result); result.results.forEach((r) => recordHistory('Race', r.algorithm, r.metrics));
      notify(`Race completed. ${algorithmNames[result.winner]} had the lowest mean time.`); setBackendOnline(true);
      return result;
    } catch (err) { notify(err.message, 'error'); setBackendOnline(false); }
    finally { setBusy(false); }
  };
  const navigate = (id) => { setMobileMenu(false); setPlaying(false); routerNavigate(PATH_BY_ID[id] || '/'); };

  return <div className="app-shell">
    <aside className={`sidebar ${mobileMenu ? 'sidebar-open' : ''}`}>
      <button className="brand-lockup" onClick={() => navigate('home')} aria-label="AlgoVerse home"><span className="brand-mark"><i /><i /><i /></span><span className="brand-type"><b>ALGO<span>VERSE</span></b><small>INTERACTIVE DSA LAB</small></span></button>
      <div className="sidebar-course"><div className="course-icon"><GraduationCap size={17} /></div><div><strong>Learning environment</strong><span>Data structures &amp; algorithms</span></div><ChevronDown size={14} /></div>
      <nav className="side-nav" aria-label="Main navigation">{navGroups.map((group) => <div className="nav-group" key={group.label}><span className="nav-group-label">{group.label}</span>{group.items.map((item) => <button key={item.id} className={`nav-item ${page === item.id ? 'active' : ''}`} onClick={() => navigate(item.id)}><item.icon size={17} strokeWidth={1.8} /><span>{item.label}</span>{page === item.id && <i />}</button>)}</div>)}</nav>
      <div className="sidebar-bottom"><button className={`nav-item ${page === 'about' ? 'active' : ''}`} onClick={() => navigate('about')}><UserRound size={17} /><span>About developer</span></button><div className="sidebar-engine"><div className={`engine-led ${backendOnline ? 'online' : 'offline'}`} /><div><b>PYTHON ENGINE</b><span>{backendOnline ? 'Connected' : 'Not connected'}</span></div><Terminal size={15} /></div><div className="sidebar-footer"><span>ALGO / VERSE</span><span>v2.0.0</span></div></div>
    </aside>
    <div className="main-shell">
      <div className="university-strip">
        <a className="university-brand" href={DEVELOPER.universityUrl} target="_blank" rel="noreferrer" aria-label="University of Layyah — official website">
          <span className="university-monogram">UL</span><span>University of Layyah</span>
        </a>
        <span className="university-supervisor">Project Supervisor: <b>{DEVELOPER.supervisor}</b></span>
      </div>
      <header className="topbar"><div className="topbar-left"><button className="mobile-menu-toggle" onClick={() => setMobileMenu((v) => !v)} aria-label="Toggle navigation"><Menu size={19} /></button><div className="breadcrumb"><span>Workspace</span><ChevronRight size={13} /><b>{activeItem?.label || (page === 'home' ? 'Welcome' : 'Overview')}</b></div></div><div className="topbar-right"><div className={`topbar-status ${backendOnline ? 'online' : 'offline'}`}><i />{backendOnline ? 'Engine online' : 'Engine offline'}</div><div className="topbar-avatar">AV</div></div></header>
      <main className="content-area">
        <AnimatePresence mode="wait">
          <div key={location.pathname}><PageMotion>
            <Routes location={location}>
              <Route path="/" element={<HomePage values={values} onNavigate={navigate} />} />
              <Route path="/dashboard" element={<DashboardPage values={values} history={history} backendOnline={backendOnline} onNavigate={navigate} />} />
              <Route path="/data-lab" element={<DataLabPage values={values} setValues={setValues} notify={notify} />} />
              <Route path="/searching" element={<SearchLabPage values={values} runSearch={runSearch} searchResult={searchResult} activeRun={activeRun} stepIndex={stepIndex} setStepIndex={setStepIndex} playing={playing} setPlaying={setPlaying} target={target} setTarget={setTarget} searchAlgorithm={searchAlgorithm} setSearchAlgorithm={setSearchAlgorithm} autoSort={autoSort} setAutoSort={setAutoSort} busy={busy} />} />
              <Route path="/sorting" element={<SortingLabPage values={values} algorithm={sortAlgorithm} setAlgorithm={setSortAlgorithm} runSort={runSort} activeRun={activeRun} stepIndex={stepIndex} setStepIndex={setStepIndex} playing={playing} setPlaying={setPlaying} busy={busy} onExplore={() => navigate('explorer')} />} />
              <Route path="/race" element={<RacePage values={values} runRace={() => runRace(raceSelected)} raceResult={raceResult} selected={raceSelected} setSelected={setRaceSelected} busy={busy} history={history} />} />
              <Route path="/step-explorer" element={<StepExplorerPage activeRun={activeRun} stepIndex={stepIndex} setStepIndex={setStepIndex} playing={playing} setPlaying={setPlaying} runAgain={() => activeRun?.kind === 'search' ? runSearch() : runSort()} busy={busy} onGoSorting={() => navigate('sorting')} stepSpeed={stepSpeed} setStepSpeed={setStepSpeed} />} />
              <Route path="/complexity" element={<ComplexityPage algorithm={complexityAlgorithm} setAlgorithm={setComplexityAlgorithm} />} />
              <Route path="/comparison" element={<ComparisonPage values={values} selected={comparisonSelected} setSelected={setComparisonSelected} runComparison={runComparison} comparisonResult={comparisonResult} busy={busy} target={target} setTarget={setTarget} />} />
              <Route path="/analytics" element={<AnalyticsPage history={history} />} />
              <Route path="/challenges" element={<QuizPage notify={notify} />} />
              <Route path="/data-structures" element={<StructuresPage notify={notify} />} />
              <Route path="/workspace" element={<WorkspacePage values={values} setValues={setValues} history={history} setHistory={setHistory} notify={notify} />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </PageMotion></div>
        </AnimatePresence>
        <footer className="app-footer">
          <span>© 2026 ALGO<span>VERSE</span> · VISUALIZE THE LOGIC. MASTER THE ALGORITHM.</span>
          <span>{DEVELOPER.university} · Supervisor: {DEVELOPER.supervisor} · Developer: {DEVELOPER.name}</span>
          <span className="footer-note">{UNIVERSITY_NOTE}</span>
        </footer>
      </main>
    </div>
    {page !== 'home' && <FloatingGuide mood={guideMood} />}
    <AnimatePresence>{showSplash && <motion.div className="splash-screen" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}><div className="splash-brand-mark"><i /><i /><i /></div><div className="splash-wordmark">ALGO<span>VERSE</span></div><p>VISUALIZE THE LOGIC. MASTER THE ALGORITHM.</p><div className="splash-progress"><i /></div></motion.div>}</AnimatePresence>
    {mobileMenu && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileMenu(false)} />}
    <AnimatePresence>{toast && <motion.div className={`toast toast-${toast.tone}`} initial={{ opacity: 0, y: 12, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8 }} role="status"><span>{toast.tone === 'error' ? <AlertTriangle size={17} /> : <CheckCircle2 size={17} />}</span>{toast.message}<button onClick={() => setToast(null)} aria-label="Dismiss notification"><X size={14} /></button></motion.div>}</AnimatePresence>
  </div>;
}

export default function App() {
  return <BrowserRouter><Shell /></BrowserRouter>;
}
