import React, { useState } from 'react';
import {
  BookOpen, Check, Github, GraduationCap, Linkedin, Mail, Settings2, UserRound,
} from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import { PageMotion, Glass, ActionButton } from '../components/ui.jsx';
import { safeRead } from '../lib/data.js';
import { DEVELOPER, UNIVERSITY_NOTE } from '../lib/profile.js';

const DEFAULT_PROFILE = {
  name: DEVELOPER.name,
  degree: DEVELOPER.degree,
  department: DEVELOPER.department,
  semester: DEVELOPER.semester,
  university: DEVELOPER.university,
  bio: DEVELOPER.bio,
  github: DEVELOPER.github,
  linkedin: DEVELOPER.linkedin,
  email: DEVELOPER.email,
};

export default function AboutPage() {
  const [profile, setProfile] = useState(() => ({ ...DEFAULT_PROFILE, ...safeRead('av-profile', {}) }));
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(profile);
  const [photoError, setPhotoError] = useState('');
  const save = () => { setProfile(draft); localStorage.setItem('av-profile', JSON.stringify(draft)); setEditing(false); };
  const fields = [['name', 'Name'], ['degree', 'Degree / Program'], ['department', 'Department'], ['semester', 'Semester'], ['university', 'University'], ['github', 'GitHub URL'], ['linkedin', 'LinkedIn URL'], ['email', 'Contact email']];
  return <PageMotion><PageHeader eyebrow="PROJECT / CREATOR PROFILE" title="About the developer" description="The person, learning journey, and vision behind AlgoVerse." action={<ActionButton variant="outline" icon={editing ? Check : Settings2} onClick={() => editing ? save() : setEditing(true)}>{editing ? 'Save profile' : 'Edit profile'}</ActionButton>} />
    <div className="about-layout">
      <Glass className="profile-card">
        <div className="profile-avatar profile-photo-wrap">
          <img src={DEVELOPER.photo} alt="Muhammad Ahmar" className="profile-photo" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
          <span>AV</span>
        </div>
        {editing ? <div className="profile-edit-fields">
          <label className="field"><span>Profile photo</span><input type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => { const file = e.target.files?.[0]; if (!file) return; if (file.size > 1500000) { setPhotoError('Choose an image smaller than 1.5 MB.'); return; } setPhotoError(''); const reader = new FileReader(); reader.onload = () => setDraft((p) => ({ ...p, photo: String(reader.result) })); reader.readAsDataURL(file); }} />{photoError && <small className="field-error">{photoError}</small>}</label>
          {fields.map(([key, label]) => <label className="field" key={key}><span>{label}</span><input value={draft[key] || ''} onChange={(e) => setDraft((p) => ({ ...p, [key]: e.target.value }))} /></label>)}
          <label className="field"><span>Introduction</span><textarea rows="4" value={draft.bio} onChange={(e) => setDraft((p) => ({ ...p, bio: e.target.value }))} /></label>
        </div> : <>
          <span className="eyebrow">PROJECT CREATOR</span>
          <h2>{profile.name}</h2>
          <p className="profile-degree">{profile.degree} · {profile.semester}</p>
          <div className="profile-facts">
            <div><GraduationCap size={15} /><span>{profile.department}</span></div>
            <div><BookOpen size={15} /><span>{profile.university}</span></div>
            <div><UserRound size={15} /><span>Project Supervisor: {DEVELOPER.supervisor}</span></div>
          </div>
          <p className="profile-bio">{profile.bio}</p>
          <p className="profile-note">Department, degree and semester are shown as editable placeholders until confirmed — they are not invented here.</p>
          <div className="profile-links">
            {profile.github && <a href={profile.github} target="_blank" rel="noreferrer"><Github size={15} />GitHub</a>}
            {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={15} />LinkedIn</a>}
            {profile.email && <a href={`mailto:${profile.email}`}><Mail size={15} />Contact</a>}
          </div>
        </>}
      </Glass>
      <div className="about-story">
        <Glass><div className="eyebrow">THE IDEA</div><h2>Make algorithmic thinking tangible.</h2><p>AlgoVerse is an interactive learning environment designed to connect theoretical computer science with observable behavior. Instead of treating an algorithm as a block of code, it exposes the decisions, states, and operations that make it work.</p></Glass>
        <Glass><div className="eyebrow">PROJECT VISION</div><p>{DEVELOPER.vision}</p></Glass>
        <Glass><div className="eyebrow">SUPERVISION</div><h2>Guided at the University of Layyah.</h2><p>Project Supervisor: <b>{DEVELOPER.supervisor}</b> — {DEVELOPER.university} (<a href={DEVELOPER.universityUrl} target="_blank" rel="noreferrer">ul.edu.pk</a>).</p><p className="subtle-note">{UNIVERSITY_NOTE}</p></Glass>
        <Glass><div className="eyebrow">SKILLS</div><div className="tech-pills">{DEVELOPER.skills.map((s) => <span key={s}>{s}</span>)}</div></Glass>
        <Glass><div className="eyebrow">TECHNOLOGY</div><div className="tech-pills">{DEVELOPER.technologies.map((s) => <span key={s}>{s}</span>)}</div><p className="subtle-note">The Python backend owns algorithm execution and records the state transitions used by the visualizer.</p></Glass>
        <Glass><div className="eyebrow">PROJECT OBJECTIVES</div><div className="objective-list"><div><span>01</span><p><b>Visual learning</b> — translate abstract operations into clear, inspectable steps.</p></div><div><span>02</span><p><b>Evidence-based comparison</b> — show actual operation counts alongside complexity theory.</p></div><div><span>03</span><p><b>Practice and reflection</b> — give learners a safe space to experiment, make predictions, and review results.</p></div></div></Glass>
      </div>
    </div>
  </PageMotion>;
}
