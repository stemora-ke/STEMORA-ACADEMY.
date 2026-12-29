import { useEffect, useMemo, useState } from 'react'
import { supabase } from './lib/supabase'
import './LessonPlayer.css'

function readProgress(key) {
  try { return JSON.parse(localStorage.getItem(key) || 'null') || {} }
  catch { return {} }
}

export default function LessonPlayer({ lesson, storageKey, onMarkComplete, isComplete, topic, sourceUrl, sourceEdition, authUser }) {
  const [answers, setAnswers] = useState({})
  const [checked, setChecked] = useState({})
  const [showResults, setShowResults] = useState(false)
  const [resultCompletedAt, setResultCompletedAt] = useState('')
  const [loadedKey, setLoadedKey] = useState('')
  const [cloudReady, setCloudReady] = useState(false)
  const [syncStatus, setSyncStatus] = useState(authUser?.id ? 'syncing' : 'local')

  const score = useMemo(() => lesson.questions.reduce((total, question, index) => total + (checked[index] && Number(answers[index]) === question.answer ? 1 : 0), 0), [lesson.questions, answers, checked])

  useEffect(() => {
    let active = true
    setLoadedKey('')
    setCloudReady(false)
    setSyncStatus(authUser?.id ? 'syncing' : 'local')

    const loadProgress = async () => {
      const localSaved = readProgress(storageKey)
      let selected = localSaved

      if (authUser?.id) {
        const { data, error } = await supabase.from('lesson_progress').select(
          '*',
          { learner_id: authUser.id, lesson_key: storageKey },
          { limit: 1 }
        )

        if (!active) return
        if (error) {
          setSyncStatus('local')
        } else {
          const remote = data?.[0]?.progress
          const localTime = new Date(localSaved?.updatedAt || 0).getTime()
          const remoteTime = new Date(data?.[0]?.updated_at || remote?.updatedAt || 0).getTime()
          if (remote && remoteTime > localTime) selected = remote
          setSyncStatus('synced')
        }
      }

      if (!active) return
      setAnswers(selected?.answers || {})
      setChecked(selected?.checked || {})
      setShowResults(Boolean(selected?.showResults))
      setResultCompletedAt(selected?.resultCompletedAt || '')
      setLoadedKey(storageKey)
      setCloudReady(true)
    }

    loadProgress().catch(() => {
      if (!active) return
      const saved = readProgress(storageKey)
      setAnswers(saved.answers || {})
      setChecked(saved.checked || {})
      setShowResults(Boolean(saved.showResults))
      setResultCompletedAt(saved.resultCompletedAt || '')
      setSyncStatus('local')
      setLoadedKey(storageKey)
      setCloudReady(true)
    })

    return () => { active = false }
  }, [storageKey, authUser?.id])

  const progressRecord = {
    answers,
    checked,
    showResults,
    score,
    totalQuestions: lesson.questions.length,
    lessonKey: storageKey,
    lessonTitle: lesson.title,
    topicName: topic?.sub_strand_name || topic?.name || '',
    resultCompletedAt: showResults ? (resultCompletedAt || new Date().toISOString()) : '',
    updatedAt: new Date().toISOString()
  }

  useEffect(() => {
    if (loadedKey !== storageKey || !cloudReady) return
    try {
      localStorage.setItem(storageKey, JSON.stringify(progressRecord))
    } catch { /* The lesson remains usable if browser storage is unavailable. */ }
  }, [storageKey, loadedKey, cloudReady, answers, checked, showResults, score, lesson, topic, resultCompletedAt])

  useEffect(() => {
    if (!authUser?.id || loadedKey !== storageKey || !cloudReady) return
    const timeout = setTimeout(async () => {
      setSyncStatus('syncing')
      const { error } = await supabase.from('lesson_progress').upsert({
        learner_id: authUser.id,
        lesson_key: storageKey,
        progress: progressRecord,
        updated_at: progressRecord.updatedAt
      }, { onConflict: 'learner_id,lesson_key' })
      setSyncStatus(error ? 'local' : 'synced')
    }, 700)
    return () => clearTimeout(timeout)
  }, [authUser?.id, storageKey, loadedKey, cloudReady, answers, checked, showResults, score, lesson, topic, resultCompletedAt])

  const answeredCount = Object.keys(answers).filter(index => answers[index] !== undefined && answers[index] !== '').length
  const allChecked = lesson.questions.every((_, index) => checked[index])

  function checkQuestion(index) {
    if (answers[index] === undefined) return
    setChecked(previous => ({ ...previous, [index]: true }))
  }


  function resetAssessment() {
    setAnswers({})
    setChecked({})
    setShowResults(false)
    setResultCompletedAt('')
  }

  return <main className="lesson-player">
    <header className="lesson-intro">
      <div><span className="lesson-eyebrow">STEMORA LEARN SPACE · AUTHORED LESSON</span><h2>{lesson.title}</h2><p>{lesson.subtitle}</p><div className="lesson-meta"><span>◷ {lesson.estimatedMinutes} min</span><span>✦ {lesson.sections.length} learning sections</span><span>✓ {lesson.questions.length} checkpoint questions</span></div></div>
      <div className="lesson-emblem" aria-hidden="true">✧</div>
    </header>

    <section className="lesson-outcomes">
      <div><span className="lesson-label">BY THE END, YOU SHOULD BE ABLE TO</span><h3>Learning outcomes</h3></div>
      <ul>{lesson.outcomes.map(item => <li key={item}>{item}</li>)}</ul>
    </section>

    <section className="lesson-vocabulary">
      <div className="lesson-section-heading"><span className="lesson-label">LANGUAGE OF THE TOPIC</span><h3>Key vocabulary</h3></div>
      <div className="lesson-vocab-grid">{lesson.vocabulary.map(item => <article key={item.term}><strong>{item.term}</strong><p>{item.definition}</p></article>)}</div>
    </section>

    <div className="lesson-content">
      {lesson.sections.map((section, index) => <section className="lesson-section" key={section.heading}>
        <div className="lesson-section-number">{String(index + 1).padStart(2, '0')}</div>
        <div className="lesson-section-body"><span className="lesson-label">LESSON SECTION {index + 1}</span><h3>{section.heading}</h3>
          {section.paragraphs?.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}
          {section.bullets && <ul>{section.bullets.map(item => <li key={item}>{item}</li>)}</ul>}
          {section.hierarchy && <div className="lesson-hierarchy">{section.hierarchy.map(([rank, detail], rankIndex) => <div key={rank}><span>{rankIndex + 1}</span><strong>{rank}</strong><small>{detail}</small></div>)}</div>}
          {section.table && <div className="lesson-table-wrap"><table><tbody>{section.table.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => rowIndex === 0 ? <th key={cellIndex}>{cell}</th> : <td key={cellIndex}>{cell}</td>)}</tr>)}</tbody></table></div>}
          {section.callout && <aside className="lesson-callout"><span>✦ REMEMBER</span><p>{section.callout}</p></aside>}
        </div>
      </section>)}
    </div>

    <section className="lesson-assessment" id="lesson-assessment">
      <div className="lesson-section-heading"><span className="lesson-label">RETRIEVAL PRACTICE</span><h3>Check your understanding</h3><p>Choose an answer for each question. Read the explanation after checking. Aim to understand why an answer is correct.</p></div>
      <div className="lesson-question-progress"><span>{answeredCount} of {lesson.questions.length} answered</span><div><i style={{ width: (answeredCount / lesson.questions.length * 100) + '%' }} /></div></div>
      {lesson.questions.map((question, index) => <article className="lesson-question" key={question.prompt}>
        <div className="lesson-question-title"><span>QUESTION {index + 1}</span><strong>{question.prompt}</strong></div>
        <div className="lesson-options">{question.options.map((option, optionIndex) => {
          const isSelected = Number(answers[index]) === optionIndex
          const isCorrect = checked[index] && optionIndex === question.answer
          const isWrong = checked[index] && isSelected && optionIndex !== question.answer
          return <button type="button" key={option} disabled={Boolean(checked[index])} className={['lesson-option', isSelected ? 'selected' : '', isCorrect ? 'correct' : '', isWrong ? 'incorrect' : ''].filter(Boolean).join(' ')} onClick={() => setAnswers(previous => ({ ...previous, [index]: String(optionIndex) }))}><span>{String.fromCharCode(65 + optionIndex)}</span>{option}{isCorrect ? <b>✓</b> : isWrong ? <b>×</b> : null}</button>
        })}</div>
        {!checked[index] ? <button className="lesson-check-button" disabled={answers[index] === undefined} onClick={() => checkQuestion(index)}>Check answer</button> : <div className="lesson-explanation"><strong>{Number(answers[index]) === question.answer ? 'Correct — well reasoned.' : 'Not quite. Review the explanation.'}</strong><p>{question.explanation}</p></div>}
      </article>)}
      <div className="lesson-assessment-footer">
        {showResults ? <div className="lesson-result"><strong>Your score: {score}/{lesson.questions.length}</strong><p>{score === lesson.questions.length ? 'Excellent recall. Try explaining the whole topic without looking at the lesson.' : score >= 4 ? 'Strong understanding. Revisit any explanation that was unclear.' : 'Use the explanations to revise, then try the questions again.'}</p></div> : <button className="lesson-primary-button" disabled={!allChecked} onClick={() => { setResultCompletedAt(new Date().toISOString()); setShowResults(true) }}>View assessment summary</button>}
        <button className="lesson-secondary-button" onClick={resetAssessment}>Reset questions</button>
      </div>
    </section>

    <section className="lesson-completion">
      <div><span className="lesson-label">YOUR LEARNING CHECKPOINT</span><h3>{isComplete ? 'Topic checkpoint recorded' : 'Ready to record this topic?'}</h3><p>Record the curriculum checkpoint after studying the explanations and attempting the retrieval questions. Your assessment score is shown separately from topic coverage.</p></div>
      <button disabled={isComplete || !allChecked} onClick={() => onMarkComplete(topic)}>{isComplete ? 'Checkpoint recorded ✓' : 'Mark topic studied ✓'}</button>
    </section>
    {sourceUrl && <p className="lesson-source-note">Curriculum reference: <a href={sourceUrl} target="_blank" rel="noopener noreferrer">{sourceEdition || 'Official curriculum design'} ↗</a>. Lesson explanations and questions are original STEMORA learning materials.</p>}
    <p className="lesson-storage-note">{authUser?.id
      ? syncStatus === 'synced' ? 'Lesson answers and assessment results are synced to your learner account.'
        : syncStatus === 'syncing' ? 'Syncing lesson progress to your learner account… Your local copy is saved too.'
        : 'Your lesson progress is saved on this device. Account syncing is unavailable until the lesson-progress database setup is complete.'
      : 'Lesson responses are saved in this browser on this device. Sign in to sync lesson progress across devices.'}</p>
  </main>
}
