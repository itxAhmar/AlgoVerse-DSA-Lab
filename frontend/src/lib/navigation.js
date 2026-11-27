// Route map: URL path -> page id used by the shell.
export const ROUTES = [
  { path: '/', id: 'home' },
  { path: '/dashboard', id: 'dashboard' },
  { path: '/data-lab', id: 'data' },
  { path: '/searching', id: 'search' },
  { path: '/sorting', id: 'sorting' },
  { path: '/race', id: 'race' },
  { path: '/step-explorer', id: 'explorer' },
  { path: '/complexity', id: 'complexity' },
  { path: '/comparison', id: 'compare' },
  { path: '/analytics', id: 'analytics' },
  { path: '/challenges', id: 'quiz' },
  { path: '/data-structures', id: 'structures' },
  { path: '/workspace', id: 'workspace' },
  { path: '/about', id: 'about' },
];
export const PATH_BY_ID = Object.fromEntries(ROUTES.map((r) => [r.id, r.path]));
export const ID_BY_PATH = Object.fromEntries(ROUTES.map((r) => [r.path, r.id]));

export const navGroups = [
  { label: 'Workspace', items: [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'data', label: 'Data Lab', icon: Database },
  ]},
  { label: 'Algorithm studio', items: [
    { id: 'search', label: 'Searching Lab', icon: Search },
    { id: 'sorting', label: 'Sorting Lab', icon: SlidersHorizontal },
    { id: 'race', label: 'Algorithm Race', icon: Zap },
    { id: 'explorer', label: 'Step Explorer', icon: Workflow },
  ]},
  { label: 'Understand & compare', items: [
    { id: 'complexity', label: 'Complexity Center', icon: Gauge },
    { id: 'compare', label: 'Comparison Center', icon: Layers3 },
    { id: 'analytics', label: 'Analytics & Reports', icon: BarChart3 },
    { id: 'quiz', label: 'Quiz & Challenges', icon: BrainCircuit },
  ]},
  { label: 'Data structures', items: [
    { id: 'structures', label: 'Structure Hub', icon: Boxes },
    { id: 'workspace', label: 'My Workspace', icon: Save },
  ]},
];

