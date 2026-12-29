import { useEffect, useMemo, useState } from 'react'
import { supabase } from './lib/supabase'
import './PracticeLab.css'

const PREFIX = 'stemora_practice_lab_'
const makeId = () => window.crypto?.randomUUID?.() || 'q-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8)
const mergeByLatest = items => {
  const merged = new Map()
  for (const item of items) {
    const current = merged.get(item.id)
    if (!current || new Date(item.updated_at || 0) >= new Date(current.updated_at || 0)) merged.set(item.id, item)
  }
  return [...merged.values()]
}
const readLocal = id => {
  try { const data = JSON.parse(localStorage.getItem(PREFIX + id) || 'null'); return Array.isArray(data) ? data : [] }
  catch { return [] }
}

export default function PracticeLab({ division, grade, subject, authUser, onBack }) {
  const owner = authUser?.id || 'guest'
  const [sets, setSets] = useState([])
  const [ready, setReady] = useState(false)
  const [sync, setSync] = useState('local')
  const [message, setMessage] = useState('')
  const [view, setView] = useState('home')
  const [title, setTitle] = useState('')
  const [activeId, setActiveId] = useState('')
  const [prompt, setPrompt] = useState('')
  const [topic, setTopic] = useState('')
  const [difficulty, setDifficulty] = useState('Developing')
  const [questionType, setQuestionType] = useState('multiple-choice')
  const [options, setOptions] = useState(['', '', '', ''])
  const [correct, setCorrect] = useState('0')
  const [correctText, setCorrectText] = useState('')
  const [explanation, setExplanation] = useState('')
  const [index, setIndex] = useState(0)
  const [answer, setAnswer] = useState(null)
  const [checked, setChecked] = useState(false)
  const [score, setScore] = useState(0)
  const [answers, setAnswers] = useState([])
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    let live = true
    async function load() {
      const accountLocal = readLocal(owner)
      const guestLocal = authUser?.id ? readLocal('guest') : []
      const local = mergeByLatest([...accountLocal, ...guestLocal])
      if (live) setSets(local)
      if (!authUser?.id) { if (live) { setSync('local'); setReady(true) } return }
      setSync('syncing')
      try {
        const result = await supabase.from('practice_sets').select('*').eq('learner_id', authUser.id).order('updated_at', { ascending: false }).limit(200)
        if (result.error) throw result.error
        const remoteSets = result.data || []
        const mergedMap = new Map()
        for (const item of [...remoteSets, ...local]) {
          const current = mergedMap.get(item.id)
          if (!current || new Date(item.updated_at || 0) >= new Date(current.updated_at || 0)) mergedMap.set(item.id, item)
        }
        const mergedSets = [...mergedMap.values()].sort((left, right) => new Date(right.updated_at || 0) - new Date(left.updated_at || 0))
        // Preserve and upload guest-created sets when the learner signs in.
        const localIds = new Set(local.map(item => item.id))
        const uploads = await Promise.all(mergedSets.filter(item => localIds.has(item.id)).map(item => supabase.from('practice_sets').upsert({
          id: item.id, learner_id: authUser.id, division: item.division || division,
          grade: item.grade || grade, subject: item.subject || subject, title: item.title,
          questions: item.questions || [], attempts: item.attempts || [],
          created_at: item.created_at || new Date().toISOString(), updated_at: item.updated_at || new Date().toISOString(),
        }, { onConflict: 'id' })))
        const uploadError = uploads.find(item => item.error)?.error
        if (uploadError) throw uploadError
        if (live) { setSets(mergedSets); setSync('synced') }
      } catch {
        if (live) { setSync('local'); setMessage('Your practice sets are saved on this device. Run the Practice Lab database setup to enable account syncing.') }
      } finally { if (live) setReady(true) }
    }
    load()
    return () => { live = false }
  }, [owner, authUser?.id])

  useEffect(() => {
    if (!ready) return
    try { localStorage.setItem(PREFIX + owner, JSON.stringify(sets)) }
    catch { setMessage('This browser could not save more practice data. Check available device storage.') }
  }, [ready, owner, sets])

  const active = sets.find(item => item.id === activeId) || null
  const questions = Array.isArray(active?.questions) ? active.questions : []
  const current = questions[index] || null
  const totalQuestions = sets.reduce((sum, item) => sum + (item.questions?.length || 0), 0)
  const attempts = sets.reduce((sum, item) => sum + (item.attempts?.length || 0), 0)
  const history = useMemo(() => sets.flatMap(item => (item.attempts || []).map(a => ({ ...a, setTitle: item.title, subject: item.subject }))).sort((a,b) => new Date(b.completedAt)-new Date(a.completedAt)).slice(0,8), [sets])

  async function saveSet(next) {
    const nextSets = [next, ...sets.filter(item => item.id !== next.id)]
    setSets(nextSets)
    setMessage('')
    if (!authUser?.id) { setSync('local'); return }
    const { error } = await supabase.from('practice_sets').upsert({
      id: next.id, learner_id: authUser.id, division: next.division || division,
      grade: next.grade || grade, subject: next.subject || subject, title: next.title,
      questions: next.questions || [], attempts: next.attempts || [],
      created_at: next.created_at || new Date().toISOString(), updated_at: new Date().toISOString(),
    }, { onConflict: 'id' })
    if (error) { setSync('local'); setMessage('Saved on this device. Cloud syncing needs the Practice Lab database setup.') }
    else setSync('synced')
  }

  function createSet(event) {
    event.preventDefault()
    if (!title.trim()) return
    const now = new Date().toISOString()
    const next = { id: makeId(), division, grade, subject, title: title.trim(), questions: [], attempts: [], created_at: now, updated_at: now }
    saveSet(next); setTitle(''); setActiveId(next.id); setView('builder')
  }

  function addQuestion(event) {
    event.preventDefault()
    if (!active) return
    const clean = options.map(value => value.trim())
    if (!prompt.trim() || !explanation.trim()) {
      setMessage('Complete the question and its explanation.'); return
    }
    if (questionType === 'multiple-choice' && clean.some(value => !value)) {
      setMessage('Complete all four answer choices.'); return
    }
    if (questionType === 'short-answer' && !correctText.trim()) {
      setMessage('Add the expected short answer.'); return
    }
    const question = questionType === 'short-answer'
      ? { id: makeId(), type: 'short-answer', prompt: prompt.trim(), topic: topic.trim() || 'General', difficulty, correctAnswer: correctText.trim(), explanation: explanation.trim() }
      : { id: makeId(), type: questionType, prompt: prompt.trim(), topic: topic.trim() || 'General', difficulty, choices: questionType === 'true-false' ? ['True', 'False'] : clean, correctIndex: Number(correct), explanation: explanation.trim() }
    saveSet({ ...active, questions: [...questions, question] })
    setPrompt(''); setTopic(''); setOptions(['','','','']); setCorrect('0'); setCorrectText(''); setQuestionType('multiple-choice'); setExplanation('')
    setMessage('Question added to your practice set.')
  }

  function start(id) {
    const target = sets.find(item => item.id === id)
    if (!target?.questions?.length) { setMessage('Add at least one question before starting.'); return }
    setActiveId(id); setIndex(0); setAnswer(null); setChecked(false); setScore(0); setAnswers([]); setFinished(false); setView('session')
  }

  function checkAnswer() {
    if (answer === null || !current || checked) return
    const normalise = value => String(value || '').trim().toLocaleLowerCase().replace(/[.,!?;:]+$/g, '').replace(/\s+/g, ' ')
    const isCorrect = current.type === 'short-answer'
      ? normalise(answer) === normalise(current.correctAnswer)
      : Number(answer) === Number(current.correctIndex)
    if (isCorrect) setScore(value => value + 1)
    setAnswers(previous => [...previous, { questionId: current.id, correct: isCorrect }])
    setChecked(true)
  }

  async function nextQuestion() {
    if (!active || !current) return
    if (index + 1 < questions.length) { setIndex(value => value + 1); setAnswer(null); setChecked(false); return }
    const attempt = { id: makeId(), score, total: questions.length, completedAt: new Date().toISOString(), answers }
    await saveSet({ ...active, attempts: [...(active.attempts || []), attempt] })
    setFinished(true)
  }

  async function removeSet(id) {
    setSets(previous => previous.filter(item => item.id !== id))
    if (activeId === id) setActiveId('')
    if (authUser?.id) {
      const { error } = await supabase.from('practice_sets').delete().eq('id', id).eq('learner_id', authUser.id)
      if (error) setMessage('Removed from this device, but the cloud copy could not be deleted.')
    }
  }

  return <main className="practice-lab">
    <div className="practice-topbar">
      <button className="practice-back" type="button" onClick={onBack}>← Back to Solo Study</button>
      <span className={'practice-sync practice-sync-' + sync}><i />{sync === 'synced' ? 'Synced to your account' : sync === 'syncing' ? 'Syncing practice data' : 'Saved on this device'}</span>
    </div>
    <header className="practice-hero">
      <div><span className="practice-eyebrow">STEMORA · PRACTICE & MASTERY LAB</span>
        <h1>Think it through.<br /><span>Prove what you know.</span></h1>
        <p>Build question sets, practise with instant feedback and learn from every attempt.</p>
        <div className="practice-context"><span>{division}</span><b>·</b><span>{grade}</span><b>·</b><strong>{subject}</strong></div>
      </div><div className="practice-orbit" aria-hidden="true"><span>✧</span><i /><b /></div>
    </header>
    <nav className="practice-tabs" aria-label="Practice Lab sections">
      <button className={view === 'home' ? 'is-active' : ''} onClick={() => setView('home')}>⌂ Overview</button>
      <button className={view === 'builder' ? 'is-active' : ''} onClick={() => setView('builder')}>＋ Question builder</button>
      <button className={view === 'history' ? 'is-active' : ''} onClick={() => setView('history')}>◷ Results</button>
    </nav>
    {message && <p className="practice-feedback" role="status">{message}</p>}
    {!ready && <p className="practice-feedback">Opening your Practice Lab…</p>}

    {view === 'home' && <>
      <section className="practice-metrics">
        <article><span>QUESTION SETS</span><strong>{sets.length}</strong><small>Your personal banks</small></article>
        <article><span>QUESTIONS BUILT</span><strong>{totalQuestions}</strong><small>Ready to practise</small></article>
        <article><span>PRACTICE SESSIONS</span><strong>{attempts}</strong><small>Completed attempts</small></article>
        <article><span>RECENT RESULTS</span><strong>{history.length ? Math.round(history.reduce((sum,a) => sum + (a.total ? a.score/a.total : 0),0)/history.length*100)+'%' : '—'}</strong><small>Average of recent sessions</small></article>
      </section>
      <section className="practice-intro-grid">
        <article className="practice-feature practice-feature-violet"><span>01 · CREATE</span><strong>Build your own question bank.</strong><p>Write multiple-choice, true/false or short-answer questions, add topic tags and include explanations for every answer.</p></article>
        <article className="practice-feature practice-feature-cyan"><span>02 · PRACTISE</span><strong>Answer one question at a time.</strong><p>Get immediate feedback, check the correct answer and read the explanation.</p></article>
        <article className="practice-feature practice-feature-orange"><span>03 · IMPROVE</span><strong>Use results to guide revision.</strong><p>Review your attempts and spot which topics deserve another look.</p></article>
      </section>
      <section className="practice-panel">
        <div className="practice-heading"><div><span>YOUR QUESTION BANK</span><h2>Choose a practice set.</h2></div><button onClick={() => setView('builder')}>＋ Create a set</button></div>
        {sets.length ? <div className="practice-set-grid">{sets.map(item => <article className="practice-set-card" key={item.id}>
          <span className="practice-set-icon">✧</span><div><strong>{item.title}</strong><small>{item.subject} · {item.grade} · {item.questions?.length || 0} questions</small><small>{item.attempts?.length || 0} completed attempts</small></div>
          <div className="practice-set-actions"><button disabled={!item.questions?.length} onClick={() => start(item.id)}>Practise →</button><button className="practice-delete" onClick={() => removeSet(item.id)} aria-label={'Delete ' + item.title}>×</button></div>
        </article>)}</div> : <p className="practice-empty">Your question bank is ready for its first set. Create questions from a topic you have already studied.</p>}
      </section>
    </>}

    {view === 'builder' && <section className="practice-panel practice-builder">
      <div className="practice-heading"><div><span>QUESTION BANK BUILDER</span><h2>Create a practice set.</h2></div><small>{subject} · {grade}</small></div>
      <form className="practice-create-set" onSubmit={createSet}><label>Set title<input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Cell structure and organisation" maxLength={90} required /></label><button type="submit">Create set →</button></form>
      {active && <div className="practice-question-editor">
        <div className="practice-heading"><div><span>ADD TO YOUR BANK</span><h3>{active.title}</h3></div><small>{questions.length} questions</small></div>
        <form onSubmit={addQuestion}>
          <label>Question format<select value={questionType} onChange={e => { setQuestionType(e.target.value); setCorrect("0") }}><option value="multiple-choice">Multiple choice</option><option value="true-false">True / False</option><option value="short-answer">Short answer</option></select></label>
          <label>Question prompt<textarea value={prompt} onChange={e => setPrompt(e.target.value)} rows={3} maxLength={500} placeholder="Write one clear question…" required /></label>
          <div className="practice-field-grid">
            <label>Topic tag<input value={topic} onChange={e => setTopic(e.target.value)} placeholder="e.g. Cell organelles" maxLength={70} /></label>
            <label>Difficulty<select value={difficulty} onChange={e => setDifficulty(e.target.value)}><option>Foundational</option><option>Developing</option><option>Challenging</option></select></label>
          </div>
          {questionType === 'multiple-choice' ? <fieldset className="practice-options"><legend>Answer choices · select the correct option</legend>
            {options.map((choice,i) => <label className="practice-option" key={i}><input type="radio" name="practice-correct" value={i} checked={correct === String(i)} onChange={e => setCorrect(e.target.value)} /><span>{String.fromCharCode(65+i)}</span><input aria-label={'Option '+String.fromCharCode(65+i)} value={choice} onChange={e => setOptions(previous => previous.map((v,j) => i === j ? e.target.value : v))} placeholder={'Option '+String.fromCharCode(65+i)} maxLength={180} required /></label>)}
          </fieldset> : questionType === 'true-false' ? <fieldset className="practice-options"><legend>Select the correct statement</legend>{['True','False'].map((choice,i)=><label className="practice-option" key={choice}><input type="radio" name="practice-correct" value={i} checked={correct === String(i)} onChange={e=>setCorrect(e.target.value)}/><span>{String.fromCharCode(65+i)}</span><strong>{choice}</strong></label>)}</fieldset> : <label>Expected answer<input value={correctText} onChange={e => setCorrectText(e.target.value)} placeholder="Enter the expected short answer" maxLength={180} required /></label>}
          <label>Explanation<textarea value={explanation} onChange={e => setExplanation(e.target.value)} rows={2} maxLength={500} placeholder="Explain why the correct answer is right…" required /></label>
          <button className="practice-primary" type="submit">Add question +</button>
        </form>
        {questions.length > 0 && <div className="practice-built-list"><h3>Questions in this set</h3>{questions.map((q,i) => <div key={q.id}><span>{String(i+1).padStart(2,'0')}</span><strong>{q.prompt}</strong><small>{q.topic} · {q.difficulty} · {q.type === 'short-answer' ? 'Short answer' : q.type === 'true-false' ? 'True / False' : 'Multiple choice'}</small><button type="button" onClick={() => saveSet({ ...active, questions: questions.filter(item => item.id !== q.id) })}>Remove</button></div>)}<button onClick={() => start(active.id)}>Start this set →</button></div>}
      </div>}
      <div className="practice-existing"><h3>Your saved sets</h3>{sets.map(item => <button type="button" className={item.id === activeId ? 'is-active' : ''} key={item.id} onClick={() => setActiveId(item.id)}>{item.title}<span>{item.questions?.length || 0} Q</span></button>)}</div>
    </section>}

    {view === 'session' && active && <section className="practice-session">
      {!finished && current ? <>
        <div className="practice-session-head"><span>{active.title}</span><strong>QUESTION {index+1} / {questions.length}</strong></div>
        <div className="practice-progress"><span style={{width: ((index+1)/questions.length*100)+'%'}} /></div>
        <div className="practice-question-meta"><span>{current.topic}</span><span>{current.difficulty}</span></div>
        <h2>{current.prompt}</h2>
        {current.type === 'short-answer' ? <label className="practice-short-answer">Your answer<input type="text" value={answer ?? ''} disabled={checked} onChange={e => setAnswer(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && !checked && String(answer || '').trim()) checkAnswer() }} placeholder="Type your answer…" maxLength={180} /></label> : <div className="practice-answer-options">{(current.choices || []).map((choice,i) => <button type="button" key={i} disabled={checked} className={(answer === i ? 'is-selected ' : '')+(checked && i === Number(current.correctIndex) ? 'is-correct ' : '')+(checked && answer === i && i !== Number(current.correctIndex) ? 'is-incorrect' : '')} onClick={() => setAnswer(i)}><span>{String.fromCharCode(65+i)}</span>{choice}</button>)}</div>}
        {checked && <div className={'practice-explanation '+((current.type === 'short-answer' ? String(answer || '').trim().toLocaleLowerCase().replace(/[.,!?;:]+$/g, '').replace(/\\s+/g, ' ') === String(current.correctAnswer || '').trim().toLocaleLowerCase().replace(/[.,!?;:]+$/g, '').replace(/\\s+/g, ' ') : Number(answer) === Number(current.correctIndex)) ? 'is-correct' : 'is-incorrect')}><strong>{(current.type === 'short-answer' ? String(answer || '').trim().toLocaleLowerCase().replace(/[.,!?;:]+$/g, '').replace(/\\s+/g, ' ') === String(current.correctAnswer || '').trim().toLocaleLowerCase().replace(/[.,!?;:]+$/g, '').replace(/\\s+/g, ' ') : Number(answer) === Number(current.correctIndex)) ? 'Correct answer!' : 'Not quite — use this to learn.'}</strong><p>{current.explanation}</p><small>{current.type === 'short-answer' ? 'Expected answer: ' + current.correctAnswer : 'Correct option: ' + String.fromCharCode(65+Number(current.correctIndex)) + ' · ' + current.choices?.[Number(current.correctIndex)]}</small></div>}
        <div className="practice-session-actions">{!checked ? <button className="practice-primary" disabled={answer === null || (current.type === 'short-answer' && !String(answer).trim())} onClick={checkAnswer}>Check answer</button> : <button className="practice-primary" onClick={nextQuestion}>{index+1 === questions.length ? 'Finish practice →' : 'Next question →'}</button>}<button className="practice-quiet" onClick={() => setView('home')}>Exit session</button></div>
      </> : <div className="practice-result"><span>✦</span><small>PRACTICE COMPLETE</small><h2>{score} / {questions.length}</h2><strong>{questions.length ? Math.round(score/questions.length*100)+'% correct' : 'Session complete'}</strong><p>{score === questions.length ? 'Excellent recall. Revisit the material over time to strengthen retention.' : 'Review the explanations, revisit the topic and try again when you are ready.'}</p><button className="practice-primary" onClick={() => start(active.id)}>Try again</button><button className="practice-quiet" onClick={() => setView('history')}>View results</button></div>}
    </section>}

    {view === 'history' && <section className="practice-panel"><div className="practice-heading"><div><span>YOUR PRACTICE HISTORY</span><h2>Results and reflections.</h2></div><small>{attempts} sessions</small></div>
      {history.length ? <div className="practice-history-list">{history.map(item => <article key={item.id}><div><strong>{item.setTitle}</strong><small>{item.subject} · {new Date(item.completedAt).toLocaleString()}</small></div><b>{item.score}/{item.total} · {item.total ? Math.round(item.score/item.total*100) : 0}%</b></article>)}</div> : <p className="practice-empty">Completed practice sessions will appear here with your scores.</p>}
    </section>}
  </main>
}
