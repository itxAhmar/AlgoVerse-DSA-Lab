import React, { useMemo, useState } from 'react';
import {
  ArrowRight, BrainCircuit, Check, CheckCircle2, Flame, RefreshCw, Sparkles, Trophy,
} from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import { PageMotion, Glass, ActionButton, SectionTitle, SelectField } from '../components/ui.jsx';
import { QUIZ_QUESTIONS, QUIZ_ACHIEVEMENTS } from '../lib/quizData.js';
import { safeRead } from '../lib/data.js';

function loadQuizStats() {
  const s = safeRead('av-quiz-stats', { best: 0, attempts: 0, bestStreak: 0 });
  return { best: s.best || 0, attempts: s.attempts || 0, bestStreak: s.bestStreak || 0 };
}

export default function QuizPage({ notify }) {
  const [difficulty, setDifficulty] = useState('All');
  const questions = useMemo(
    () => (difficulty === 'All' ? QUIZ_QUESTIONS : QUIZ_QUESTIONS.filter((q) => q.difficulty === difficulty)),
    [difficulty],
  );
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [finished, setFinished] = useState(false);
  const [stats, setStats] = useState(loadQuizStats);
  const current = questions[index];

  const changeDifficulty = (d) => { setDifficulty(d); setIndex(0); setChoice(null); setScore(0); setStreak(0); setAnswered(false); setFinished(false); };
  const submit = () => {
    if (choice === null) return notify('Choose an answer first.', 'error');
    if (answered) return;
    setAnswered(true);
    if (choice === current.answer) { setScore((s) => s + 1); setStreak((s) => s + 1); }
    else setStreak(0);
  };
  const next = () => {
    if (index === questions.length - 1) {
      const finalScore = score;
      const nextStats = {
        best: Math.max(stats.best, finalScore),
        attempts: stats.attempts + 1,
        bestStreak: Math.max(stats.bestStreak, streak),
      };
      setStats(nextStats);
      localStorage.setItem('av-quiz-stats', JSON.stringify(nextStats));
      setFinished(true); setAnswered(false);
    } else { setIndex((i) => i + 1); setChoice(null); setAnswered(false); }
  };
  const reset = () => { setIndex(0); setChoice(null); setScore(0); setStreak(0); setAnswered(false); setFinished(false); };
  const unlocked = QUIZ_ACHIEVEMENTS.filter((a) => a.test(stats.best, stats.attempts));

  return <PageMotion><PageHeader eyebrow="PRACTICE / KNOWLEDGE CHECK" title="Quiz & Challenge Mode" description="Test the concepts behind the code. Learn from every answer." action={<span className="data-count-pill"><BrainCircuit size={14} />{questions.length} questions · {difficulty}</span>} />
    <div className="quiz-layout">
      <Glass className="quiz-main">{finished ? <div className="quiz-finished"><div className="quiz-trophy"><Trophy size={28} /></div><span className="eyebrow">CHALLENGE COMPLETE</span><h2>{score} / {questions.length}</h2><p>{score === questions.length ? 'Excellent. Your fundamentals are looking sharp.' : score >= Math.ceil(questions.length / 2) ? 'Solid progress. Review the explanations and give it another run.' : 'Keep practicing. Every attempt makes the logic clearer.'}</p><p className="subtle-note">Best score: {Math.max(stats.best, score)} / {QUIZ_QUESTIONS.length} · Attempts: {stats.attempts} · Best streak: {stats.bestStreak}</p><ActionButton icon={RefreshCw} onClick={reset}>Try again</ActionButton></div> : <>
        <div className="quiz-progress-top"><span>QUESTION {String(index + 1).padStart(2, '0')} / {questions.length}</span><b>{score} correct · {streak} in a row</b></div>
        <div className="progress-track"><i style={{ width: `${((index + 1) / questions.length) * 100}%` }} /></div>
        <div className="quiz-difficulty-row"><SelectField label="Difficulty" value={difficulty} onChange={changeDifficulty} options={[{ value: 'All', label: 'All levels' }, { value: 'Easy', label: 'Easy' }, { value: 'Medium', label: 'Medium' }, { value: 'Hard', label: 'Hard' }]} /><span className="quiz-topic">{current.topic} · {current.difficulty}</span></div>
        <div className="quiz-question"><span className="eyebrow">THINK BEFORE YOU SELECT</span><h2>{current.q}</h2></div>
        <div className="quiz-options">{current.options.map((option, i) => <button key={option} disabled={answered} className={`quiz-option ${choice === i ? 'chosen' : ''} ${answered && i === current.answer ? 'correct' : ''} ${answered && choice === i && choice !== current.answer ? 'incorrect' : ''}`} onClick={() => setChoice(i)}><span className="option-letter">{String.fromCharCode(65 + i)}</span>{option}{answered && i === current.answer && <Check size={17} />}</button>)}</div>
        {answered && <div className="quiz-explanation"><CheckCircle2 size={17} /><p><b>{choice === current.answer ? 'Correct answer.' : 'Here is the key idea.'}</b> {current.why}</p></div>}
        <div className="quiz-footer"><span>{answered ? 'Answer recorded' : 'Select one answer'}</span>{answered ? <ActionButton icon={ArrowRight} onClick={next}>{index === questions.length - 1 ? 'See results' : 'Next question'}</ActionButton> : <ActionButton onClick={submit} disabled={choice === null}>Check answer</ActionButton>}</div>
      </>}</Glass>
      <Glass className="quiz-sidebar">
        <div className="quiz-score"><span className="eyebrow">CURRENT SCORE</span><strong>{score}<small> / {questions.length}</small></strong><div className="score-meter"><i style={{ width: `${(score / questions.length) * 100}%` }} /></div></div>
        <SectionTitle title="Your progress" detail="Saved in this browser." />
        <div className="metric-detail-list">
          <div><span>Best score</span><b>{stats.best} / {QUIZ_QUESTIONS.length}</b></div>
          <div><span>Attempts</span><b>{stats.attempts}</b></div>
          <div><span>Best streak</span><b>{stats.bestStreak}</b></div>
          <div><span>Current streak</span><b><Flame size={13} /> {streak}</b></div>
        </div>
        <SectionTitle title="Achievements" detail={`${unlocked.length} / ${QUIZ_ACHIEVEMENTS.length} unlocked`} />
        <div className="achievements-list">
          {QUIZ_ACHIEVEMENTS.map((a) => { const got = unlocked.includes(a); return <div key={a.id} className={`achievement-row ${got ? 'unlocked' : ''}`}><Trophy size={14} /><div><strong>{a.label}</strong><span>{a.detail}</span></div>{got && <Check size={14} />}</div>; })}
        </div>
        <SectionTitle title="Question map" detail="Your progress through the challenge." />
        <div className="question-map">{questions.map((q, i) => <div key={q.id} className={`question-map-item ${i === index ? 'current' : ''} ${i < index || finished ? 'done' : ''}`}><span>{String(i + 1).padStart(2, '0')}</span><b>{i === index ? 'In progress' : i < index || finished ? 'Completed' : 'Upcoming'}</b>{i < index && <Check size={14} />}</div>)}</div>
        <div className="quiz-tip"><Sparkles size={15} /><p>Read the explanation after each answer. Understanding why an option is correct is more valuable than memorizing the letter.</p></div>
      </Glass>
    </div>
  </PageMotion>;
}
