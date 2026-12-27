import { useMemo } from 'react'
import './MasteryDashboard.css'

const readLocal = key => {
  try { return JSON.parse(localStorage.getItem(key) || 'null') }
  catch { return null }
}

const formatMinutes = seconds => {
  const minutes = Math.round((Number(seconds) || 0) / 60)
  if (minutes < 60) return minutes + ' min'
  return Math.floor(minutes / 60) + 'h ' + (minutes % 60) + 'm'
}

export default function MasteryDashboard({ division, grade, subject, topicItems = [], topicProgress = {}, sessions = [], planTasks = [], authUser, onBack, onOpenRevision, onOpenPractice }) {
  const owner = authUser?.id || 'guest'
  const completed = topicItems.filter(topic => Boolean(topicProgress[topic.topic_key]))
  const percentage = topicItems.length ? Math.round(completed.length / topicItems.length * 100) : 0
  const totalSeconds = sessions.reduce((sum, session) => sum + Number(session.duration_seconds || 0), 0)
  const revision = readLocal('stemora_revision_studio_' + owner) || { decks: [], notes: [] }
  const practice = readLocal('stemora_practice_lab_' + owner) || []
  const lessonAssessments = (() => {
    const records = []
    const prefix = 'stemora_lesson::' + owner + '::'
    try {
      for (let index = 0; index < localStorage.length; index += 1) {
        const key = localStorage.key(index)
        if (!key?.startsWith(prefix)) continue
        const saved = JSON.parse(localStorage.getItem(key) || 'null')
        if (saved?.showResults && saved?.resultCompletedAt && Number.isFinite(Number(saved.score)) && Number(saved.totalQuestions) > 0) {
          records.push({ ...saved, key })
        }
      }
    } catch { /* Dashboard remains available if browser storage is unavailable. */ }
    return records.sort((a, b) => new Date(b.resultCompletedAt) - new Date(a.resultCompletedAt))
  })()
  const lessonQuestionTotal = lessonAssessments.reduce((sum, item) => sum + Number(item.totalQuestions || 0), 0)
  const lessonCorrectTotal = lessonAssessments.reduce((sum, item) => sum + Number(item.score || 0), 0)
  const lessonAverage = lessonQuestionTotal ? Math.round(lessonCorrectTotal / lessonQuestionTotal * 100) : null
  const latestLesson = lessonAssessments[0]
  const cards = (revision.decks || []).reduce((sum, deck) => sum + (deck.cards?.length || 0), 0)
  const dueCards = (revision.decks || []).reduce((sum, deck) => sum + (deck.cards || []).filter(card => !card.dueAt || new Date(card.dueAt).getTime() <= Date.now()).length, 0)
  const notes = (revision.notes || []).length
  const practiceAttempts = practice.flatMap(set => set.attempts || [])
  const attempts = practiceAttempts.length
  const questionCount = practice.reduce((sum, set) => sum + (set.questions?.length || 0), 0)
  const attemptedQuestions = practiceAttempts.reduce((sum, attempt) => sum + Number(attempt.total || 0), 0)
  const correctAnswers = practiceAttempts.reduce((sum, attempt) => sum + Number(attempt.score || 0), 0)
  const accuracy = attemptedQuestions ? Math.round(correctAnswers / attemptedQuestions * 100) : null
  const pendingTasks = planTasks.filter(task => !task.done).length
  const subjectGroups = useMemo(() => {
    const groups = new Map()
    for (const topic of topicItems) {
      const key = topic.strand_name || 'Other topics'
      const entry = groups.get(key) || { total: 0, done: 0 }
      entry.total += 1
      if (topicProgress[topic.topic_key]) entry.done += 1
      groups.set(key, entry)
    }
    return [...groups.entries()]
  }, [topicItems, topicProgress])

  return <main className="mastery-dashboard">
    <div className="mastery-topbar"><button onClick={onBack}>← Back to Solo Study</button><span>STEMORA · YOUR LEARNING INTELLIGENCE</span></div>
    <header className="mastery-hero">
      <div><span className="mastery-kicker">THE BIG PICTURE</span><h1>Your progress,<br/><em>made visible.</em></h1><p>See what you've covered, how consistently you've studied, and where your next learning step could be.</p><small>{division} · {grade} · {subject}</small></div>
      <div className="mastery-orbit" aria-hidden="true"><span>✦</span><i/><b/><strong>MASTERY</strong></div>
    </header>
    <section className="mastery-overview">
      <article className="mastery-score-card"><span>CURRICULUM COMPLETION</span><div className="mastery-ring" style={{'--progress': percentage + '%'}}><strong>{percentage}%</strong></div><b>{completed.length} of {topicItems.length} checkpoints</b><small>{topicItems.length ? 'Based on the curriculum topics currently entered for this selection.' : 'Verified topic checkpoints have not yet been added for this selection.'}</small></article>
      <article className="mastery-metric mastery-purple"><span>FOCUS TIME</span><strong>{formatMinutes(totalSeconds)}</strong><small>{sessions.length} recorded study sessions</small></article>
      <article className="mastery-metric mastery-cyan"><span>REVISION CARDS</span><strong>{cards}</strong><small>{dueCards} due for review · {notes} saved notes</small></article>
      <article className="mastery-metric mastery-pink"><span>PRACTICE ACCURACY</span><strong>{accuracy === null ? '—' : accuracy + '%'}</strong><small>{attempts} attempts · {questionCount} questions in your banks</small></article>
    </section>
    <section className="mastery-lesson-assessments"><div className="mastery-panel-heading"><div><span>GUIDED LESSON RESULTS</span><h2>Assessment record.</h2></div><span className="mastery-local-label">DEVICE-LOCAL</span></div><div className="mastery-lesson-stats"><article><strong>{lessonAssessments.length}</strong><span>completed lesson assessments</span></article><article><strong>{lessonAverage === null ? '—' : lessonAverage + '%'}</strong><span>overall question accuracy</span></article><article><strong>{lessonQuestionTotal}</strong><span>questions checked</span></article></div>{latestLesson ? <><div className="mastery-latest-lesson"><div><span>LAST COMPLETED ASSESSMENT</span><strong>{latestLesson.lessonTitle || latestLesson.topicName || 'Guided lesson'}</strong><small>{latestLesson.topicName || 'Topic not labelled'} · {new Date(latestLesson.resultCompletedAt).toLocaleString()}</small></div><b>{latestLesson.score}/{latestLesson.totalQuestions}</b></div>{lessonAssessments.length > 1 && <div className="mastery-lesson-history"><div className="mastery-history-heading">RECENT ASSESSMENTS</div>{lessonAssessments.slice(0, 5).map((item, index) => <div className="mastery-history-row" key={item.key}><div><strong>{item.lessonTitle || item.topicName || 'Guided lesson'}</strong><small>{item.topicName || 'Topic not labelled'} · {new Date(item.resultCompletedAt).toLocaleDateString()}</small></div><span>{item.score}/{item.totalQuestions} · {Math.round(Number(item.score) / Number(item.totalQuestions) * 100)}%</span></div>)}</div>}</> : <p className="mastery-empty">Complete the assessment summary in a Guided Lesson to see its result here. Older results saved before this tracking update may not appear until retaken.</p>}<p className="mastery-assessment-note">These results are read from this browser on this device. They are separate from curriculum checkpoints and are not yet synced across devices.</p></section>
    <div className="mastery-columns">
      <section className="mastery-panel"><div className="mastery-panel-heading"><div><span>TOPIC MASTERY MAP</span><h2>Progress by strand.</h2></div><span className="mastery-live-dot">● LIVE</span></div>
        {subjectGroups.length ? <div className="mastery-strands">{subjectGroups.map(([name, value]) => <div className="mastery-strand" key={name}><div><strong>{name}</strong><small>{value.done}/{value.total} complete</small></div><div className="mastery-track"><span style={{width:(value.total ? value.done/value.total*100 : 0)+'%'}}/></div></div>)}</div> : <p className="mastery-empty">The strand-level map will appear as verified curriculum topics are added.</p>}
      </section>
      <section className="mastery-panel mastery-next-panel"><span className="mastery-kicker">YOUR NEXT MOVE</span><h2>Keep the learning loop connected.</h2><p>Study a topic, test your recall, revisit what needs work, then update your curriculum checkpoint.</p><div className="mastery-actions"><button onClick={onOpenRevision}>Open Revision Studio ↗</button><button onClick={onOpenPractice}>Open Practice Lab ↗</button></div><div className="mastery-task-note"><strong>{pendingTasks}</strong><span>open planner {pendingTasks === 1 ? 'task' : 'tasks'}</span></div></section>
    </div>
    <section className="mastery-principle"><span>✧</span><div><strong>A checkpoint is evidence of coverage—not proof of mastery.</strong><p>Use practice results, explanations and repeated retrieval to judge what you can confidently explain and apply. STEMORA keeps these signals separate instead of pretending one tick tells the whole story.</p></div></section>
    <footer className="mastery-foot">Your data is read from this browser's current study, revision, practice and guided-lesson records. Account-wide cross-device analytics can be added after the relevant database records are confirmed.</footer>
  </main>
}
