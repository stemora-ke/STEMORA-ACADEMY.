import { useEffect, useMemo, useState } from 'react'
import { getAuthoredLesson } from './authoredLessons'
import LessonPlayer from './LessonPlayer'
import './LearnSpace.css'

const makeKey = (owner, division, grade, subject, topic) => ['stemora_learn_space', owner, division, grade, subject, topic].join('::')
const readDraft = key => { try { return JSON.parse(localStorage.getItem(key) || 'null') || {} } catch { return {} } }

export default function LearnSpace({ division, grade, subject, topicItems = [], topicProgress = {}, authUser, onBack, onMarkComplete }) {
  const owner = authUser?.id || 'guest'
  const [selectedKey, setSelectedKey] = useState(topicItems[0]?.topic_key || '')
  const selected = topicItems.find(item => item.topic_key === selectedKey) || topicItems[0] || null
  const storageKey = selected ? makeKey(owner, division, grade, subject, selected.topic_key) : ''
  const [draft, setDraft] = useState({})
  const [saved, setSaved] = useState(false)
  const [loadedStorageKey, setLoadedStorageKey] = useState('')
  const [confidence, setConfidence] = useState('3')
  const [activeStage, setActiveStage] = useState(0)
  const [activeView, setActiveView] = useState('lesson')

  useEffect(() => {
    if (!storageKey) return
    setLoadedStorageKey('')
    const data = readDraft(storageKey)
    setDraft(data)
    setConfidence(data.confidence || '3')
    setSaved(false)
    setActiveStage(0)
    setLoadedStorageKey(storageKey)
  }, [storageKey])

  useEffect(() => {
    if (!storageKey || loadedStorageKey !== storageKey) return
    try {
      localStorage.setItem(storageKey, JSON.stringify({ ...draft, confidence, updatedAt: new Date().toISOString() }))
      setSaved(true)
    } catch { setSaved(false) }
  }, [storageKey, loadedStorageKey, draft, confidence])

  const stages = useMemo(() => [
    { number: '01', title: 'Orient', subtitle: 'Connect to what you already know.', prompt: 'Before opening a book, write what you already know or suspect about this topic.', field: 'priorKnowledge', placeholder: 'My starting point…', accent: 'violet' },
    { number: '02', title: 'Build understanding', subtitle: 'Turn information into your own explanation.', prompt: 'Capture the central idea, important terms and how they connect. Use your own words.', field: 'coreIdea', placeholder: 'The key idea is…', accent: 'cyan' },
    { number: '03', title: 'Work it through', subtitle: 'Make the thinking visible.', prompt: 'Record one worked example, diagram description, calculation or real-world application. Show the reasoning—not only the final result.', field: 'workedExample', placeholder: 'Example / steps / reasoning…', accent: 'pink' },
    { number: '04', title: 'Retrieve & reflect', subtitle: 'Close your notes and test your recall.', prompt: 'Write a short answer to this prompt from memory: “What is the most important thing I should be able to explain or do after studying this topic?” Then note one point you still need to revisit.', field: 'retrieval', placeholder: 'My answer from memory…', accent: 'gold' },
  ], [])

  if (!selected) return <main className="learn-space"><button className="learn-back" onClick={onBack}>← Back to Solo Study</button><section className="learn-empty"><span>✧</span><h1>Your lesson worlds are taking shape.</h1><p>Verified strand and sub-strand checkpoints have not yet been entered for {grade} · {subject}. Choose a subject with available curriculum topics to open a guided learning workspace.</p></section></main>

  const stage = stages[activeStage]
  const authoredLesson = getAuthoredLesson({ division, grade, subject, topic: selected.sub_strand_name })
  const lessonStorageKey = ['stemora_lesson', owner, division, grade, subject, selected.topic_key].join('::')
  const isComplete = Boolean(topicProgress[selected.topic_key])
  const updateDraft = value => setDraft(previous => ({ ...previous, [stage.field]: value }))

  return <main className="learn-space">
    <div className="learn-topbar"><button className="learn-back" onClick={onBack}>← Back to Solo Study</button><span className="learn-save-state">{saved ? '● SAVED ON THIS DEVICE' : '○ DRAFT NOT SAVED'}</span></div>
    <header className="learn-hero"><div><span className="learn-kicker">STEMORA · LEARN SPACE</span><h1>Understand it.<br/><em>Own the idea.</em></h1><p>A guided learning workspace for active study: connect prior knowledge, explain the concept, work through an example and retrieve it from memory.</p><small>{division} · {grade} · {subject}</small></div><div className="learn-planet" aria-hidden="true"><span>✦</span><i/><b/></div></header>
    <section className="learn-topic-bar"><div><span>YOUR SELECTED TOPIC</span><strong>{selected.sub_strand_name}</strong><small>{selected.strand_name}</small></div><label>Switch topic<select value={selected.topic_key} onChange={event => setSelectedKey(event.target.value)}>{topicItems.map(item => <option key={item.topic_key} value={item.topic_key}>{item.sub_strand_name}</option>)}</select></label></section>
    {authoredLesson && <nav className="learn-view-tabs" aria-label="Learning views"><button className={activeView === 'lesson' ? 'active' : ''} onClick={() => setActiveView('lesson')}>✦ Guided lesson</button><button className={activeView === 'workbench' ? 'active' : ''} onClick={() => setActiveView('workbench')}>✎ My study workbench</button></nav>}
    {authoredLesson && activeView === 'lesson' ? <LessonPlayer lesson={authoredLesson} storageKey={lessonStorageKey} topic={selected} isComplete={isComplete} onMarkComplete={onMarkComplete} sourceUrl={selected.official_source} sourceEdition={selected.source_edition} authUser={authUser} /> : <>
    {!authoredLesson && <div className="learn-content-status"><strong>Guided lesson preparation</strong><span>This topic does not yet have a reviewed, authored lesson. You can still use the active-study workbench below. STEMORA will add lessons topic by topic after checking the relevant curriculum source.</span></div>}
    <div className="learn-layout">
      <aside className="learn-stage-nav"><span>YOUR LEARNING ROUTE</span>{stages.map((item,index) => <button key={item.field} className={activeStage===index?'active':''} onClick={()=>setActiveStage(index)}><i>{item.number}</i><span><strong>{item.title}</strong><small>{item.subtitle}</small></span><b>{draft[item.field]?.trim()?'✓':'·'}</b></button>)}<div className="learn-progress"><div><span style={{width:(stages.filter(item=>draft[item.field]?.trim()).length/4*100)+'%'}}/></div><small>{stages.filter(item=>draft[item.field]?.trim()).length} of 4 learning notes started</small></div></aside>
      <section className="learn-workbench"><div className={'learn-stage-heading learn-'+stage.accent}><span>STAGE {stage.number} / 04</span><h2>{stage.title}</h2><p>{stage.subtitle}</p></div><div className="learn-prompt"><span>YOUR STUDY PROMPT</span><p>{stage.prompt}</p></div><label className="learn-notes-label">{stage.field==='priorKnowledge'?'Starting point':stage.field==='coreIdea'?'Your explanation':stage.field==='workedExample'?'Worked example and reasoning':'Retrieval answer and reflection'}<textarea value={draft[stage.field] || ''} onChange={event=>updateDraft(event.target.value)} rows={7} maxLength={5000} placeholder={stage.placeholder}/></label><div className="learn-stage-controls"><button disabled={activeStage===0} onClick={()=>setActiveStage(value=>Math.max(0,value-1))}>← Previous</button><button className="learn-next" onClick={()=>setActiveStage(value=>Math.min(3,value+1))}>{activeStage===3?'Review learning route':'Next stage →'}</button></div>
        {activeStage===3 && <div className="learn-confidence"><label htmlFor="learn-confidence">How confident are you explaining this topic without notes?</label><select id="learn-confidence" value={confidence} onChange={event=>setConfidence(event.target.value)}><option value="1">1 · I need to revisit it</option><option value="2">2 · I recognise some ideas</option><option value="3">3 · I can explain the basics</option><option value="4">4 · I can explain and apply it</option><option value="5">5 · I can teach it and handle new questions</option></select><small>Confidence is your reflection—not an exam score or proof of mastery.</small></div>}
      </section>
    </div>
    <section className="learn-finish"><div><span>THE CHECKPOINT</span><strong>{isComplete?'This topic is marked complete.':'Ready to record your study checkpoint?'}</strong><p>Mark this topic complete only after you have studied it and attempted retrieval. You can revisit it at any time.</p></div><button disabled={isComplete} onClick={()=>onMarkComplete(selected)}>{isComplete?'Checkpoint recorded ✓':'Mark topic studied ✓'}</button></section>
    <p className="learn-honesty">Your study-workbench notes are saved on this device. They are your own learning notes, not a substitute for a reviewed topic lesson.</p>
    </>}
  </main>
}
