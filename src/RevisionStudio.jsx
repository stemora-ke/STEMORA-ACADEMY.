import { useEffect, useMemo, useState } from 'react'
import { supabase } from './lib/supabase'
import './RevisionStudio.css'

const STORAGE_PREFIX = 'stemora_revision_studio_'

function makeId(prefix = 'item') {
  return window.crypto?.randomUUID?.() || prefix + '-' + Date.now() + '-' + Math.random().toString(36).slice(2, 9)
}

function readLocalState(ownerId) {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_PREFIX + ownerId) || 'null') || { decks: [], notes: [] }
  } catch {
    return { decks: [], notes: [] }
  }
}

function mergeByLatest(items) {
  const merged = new Map()
  for (const item of items) {
    const current = merged.get(item.id)
    if (!current || new Date(item.updated_at || 0) >= new Date(current.updated_at || 0)) merged.set(item.id, item)
  }
  return [...merged.values()]
}

function formatDate(value) {
  if (!value) return 'Just now'
  return new Date(value).toLocaleDateString('en', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default function RevisionStudio({ division, grade, subject, authUser, onBack }) {
  const ownerId = authUser?.id || 'guest'
  const [tab, setTab] = useState('overview')
  const [decks, setDecks] = useState([])
  const [notes, setNotes] = useState([])
  const [ready, setReady] = useState(false)
  const [syncStatus, setSyncStatus] = useState('local')
  const [feedback, setFeedback] = useState('')
  const [deckTitle, setDeckTitle] = useState('')
  const [newFront, setNewFront] = useState('')
  const [newBack, setNewBack] = useState('')
  const [activeDeckId, setActiveDeckId] = useState('')
  const [reviewIndex, setReviewIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [reviewQueueIds, setReviewQueueIds] = useState(null)
  const [activeNoteId, setActiveNoteId] = useState('')
  const [noteTitleDraft, setNoteTitleDraft] = useState('')
  const [noteContentDraft, setNoteContentDraft] = useState('')

  useEffect(() => {
    let active = true
    async function loadRevisionData() {
      const accountLocal = readLocalState(ownerId)
      const guestLocal = authUser?.id ? readLocalState('guest') : { decks: [], notes: [] }
      const local = {
        decks: mergeByLatest([...(accountLocal.decks || []), ...(guestLocal.decks || [])]),
        notes: mergeByLatest([...(accountLocal.notes || []), ...(guestLocal.notes || [])]),
      }
      if (!active) return
      setDecks(Array.isArray(local.decks) ? local.decks : [])
      setNotes(Array.isArray(local.notes) ? local.notes : [])
      setReady(false)

      if (!authUser?.id) {
        setSyncStatus('local')
        setReady(true)
        return
      }

      setSyncStatus('syncing')
      try {
        const [deckResult, noteResult] = await Promise.all([
          supabase.from('revision_decks').select('*', { learner_id: authUser.id }, { order: 'updated_at.desc', limit: 200 }),
          supabase.from('revision_notes').select('*', { learner_id: authUser.id }, { limit: 1 }),
        ])
        const error = deckResult.error || noteResult.error
        if (error) throw error
        if (!active) return
        const remoteDecks = deckResult.data || []
        const localDecks = Array.isArray(local.decks) ? local.decks : []
        const mergeNewest = (remoteItems, localItems) => {
          const merged = new Map()
          for (const item of [...remoteItems, ...localItems]) {
            const current = merged.get(item.id)
            if (!current || new Date(item.updated_at || 0) >= new Date(current.updated_at || 0)) merged.set(item.id, item)
          }
          return [...merged.values()].sort((a, b) => new Date(b.updated_at || 0) - new Date(a.updated_at || 0))
        }
        const mergedDecks = mergeNewest(remoteDecks, localDecks)
        const remoteNotes = noteResult.data?.[0]?.documents || []
        const localNotes = Array.isArray(local.notes) ? local.notes : []
        const mergedNotes = mergeNewest(remoteNotes, localNotes)
        // Merge local-first work into the private account instead of replacing it on sign-in.
        const localDeckIds = new Set(localDecks.map(deck => deck.id))
        const localNotesAreNewer = localNotes.some(note => !remoteNotes.some(remote => remote.id === note.id && new Date(remote.updated_at || 0) >= new Date(note.updated_at || 0)))
        await Promise.all([
          ...mergedDecks.filter(deck => localDeckIds.has(deck.id)).map(deck => supabase.from('revision_decks').upsert({
            id: deck.id, learner_id: authUser.id, division: deck.division || division, grade: deck.grade || grade,
            subject: deck.subject || subject, title: deck.title, cards: deck.cards || [],
            created_at: deck.created_at || new Date().toISOString(), updated_at: deck.updated_at || new Date().toISOString(),
          }, { onConflict: 'id' })),
          ...(localNotesAreNewer ? [supabase.from('revision_notes').upsert({ learner_id: authUser.id, documents: mergedNotes, updated_at: new Date().toISOString() }, { onConflict: 'learner_id' })] : []),
        ])
        setDecks(mergedDecks)
        setNotes(mergedNotes)
        setSyncStatus('synced')
      } catch {
        if (!active) return
        setSyncStatus('local')
        setFeedback('Your revision workspace is available on this device. Run the Revision Studio database setup to enable account syncing.')
      } finally {
        if (active) setReady(true)
      }
    }
    loadRevisionData()
    return () => { active = false }
  }, [ownerId, authUser?.id])

  useEffect(() => {
    if (!ready) return
    try {
      localStorage.setItem(STORAGE_PREFIX + ownerId, JSON.stringify({ decks, notes }))
    } catch {
      setFeedback('This browser could not save more revision data. Check the available device storage.')
    }
  }, [ready, ownerId, decks, notes])

  const activeDeck = decks.find(deck => deck.id === activeDeckId) || null
  const activeCards = Array.isArray(activeDeck?.cards) ? activeDeck.cards : []
  const reviewCards = reviewQueueIds ? activeCards.filter(card => reviewQueueIds.includes(card.id)) : activeCards
  const currentCard = reviewCards[reviewIndex] || null
  const dueCards = decks.reduce((total, deck) => total + (deck.cards || []).filter(card => !card.dueAt || new Date(card.dueAt).getTime() <= Date.now()).length, 0)
  const totalCards = decks.reduce((total, deck) => total + (Array.isArray(deck.cards) ? deck.cards.length : 0), 0)
  const masteredCards = decks.reduce((total, deck) => total + (deck.cards || []).filter(card => card.lastResult === 'known').length, 0)
  const activeNote = notes.find(note => note.id === activeNoteId) || null

  const subjectDecks = useMemo(
    () => decks.filter(deck => deck.subject === subject && deck.grade === grade),
    [decks, subject, grade],
  )

  function updateLocalDeck(nextDeck) {
    const nextDecks = [nextDeck, ...decks.filter(deck => deck.id !== nextDeck.id)]
    setDecks(nextDecks)
    setFeedback('')
    if (authUser?.id) {
      supabase.from('revision_decks').upsert({
        id: nextDeck.id,
        learner_id: authUser.id,
        division: nextDeck.division || division,
        grade: nextDeck.grade || grade,
        subject: nextDeck.subject || subject,
        title: nextDeck.title,
        cards: nextDeck.cards || [],
        created_at: nextDeck.created_at || new Date().toISOString(),
        updated_at: nextDeck.updated_at || new Date().toISOString(),
      }, { onConflict: 'id' }).then(({ error }) => {
        if (error) {
          setSyncStatus('local')
          setFeedback('The deck is saved on this device, but cloud syncing needs the Revision Studio database setup.')
        } else {
          setSyncStatus('synced')
        }
      })
    } else {
      setSyncStatus('local')
    }
  }

  function createDeck(event) {
    event.preventDefault()
    const title = deckTitle.trim()
    if (!title) {
      setFeedback('Give your flashcard deck a title first.')
      return
    }
    const now = new Date().toISOString()
    const deck = { id: makeId('deck'), division, grade, subject, title, cards: [], created_at: now, updated_at: now }
    updateLocalDeck(deck)
    setDeckTitle('')
    setActiveDeckId(deck.id)
    setTab('flashcards')
  }

  function addCard(event) {
    event.preventDefault()
    if (!activeDeck) return
    const front = newFront.trim()
    const back = newBack.trim()
    if (!front || !back) {
      setFeedback('Add both a question or prompt and its answer.')
      return
    }
    const nextDeck = {
      ...activeDeck,
      cards: [...activeCards, { id: makeId('card'), front, back, lastResult: 'new', reviewCount: 0 }],
      updated_at: new Date().toISOString(),
    }
    updateLocalDeck(nextDeck)
    setNewFront('')
    setNewBack('')
  }

  function startReview(deckId, mode, dueOnly = false) {
    const deck = decks.find(item => item.id === deckId)
    const now = Date.now()
    const queue = (deck?.cards || []).filter(card => !dueOnly || !card.dueAt || new Date(card.dueAt).getTime() <= now)
    setActiveDeckId(deckId)
    setReviewQueueIds(dueOnly ? queue.map(card => card.id) : null)
    setReviewIndex(0)
    setRevealed(false)
    setTab(mode === 'quiz' ? 'quiz' : 'flashcards-review')
  }

  function rateCurrentCard(result) {
    if (!activeDeck || !currentCard) return
    const reviewed = reviewCards[reviewIndex]
    const now = new Date()
    const previousInterval = Math.max(0, Number(reviewed.intervalDays || 0))
    const nextInterval = result === 'again' ? 0 : previousInterval < 1 ? 1 : previousInterval < 3 ? 3 : previousInterval < 7 ? 7 : previousInterval < 14 ? 14 : 30
    const dueAt = new Date(now.getTime() + (result === 'again' ? 10 * 60 * 1000 : nextInterval * 24 * 60 * 60 * 1000)).toISOString()
    const nextCards = activeCards.map(card => card.id === reviewed.id
      ? { ...card, lastResult: result, reviewCount: Number(card.reviewCount || 0) + 1, lastReviewedAt: now.toISOString(), intervalDays: nextInterval, dueAt }
      : card)
    updateLocalDeck({ ...activeDeck, cards: nextCards, updated_at: now.toISOString() })
    setRevealed(false)
    setReviewIndex(index => Math.min(index + 1, reviewCards.length))
  }

  function beginNewNote() {
    const note = {
      id: makeId('note'),
      title: 'Untitled revision notes',
      content: '',
      subject,
      grade,
      division,
      updated_at: new Date().toISOString(),
    }
    setNotes(previous => [note, ...previous])
    setActiveNoteId(note.id)
    setNoteTitleDraft(note.title)
    setNoteContentDraft('')
    setTab('notes')
    setFeedback('')
  }

  function selectNote(note) {
    setActiveNoteId(note.id)
    setNoteTitleDraft(note.title || '')
    setNoteContentDraft(note.content || '')
  }

  async function saveNotesToCloud(nextNotes) {
    if (!authUser?.id) {
      setSyncStatus('local')
      return
    }
    const { error } = await supabase.from('revision_notes').upsert({
      learner_id: authUser.id,
      documents: nextNotes,
      updated_at: new Date().toISOString(),
    }, { onConflict: 'learner_id' })
    if (error) {
      setSyncStatus('local')
      setFeedback('Your notes are saved on this device. Cloud syncing needs the Revision Studio database setup.')
    } else {
      setSyncStatus('synced')
    }
  }

  async function saveNote(event) {
    event.preventDefault()
    if (!activeNoteId) return
    const title = noteTitleDraft.trim() || 'Untitled revision notes'
    const updated = {
      ...(activeNote || {}),
      id: activeNoteId,
      title,
      content: noteContentDraft,
      subject,
      grade,
      division,
      updated_at: new Date().toISOString(),
    }
    const nextNotes = [updated, ...notes.filter(note => note.id !== activeNoteId)]
    setNotes(nextNotes)
    setFeedback('Your revision notes have been saved.')
    await saveNotesToCloud(nextNotes)
  }

  async function deleteActiveNote() {
    if (!activeNoteId) return
    const nextNotes = notes.filter(note => note.id !== activeNoteId)
    setNotes(nextNotes)
    setActiveNoteId('')
    setNoteTitleDraft('')
    setNoteContentDraft('')
    await saveNotesToCloud(nextNotes)
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: '✦' },
    { id: 'flashcards', label: 'Flashcards', icon: '▤' },
    { id: 'quiz', label: 'Quick recall', icon: '◉' },
    { id: 'notes', label: 'Revision notes', icon: '✎' },
  ]

  return (
    <main className="revision-studio">
      <div className="revision-topbar">
        <button className="revision-back" type="button" onClick={onBack}>← Back to Solo Study</button>
        <span className={'revision-sync revision-sync-' + syncStatus}>
          <i></i>
          {syncStatus === 'synced' ? 'Synced to your account' : syncStatus === 'syncing' ? 'Syncing revision data' : 'Saved on this device'}
        </span>
      </div>

      <header className="revision-hero">
        <div>
          <span className="revision-eyebrow">STEMORA · ACTIVE RECALL LAB</span>
          <h1>Revision, <span>reimagined.</span></h1>
          <p>A focused space for flashcards, quick recall and your own revision notes.</p>
          <div className="revision-context"><span>{division}</span><b>·</b><span>{grade}</span><b>·</b><strong>{subject}</strong></div>
        </div>
        <div className="revision-hero-orbit" aria-hidden="true"><span>✦</span><i></i><b></b></div>
      </header>

      <nav className="revision-tabs" aria-label="Revision areas">
        {tabs.map(item => (
          <button key={item.id} type="button" className={tab === item.id ? 'is-active' : ''} aria-pressed={tab === item.id} onClick={() => { setTab(item.id); if (item.id === 'quiz') { setActiveDeckId(''); setReviewIndex(0); setRevealed(false) } }}>
            <span>{item.icon}</span>{item.label}
          </button>
        ))}
      </nav>

      {feedback && <p className="revision-feedback" role="status">{feedback}</p>}
      {!ready && <p className="revision-feedback">Opening your revision workspace…</p>}

      {tab === 'overview' && (
        <>
          <section className="revision-metrics">
            <article><span>FLASHCARD DECKS</span><strong>{decks.length}</strong><small>Your personal collections</small></article>
            <article><span>CARDS CREATED</span><strong>{totalCards}</strong><small>Prompts ready for recall</small></article>
            <article><span>MARKED AS KNOWN</span><strong>{masteredCards}</strong><small>Cards you have mastered</small></article>
            <article><span>REVISION NOTEBOOKS</span><strong>{notes.length}</strong><small>Your saved explanations</small></article>
          </section>
          <section className="revision-panel revision-due-panel">
            <div className="revision-section-heading"><div><span>SPACED REPETITION</span><h2>{dueCards} card{dueCards === 1 ? '' : 's'} ready for review.</h2></div><small>Short intervals first, longer intervals as recall improves.</small></div>
            {decks.some(deck => (deck.cards || []).some(card => !card.dueAt || new Date(card.dueAt).getTime() <= Date.now()))
              ? <div className="revision-deck-grid">{decks.filter(deck => (deck.cards || []).some(card => !card.dueAt || new Date(card.dueAt).getTime() <= Date.now())).map(deck => <article className="revision-deck-card" key={deck.id}><span>◷</span><div><strong>{deck.title}</strong><small>{deck.cards.filter(card => !card.dueAt || new Date(card.dueAt).getTime() <= Date.now()).length} due · {deck.subject}</small></div><button type="button" onClick={() => startReview(deck.id, 'flashcards', true)}>Review due →</button></article>)}</div>
              : <p className="revision-empty">You are up to date. Your next review cards will appear here when they are due.</p>}
          </section>
          <section className="revision-dimensions">
            <div className="revision-section-heading"><div><span>CHOOSE YOUR LEARNING MODE</span><h2>Different ways to understand.</h2></div><p>Switch methods to move from first learning to confident recall.</p></div>
            <div className="revision-mode-grid">
              <button type="button" className="revision-mode-card mode-violet" onClick={() => setTab('flashcards')}>
                <span className="revision-mode-icon">▤</span><small>01 · BUILD MEMORY</small><strong>Flashcard Library</strong><p>Create question-and-answer cards and review them at your own pace.</p><b>Explore flashcards →</b>
              </button>
              <button type="button" className="revision-mode-card mode-cyan" onClick={() => { setActiveDeckId(''); setReviewIndex(0); setRevealed(false); setTab('quiz') }}>
                <span className="revision-mode-icon">◉</span><small>02 · TEST RECALL</small><strong>Quick Recall</strong><p>Answer from memory before revealing the explanation on each card.</p><b>Start recalling →</b>
              </button>
              <button type="button" className="revision-mode-card mode-pink" onClick={beginNewNote}>
                <span className="revision-mode-icon">✎</span><small>03 · CONNECT IDEAS</small><strong>Revision Notebook</strong><p>Write your own summaries, definitions and worked steps.</p><b>Open notebook →</b>
              </button>
            </div>
          </section>
          <section className="revision-panel">
            <div className="revision-section-heading"><div><span>YOUR CURRENT SUBJECT</span><h2>Keep building your toolkit.</h2></div><small>{subjectDecks.length} deck{subjectDecks.length === 1 ? '' : 's'} for this subject</small></div>
            {subjectDecks.length ? (
              <div className="revision-deck-grid">
                {subjectDecks.slice(0, 3).map(deck => (
                  <article className="revision-deck-card" key={deck.id}>
                    <span>▤</span><div><strong>{deck.title}</strong><small>{deck.cards?.length || 0} cards · {deck.subject}</small></div>
                    <button type="button" onClick={() => startReview(deck.id, 'flashcards')}>Study →</button>
                  </article>
                ))}
              </div>
            ) : <p className="revision-empty">Your first deck starts with one useful question. Create a small set from a topic you are studying.</p>}
          </section>
        </>
      )}

      {tab === 'flashcards' && (
        <section className="revision-workspace">
          <div className="revision-section-heading"><div><span>ACTIVE RECALL TOOLKIT</span><h2>Your flashcard library.</h2></div><small>{totalCards} cards across {decks.length} decks</small></div>
          <form className="revision-create-deck" onSubmit={createDeck}>
            <label htmlFor="revision-deck-title">Create a new deck for {subject}</label>
            <div><input id="revision-deck-title" value={deckTitle} onChange={event => setDeckTitle(event.target.value)} placeholder="e.g. Cell structure and function" maxLength={70} /><button type="submit">＋ Create deck</button></div>
          </form>
          {decks.length ? (
            <div className="revision-deck-grid">
              {decks.map(deck => (
                <article className={'revision-deck-card ' + (activeDeckId === deck.id ? 'is-selected' : '')} key={deck.id}>
                  <span>▤</span><div><strong>{deck.title}</strong><small>{deck.grade} · {deck.subject} · {deck.cards?.length || 0} cards</small></div>
                  <button type="button" onClick={() => { setActiveDeckId(deck.id); setReviewIndex(0); setRevealed(false) }}>Open</button>
                </article>
              ))}
            </div>
          ) : <p className="revision-empty">No decks yet. Create one above, then add concise questions and answers.</p>}

          {activeDeck && (
            <div className="revision-editor">
              <div className="revision-section-heading"><div><span>DECK BUILDER</span><h2>{activeDeck.title}</h2></div><small>{activeCards.length} card{activeCards.length === 1 ? '' : 's'}</small></div>
              <form className="revision-card-form" onSubmit={addCard}>
                <label>Question or prompt<textarea value={newFront} onChange={event => setNewFront(event.target.value)} placeholder="Front of card · one clear question" rows={2} maxLength={240} required /></label>
                <label>Answer or explanation<textarea value={newBack} onChange={event => setNewBack(event.target.value)} placeholder="Back of card · a concise answer" rows={2} maxLength={320} required /></label>
                <button type="submit">Add flashcard +</button>
              </form>
              {activeCards.length > 0 && (
                <div className="revision-card-list">
                  {activeCards.map((card, index) => (
                    <div className="revision-card-row" key={card.id}>
                      <span>{String(index + 1).padStart(2, '0')}</span><div><strong>{card.front}</strong><small>{!card.dueAt || new Date(card.dueAt).getTime() <= Date.now() ? 'Due now' : 'Next review ' + formatDate(card.dueAt)} · {card.lastResult === 'known' ? 'Known' : card.lastResult === 'again' ? 'Review again' : 'New'}</small></div>
                      <button type="button" onClick={() => { setReviewQueueIds(null); setReviewIndex(index); setRevealed(false); setTab('flashcards-review') }}>Preview</button>
                    </div>
                  ))}
                </div>
              )}
              <div className="revision-deck-actions">
                <button type="button" className="revision-primary" disabled={!activeCards.length} onClick={() => startReview(activeDeck.id, 'flashcards')}>Study this deck →</button>
                <button type="button" className="revision-danger" onClick={() => {
                  const remaining = decks.filter(deck => deck.id !== activeDeck.id)
                  setDecks(remaining)
                  setActiveDeckId('')
                  if (authUser?.id) supabase.from('revision_decks').delete({ id: activeDeck.id }).then(({ error }) => {
                    if (error) setFeedback('The deck was removed locally, but its cloud copy could not be deleted.')
                  })
                }}>Delete deck</button>
              </div>
            </div>
          )}
        </section>
      )}

      {tab === 'quiz' && !activeDeck && decks.length > 0 && (
        <section className="revision-panel">
          <div className="revision-section-heading"><div><span>QUICK RECALL</span><h2>Choose a deck to test yourself.</h2></div><small>{decks.length} available</small></div>
          <p className="revision-empty">Pick a set of cards. Read each prompt, try to recall the answer, then reveal it and rate your recall.</p>
          <div className="revision-deck-grid">
            {decks.map(deck => (
              <article className="revision-deck-card" key={deck.id}>
                <span>◉</span><div><strong>{deck.title}</strong><small>{deck.subject} · {deck.cards?.length || 0} cards</small></div>
                <button type="button" disabled={!deck.cards?.length} onClick={() => startReview(deck.id, 'quiz')}>Start →</button>
              </article>
            ))}
          </div>
        </section>
      )}

      {(tab === 'quiz' || tab === 'flashcards-review') && activeDeck && (
        <section className={'revision-review-panel ' + (tab === 'quiz' ? 'is-quiz' : '')}>
          <div className="revision-section-heading"><div><span>{tab === 'quiz' ? 'QUICK RECALL' : 'FLASHCARD REVIEW'}</span><h2>{activeDeck.title}</h2></div><small>Card {Math.min(reviewIndex + 1, reviewCards.length)} of {reviewCards.length}</small></div>
          {reviewIndex < reviewCards.length && currentCard ? (
            <>
              <button type="button" className={'revision-flip-card ' + (revealed ? 'is-revealed' : '')} onClick={() => setRevealed(value => !value)} aria-label={revealed ? 'Show question side' : 'Reveal answer'}>
                <span>{revealed ? 'ANSWER' : tab === 'quiz' ? 'TRY TO RECALL' : 'QUESTION'}</span><strong>{revealed ? currentCard.back : currentCard.front}</strong><small>{revealed ? 'Tap to return to the question' : 'Tap to reveal the answer'}</small>
              </button>
              <div className="revision-review-actions">
                <button type="button" className="revision-again" disabled={!revealed} onClick={() => rateCurrentCard('again')}>↻ Review again</button>
                <button type="button" className="revision-known" disabled={!revealed} onClick={() => rateCurrentCard('known')}>✓ I knew it</button>
              </div>
            </>
          ) : (
            <div className="revision-complete">
              <span>✦</span><h3>{reviewQueueIds ? 'Due review complete.' : 'Review complete.'}</h3><p>You reached the end of this {reviewQueueIds ? 'due review queue' : 'deck'}. Your next review dates have been scheduled based on your recall ratings.</p>
              <button type="button" className="revision-primary" onClick={() => startReview(activeDeck.id, tab === 'quiz' ? 'quiz' : 'flashcards')}>Review this deck again</button>
              <button type="button" className="revision-secondary" onClick={() => setTab('flashcards')}>Back to flashcard library</button>
            </div>
          )}
        </section>
      )}

      {tab === 'quiz' && !decks.length && (
        <section className="revision-panel"><div className="revision-section-heading"><div><span>QUICK RECALL</span><h2>Build a deck to begin.</h2></div></div><p className="revision-empty">Quick Recall uses your own flashcards: think of the answer first, reveal it, then mark whether you knew it.</p><button type="button" className="revision-primary" onClick={() => setTab('flashcards')}>Create flashcards →</button></section>
      )}

      {tab === 'notes' && (
        <section className="revision-workspace">
          <div className="revision-section-heading"><div><span>PERSONAL KNOWLEDGE BASE</span><h2>Your revision notebook.</h2></div><button type="button" className="revision-primary" onClick={beginNewNote}>＋ New note</button></div>
          <div className="revision-notes-layout">
            <aside className="revision-note-list">
              {notes.length ? notes.map(note => (
                <button type="button" key={note.id} className={note.id === activeNoteId ? 'is-active' : ''} onClick={() => selectNote(note)}>
                  <strong>{note.title}</strong><small>{note.subject || subject} · {formatDate(note.updated_at)}</small>
                </button>
              )) : <p className="revision-empty">Your notebook is empty. Create your first set of revision notes.</p>}
            </aside>
            <form className="revision-note-editor" onSubmit={saveNote}>
              {activeNoteId ? (
                <>
                  <label>Note title<input value={noteTitleDraft} onChange={event => setNoteTitleDraft(event.target.value)} maxLength={90} /></label>
                  <label>Your notes<textarea value={noteContentDraft} onChange={event => setNoteContentDraft(event.target.value)} placeholder="Write definitions, summaries, examples, formulas or questions to revisit…" rows={13} /></label>
                  <div><button type="submit" className="revision-primary">Save notes</button><button type="button" className="revision-danger" onClick={deleteActiveNote}>Delete note</button></div>
                </>
              ) : <p className="revision-empty">Select a note from the list or create a new one.</p>}
            </form>
          </div>
        </section>
      )}
    </main>
  )
}
