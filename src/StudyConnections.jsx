import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'
import './StudyConnections.css'

export default function StudyConnections({ authUser }) {
  const [query,setQuery]=useState('')
  const [matches,setMatches]=useState([])
  const [connections,setConnections]=useState([])
  const [selected,setSelected]=useState(null)
  const [messages,setMessages]=useState([])
  const [draft,setDraft]=useState('')
  const [events,setEvents]=useState([])
  const [title,setTitle]=useState('')
  const [topic,setTopic]=useState('Biology')
  const [when,setWhen]=useState('')
  const [duration,setDuration]=useState('45')
  const [feedback,setFeedback]=useState('')
  const [partnerNames,setPartnerNames]=useState({})
  const [moderator,setModerator]=useState(false)
  const [reports,setReports]=useState([])
  const [discoverable,setDiscoverable]=useState(false)
  const [busy,setBusy]=useState(false)

  async function loadAll(){
    const {data:profile}=await supabase.from('profiles').select('study_discoverable').eq('id',authUser.id).maybeSingle()
    setDiscoverable(Boolean(profile?.study_discoverable))
    const [c,e]=await Promise.all([
      supabase.from('study_connections').select('*').or(`requester_id.eq.${authUser.id},recipient_id.eq.${authUser.id}`).order('created_at',{ascending:false}),
      supabase.from('talk_time_events').select('*').order('starts_at',{ascending:true}).limit(40)
    ])
    if(c.error||e.error){setFeedback('Study Connections setup is not installed yet. A project administrator must apply the test migration.');return}
    setConnections(c.data||[]);setEvents(e.data||[])
    const names=await Promise.all((c.data||[]).filter(x=>x.status==='accepted').map(async x=>{const {data}=await supabase.rpc('study_connection_partner',{connection:x.id});return [x.id,data?.[0]||null]}))
    setPartnerNames(Object.fromEntries(names))
    const {data:mod}=await supabase.from('community_moderators').select('learner_id').eq('learner_id',authUser.id).maybeSingle()
    setModerator(Boolean(mod?.learner_id))
    if(mod?.learner_id){const {data:queue}=await supabase.from('study_safety_reports').select('*').order('created_at',{ascending:false}).limit(50);setReports(queue||[])}
  }
  useEffect(()=>{if(authUser?.id)loadAll()},[authUser?.id])
  useEffect(()=>{let active=true;async function load(){if(!selected)return;const {data,error}=await supabase.from('study_messages').select('*').eq('connection_id',selected.id).order('created_at',{ascending:true}).limit(100);if(active){if(error)setFeedback('Messages could not be loaded.');else setMessages(data||[])}}load();return()=>{active=false}},[selected?.id])

  async function setDiscovery(value){setDiscoverable(value);const {error}=await supabase.from('profiles').update({study_discoverable:value}).eq('id',authUser.id);if(error){setDiscoverable(!value);setFeedback('Could not update your study discovery setting.')}else setFeedback(value?'Your display name is now discoverable to signed-in learners.':'Your profile is hidden from learner search.')}
  async function searchLearners(event){event.preventDefault();setFeedback('');const {data,error}=await supabase.rpc('search_stemora_learners',{search_text:query.trim()});if(error){setFeedback('Learner search is unavailable until the test database migration is applied.');return}setMatches((data||[]).filter(x=>x.id!==authUser.id))}
  async function requestConnection(id){setBusy(true);const {error}=await supabase.from('study_connections').insert({requester_id:authUser.id,recipient_id:id});setBusy(false);setFeedback(error?'Could not send request. Check whether a request already exists.':'Connection request sent.');loadAll()}
  async function updateConnection(id,status){const {error}=await supabase.from('study_connections').update({status}).eq('id',id).eq('recipient_id',authUser.id);setFeedback(error?'Could not update request.':'Connection updated.');loadAll()}
  async function sendMessage(event){event.preventDefault();if(!draft.trim()||!selected)return;const {error}=await supabase.from('study_messages').insert({connection_id:selected.id,sender_id:authUser.id,content:draft.trim()});if(error){setFeedback('Message not sent. This conversation may no longer be available.');return}setDraft('');const {data}=await supabase.from('study_messages').select('*').eq('connection_id',selected.id).order('created_at',{ascending:true}).limit(100);setMessages(data||[])}
  async function createEvent(event){event.preventDefault();if(!title.trim()||!when)return;const {error}=await supabase.from('talk_time_events').insert({organizer_id:authUser.id,title:title.trim(),subject:topic,starts_at:new Date(when).toISOString(),duration_minutes:Number(duration),status:'scheduled'});setFeedback(error?'Could not create the session.':'Talk Time session created. Learners can RSVP.');if(!error){setTitle('');setWhen('');loadAll()}}
  async function rsvp(id){const {error}=await supabase.from('talk_time_rsvps').upsert({event_id:id,learner_id:authUser.id},{onConflict:'event_id,learner_id'});setFeedback(error?'RSVP could not be saved.':'Your place is recorded.');loadAll()}
  async function reportConnection(id){const reason=window.prompt('Briefly describe the safety concern. Do not include private details.');if(!reason?.trim())return;const {error}=await supabase.from('study_safety_reports').insert({reporter_id:authUser.id,connection_id:id,details:reason.trim().slice(0,500)});setFeedback(error?'Report could not be submitted.':'Report submitted for moderator review.')}
  async function reviewReport(id,status){const {error}=await supabase.from('study_safety_reports').update({status}).eq('id',id);setFeedback(error?'Could not update report.':'Report status updated.');loadAll()}
  async function blockConnection(id){const target=id.requester_id===authUser.id?id.recipient_id:id.requester_id;const {error}=await supabase.from('study_blocks').upsert({blocker_id:authUser.id,blocked_id:target},{onConflict:'blocker_id,blocked_id'});setFeedback(error?'Could not block this learner.':'Learner blocked.');setSelected(null);loadAll()}

  const accepted=connections.filter(c=>c.status==='accepted')
  const incoming=connections.filter(c=>c.status==='pending'&&c.recipient_id===authUser.id)
  return <section className="study-social">
    <header><span className="eyebrow">LEARN TOGETHER</span><h2>Study connections &amp; Talk Time</h2><p>Connect by choice, exchange study messages with accepted connections, and organise scheduled group study sessions.</p></header>
    {feedback&&<p className="social-feedback" role="status">{feedback}</p>}
    <div className="social-columns">
      <section className="social-panel"><h3>Find learners</h3><label className="social-discover-toggle"><input type="checkbox" checked={discoverable} onChange={e=>setDiscovery(e.target.checked)}/> Allow signed-in learners to find my display name and grade</label><p className="social-muted">Discovery is off by default. You can turn it off at any time.</p><form onSubmit={searchLearners}><label htmlFor="learner-search">Search by display name</label><input id="learner-search" value={query} onChange={e=>setQuery(e.target.value)} minLength="2" placeholder="Enter a display name" required/><button className="primary-button" disabled={busy}>Search</button></form>
      {matches.map(m=><div className="social-person" key={m.id}><span><strong>{m.display_name}</strong><small>{m.grade||'STEMORA learner'} · {m.division||'Learner'}</small></span><button className="secondary-button" onClick={()=>requestConnection(m.id)}>Connect</button></div>)}
      <h3>Requests</h3>{incoming.map(c=><div className="social-person" key={c.id}><span>Connection request</span><div><button className="primary-button" onClick={()=>updateConnection(c.id,'accepted')}>Accept</button> <button className="quiet-button" onClick={()=>updateConnection(c.id,'declined')}>Decline</button></div></div>)}
      <h3>My connections</h3>{accepted.map(c=><div className="social-person" key={c.id}><span><strong>{partnerNames[c.id]?.display_name||'Study connection'}</strong><small>{partnerNames[c.id]?.grade||'Accepted learner'} · {partnerNames[c.id]?.division||'STEMORA'}</small></span><div><button className="secondary-button" onClick={()=>setSelected(c)}>Open conversation</button><button className="quiet-button" onClick={()=>reportConnection(c.id)}>Report</button><button className="quiet-button" onClick={()=>blockConnection(c)}>Block</button></div></div>)}
      {!accepted.length&&!incoming.length&&<p className="social-muted">Your accepted connections and requests will appear here.</p>}</section>
      <section className="social-panel"><h3>Private study conversation</h3>{selected?<><p className="social-muted">Only this accepted connection can access this text conversation. Keep personal contact details private.</p><div className="social-messages">{messages.map(m=><article className={m.sender_id===authUser.id?'mine':''} key={m.id}><p>{m.content}</p><small>{new Date(m.created_at).toLocaleString()}</small></article>)}</div><form onSubmit={sendMessage}><label htmlFor="study-message">Message</label><textarea id="study-message" rows="3" maxLength="1200" value={draft} onChange={e=>setDraft(e.target.value)} required/><button className="primary-button" disabled={!draft.trim()}>Send message</button></form><button className="quiet-button" onClick={()=>setSelected(null)}>Close conversation</button></>:<p className="social-muted">Choose an accepted connection to open a conversation. New requests cannot message you.</p>}</section>
    </div>
    <section className="social-panel talk-time"><span className="eyebrow">SCHEDULED GROUP STUDY</span><h3>Talk Time</h3><p>Propose a topic, set a time and let learners RSVP. Video calling is not enabled in this prototype; sessions must be hosted through an approved, supervised provider before a join link can appear.</p><form onSubmit={createEvent}><label htmlFor="talk-title">Session title</label><input id="talk-title" value={title} onChange={e=>setTitle(e.target.value)} maxLength="100" placeholder="e.g. Biology revision: transport in plants" required/><label htmlFor="talk-topic">Subject</label><select id="talk-topic" value={topic} onChange={e=>setTopic(e.target.value)}>{['Biology','Chemistry','Physics','Mathematics','Computer Studies','General'].map(x=><option key={x}>{x}</option>)}</select><label htmlFor="talk-when">Date and time</label><input id="talk-when" type="datetime-local" value={when} onChange={e=>setWhen(e.target.value)} min={new Date(Date.now()+3600000).toISOString().slice(0,16)} required/><label htmlFor="talk-duration">Duration</label><select id="talk-duration" value={duration} onChange={e=>setDuration(e.target.value)}><option value="30">30 minutes</option><option value="45">45 minutes</option><option value="60">60 minutes</option><option value="90">90 minutes</option></select><button className="primary-button" type="submit">Schedule Talk Time</button></form>
    <h3>Upcoming sessions</h3>{events.map(ev=><article className="social-event" key={ev.id}><strong>{ev.title}</strong><span>{ev.subject} · {new Date(ev.starts_at).toLocaleString()} · {ev.duration_minutes} min</span><button className="secondary-button" onClick={()=>rsvp(ev.id)}>RSVP</button><small>Group session · supervised video integration pending</small></article>)}{!events.length&&<p className="social-muted">No sessions scheduled yet.</p>}</section>
    {moderator&&<section className="social-panel"><h3>Moderator safety queue</h3>{reports.length?reports.map(r=><article className="social-event" key={r.id}><strong>Study connection report</strong><span>{r.details}</span><small>{r.status} · {new Date(r.created_at).toLocaleString()}</small><div><button className="secondary-button" onClick={()=>reviewReport(r.id,"reviewed")}>Mark reviewed</button><button className="quiet-button" onClick={()=>reviewReport(r.id,"actioned")}>Actioned</button></div></article>):<p className="social-muted">No reports awaiting review.</p>}</section>}
    <p className="social-safety">Safety controls: mutual acceptance before messaging, reporting and blocking. No public email addresses, phone numbers, exact locations, or direct video-call links. Talk Time video is intentionally disabled until adult moderation and a suitable provider are configured.</p>
  </section>
}
