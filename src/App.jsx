
import { lazy, Suspense, useEffect, useState } from 'react'
import { supabase } from './lib/supabase'
import { curriculumData } from './curriculumData'
import { curriculumCatalog } from './curriculumCatalog'
import { getDailyQuote } from './dailyQuotes'
import AboutStemora from './AboutStemora'
const RevisionStudio = lazy(() => import('./RevisionStudio'))
const PracticeLab = lazy(() => import('./PracticeLab'))
const MasteryDashboard = lazy(() => import('./MasteryDashboard'))
const LearnSpace = lazy(() => import('./LearnSpace'))
import './App.css'


const juniorSubjects = [
  {
    name: 'Mathematics',
    icon: '📐',
    color: '#38BDF8',
    description: 'Explore numbers, patterns, shapes and mathematical thinking.'
  },
  {
    name: 'Integrated Science',
    icon: '🔬',
    color: '#34D399',
    description: 'Discover the natural world through scientific investigation.'
  },
  {
    name: 'Pre-Technical Studies',
    icon: '⚙️',
    color: '#FBBF24',
    description: 'Explore design, technology and practical problem-solving.'
  }
]

const seniorSubjects = [
  {
    name: 'Biology',
    icon: '🧬',
    color: '#4ADE80',
    description: 'Explore living organisms, life processes and the natural world.'
  },
  {
    name: 'Chemistry',
    icon: '⚗️',
    color: '#FB7185',
    description: 'Discover matter, chemical reactions and the world around us.'
  },
  {
    name: 'Physics',
    icon: '🪐',
    color: '#60A5FA',
    description: 'Explore energy, motion, forces and the laws of nature.'
  },
  {
    name: 'Mathematics',
    icon: '📊',
    color: '#22D3EE',
    description: 'Develop mathematical reasoning and problem-solving skills.'
  },
  {
    name: 'Computer Studies',
    icon: '💻',
    color: '#A78BFA',
    description: 'Discover computing, digital systems and technology.'
  },
  {
    name: 'Agriculture',
    icon: '🌱',
    color: '#A3E635',
    description: 'Explore farming, food production and sustainability.'
  }
]

// STEMORA character profiles.
// Character artwork and recorded voices can be added separately.
const academyCharacters = [
  {
    id: 'nova',
    name: 'Nova',
    role: 'Academy Guide',
    emoji: '✦',
    accent: '#B58CFF',
    description: 'Your friendly guide through the STEMORA universe.',
    personality: 'Confident, warm and encouraging.',
    world: 'Technology and discovery'
  },
  {
    id: 'asha',
    name: 'Sumeiya',
    role: 'Biology Explorer',
    emoji: '🌿',
    accent: '#65D98A',
    description: 'A curious Biology explorer who loves understanding life and the natural world.',
    personality: 'Thoughtful, observant and curious.',
    world: 'Biology',
    identity: 'A Muslim girl, represented naturally as part of STEMORA’s diverse learner community.'
  },
  {
    id: 'zuri',
    name: 'Zuri',
    role: 'Chemistry Inventor',
    emoji: '⚗️',
    accent: '#FF75C8',
    description: 'An inventive Chemistry explorer who turns questions into experiments and discoveries.',
    personality: 'Energetic, creative and playful.',
    world: 'Chemistry',
    identity: 'An Indian girl from a Hindu background, represented respectfully and naturally.'
  },
  {
    id: 'kito',
    name: 'Kito',
    role: 'Physics Adventurer',
    emoji: '🪐',
    accent: '#68B9FF',
    description: 'An analytical adventurer fascinated by motion, energy, forces and space.',
    personality: 'Analytical, adventurous and thoughtful.',
    world: 'Physics'
  },
  {
    id: 'ivy',
    name: 'Orioki',
    role: 'Academy Custodian',
    emoji: '✧',
    accent: '#D6A36A',
    description: 'The senior guardian and overseer of STEMORA ACADEMY. Orioki helps guide the community and is a point of contact for questions, concerns and complaints.',
    personality: 'Intelligent, confident, welcoming and authoritative.',
    world: 'Academy leadership',
    identity: 'Natural full Afro hairstyle, caramel-brown complexion, glasses and formal professional outfits.'
  }
]

// STEMORA introduction scenes
const introScenes = [
  {
    id: 'arrival',
    kind: 'opening',
    eyebrow: 'A NEW UNIVERSE IS CALLING',
    title: 'Somewhere, curiosity becomes an adventure.',
    speaker: 'THE STEMORA UNIVERSE',
    role: 'The journey begins',
    emoji: '✦',
    dialogue: 'Beyond the familiar classroom, a universe of questions, discoveries and possibilities is waiting for you.',
    voice: 'Cinematic narrator · warm and inspiring',
    accent: '#A78BFA'
  },
  {
    id: 'nova',
    kind: 'character',
    eyebrow: 'MEET YOUR ACADEMY GUIDE',
    title: 'Welcome, explorer. I’m Nova.',
    speaker: 'NOVA',
    role: 'Academy Guide',
    emoji: '🧑🏽‍🚀',
    dialogue: 'I’ll help you find your way around STEMORA. There are new worlds to explore, ideas to discover and big possibilities ahead. Ready?',
    voice: 'Confident, warm and encouraging',
    accent: '#B58CFF'
  },
  {
    id: 'asha',
    kind: 'character',
    eyebrow: 'THE BIOLOGY WORLD',
    title: 'The living world is full of mysteries.',
    speaker: 'SUMEIYA',
    role: 'Biology Explorer',
    emoji: '👩🏽‍🔬',
    dialogue: 'I’m Sumeiya. I love asking how living things work. Come with me and let’s explore the tiny details and big wonders of life.',
    voice: 'Curious, thoughtful and observant',
    accent: '#65D98A'
  },
  {
    id: 'zuri',
    kind: 'character',
    eyebrow: 'THE CHEMISTRY WORLD',
    title: 'Every discovery starts with a little curiosity.',
    speaker: 'ZURI',
    role: 'Chemistry Inventor',
    emoji: '👩🏾‍🔬',
    dialogue: 'I’m Zuri! I turn questions into experiments and ideas into discoveries. Let’s explore what matter is made of.',
    voice: 'Energetic, inventive and playful',
    accent: '#FF75C8'
  },
  {
    id: 'kito',
    kind: 'character',
    eyebrow: 'THE PHYSICS WORLD',
    title: 'There is a universe waiting to be understood.',
    speaker: 'KITO',
    role: 'Physics Adventurer',
    emoji: '🧑🏿‍🚀',
    dialogue: 'I’m Kito. Motion, energy, forces and space all have stories to tell. Let’s investigate how the universe works.',
    voice: 'Calm, analytical and adventurous',
    accent: '#68B9FF'
  },
  {
    id: 'ivy',
    kind: 'character',
    eyebrow: 'MEET YOUR ACADEMY CUSTODIAN',
    title: 'Every great learning world needs a guardian.',
    speaker: 'ORIOKI',
    role: 'STEMORA Academy Custodian',
    emoji: '👩🏽‍💼',
    dialogue: 'I’m Orioki, the Custodian of STEMORA ACADEMY. I help look after this learning community, guide learners and listen when someone needs help. You belong here.',
    voice: 'Intelligent, welcoming, confident and authoritative',
    accent: '#D6A36A'
  },
  {
    id: 'team',
    kind: 'final',
    eyebrow: 'YOUR STORY STARTS HERE',
    title: 'Your universe. Your questions. Your journey.',
    speaker: 'THE STEMORA TEAM',
    role: 'Different minds. One learning universe.',
    emoji: '🌌',
    dialogue: 'Explore the curriculum, discover learning experiences, create ideas and find your own path. Welcome to STEMORA ACADEMY.',
    voice: 'The team · curious minds, different perspectives',
    accent: '#A78BFA'
  }
]

const tertiaryFeatures = [
  {
    icon: '🧠',
    title: 'Solution Sessions',
    text: 'Share problems, compare approaches and explore worked solutions.',
    color: '#A78BFA'
  },
  {
    icon: '🏆',
    title: 'Academic Rankings',
    text: 'Explore achievement boards, academic reports and rankings.',
    color: '#FBBF24'
  },
  {
    icon: '💬',
    title: 'Public Forums',
    text: 'Discuss academic ideas, ask questions and exchange knowledge.',
    color: '#38BDF8'
  },
  {
    icon: '📚',
    title: 'Academic Library',
    text: 'Discover references, open educational resources and legitimate learning materials.',
    color: '#34D399'
  },
  {
    icon: '🤝',
    title: 'Study & Meeting Spaces',
    text: 'Connect with other learners for academic discussions and collaboration.',
    color: '#FB7185'
  },
  {
    icon: '🌐',
    title: 'Academic Community',
    text: 'Connect across institutions, programmes and areas of study.',
    color: '#F97316'
  }
]


const STUDY_STATE_PREFIX = 'stemora_solo_study_'
const ACTIVE_SESSION_PREFIX = 'stemora_solo_active_'

function readStudyState(storageKey) {
  try {
    return JSON.parse(localStorage.getItem(storageKey) || 'null') || {}
  } catch {
    return {}
  }
}

function toStudyPlanTaskRow(task, learnerId) {
  return {
    id: task.id,
    learner_id: learnerId,
    title: task.title,
    due_date: task.dueDate,
    priority: task.priority || 'Normal',
    subject: task.subject || 'General',
    done: Boolean(task.done),
    created_at: task.createdAt || new Date().toISOString(),
    updated_at: task.updatedAt || task.createdAt || new Date().toISOString(),
    completed_at: task.completedAt || null,
  }
}

function fromStudyPlanTaskRow(row) {
  return {
    id: row.id,
    title: row.title,
    dueDate: row.due_date,
    priority: row.priority || 'Normal',
    subject: row.subject || 'General',
    done: Boolean(row.done),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    completedAt: row.completed_at,
  }
}

function mergeStudyPlanTasks(tasks) {
  const merged = new Map()
  for (const task of tasks) {
    const current = merged.get(task.id)
    if (!current || new Date(task.updatedAt || task.createdAt || 0) >= new Date(current.updatedAt || current.createdAt || 0)) merged.set(task.id, task)
  }
  return [...merged.values()].sort((a, b) => String(a.dueDate).localeCompare(String(b.dueDate)))
}

function localDayKey(value) {
  const date = new Date(value)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function formatStopwatch(totalSeconds) {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds))
  const hours = String(Math.floor(safeSeconds / 3600)).padStart(2, '0')
  const minutes = String(Math.floor((safeSeconds % 3600) / 60)).padStart(2, '0')
  const seconds = String(safeSeconds % 60).padStart(2, '0')
  return `${hours}:${minutes}:${seconds}`
}

function formatStudyTime(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  if (hours > 0) return `${hours}h ${minutes}m`
  return `${minutes}m`
}

function getYouTubeVideoId(value) {
  if (!value) return ''
  try {
    const url = new URL(value)
    let host = url.hostname.toLowerCase()
    if (host.startsWith('www.')) host = host.slice(4)
    let id = ''

    if (host === 'youtu.be') {
      id = url.pathname.split('/').filter(Boolean)[0] || ''
    } else if (['youtube.com', 'm.youtube.com', 'music.youtube.com', 'youtube-nocookie.com'].includes(host)) {
      if (url.pathname === '/watch') id = url.searchParams.get('v') || ''
      else {
        const parts = url.pathname.split('/').filter(Boolean)
        if (['embed', 'shorts', 'live'].includes(parts[0])) id = parts[1] || ''
      }
    }

    return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : ''
  } catch {
    return ''
  }
}

function isSecureAudioUrl(value) {
  if (!value) return true
  try {
    const url = new URL(value)
    const path = url.pathname.toLowerCase()
    const supportedExtension = ['.mp3', '.m4a', '.aac', '.ogg', '.wav'].some(extension => path.endsWith(extension))
    return url.protocol === 'https:' && supportedExtension
  } catch {
    return false
  }
}

const soloSubjectColors = {
  Biology: '#65D98A',
  Chemistry: '#FF75C8',
  Physics: '#68B9FF',
  Mathematics: '#38D9F5',
  'Core Mathematics': '#38D9F5',
  'Essential Mathematics': '#38D9F5',
  'Integrated Science': '#65D98A',
  'Pre-Technical Studies': '#FBBF24',
  'Computer Studies': '#B58CFF',
  Agriculture: '#A3E635',
}


function CharacterFigure({ variant = 'nova', className = '' }) {
  // Support both the original scene aliases and the character profile IDs.
  const isSumeiya = variant === 'asha' || variant === 'sumeiya'
  const isZuri = variant === 'zuri'
  const isOrioki = variant === 'ivy' || variant === 'orioki'
  const isKito = variant === 'kito'
  const isArrival = variant === 'arrival'
  const skin = isSumeiya ? '#9B634B' : isZuri ? '#B87955' : isOrioki ? '#A96F50' : isKito ? '#754A35' : '#B87955'
  const suit = isSumeiya ? '#23845E' : isZuri ? '#B83E83' : isOrioki ? '#403A61' : isKito ? '#286AA8' : '#6851A8'
  const darkSuit = isSumeiya ? '#15563F' : isZuri ? '#762650' : isOrioki ? '#292743' : isKito ? '#194B7D' : '#45377E'
  const trim = isSumeiya ? '#C8F1D9' : isZuri ? '#FFE0EF' : isOrioki ? '#E3C99F' : isKito ? '#C5E8FF' : '#E2D4FF'
  const hair = isOrioki ? '#241722' : isKito ? '#17131A' : '#21151D'
  const label = isSumeiya ? 'Sumeiya, Biology Explorer, wearing a teal hijab' : isZuri ? 'Zuri, Chemistry Inventor, wearing a colourful Indian kurta and dupatta' : isOrioki ? 'Orioki, Academy Custodian, with a natural full Afro hairstyle and glasses' : isKito ? 'Kito, Physics Adventurer' : 'Nova, Academy Guide'

  if (isArrival) {
    return (
      <svg className={`stemora-figure stemora-figure-arrival ${className}`} viewBox="0 0 220 320" role="img" aria-label="STEMORA universe illustration">
        <defs><linearGradient id="arrivalSuit" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#B99AFF"/><stop offset="1" stopColor="#5144A0"/></linearGradient></defs>
        <circle cx="110" cy="150" r="100" fill="#9B7BFF" opacity=".13"/>
        <path d="M77 137 Q54 151 51 195 L68 203 L91 158 M143 137 Q166 151 169 195 L152 203 L129 158" fill="#5144A0" stroke="#D9C9FF" strokeWidth="5" strokeLinejoin="round"/>
        <path d="M83 139 Q110 123 137 139 L148 218 Q110 235 72 218Z" fill="url(#arrivalSuit)" stroke="#D9C9FF" strokeWidth="4"/>
        <path d="M84 218 L79 276 Q94 284 106 276 L110 226 M110 226 L114 276 Q126 284 141 276 L136 218Z" fill="#34305F" stroke="#BCA9FF" strokeWidth="3"/>
        <path d="M75 276 Q93 270 106 280 L103 294 L66 294 Q64 284 75 276 M114 280 Q130 270 145 276 Q156 284 151 294 L117 294Z" fill="#24213E"/>
        <path d="M75 68 Q76 29 110 27 Q144 29 145 68 L137 105 Q110 129 83 105Z" fill="#272039" stroke="#BCA9FF" strokeWidth="3"/>
        <ellipse cx="110" cy="78" rx="29" ry="35" fill="#B87955"/>
        <path d="M81 66 Q87 35 111 37 Q135 36 140 66 Q121 52 103 57 Q91 60 81 66" fill="#272039"/>
        <ellipse cx="99" cy="78" rx="3.2" ry="4" fill="#251A25"/><ellipse cx="121" cy="78" rx="3.2" ry="4" fill="#251A25"/>
        <path d="M103 95 Q110 101 118 95" fill="none" stroke="#6F3E39" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M83 133 Q110 118 137 133 L144 155 Q110 170 76 155Z" fill="#34305F" stroke="#D9C9FF" strokeWidth="3"/>
        <path d="M90 159 L130 159 M95 180 L125 180" stroke="#D9C9FF" strokeWidth="3"/>
        <path d="M66 196 Q54 198 53 211 Q58 222 72 214 L80 199 M154 196 Q166 198 167 211 Q162 222 148 214 L140 199" fill={skin}/>
        <path d="M95 34 L110 12 L125 34" fill="none" stroke="#E6DFFF" strokeWidth="3"/><circle cx="110" cy="12" r="5" fill="#FFCB72"/>
      </svg>
    )
  }

  return (
    <svg className={`stemora-figure stemora-figure-${variant} ${className}`} viewBox="0 0 220 320" role="img" aria-label={label}>
      <defs>
        <linearGradient id={`skin-${variant}`} x1="0" y1="0" x2="0" y2="1"><stop stopColor={skin}/><stop offset="1" stopColor={isKito ? '#5E392A' : '#87533F'}/></linearGradient>
        <linearGradient id={`cloth-${variant}`} x1="0" y1="0" x2="1" y2="1"><stop stopColor={suit}/><stop offset="1" stopColor={darkSuit}/></linearGradient>
      </defs>
      <ellipse cx="110" cy="302" rx="58" ry="9" fill="#02040C" opacity=".38"/>
      {/* Legs and shoes are drawn first and stay attached to the hips. */}
      <path d="M83 220 L78 279 Q91 289 105 281 L110 225 M110 225 L115 281 Q129 289 142 279 L137 220Z" fill={isSumeiya || isZuri ? '#29263B' : '#25243A'} stroke="#17162B" strokeWidth="2"/>
      <path d="M76 278 Q91 273 106 283 L104 296 L65 296 Q62 286 76 278 M114 283 Q130 273 144 278 Q158 286 153 296 L116 296Z" fill="#242139" stroke="#111020" strokeWidth="2"/>
      <path d="M69 290 L103 290 M117 290 L150 290" stroke={trim} strokeWidth="2" opacity=".55"/>
      {/* Neck and arms sit behind the torso, so no detached hands appear. */}
      <path d="M96 105 L96 137 L124 137 L124 105Z" fill={`url(#skin-${variant})`}/>
      <path d="M78 143 Q65 148 59 169 L47 220 Q44 235 56 240 Q68 243 73 229 L91 177 L99 153Z" fill={`url(#cloth-${variant})`} stroke={darkSuit} strokeWidth="2"/>
      <path d="M142 143 Q155 148 161 169 L173 220 Q176 235 164 240 Q152 243 147 229 L129 177 L121 153Z" fill={`url(#cloth-${variant})`} stroke={darkSuit} strokeWidth="2"/>
      <path d="M49 219 Q39 225 43 238 Q48 249 61 242 L70 231 Q64 221 57 219Z M171 219 Q181 225 177 238 Q172 249 159 242 L150 231 Q156 221 163 219Z" fill={`url(#skin-${variant})`} stroke={skin} strokeWidth="1.5"/>
      {/* Hands are small, attached to sleeve cuffs, and rest beside the hips. */}
      <path d="M48 232 Q42 237 47 246 Q53 252 61 246 L65 239 Q58 232 48 232 M172 232 Q178 237 173 246 Q167 252 159 246 L155 239 Q162 232 172 232Z" fill={`url(#skin-${variant})`}/>
      {/* Main body silhouette. */}
      <path d="M83 132 Q110 119 137 132 Q149 140 151 165 L157 224 Q110 239 63 224 L69 165 Q71 140 83 132Z" fill={`url(#cloth-${variant})`} stroke={trim} strokeWidth="3" strokeLinejoin="round"/>
      <path d="M90 137 Q110 151 130 137 L136 169 Q110 182 84 169Z" fill={darkSuit} opacity=".6"/>
      {/* Character-specific clothing and identity details. */}
      {isSumeiya && <>
        <path d="M79 132 Q110 153 141 132 L151 226 Q110 239 69 226Z" fill={`url(#cloth-${variant})`} stroke="#B9E9CE" strokeWidth="2"/>
        <path d="M75 140 Q58 111 69 70 Q73 31 110 27 Q147 31 151 70 Q162 111 145 140 Q136 118 110 118 Q84 118 75 140Z" fill="#287C5D" stroke="#B9E9CE" strokeWidth="3"/>
        <path d="M79 73 Q82 36 110 35 Q138 36 141 73 L139 104 Q130 126 110 132 Q90 126 81 104Z" fill={`url(#skin-${variant})`}/>
        <path d="M77 70 Q80 29 110 27 Q140 29 143 70 Q127 57 110 59 Q93 57 77 70Z" fill="#287C5D"/>
        <path d="M76 95 Q73 125 96 143 Q110 153 124 143 Q147 125 144 95" fill="none" stroke="#B9E9CE" strokeWidth="4"/>
        <path d="M110 151 L110 224" stroke="#C8F1D9" strokeWidth="2" opacity=".7"/>
      </>}
      {isZuri && <>
        <path d="M78 137 L110 157 L142 137 L151 225 L69 225Z" fill={`url(#cloth-${variant})`} stroke="#FFD7EA" strokeWidth="2"/>
        <path d="M82 138 L65 159 L72 226 L88 226 L100 160Z" fill="#E9A5C8" stroke="#FFD7EA" strokeWidth="2"/>
        <path d="M138 138 L155 159 L148 226 L132 226 L120 160Z" fill="#E9A5C8" stroke="#FFD7EA" strokeWidth="2"/>
        <path d="M110 149 L110 225 M94 176 L126 176 M94 195 L126 195" stroke="#FFE0EF" strokeWidth="2"/>
        <circle cx="110" cy="165" r="3.5" fill="#F8D58B"/><circle cx="110" cy="185" r="3.5" fill="#F8D58B"/><circle cx="110" cy="205" r="3.5" fill="#F8D58B"/>
        <path d="M80 74 Q78 35 110 31 Q144 33 143 80 L148 135 Q132 153 137 166 L83 166 Q88 149 72 132Z" fill="#21151D"/>
        <path d="M80 72 Q82 38 110 37 Q138 38 140 72 L136 105 Q110 124 84 105Z" fill={`url(#skin-${variant})`}/>
        <path d="M80 67 Q84 31 110 31 Q139 33 142 69 Q127 52 110 54 Q93 53 80 67Z" fill="#21151D"/>
        <path d="M143 76 Q164 103 151 139" fill="none" stroke="#D7A14B" strokeWidth="4" strokeLinecap="round"/>
      </>}
      {isOrioki && <>
        <path d="M78 135 L110 154 L142 135 L151 224 L69 224Z" fill={`url(#cloth-${variant})`} stroke="#D8B98D" strokeWidth="2"/>
        <path d="M89 139 L110 160 L131 139 L125 224 L95 224Z" fill="#F0E8F5"/>
        <path d="M110 160 L99 177 L110 218 L121 177Z" fill="#403A61"/>
        <path d="M88 145 L72 169 L81 179 L98 157 M132 145 L148 169 L139 179 L122 157" fill="none" stroke="#D8B98D" strokeWidth="3"/>
        <path d="M69 77 Q58 28 86 23 Q97 8 111 18 Q130 5 143 25 Q165 36 151 83 L146 119 L74 119Z" fill="#241722" stroke="#3C2838" strokeWidth="3"/>
        <path d="M82 70 Q82 39 110 39 Q138 39 138 70 L133 105 Q110 123 87 105Z" fill={`url(#skin-${variant})`}/>
        <path d="M82 61 Q82 34 110 34 Q138 34 138 61" fill="none" stroke="#241722" strokeWidth="9" strokeLinecap="round"/>
        <path d="M68 51 Q53 38 66 23 Q79 10 91 23 M152 51 Q167 38 154 23 Q141 10 129 23 M73 76 Q59 93 76 107 M147 76 Q161 93 144 107" fill="none" stroke="#241722" strokeWidth="10" strokeLinecap="round"/>
        <rect x="82" y="65" width="24" height="18" rx="6" fill="none" stroke="#2B2030" strokeWidth="3"/>
        <rect x="114" y="65" width="24" height="18" rx="6" fill="none" stroke="#2B2030" strokeWidth="3"/>
        <path d="M106 72 L114 72" stroke="#2B2030" strokeWidth="3"/>
      </>}
      {!isSumeiya && !isZuri && !isOrioki && <>
        <path d="M80 72 Q77 31 110 27 Q144 31 141 72 L135 105 Q110 126 85 105Z" fill={`url(#skin-${variant})`}/>
        <path d="M80 66 Q82 29 110 29 Q138 29 141 66 Q125 50 110 52 Q94 50 80 66Z" fill={hair}/>
        <path d="M110 143 L110 222 M91 170 L129 170" stroke={trim} strokeWidth="3" opacity=".85"/>
      </>}
      {/* Soft facial shading, brows and layered eyes give the portraits more expression at every size. */}
      <ellipse cx="89" cy="96" rx="8" ry="4" fill="#D98B79" opacity=".16"/>
      <ellipse cx="131" cy="96" rx="8" ry="4" fill="#D98B79" opacity=".16"/>
      <path d="M91 72 Q98 67 105 72 M115 72 Q122 67 129 72" fill="none" stroke="#39252A" strokeWidth="2.4" strokeLinecap="round"/>
      <ellipse cx="98" cy="81" rx="4.3" ry="5.1" fill="#FFF8EF"/><ellipse cx="122" cy="81" rx="4.3" ry="5.1" fill="#FFF8EF"/>
      <ellipse cx="98.5" cy="81.5" rx="2.5" ry="3.3" fill="#38262A"/><ellipse cx="122.5" cy="81.5" rx="2.5" ry="3.3" fill="#38262A"/>
      <circle cx="99.2" cy="80.4" r="1.05" fill="#FFFFFF"/><circle cx="123.2" cy="80.4" r="1.05" fill="#FFFFFF"/>
      <path d="M110 85 Q108 91 107 95 Q110 97 113 95" fill="none" stroke="#75463C" strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M100 104 Q110 112 121 104" fill="none" stroke="#6E3938" strokeWidth="2.7" strokeLinecap="round"/>
      <path d="M103 108 Q110 111 118 108" fill="none" stroke="#F2B1A2" strokeWidth="1.2" strokeLinecap="round" opacity=".7"/>
      {isZuri && <path d="M91 119 Q110 129 129 119" fill="none" stroke="#F8D58B" strokeWidth="3"/>}
      {isKito && <path d="M80 133 Q110 153 140 133" fill="none" stroke="#C5E8FF" strokeWidth="3"/>}
    </svg>
  )
}
function PageShell({ children, screen, header }) {
  return (
    <div className={`cosmic-world cosmic-${screen}`}>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      {header}
      <main id="main-content" className="world-content" tabIndex={-1}>
        {children}
      </main>
      <footer className="world-footer">
        <span>✦ STEMORA ACADEMY</span>
        <span>LEARN. CREATE. SHARE. EXCEL.</span>
        <span>MADE FOR CURIOUS MINDS</span>
      </footer>
    </div>
  )
}

function App() {
  const [screen, setScreen] = useState('intro')
  const [division, setDivision] = useState('')
  const [grade, setGrade] = useState('')
  const [subject, setSubject] = useState(null)
  const [subjectSearch, setSubjectSearch] = useState('')
  const [subjectCategory, setSubjectCategory] = useState('All categories')
  const [selectedIdea, setSelectedIdea] = useState('')
  const [notice, setNotice] = useState('')
  const [introIndex, setIntroIndex] = useState(0)
  const [authUser, setAuthUser] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [authBusy, setAuthBusy] = useState(false)
  const [authError, setAuthError] = useState('')
  const [authMessage, setAuthMessage] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [profileDivision, setProfileDivision] = useState('Junior School')
  const [profileGrade, setProfileGrade] = useState('Grade 7')
  const [profileSubjects, setProfileSubjects] = useState('')
  const [profileCurrentSubject, setProfileCurrentSubject] = useState('')
  const [profileFavouriteSubject, setProfileFavouriteSubject] = useState('')
  const [profileFutureCareer, setProfileFutureCareer] = useState('')
  const [profileSchool, setProfileSchool] = useState('')
  const [profileAvatar, setProfileAvatar] = useState('nova')
  const [profileDraft, setProfileDraft] = useState({ display_name: '', division: 'Junior School', grade: 'Grade 7', subjects: [], current_subject: '', favourite_subject: '', future_career: '', school_name: '', avatar: 'nova' })
  const [profileEditing, setProfileEditing] = useState(false)
  const [profileSaving, setProfileSaving] = useState(false)
  const [profileFeedback, setProfileFeedback] = useState('')
  const [authEmail, setAuthEmail] = useState('')
  const [authPassword, setAuthPassword] = useState('')
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [soloDivision, setSoloDivision] = useState(division || 'Junior School')
  const [soloGrade, setSoloGrade] = useState(grade || (division === 'Senior School' ? 'Grade 10' : 'Grade 7'))
  const [soloSubject, setSoloSubject] = useState(subject?.name || (division === 'Senior School' ? 'Biology' : 'Mathematics'))
  const [soloTopicProgress, setSoloTopicProgress] = useState({})
  const [soloSessions, setSoloSessions] = useState([])
  const [soloPlanTasks, setSoloPlanTasks] = useState([])
  const [planDraft, setPlanDraft] = useState('')
  const [planDate, setPlanDate] = useState(new Date().toISOString().slice(0, 10))
  const [planPriority, setPlanPriority] = useState('Normal')
  const [soloPreferences, setSoloPreferences] = useState({ youtubeUrl: '', audioUrl: '' })
  const [soloYoutubeDraft, setSoloYoutubeDraft] = useState('')
  const [soloAudioDraft, setSoloAudioDraft] = useState('')
  const [soloLoading, setSoloLoading] = useState(false)
  const [soloReady, setSoloReady] = useState(false)
  const [soloOwnerId, setSoloOwnerId] = useState(null)
  const [soloSyncStatus, setSoloSyncStatus] = useState('local')
  const [soloFeedback, setSoloFeedback] = useState('')
  const [sessionStartedAt, setSessionStartedAt] = useState(null)
  const [timerNow, setTimerNow] = useState(Date.now())
  const [communityGroups, setCommunityGroups] = useState([])
  const [communityMemberships, setCommunityMemberships] = useState([])
  const [communityPosts, setCommunityPosts] = useState([])
  const [communityLoading, setCommunityLoading] = useState(false)
  const [communityError, setCommunityError] = useState('')
  const [communityFeedback, setCommunityFeedback] = useState('')
  const [isCommunityModerator, setIsCommunityModerator] = useState(false)
  const [communityReports, setCommunityReports] = useState([])
  const [communityDraft, setCommunityDraft] = useState('')
  const [selectedCommunityGroup, setSelectedCommunityGroup] = useState('biology-circle')
  const [reportingPost, setReportingPost] = useState('')
  const [reportReason, setReportReason] = useState('Unkind or bullying')

  useEffect(() => {
    if (screen !== 'community' || !authUser?.id) return undefined
    let active = true
    async function loadCommunity() {
      setCommunityLoading(true)
      setCommunityError('')
      const [groupsResult, membershipsResult, postsResult, moderatorResult] = await Promise.all([
        supabase.from('community_groups').select('*').order('name'),
        supabase.from('community_memberships').select('group_id').eq('learner_id', authUser.id),
        supabase.from('community_posts').select('*').eq('status', 'visible').order('created_at', { ascending: false }).limit(80),
        supabase.from('community_moderators').select('learner_id').eq('learner_id', authUser.id).maybeSingle(),
      ])
      if (!active) return
      const error = groupsResult.error || membershipsResult.error || postsResult.error
      if (error) {
        setCommunityError(error.message.includes('does not exist') ? 'The Community Hub database setup is still required. Run supabase/community_hub.sql in your Supabase SQL Editor, then reload this page.' : error.message)
      } else {
        setCommunityGroups(groupsResult.data || [])
        setCommunityMemberships((membershipsResult.data || []).map(row => row.group_id))
        setCommunityPosts(postsResult.data || [])
        const moderator = Boolean(moderatorResult.data?.learner_id)
        setIsCommunityModerator(moderator)
        if (moderator) {
          const reportsResult = await supabase.from('community_reports').select('id, post_id, reason, created_at').order('created_at', { ascending: false }).limit(60)
          if (!active) return
          const postIds = [...new Set((reportsResult.data || []).map(report => report.post_id))]
          const reportedPostsResult = postIds.length
            ? await supabase.from('community_posts').select('*').in('id', postIds)
            : { data: [], error: null }
          if (reportsResult.error || reportedPostsResult.error) {
            setCommunityError('The moderator queue could not be loaded.')
          } else {
            const reportedPosts = new Map((reportedPostsResult.data || []).map(post => [post.id, post]))
            setCommunityReports((reportsResult.data || []).map(report => ({ ...report, post: reportedPosts.get(report.post_id) || null })))
          }
        } else {
          setCommunityReports([])
        }
        if (groupsResult.data?.length && !groupsResult.data.some(group => group.id === selectedCommunityGroup)) {
          setSelectedCommunityGroup(groupsResult.data[0].id)
        }
      }
      setCommunityLoading(false)
    }
    loadCommunity()
    return () => { active = false }
  }, [screen, authUser?.id])

  useEffect(() => {
    let active = true
    supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return
      if (error) setAuthError(error.message)
      setAuthUser(data?.session?.user || null)
      setAuthLoading(false)
    })
    return () => { active = false }
  }, [])
 
  useEffect(() => {
    if (!authUser?.id) return
    const metadata = authUser.user_metadata || {}
    setProfileDraft({
      display_name: metadata.display_name || '',
      division: metadata.division || 'Junior School',
      grade: metadata.grade || 'Grade 7',
      subjects: Array.isArray(metadata.subjects) ? metadata.subjects : [],
      current_subject: metadata.current_subject || '',
      favourite_subject: metadata.favourite_subject || '',
      future_career: metadata.future_career || '',
      school_name: metadata.school_name || '',
      avatar: metadata.avatar || 'nova',
    })
  }, [authUser?.id])

  useEffect(() => {
    if (screen !== 'solo') return undefined
    let active = true

    async function loadSoloStudy() {
      const ownerId = authUser?.id || 'guest'
      const storageKey = `${STUDY_STATE_PREFIX}${ownerId}`
      const activeSessionKey = `${ACTIVE_SESSION_PREFIX}${ownerId}`
      setSoloOwnerId(null)
      setSoloReady(false)
      setSoloLoading(true)
      setSoloFeedback('')

      const localState = readStudyState(storageKey)
      const guestState = authUser?.id ? readStudyState(`${STUDY_STATE_PREFIX}guest`) : {}
      const mergedPlanTasks = [...new Map([...(localState.planTasks || []), ...(guestState.planTasks || [])].map(task => [task.id, task])).values()]
      if (active) {
        setSoloTopicProgress(localState.topicProgress || {})
        setSoloSessions(Array.isArray(localState.sessions) ? localState.sessions : [])
        setSoloPlanTasks(mergedPlanTasks)
        const preferences = localState.preferences || { youtubeUrl: '', audioUrl: '' }
        setSoloPreferences(preferences)
        setSoloYoutubeDraft(preferences.youtubeUrl || '')
        setSoloAudioDraft(preferences.audioUrl || '')
        try {
          const activeSession = localStorage.getItem(activeSessionKey)
          setSessionStartedAt(activeSession || null)
        } catch {
          setSessionStartedAt(null)
        }
        setSoloOwnerId(ownerId)
      }

      if (!authUser?.id) {
        if (active) {
          setSoloSyncStatus('local')
          setSoloLoading(false)
          setSoloReady(true)
        }
        return
      }

      setSoloSyncStatus('syncing')
      try {
        const [progressResult, sessionsResult, preferencesResult] = await Promise.all([
          supabase.from('topic_progress').select('*', { learner_id: authUser.id }, { order: 'updated_at.desc', limit: 2000 }),
          supabase.from('study_sessions').select('*', { learner_id: authUser.id }, { order: 'started_at.desc', limit: 500 }),
          supabase.from('study_preferences').select('*', { learner_id: authUser.id }, { limit: 1 }),
        ])

        const syncError = progressResult.error || sessionsResult.error || preferencesResult.error
        if (syncError) {
          throw syncError
        }

        if (!active) return
        const progressMap = Object.fromEntries(
          (progressResult.data || []).map(row => [row.topic_key, Boolean(row.completed)]),
        )
        const remoteSessions = sessionsResult.data || []
        const preferenceRow = preferencesResult.data?.[0]
        const remotePreferences = {
          youtubeUrl: preferenceRow?.youtube_url || '',
          audioUrl: preferenceRow?.audio_url || '',
        }
        setSoloTopicProgress(progressMap)
        setSoloSessions(remoteSessions)
        setSoloPreferences(remotePreferences)
        setSoloYoutubeDraft(remotePreferences.youtubeUrl)
        setSoloAudioDraft(remotePreferences.audioUrl)

        // Planner syncing is optional until the updated Solo Study migration is installed.
        const planResult = await supabase.from('study_plan_tasks').select('*', { learner_id: authUser.id }, { order: 'due_date.asc', limit: 500 })
        if (!planResult.error) {
          const remotePlanTasks = (planResult.data || []).map(fromStudyPlanTaskRow)
          const mergedTasks = mergeStudyPlanTasks([...remotePlanTasks, ...mergedPlanTasks])
          setSoloPlanTasks(mergedTasks)
          const localTaskIds = new Set(mergedPlanTasks.map(task => task.id))
          const localTasksToUpload = mergedTasks.filter(task => localTaskIds.has(task.id))
          if (localTasksToUpload.length) {
            const uploads = await Promise.all(localTasksToUpload.map(task => supabase.from('study_plan_tasks').upsert(toStudyPlanTaskRow(task, authUser.id), { onConflict: 'id' })))
            if (uploads.some(result => result.error)) setSoloFeedback('Your planner is saved locally; some tasks could not sync yet.')
          }
        } else {
          setSoloFeedback('Your other study data is synced. Run the updated Solo Study SQL migration to sync planner tasks across devices.')
        }
        setSoloSyncStatus('synced')
      } catch {
        if (!active) return
        setSoloSyncStatus('local')
        setSoloFeedback('Cloud sync is not available yet. Your work is being kept on this device; run the Solo Study database setup to enable account syncing.')
      } finally {
        if (active) {
          setSoloLoading(false)
          setSoloReady(true)
        }
      }
    }

    loadSoloStudy()
    return () => { active = false }
  }, [screen, authUser?.id])

  useEffect(() => {
    if (!soloReady || !soloOwnerId || soloOwnerId !== (authUser?.id || 'guest')) return
    const storageKey = `${STUDY_STATE_PREFIX}${soloOwnerId}`
    try {
      localStorage.setItem(storageKey, JSON.stringify({
        topicProgress: soloTopicProgress,
        sessions: soloSessions,
        planTasks: soloPlanTasks,
        preferences: soloPreferences,
      }))
    } catch {
      setSoloFeedback('This browser could not save more local study data. Please check available device storage.')
    }
  }, [soloReady, soloOwnerId, authUser?.id, soloTopicProgress, soloSessions, soloPlanTasks, soloPreferences])

  useEffect(() => {
    if (!sessionStartedAt) return undefined
    setTimerNow(Date.now())
    const interval = window.setInterval(() => setTimerNow(Date.now()), 1000)
    return () => window.clearInterval(interval)
  }, [sessionStartedAt])

  async function handleSignUp(event) {
    event.preventDefault()
    setAuthError('')
    setAuthMessage('')
    if (displayName.trim().length < 2) {
      setAuthError('Please enter a display name with at least 2 characters.')
      return
    }
    if (authPassword.length < 8) {
      setAuthError('Use a password with at least 8 characters.')
      return
    }
    setAuthBusy(true)
    const { data, error } = await supabase.auth.signUp({
      email: authEmail.trim(),
      password: authPassword,
      options: { data: { display_name: displayName.trim(), division: profileDivision, grade: profileGrade, subjects: profileSubjects.split(',').map(value => value.trim()).filter(Boolean).slice(0, 12), current_subject: profileCurrentSubject.trim(), favourite_subject: profileFavouriteSubject.trim(), future_career: profileFutureCareer.trim(), school_name: profileSchool.trim(), school_visibility: false, avatar: profileAvatar }, emailRedirectTo: window.location.origin }
    })
    setAuthBusy(false)
    if (error) {
      setAuthError(error.message)
      return
    }
    if (data?.session) {
      setAuthUser(data.user)
      setAuthPassword('')
      navigate('curriculum')
    } else {
      setAuthPassword('')
      setAuthMessage('Registration received. Check your email for a confirmation link, then sign in here.')
    }
  }

  async function handleSignIn(event) {
    event.preventDefault()
    setAuthError('')
    setAuthMessage('')
    setAuthBusy(true)
    const { data, error } = await supabase.auth.signInWithPassword({
      email: authEmail.trim(),
      password: authPassword
    })
    setAuthBusy(false)
    if (error) {
      setAuthError(error.message)
      return
    }
    setAuthUser(data.user)
    setAuthPassword('')
    navigate('curriculum')
  }

  async function saveLearnerProfile(event) {
    event.preventDefault()
    if (!authUser?.id) return
    setProfileSaving(true)
    setProfileFeedback('')
    const { data, error } = await supabase.auth.updateUser({ data: {
      display_name: profileDraft.display_name.trim(),
      division: profileDraft.division,
      grade: profileDraft.grade,
      subjects: profileDraft.subjects,
      current_subject: profileDraft.current_subject.trim(),
      favourite_subject: profileDraft.favourite_subject.trim(),
      future_career: profileDraft.future_career.trim(),
      school_name: profileDraft.school_name.trim(),
      school_visibility: false,
      avatar: profileDraft.avatar,
    } })
    setProfileSaving(false)
    if (error) {
      setProfileFeedback(error.message)
      return
    }
    setAuthUser(data.user)
    setProfileEditing(false)
    setProfileFeedback('Your learner profile has been saved.')
  }

  function beginProfileEdit() {
    const metadata = authUser?.user_metadata || {}
    setProfileDraft({
      display_name: metadata.display_name || '',
      division: metadata.division || 'Junior School',
      grade: metadata.grade || 'Grade 7',
      subjects: Array.isArray(metadata.subjects) ? metadata.subjects : [],
      current_subject: metadata.current_subject || '',
      favourite_subject: metadata.favourite_subject || '',
      future_career: metadata.future_career || '',
      school_name: metadata.school_name || '',
      avatar: metadata.avatar || 'nova',
    })
    setProfileEditing(true)
    setProfileFeedback('')
    navigate('profile')
  }

  async function handleSignOut() {
    setAuthError('')
    const { error } = await supabase.auth.signOut()
    setAuthUser(null)
    setAuthPassword('')
    if (error) setNotice('You have been signed out on this device. Please check your connection.')
    else setNotice('You have been signed out.')
    navigate('welcome')
  }

  const grades = division === 'Junior School'
    ? ['Grade 7', 'Grade 8', 'Grade 9']
    : ['Grade 10', 'Grade 11', 'Grade 12']

  const divisionKey = division === 'Junior School' ? 'junior' : 'senior'
  const fallbackSubjects = division === 'Junior School' ? juniorSubjects : seniorSubjects
  const catalogueSubjects = curriculumCatalog?.[divisionKey]?.[grade]
  const subjects = catalogueSubjects?.map((entry) => {
    const existing = fallbackSubjects.find((item) => item.name === entry.name)
    return {
      ...(existing || {
        name: entry.name,
        icon: '📚',
        color: '#A78BFA',
        description: entry.category || 'KICD learning area'
      }),
      category: entry.category || 'Learning Areas'
    }
  }) || fallbackSubjects

  function navigate(nextScreen) {
    setScreen(nextScreen)
    setNotice('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function selectDivision(name) {
    setDivision(name)
    setGrade('')
    setSubject(null)
    navigate('grades')
  }

  function selectGrade(name) {
    setGrade(name)
    setSubject(null)
    navigate('subjects')
  }

  function selectSubject(item) {
    setSubject(item)
    navigate('subject')
  }

  function showNotice(message) {
    setNotice(message)
  }

  function IntroScreen() {
    const scene = introScenes[introIndex]
    const isFirst = introIndex === 0
    const isLast = introIndex === introScenes.length - 1

    function goNext() {
      setIntroIndex(current => Math.min(current + 1, introScenes.length - 1))
    }

    function goBack() {
      setIntroIndex(current => Math.max(current - 1, 0))
    }

    return (
      <div className="gateway-intro">
        <div className="intro-nebula intro-nebula-one"></div>
        <div className="intro-nebula intro-nebula-two"></div>

        <div className="intro-topbar">
          <button
            className="intro-brand"
            onClick={() => navigate('welcome')}
            aria-label="Skip to STEMORA homepage"
          >
            <span>✦</span>
            <strong>STEMORA</strong>
            <small>ACADEMY</small>
          </button>

          <button className="intro-skip" onClick={() => navigate('welcome')}>
            Skip introduction ↗
          </button>
        </div>

        <main
          className="intro-main"
          key={scene.id}
          style={{ '--intro-accent': scene.accent }}
        >
          <section className="intro-copy">
            <span className="intro-eyebrow">
              <i></i>{scene.eyebrow}
            </span>

            <div className="intro-speaker">
              <span className={`intro-speaker-avatar intro-avatar-${scene.id}`}>
                <CharacterFigure variant={scene.id} />
              </span>
              <span>
                <strong>{scene.speaker}</strong>
                <small>{scene.role}</small>
              </span>
            </div>

            <h1>{scene.title}</h1>
            <p className="intro-dialogue">“{scene.dialogue}”</p>

            <div className="intro-voice-note">
              <span>✧</span> VOICE PROFILE · {scene.voice}
            </div>
          </section>

          <section
            className={`intro-visual intro-visual-${scene.kind}`}
            aria-label={`${scene.speaker} character scene`}
          >
            <div className="intro-portal intro-portal-back"></div>
            <div className="intro-portal intro-portal-front"></div>
            <div className="intro-orbit intro-orbit-one"></div>
            <div className="intro-orbit intro-orbit-two"></div>

            {scene.kind === 'final' ? (
              <div className="intro-team">
                {introScenes
                  .filter(item => item.kind === 'character')
                  .map((member, index) => (
                    <div
                      className={`intro-team-member intro-team-member-${index + 1}`}
                      key={member.id}
                      title={member.role}
                    >
                      <CharacterFigure variant={member.id} />
                      <small>{member.speaker}</small>
                    </div>
                  ))}
              </div>
            ) : (
              <div className={`intro-hero-character intro-hero-${scene.id}`}>
                <span className="intro-character-aura"></span>
                <CharacterFigure variant={scene.id} className="intro-character-emoji" />
                <span className="intro-character-platform"></span>
              </div>
            )}

            <span className="intro-floating-symbol intro-symbol-one">✦</span>
            <span className="intro-floating-symbol intro-symbol-two">✧</span>
            <span className="intro-floating-symbol intro-symbol-three">·</span>
          </section>
        </main>

        <footer className="intro-footer">
          <div className="intro-progress">
            <span>YOUR INTRODUCTION</span>

            <strong>
              {String(introIndex + 1).padStart(2, '0')}
              {' '}
              <i>/</i>
              {' '}
              {String(introScenes.length).padStart(2, '0')}
            </strong>

            <div className="intro-progress-track">
              <span
                style={{
                  width: `${((introIndex + 1) / introScenes.length) * 100}%`
                }}
              ></span>
            </div>

            <div className="intro-dots" aria-label="Introduction scenes">
              {introScenes.map((item, index) => (
                <button
                  key={item.id}
                  className={index === introIndex ? 'active' : ''}
                  onClick={() => setIntroIndex(index)}
                  aria-label={`Go to scene ${index + 1}: ${item.eyebrow}`}
                />
              ))}
            </div>
          </div>

          <div className="intro-controls">
            {!isFirst && (
              <button className="intro-back-button" onClick={goBack}>
                ← Back
              </button>
            )}

            {!isLast ? (
              <button className="primary-button intro-next-button" onClick={goNext}>
                {isFirst ? 'Meet the explorers' : 'Continue'} →
              </button>
            ) : (
              <>
                <button
                  className="primary-button intro-next-button"
                  onClick={() => navigate('welcome')}
                >
                  Explore STEMORA ✦
                </button>

                <button
                  className="secondary-button intro-account-button"
                  onClick={() => navigate('signup')}
                >
                  Create account
                </button>

                <button
                  className="secondary-button intro-account-button"
                  onClick={() => navigate('signin')}
                >
                  Sign in
                </button>
              </>
            )}
          </div>
        </footer>
      </div>
    )
  }

  function Header() {
    return (
      <header className="world-header">
        <button className="world-brand" onClick={() => navigate('welcome')}>
          <span className="brand-star">✦</span>
          <span className="brand-gradient">STEMORA</span>
          <span className="brand-academy">ACADEMY</span>
        </button>

        <nav className="world-nav">
          <button onClick={() => navigate('discover')}>Discover</button>
          <button onClick={() => navigate('curriculum')}>Explore</button>
          <button onClick={() => navigate('solo')}>Solo Study</button>
          <button onClick={() => navigate('revision')}>Revision Studio</button>
          <button onClick={() => navigate('practice')}>Practice Lab</button>
          <button onClick={() => navigate('create')}>Create</button>
          <button onClick={() => navigate('community')}>Community</button>
          <button onClick={() => navigate('tertiary')}>University</button>
          <button onClick={() => navigate('about')}>About</button>
        </nav>

        {authUser ? (
          <div className="header-account">
            <button className="header-enter" onClick={() => navigate('profile')}>My profile</button>
            <button className="header-enter" onClick={() => navigate('study-discovery')}>Study circles</button>
            <span className="header-account-name">{authUser.user_metadata?.display_name || authUser.email}</span>
            <button className="header-enter" onClick={handleSignOut}>Sign out</button>
          </div>
        ) : (
          <button className="header-enter" onClick={() => navigate('gateway')}>
            Enter STEMORA →
          </button>
        )}
      </header>
    )
  }

  function BackButton({ destination, children = '← Go back' }) {
    return (
      <button className="world-back" onClick={() => navigate(destination)}>
        {children}
      </button>
    )
  }

  function WelcomeScreen() {
    return (
      <div className="stemora-welcome vibrant-home">
        <nav className="welcome-nav">
          <button
            className="brand home-brand"
            onClick={() => navigate('welcome')}
          >
            <span className="brand-symbol">✦</span>
            <span className="brand-gradient">STEMORA</span>
            <strong className="brand-academy">ACADEMY</strong>
          </button>

          <div className="welcome-nav-links">
            <button onClick={() => navigate('discover')}>Discover</button>
            <button onClick={() => navigate('solo')}>Solo Study</button>
            <button onClick={() => navigate('revision')}>Revision</button>
            <button onClick={() => navigate('practice')}>Practice</button>
            <button onClick={() => navigate('curriculum')}>Explore</button>
            <button onClick={() => navigate('community')}>Community</button>
            <button onClick={() => navigate('create')}>Create</button>
            <button onClick={() => navigate('tertiary')}>University</button>
            <button onClick={() => navigate('about')}>About</button>
          </div>

          <button
            className="primary-button nav-join"
            onClick={() => navigate('gateway')}
          >
            Join the adventure →
          </button>
        </nav>

        <main>
          <section className="hero vibrant-hero">
            <div className="hero-content">
              <div className="eyebrow">
                <span className="eyebrow-sparkle">✦</span>
                {' '}A NEW WORLD OF LEARNING
              </div>

              <h1 className="vibrant-title">
                Think bigger.
                <br />
                <span>Explore further.</span>
                <br />
                Become <span className="future-word">anything.</span>
              </h1>

              <p className="hero-description">
                Welcome to a colourful universe where curiosity becomes
                discovery, ideas become creations and every learner has
                a world of possibilities to explore.
              </p>

              <div className="hero-actions">
                <button
                  className="primary-button"
                  onClick={() => navigate('gateway')}
                >
                  Enter STEMORA ✦
                </button>

                <button
                  className="secondary-button"
                  onClick={() => navigate('discover')}
                >
                  Discover our world →
                </button>
              </div>

              <div className="hero-footer">
                <span>DISCOVER</span>
                <span>LEARN</span>
                <span>CREATE</span>
                <span>EXCEL</span>
              </div>
            </div>

            <div className="hero-art colorful-art">
              <div className="art-glow"></div>
              <div className="art-orbit orbit-one"></div>
              <div className="art-orbit orbit-two"></div>
              <div className="art-planet">🌍</div>
              <div className="art-character character-one"><CharacterFigure variant="nova" /></div>
              <div className="art-character character-two"><CharacterFigure variant="asha" /></div>
              <div className="art-character character-three"><CharacterFigure variant="kito" /></div>
              <div className="art-float float-one">🧪</div>
              <div className="art-float float-two">📚</div>
              <div className="art-float float-three">💡</div>
              <div className="art-float float-four">🪐</div>
              <div className="floating-note note-one">✧ DISCOVER</div>
              <div className="floating-note note-two">✧ IMAGINE</div>
              <div className="floating-note note-three">✧ CREATE</div>
            </div>
          </section>

          <section className="home-community">
            <div className="section-heading">
              <span className="eyebrow">MORE THAN A CLASSROOM</span>
              <h2>A universe of <span>curious minds.</span></h2>
              <p>A place to learn, connect, share ideas and grow together.</p>
            </div>

            <div className="community-preview">
              <div className="community-orbit">
                <span className="community-avatar avatar-a"><CharacterFigure variant="asha" /></span>
                <span className="community-avatar avatar-b"><CharacterFigure variant="kito" /></span>
                <span className="community-avatar avatar-c"><CharacterFigure variant="nova" /></span>
                <span className="community-avatar avatar-d"><CharacterFigure variant="zuri" /></span>
                <span className="community-avatar avatar-e"><CharacterFigure variant="ivy" /></span>
                <div className="community-center">🌟</div>
              </div>

              <div className="community-copy">
                <h3>Big ideas grow better together.</h3>
                <p>
                  Meet fellow learners, discover shared interests,
                  celebrate creativity and find inspiration in a
                  community built around learning.
                </p>

                <button
                  className="primary-button"
                  onClick={() => navigate('community')}
                >
                  Visit the community →
                </button>
              </div>
            </div>
          </section>

          <section className="home-worlds">
            <div className="section-heading">
              <span className="eyebrow">CHOOSE YOUR ADVENTURE</span>
              <h2>There is a world for <span>every question.</span></h2>
            </div>

            <div className="home-world-grid">
              {[
                {
                  icon: '🧬',
                  name: 'Biology',
                  color: '#166534',
                  text: 'The living world'
                },
                {
                  icon: '⚗️',
                  name: 'Chemistry',
                  color: '#BE185D',
                  text: 'Matter and reactions'
                },
                {
                  icon: '🪐',
                  name: 'Physics',
                  color: '#1D4ED8',
                  text: 'The universe in motion'
                },
                {
                  icon: '📐',
                  name: 'Mathematics',
                  color: '#0E7490',
                  text: 'Patterns and possibilities'
                }
              ].map(item => (
                <button
                  className="home-world-card"
                  key={item.name}
                  style={{ '--world-accent': item.color }}
                  onClick={() => navigate('curriculum')}
                >
                  <span className="world-card-icon">{item.icon}</span>
                  <strong>{item.name}</strong>
                  <small>{item.text}</small>
                  <span className="world-card-arrow">Explore →</span>
                </button>
              ))}
            </div>
          </section>

          <section className="home-final">
            <span className="eyebrow">YOUR STORY STARTS HERE</span>
            <h2>Ready to explore the extraordinary?</h2>
            <button
              className="primary-button"
              onClick={() => navigate('gateway')}
            >
              Let's begin ✦
            </button>
          </section>
        </main>

        <footer className="welcome-bottom">
          <span>STEMORA ACADEMY</span>
          <span>LEARN. CREATE. SHARE. EXCEL.</span>
          <span>KENYA CBE LEARNING</span>
        </footer>
      </div>
    )
  }

  function DiscoverScreen() {
    const experiences = [
      {
        icon: '🧭',
        title: 'Curriculum Navigator',
        text: 'Explore learning from Grade 7 to Grade 12.',
        action: 'curriculum',
        color: '#2563EB'
      },
      {
        icon: '📚',
        title: 'Learning Library',
        text: 'A growing world of notes, resources and explanations.',
        action: 'library',
        color: '#7C3AED'
      },
      {
        icon: '🪐',
        title: 'Solo Study',
        text: 'Imagine your own personal study universe.',
        action: 'solo',
        color: '#0891B2'
      },
      {
        icon: '🤝',
        title: 'Study Together',
        text: 'Explore the idea of learning alongside others.',
        action: 'community',
        color: '#059669'
      },
      {
        icon: '🎨',
        title: 'Creator Studio',
        text: 'Turn your curiosity into creative ideas.',
        action: 'create',
        color: '#DB2777'
      },
      {
        icon: '🚀',
        title: 'Career Explorer',
        text: 'Connect what you learn with future possibilities.',
        action: 'careers',
        color: '#EA580C'
      },
      {
        icon: '🎓',
        title: 'University & Tertiary',
        text: 'Explore academic collaboration and the tertiary community.',
        action: 'tertiary',
        color: '#A78BFA'
      }
    ]

    return (
      <PageShell screen={screen} header={Header()}>
        <div className="page-intro">
          <span className="eyebrow">THE STEMORA UNIVERSE</span>
          <h1>There is so much <span>to discover.</span></h1>
          <p>Explore the experiences that make learning an adventure.</p>
        </div>

        <div className="experience-grid">
          {experiences.map(item => (
            <button
              className="experience-card"
              key={item.title}
              style={{ '--card-accent': item.color }}
              onClick={() => {
                if (
                  ['curriculum', 'community', 'create', 'tertiary', 'solo'].includes(item.action)
                ) {
                  navigate(item.action)
                } else {
                  showNotice(
                    `${item.title} is part of the STEMORA roadmap. We will build this experience in a future phase.`
                  )
                }
              }}
            >
              <span className="experience-icon">{item.icon}</span>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
              <strong>Discover more →</strong>
            </button>
          ))}
        </div>

        {notice && <div className="notice-panel">{notice}</div>}

        <section className="character-section">
          <div className="section-heading">
            <span className="eyebrow">MEET THE STEMORA TEAM</span>
            <h2>Different minds. <span>One universe.</span></h2>
            <p>Meet the people who help bring the STEMORA learning world to life.</p>
          </div>

          <div className="character-profile-grid">
            {academyCharacters.map(character => (
              <article
                className={`character-profile ${character.id}-character ${character.id === 'ivy' ? 'ivy-custodian' : ''}`}
                key={character.id}
                style={{ '--character-accent': character.accent }}
              >
                <div className="character-portrait">
                  <CharacterFigure variant={character.id} />
                </div>

                <div className="character-profile-info">
                  <span className="character-profile-role">{character.role}</span>
                  <h3>{character.name}</h3>
                  <p>{character.description}</p>
                  <small>{character.world}</small>
                  {character.identity && (
                    <p className="character-identity">{character.identity}</p>
                  )}
                  <p className="character-personality">
                    {character.personality}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p className="character-art-note">
            Character illustrations shown here are temporary visual placeholders.
            Original character artwork will be integrated in a later design stage.
          </p>
        </section>

        <section className="senior-pathway-guide" aria-labelledby="senior-pathway-title">
          <div className="pathway-guide-heading">
            <span className="eyebrow">SENIOR SCHOOL PATHWAYS</span>
            <h2 id="senior-pathway-title">Three pathways. Many possibilities.</h2>
            <p>KICD describes three broad pathways. Explore what each one focuses on, then use the official curriculum designs and your school’s guidance when considering subject choices.</p>
          </div>
          <div className="pathway-guide-grid">
            <article className="pathway-guide-card pathway-stem">
              <span className="pathway-guide-icon" aria-hidden="true">🧪</span>
              <h3>STEM</h3>
              <p>Science, Technology, Engineering and Mathematics.</p>
              <span>For learners curious about scientific investigation, technology, design and mathematical problem-solving.</span>
            </article>
            <article className="pathway-guide-card pathway-social">
              <span className="pathway-guide-icon" aria-hidden="true">🌍</span>
              <h3>Social Sciences</h3>
              <p>Languages, literature, humanities and related disciplines.</p>
              <span>For learners interested in people, society, communication, history, culture and ideas.</span>
            </article>
            <article className="pathway-guide-card pathway-arts">
              <span className="pathway-guide-icon" aria-hidden="true">🎭</span>
              <h3>Arts &amp; Sports Science</h3>
              <p>Creative expression, performing arts, visual arts and sports.</p>
              <span>For learners drawn to creative practice, performance, visual expression and sport.</span>
            </article>
          </div>
          <p className="pathway-guide-note">This is an introductory guide, not a subject-placement decision. Senior School subject options vary by grade and school offering.</p>
          <a className="pathway-guide-source" href="https://kicd.ac.ke/cbc-materials/curriculum-designs/senior-school-designs/" target="_blank" rel="noreferrer">Browse official KICD Senior School curriculum designs ↗</a>
        </section>
        <BackButton destination="welcome">
          ← Back to homepage
        </BackButton>
      </PageShell>
    )
  }

  function CurriculumScreen() {
    return (
      <PageShell screen={screen} header={Header()}>
        {authUser?.id && <section className="daily-quote-card daily-quote-welcome">
          <span className="daily-quote-kicker">✦ YOUR DAILY STUDY THOUGHT</span>
          <blockquote>“{getDailyQuote()}”</blockquote>
          <div><span>STEMORA ORIGINAL</span><small>One thought for today. A new one tomorrow.</small></div>
        </section>}
        <div className="page-intro">
          <span className="eyebrow">CURRICULUM NAVIGATOR</span>
          <h1>Choose your <span>learning world.</span></h1>
          <p>Explore the Kenyan Competency-Based Education curriculum.</p>
        </div>

        <div className="division-grid">
          <button
            className="division-card junior-world"
            onClick={() => selectDivision('Junior School')}
          >
            <span className="division-illustration">🌈🌱</span>
            <span className="division-label">THE ADVENTURE BEGINS</span>
            <h2>Junior School</h2>
            <p>Grades 7–9</p>
            <span className="division-link">Explore Junior School →</span>
          </button>

          <button
            className="division-card senior-world"
            onClick={() => selectDivision('Senior School')}
          >
            <span className="division-illustration">🚀🪐</span>
            <span className="division-label">EXPLORE YOUR POTENTIAL</span>
            <h2>Senior School</h2>
            <p>Grades 10–12</p>
            <span className="division-link">Explore Senior School →</span>
          </button>

          <button
            className="division-card tertiary-world"
            onClick={() => navigate('tertiary')}
          >
            <span className="division-illustration">🎓📚</span>
            <span className="division-label">BEYOND SECONDARY SCHOOL</span>
            <h2>University & Tertiary</h2>
            <p>University · Colleges · Tertiary learners</p>
            <span className="division-link">Enter the academic hub →</span>
          </button>
        </div>

        <BackButton destination="welcome">
          ← Back to homepage
        </BackButton>
      </PageShell>
    )
  }

  function TertiaryScreen() {
    return (
      <PageShell screen={screen} header={Header()}>
        <div className="page-intro">
          <span className="eyebrow">STEMORA · BEYOND SECONDARY SCHOOL</span>
          <h1>Welcome to the <span>academic world.</span></h1>
          <p>
            A shared space for university and tertiary learners to
            exchange knowledge, explore solutions and connect.
          </p>
        </div>

        <section className="tertiary-welcome">
          <span className="tertiary-welcome-icon">🎓</span>
          <div>
            <span className="eyebrow">UNIVERSITY & TERTIARY HUB</span>
            <h2>Knowledge grows when it is shared.</h2>
            <p>
              STEMORA extends beyond school, bringing tertiary learners
              together through academic discussion, collaboration,
              solution checking and resource discovery.
            </p>
          </div>
        </section>

        <div className="tertiary-grid">
          {tertiaryFeatures.map(item => (
            <article
              className="tertiary-card"
              key={item.title}
              style={{ '--card-accent': item.color }}
            >
              <span className="experience-icon">{item.icon}</span>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
              <span className="tertiary-status">PLANNED EXPERIENCE</span>
            </article>
          ))}
        </div>

        <div className="tertiary-note">
          <strong>A growing academic community.</strong>
          <p>
            These are planned experiences, not currently live services.
            STEMORA is not claiming to provide complete university
            courses or copyrighted textbooks. Library resources will
            respect copyright and licensing.
          </p>
        </div>

        <BackButton destination="curriculum">
          ← Back to education categories
        </BackButton>
      </PageShell>
    )
  }

  function GradesScreen() {
    return (
      <PageShell screen={screen} header={Header()}>
        <BackButton destination="curriculum" />

        <div className="page-intro">
          <span className="eyebrow">{division.toUpperCase()}</span>
          <h1>Which grade are <span>you exploring?</span></h1>
          <p>Choose a grade to discover its planned subject areas.</p>
        </div>

        <div className="grade-grid">
          {grades.map((item, index) => (
            <button
              className={`grade-card grade-${index + 1}`}
              key={item}
              onClick={() => selectGrade(item)}
            >
              <span className="grade-number">0{index + 1}</span>
              <span className="grade-emoji">
                {['🌱', '🧭', '🚀'][index]}
              </span>
              <h2>{item}</h2>
              <span>Explore subjects →</span>
            </button>
          ))}
        </div>
      </PageShell>
    )
  }

  function SubjectsScreen() {
    const subjectCategories = [...new Set(subjects.map(item => item.category).filter(Boolean))]
    const visibleSubjects = subjects.filter(item => {
      const matchesSearch = `${item.name} ${item.category || ''}`.toLowerCase().includes(subjectSearch.trim().toLowerCase())
      const matchesCategory = subjectCategory === 'All categories' || item.category === subjectCategory
      return matchesSearch && matchesCategory
    })

    return (
      <PageShell screen={screen} header={Header()}>
        <BackButton destination="grades" />

        <div className="page-intro">
          <span className="eyebrow">
            {division.toUpperCase()} · {grade.toUpperCase()}
          </span>
          <h1>Pick a subject. <span>Enter its world.</span></h1>
          <p>
            Explore the subject catalogue, search by name or narrow the list
            by learning area. Open a subject to see the curriculum detail currently available.
          </p>
        </div>

        {division === 'Senior School' && (
          <aside className="senior-core-guide" aria-labelledby="senior-core-guide-title">
            <div>
              <span className="eyebrow">SENIOR SCHOOL · CORE LEARNING AREAS</span>
              <h2 id="senior-core-guide-title">Know the four core learning areas</h2>
              <p>KICD identifies four core learning areas for Senior School. The mathematics requirement is met through the appropriate Core Mathematics or Essential Mathematics option—not by taking both.</p>
            </div>
            <ul>
              <li>English</li>
              <li>Kiswahili / Kenya Sign Language (where applicable)</li>
              <li>Core Mathematics <span>or</span> Essential Mathematics</li>
              <li>Community Service Learning (CSL)</li>
            </ul>
            <a href="https://kicd.ac.ke/cbc-materials/approved-cbc-course-materials/" target="_blank" rel="noreferrer">Check the official KICD course-materials guidance ↗</a>
          </aside>
        )}

        <section className="subject-discovery-tools" aria-label="Find a subject">
          <label className="subject-search-label" htmlFor="subject-search">Search subjects</label>
          <input
            id="subject-search"
            className="subject-search-input"
            type="search"
            value={subjectSearch}
            onChange={event => setSubjectSearch(event.target.value)}
            placeholder="Try Biology, Kiswahili, Computer Studies..."
          />
          <div className="subject-category-filters" aria-label="Filter by subject category">
            <button
              type="button"
              className={subjectCategory === 'All categories' ? 'active' : ''}
              aria-pressed={subjectCategory === 'All categories'}
              onClick={() => setSubjectCategory('All categories')}
            >All categories</button>
            {subjectCategories.map(category => (
              <button
                type="button"
                key={category}
                className={subjectCategory === category ? 'active' : ''}
                aria-pressed={subjectCategory === category}
                onClick={() => setSubjectCategory(category)}
              >{category}</button>
            ))}
          </div>
          <p className="subject-result-count" aria-live="polite">
            Showing {visibleSubjects.length} of {subjects.length} listed subjects
          </p>
        </section>

        {visibleSubjects.length ? (
          <div className="subject-world-grid">
            {visibleSubjects.map(item => {
              const subjectData = curriculumData?.[divisionKey]?.[grade]?.[item.name]
              const strandCount = subjectData?.strands?.length || 0
              const subStrandCount = (subjectData?.strands || []).reduce(
                (total, strand) => total + (strand.subStrands?.length || 0), 0
              )
              return (
                <button
                  className="subject-world-card"
                  key={item.name}
                  style={{ '--subject-color': item.color }}
                  onClick={() => selectSubject(item)}
                >
                  <span className="subject-world-icon">{item.icon}</span>
                  <span className="subject-category-label">{item.category}</span>
                  <h2>{item.name}</h2>
                  <p>{item.description}</p>
                  <span className={strandCount ? 'subject-coverage-status available' : 'subject-coverage-status pending'}>
                    {strandCount
                      ? `${strandCount} curriculum strands · ${subStrandCount} sub-strands`
                      : 'Curriculum outline being prepared'}
                  </span>
                  <strong>Enter subject world →</strong>
                </button>
              )
            })}
          </div>
        ) : (
          <div className="subject-empty-state">
            <h2>No matching subjects</h2>
            <p>Try another search term or choose a different category.</p>
            <button type="button" onClick={() => { setSubjectSearch(''); setSubjectCategory('All categories') }}>
              Clear filters
            </button>
          </div>
        )}
      </PageShell>
    )
  }


  function SubjectScreen() {
    if (!subject) return CurriculumScreen()

    const divisionKey =
      division === 'Junior School' ? 'junior' : 'senior'

    const subjectData =
      curriculumData?.[divisionKey]?.[grade]?.[subject.name]

    const strands = subjectData?.strands || []
    const subStrandCount = strands.reduce(
      (total, strand) => total + (strand.subStrands?.length || 0),
      0,
    )
    const lessonCount = strands.reduce(
      (total, strand) =>
        total +
        (strand.subStrands || []).reduce(
          (strandTotal, subStrand) => strandTotal + (subStrand.lessons || 0),
          0,
        ),
      0,
    )
    const hasLessonAllocations =
      strands.length > 0 &&
      strands.every((strand) =>
        (strand.subStrands || []).every((subStrand) =>
          Number.isFinite(subStrand.lessons),
        ),
      )

    return (
      <PageShell screen={screen} header={Header()}>
        <BackButton destination="subjects" />

        <section
          className="subject-hero-panel"
          style={{ '--subject-color': subject.color }}
        >
          <div className="subject-big-icon">{subject.icon}</div>

          <span className="eyebrow">
            {division.toUpperCase()} · {grade.toUpperCase()}
          </span>

          <h1>{subject.name}</h1>
          <p>{subject.description}</p>

          <div className="subject-feature-row">
            <div>
              📖 <strong>{strands.length}</strong>
              <small>Strands</small>
            </div>
            <div>
              💡 <strong>{subStrandCount}</strong>
              <small>Sub-strands</small>
            </div>
            <div>
              🎯 <strong>{hasLessonAllocations ? lessonCount : '—'}</strong>
              <small>{hasLessonAllocations ? 'Suggested lessons' : 'Lesson data pending'}</small>
            </div>
          </div>
        </section>

        <section className="curriculum-content">
          <div className="section-heading">
            <span className="eyebrow">YOUR LEARNING JOURNEY</span>
            <h2>Explore the <span>curriculum.</span></h2>
            <p>Open any strand to explore its sub-strands.</p>
          </div>

          {strands.length > 0 ? (
            <div className="curriculum-strand-list">
              {strands.map((strand, index) => (
                <details
                  className="curriculum-strand"
                  key={`${strand.name}-${index}`}
                >
                  <summary>
                    <span className="strand-number">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="strand-title">{strand.name}</span>
                    <span className="strand-arrow">＋</span>
                  </summary>

                  <div className="curriculum-substrands">
                    {strand.subStrands?.length > 0 ? (
                      strand.subStrands.map((subStrand, subIndex) => (
                        <div
                          className="curriculum-substrand"
                          key={`${subStrand.name}-${subIndex}`}
                        >
                          <span className="substrand-dot">✦</span>
                          <div>
                            <h4>{subStrand.name}</h4>
                            {subStrand.lessons && (
                              <small>{subStrand.lessons} lessons</small>
                            )}
                          </div>
                        </div>
                      ))
                    ) : (
                      <p>Sub-strands are being added.</p>
                    )}
                  </div>
                </details>
              ))}
            </div>
          ) : (
            <div className="coming-soon-panel">
              <h2>Curriculum content is being prepared.</h2>
              <p>
                The strands and sub-strands for this grade and subject
                have not been added to the curriculum database yet.
              </p>
            </div>
          )}

          {subjectData?.officialSource && (
            <p className="curriculum-source">
              Official curriculum reference:{' '}
              <a
                href={subjectData.officialSource}
                target="_blank"
                rel="noopener noreferrer"
              >
                View source document ↗
              </a>
            </p>
          )}

          <button
            className="primary-button"
            onClick={() => navigate('subjects')}
          >
            Explore other subjects →
          </button>
        </section>
      </PageShell>
    )
  }


  function SoloStudyScreen() {
    const divisionKey = soloDivision === 'Junior School' ? 'junior' : 'senior'
    const gradeOptions = soloDivision === 'Junior School'
      ? ['Grade 7', 'Grade 8', 'Grade 9']
      : ['Grade 10', 'Grade 11', 'Grade 12']
    const catalogueSubjects = curriculumCatalog?.[divisionKey]?.[soloGrade] || []
    const availableSubjects = catalogueSubjects.map(entry => entry.name)
    const selectedSubjectData = curriculumData?.[divisionKey]?.[soloGrade]?.[soloSubject]
    const strands = selectedSubjectData?.strands || []
    const topicItems = strands.flatMap(strand =>
      (strand.subStrands || []).map(subStrand => ({
        topic_key: [divisionKey, soloGrade, soloSubject, strand.name, subStrand.name].join('::'),
        division: soloDivision,
        grade: soloGrade,
        subject: soloSubject,
        strand_name: strand.name,
        sub_strand_name: subStrand.name,
        official_source: selectedSubjectData?.officialSource || '',
        source_edition: selectedSubjectData?.sourceEdition || '',
      })),
    )
    const completedTopics = topicItems.filter(topic => soloTopicProgress[topic.topic_key]).length
    const topicPercent = topicItems.length ? Math.round((completedTopics / topicItems.length) * 100) : 0
    const totalSeconds = soloSessions.reduce((total, session) => total + Number(session.duration_seconds || 0), 0)
    const activeSeconds = sessionStartedAt
      ? Math.max(0, Math.floor((timerNow - new Date(sessionStartedAt).getTime()) / 1000))
      : 0
    const todayKey = localDayKey(new Date())
    const todaySeconds = soloSessions
      .filter(session => localDayKey(session.started_at) === todayKey)
      .reduce((total, session) => total + Number(session.duration_seconds || 0), 0)
    const activityDays = Array.from({ length: 7 }, (_, index) => {
      const date = new Date()
      date.setHours(0, 0, 0, 0)
      date.setDate(date.getDate() - (6 - index))
      const key = localDayKey(date)
      const seconds = soloSessions
        .filter(session => localDayKey(session.started_at) === key)
        .reduce((total, session) => total + Number(session.duration_seconds || 0), 0)
      return { key, label: date.toLocaleDateString('en', { weekday: 'short' }), minutes: Math.round(seconds / 60) }
    })
    const maxActivity = Math.max(30, ...activityDays.map(day => day.minutes))
    const activeDays = new Set(soloSessions.map(session => localDayKey(session.started_at)))
    const subjectTotals = soloSessions.reduce((totals, session) => {
      const key = session.subject || 'Other'
      totals[key] = (totals[key] || 0) + Number(session.duration_seconds || 0)
      return totals
    }, {})
    const subjectBreakdown = Object.entries(subjectTotals)
      .sort((first, second) => second[1] - first[1])
      .slice(0, 4)
    const maxSubjectSeconds = Math.max(1, ...subjectBreakdown.map(([, seconds]) => seconds))
    const streakCursor = new Date()
    streakCursor.setHours(0, 0, 0, 0)
    if (!activeDays.has(localDayKey(streakCursor))) streakCursor.setDate(streakCursor.getDate() - 1)
    let studyStreak = 0
    while (activeDays.has(localDayKey(streakCursor)) && studyStreak < 365) {
      studyStreak += 1
      streakCursor.setDate(streakCursor.getDate() - 1)
    }
    const youtubeId = getYouTubeVideoId(soloPreferences.youtubeUrl)
    const subjectAccent = soloSubjectColors[soloSubject] || '#B58CFF'
    async function savePlanTask(task) {
      if (!authUser?.id) return
      const { error } = await supabase.from('study_plan_tasks').upsert(toStudyPlanTaskRow(task, authUser.id), { onConflict: 'id' })
      if (error) setSoloFeedback('Planner changes are saved on this device. Run the updated Solo Study SQL migration to enable cloud syncing.')
    }

    async function addPlanTask(event) {
      event.preventDefault()
      const title = planDraft.trim()
      if (!title) return
      const now = new Date().toISOString()
      const task = { id: window.crypto?.randomUUID?.() || 'task-' + Date.now(), title, dueDate: planDate, priority: planPriority, subject: soloSubject, done: false, createdAt: now, updatedAt: now }
      setSoloPlanTasks(previous => [task, ...previous])
      setPlanDraft('')
      await savePlanTask(task)
    }

    async function togglePlanTask(id) {
      const task = soloPlanTasks.find(item => item.id === id)
      if (!task) return
      const updated = { ...task, done: !task.done, updatedAt: new Date().toISOString(), completedAt: !task.done ? new Date().toISOString() : null }
      setSoloPlanTasks(previous => previous.map(item => item.id === id ? updated : item))
      await savePlanTask(updated)
    }

    async function deletePlanTask(id) {
      const task = soloPlanTasks.find(item => item.id === id)
      setSoloPlanTasks(previous => previous.filter(item => item.id !== id))
      if (authUser?.id) {
        const { error } = await supabase.from('study_plan_tasks').delete({ id, learner_id: authUser.id })
        if (error && task) {
          setSoloPlanTasks(previous => mergeStudyPlanTasks([...previous, task]))
          setSoloFeedback('Cloud deletion could not be confirmed, so the task has been restored.')
        }
      }
    }

    async function handleTopicToggle(topic) {
      const completed = !soloTopicProgress[topic.topic_key]
      setSoloTopicProgress(previous => ({ ...previous, [topic.topic_key]: completed }))
      setSoloFeedback('')
      if (!authUser?.id) return

      const { error } = await supabase.from('topic_progress').upsert({
        learner_id: authUser.id,
        ...topic,
        completed,
        updated_at: new Date().toISOString(),
      }, { onConflict: 'learner_id,topic_key' })

      if (error) {
        setSoloSyncStatus('local')
        setSoloFeedback('This topic was saved on this device, but cloud syncing needs the Solo Study database setup.')
      } else {
        setSoloSyncStatus('synced')
      }
    }

    async function handleSaveMedia(event) {
      event.preventDefault()
      setSoloFeedback('')
      const youtubeUrl = soloYoutubeDraft.trim()
      const audioUrl = soloAudioDraft.trim()

      if (youtubeUrl && !getYouTubeVideoId(youtubeUrl)) {
        setSoloFeedback('Please enter a valid YouTube video link, or clear the field to remove it.')
        return
      }
      if (!isSecureAudioUrl(audioUrl)) {
        setSoloFeedback('For audio, use a secure HTTPS link to a direct MP3, M4A, AAC, OGG or WAV file.')
        return
      }

      const preferences = { youtubeUrl, audioUrl }
      setSoloPreferences(preferences)
      if (!authUser?.id) {
        setSoloFeedback('Your media preferences are saved on this device. Sign in to sync them with your account.')
        return
      }

      const { error } = await supabase.from('study_preferences').upsert({
        learner_id: authUser.id,
        youtube_url: youtubeUrl || null,
        audio_url: audioUrl || null,
        updated_at: new Date().toISOString(),
      }, { onConflict: 'learner_id' })

      if (error) {
        setSoloSyncStatus('local')
        setSoloFeedback('Your media preferences are saved on this device, but cloud syncing needs the Solo Study database setup.')
      } else {
        setSoloSyncStatus('synced')
        setSoloFeedback('Your study atmosphere has been saved to your account.')
      }
    }

    function startStudySession() {
      const startedAt = new Date().toISOString()
      setSessionStartedAt(startedAt)
      setTimerNow(Date.now())
      try {
        localStorage.setItem(`${ACTIVE_SESSION_PREFIX}${authUser?.id || 'guest'}`, startedAt)
      } catch {
        setSoloFeedback('The timer is running, but this browser could not remember the active session after a refresh.')
      }
    }

    async function finishStudySession() {
      if (!sessionStartedAt) return
      const endedAt = new Date()
      const startedAt = new Date(sessionStartedAt)
      const durationSeconds = Math.max(1, Math.floor((endedAt.getTime() - startedAt.getTime()) / 1000))
      const session = {
        id: `local-${endedAt.getTime()}`,
        division: soloDivision,
        grade: soloGrade,
        subject: soloSubject,
        duration_seconds: durationSeconds,
        started_at: startedAt.toISOString(),
        ended_at: endedAt.toISOString(),
      }

      setSoloSessions(previous => [session, ...previous])
      setSessionStartedAt(null)
      try {
        localStorage.removeItem(`${ACTIVE_SESSION_PREFIX}${authUser?.id || 'guest'}`)
      } catch {
        // The session is still retained in React state and the local study record.
      }

      if (!authUser?.id) {
        setSoloFeedback('Study session saved on this device. Sign in to sync your statistics across devices.')
        return
      }

      const { error } = await supabase.from('study_sessions').insert({
        learner_id: authUser.id,
        division: soloDivision,
        grade: soloGrade,
        subject: soloSubject,
        duration_seconds: durationSeconds,
        started_at: startedAt.toISOString(),
        ended_at: endedAt.toISOString(),
      })

      if (error) {
        setSoloSyncStatus('local')
        setSoloFeedback('Study session saved on this device. Cloud syncing needs the Solo Study database setup.')
      } else {
        setSoloSyncStatus('synced')
        setSoloFeedback('Study session saved to your account.')
      }
    }

    if (screen === 'mastery') return (
      <Suspense fallback={<div className="feature-loading" role="status">Loading your mastery dashboard…</div>}>
        <MasteryDashboard
          division={soloDivision}
          grade={soloGrade}
          subject={soloSubject}
          topicItems={topicItems}
          topicProgress={soloTopicProgress}
          sessions={soloSessions}
          planTasks={soloPlanTasks}
          authUser={authUser}
          onBack={() => navigate('solo')}
          onOpenRevision={() => navigate('revision')}
          onOpenPractice={() => navigate('practice')}
        />
      </Suspense>
    )

    if (screen === 'learn') return (
      <Suspense fallback={<div className="feature-loading" role="status">Opening Learn Space…</div>}>
        <LearnSpace
          division={soloDivision}
          grade={soloGrade}
          subject={soloSubject}
          topicItems={topicItems}
          topicProgress={soloTopicProgress}
          authUser={authUser}
          onBack={() => navigate('solo')}
          onMarkComplete={handleTopicToggle}
        />
      </Suspense>
    )

    return (
      <PageShell screen={screen} header={Header()}>
        <div className="solo-study-page" style={{ '--solo-accent': subjectAccent }}>
          <div className="solo-study-heading">
            <div>
              <span className="eyebrow">YOUR PERSONAL STUDY UNIVERSE</span>
              <h1>Make space for <span>deep focus.</span></h1>
              <p>A calm place to study, track your learning and build momentum — one session at a time.</p>
            </div>
            <div className={`solo-sync-pill solo-sync-${soloSyncStatus}`}>
              <span></span>
              {soloSyncStatus === 'synced' ? 'Synced to your account' : soloSyncStatus === 'syncing' ? 'Syncing your study data' : 'Saved on this device'}
            </div>
          </div>

          <section className="daily-quote-card daily-quote-study">
            <span className="daily-quote-kicker">✦ TODAY'S STUDY THOUGHT</span>
            <blockquote>“{getDailyQuote()}”</blockquote>
            <div><span>STEMORA ORIGINAL</span><small>{authUser?.id ? 'A fresh thought for your learning journey each day.' : 'A fresh thought for every learner, every day.'}</small></div>
          </section>

          <div className="solo-selection-panel">
            <div className="solo-selection-copy">
              <span className="solo-section-kicker">TODAY'S LEARNING SPACE</span>
              <strong>Choose what you're focusing on.</strong>
              <small>Your selected subject is used for the timer and topic checklist.</small>
            </div>
            <label>
              Division
              <select value={soloDivision} disabled={Boolean(sessionStartedAt)} onChange={event => {
                const nextDivision = event.target.value
                setSoloDivision(nextDivision)
                setSoloGrade(nextDivision === 'Junior School' ? 'Grade 7' : 'Grade 10')
                setSoloSubject(nextDivision === 'Junior School' ? 'Mathematics' : 'Biology')
              }}>
                <option>Junior School</option>
                <option>Senior School</option>
              </select>
            </label>
            <label>
              Grade
              <select value={soloGrade} disabled={Boolean(sessionStartedAt)} onChange={event => {
                setSoloGrade(event.target.value)
                setSoloSubject(event.target.value === 'Grade 10' ? 'Biology' : 'Mathematics')
              }}>
                {gradeOptions.map(option => <option key={option}>{option}</option>)}
              </select>
            </label>
            <label>
              Subject
              <select value={soloSubject} disabled={Boolean(sessionStartedAt)} onChange={event => setSoloSubject(event.target.value)}>
                {availableSubjects.map(name => <option key={name}>{name}</option>)}
              </select>
            </label>
          </div>

          {soloLoading && <div className="solo-loading">Opening your study universe and checking saved progress…</div>}

          {!authUser?.id && (
            <div className="solo-account-note">
              <span>✦</span>
              <p><strong>Guest study mode.</strong> Your progress is saved in this browser. <button onClick={() => navigate('signup')}>Create an account</button> to sync it across devices.</p>
            </div>
          )}

          {soloFeedback && <div className="solo-feedback" role="status">{soloFeedback}</div>}

          <div className="solo-stat-grid">
            <article className="solo-stat-card solo-stat-violet">
              <span className="solo-stat-icon">◷</span>
              <small>TOTAL STUDY TIME</small>
              <strong>{formatStudyTime(totalSeconds)}</strong>
              <span>Across saved sessions</span>
            </article>
            <article className="solo-stat-card solo-stat-cyan">
              <span className="solo-stat-icon">✦</span>
              <small>SESSIONS COMPLETED</small>
              <strong>{soloSessions.length}</strong>
              <span>Recorded study blocks</span>
            </article>
            <article className="solo-stat-card solo-stat-pink">
              <span className="solo-stat-icon">▤</span>
              <small>TOPICS COMPLETED</small>
              <strong>{completedTopics}<em> / {topicItems.length}</em></strong>
              <span>{topicPercent}% of this subject's listed topics</span>
            </article>
            <article className="solo-stat-card solo-stat-gold">
              <span className="solo-stat-icon">✧</span>
              <small>STUDY STREAK</small>
              <strong>{studyStreak} <em>{studyStreak === 1 ? 'day' : 'days'}</em></strong>
              <span>Consecutive active days</span>
            </article>
          </div>

          <section className="solo-panel solo-planner-panel">
            <div className="solo-panel-heading"><div><span className="solo-section-kicker">{authUser?.id ? 'STUDY PLANNER · ACCOUNT SYNC' : 'STUDY PLANNER · DEVICE SAVED'}</span><h2>Turn intentions into a plan.</h2><p className="solo-muted-copy">{authUser?.id ? 'Your tasks sync to your learner account when the updated Solo Study database migration is installed.' : 'Tasks are saved in this browser. Sign in and install the planner migration to sync across devices.'}</p></div><strong className="solo-planner-count">{soloPlanTasks.filter(task => task.done).length}/{soloPlanTasks.length} done</strong></div>
            <form className="solo-planner-form" onSubmit={addPlanTask}>
              <label>What will you work on?<input value={planDraft} onChange={event => setPlanDraft(event.target.value)} placeholder="e.g. Practise quadratic equations" maxLength={120} required /></label>
              <label>Study date<input type="date" value={planDate} onChange={event => setPlanDate(event.target.value)} required /></label>
              <label>Priority<select value={planPriority} onChange={event => setPlanPriority(event.target.value)}><option>Normal</option><option>High</option><option>Low</option></select></label>
              <button className="primary-button" type="submit">Add to plan +</button>
            </form>
            {soloPlanTasks.length ? <div className="solo-planner-list">{soloPlanTasks.slice(0, 12).map(task => <article className={task.done ? 'is-done' : ''} key={task.id}><label><input type="checkbox" checked={Boolean(task.done)} onChange={() => togglePlanTask(task.id)} /><span><strong>{task.title}</strong><small>{task.subject || soloSubject} · {task.dueDate} · {task.priority} priority</small></span></label><button type="button" onClick={() => deletePlanTask(task.id)} aria-label={'Delete task ' + task.title}>×</button></article>)}</div> : <p className="solo-muted-copy">Your plan is empty. Add one clear, achievable task to get started.</p>}
          </section>

          <div className="solo-main-grid">
            <section className="solo-panel solo-timer-panel">
              <div className="solo-panel-heading">
                <div>
                  <span className="solo-section-kicker">FOCUS TIMER</span>
                  <h2>One thing at a time.</h2>
                </div>
                <span className="solo-live-indicator">{sessionStartedAt ? 'SESSION LIVE' : 'READY WHEN YOU ARE'}</span>
              </div>
              <div className={`solo-timer-face ${sessionStartedAt ? 'is-running' : ''}`}>
                <div className="solo-timer-ring"><span>FOCUS TIME</span><strong>{formatStopwatch(activeSeconds)}</strong><small>{sessionStartedAt ? 'Stay with your task' : 'Your next session starts here'}</small></div>
              </div>
              <div className="solo-timer-actions">
                {!sessionStartedAt ? (
                  <button className="primary-button solo-start-button" onClick={startStudySession} disabled={soloLoading}>Start studying <span>▶</span></button>
                ) : (
                  <button className="primary-button solo-stop-button" onClick={finishStudySession}>Finish session <span>■</span></button>
                )}
                <small>{sessionStartedAt ? `Recording ${soloSubject} · ${soloGrade}` : 'Your time is recorded when you finish the session.'}</small>
              </div>
              <div className="solo-today-line"><span>Today's recorded time</span><strong>{formatStudyTime(todaySeconds)}</strong></div>
            </section>

            <section className="solo-panel solo-activity-panel">
              <div className="solo-panel-heading">
                <div>
                  <span className="solo-section-kicker">YOUR CONSISTENCY</span>
                  <h2>Weekly activity.</h2>
                </div>
                <span className="solo-activity-total">{formatStudyTime(activityDays.reduce((total, day) => total + day.minutes * 60, 0))}</span>
              </div>
              <p className="solo-muted-copy">Minutes recorded over the last seven days.</p>
              <div className="solo-week-chart">
                {activityDays.map(day => (
                  <div className="solo-week-day" key={day.key}>
                    <div className="solo-week-bar-track">
                      <span style={{ height: `${Math.max(day.minutes ? 7 : 3, (day.minutes / maxActivity) * 100)}%` }}></span>
                    </div>
                    <strong>{day.minutes || '—'}</strong>
                    <small>{day.label}</small>
                  </div>
                ))}
              </div>
              <div className="solo-activity-foot"><span>Today</span><strong>{formatStudyTime(todaySeconds)}</strong></div>
              <div className="solo-subject-breakdown">
                <div className="solo-breakdown-title">Focus by subject</div>
                {subjectBreakdown.length ? subjectBreakdown.map(([name, seconds]) => (
                  <div className="solo-breakdown-row" key={name}>
                    <div><span>{name}</span><strong>{formatStudyTime(seconds)}</strong></div>
                    <div className="solo-breakdown-track"><span style={{ width: `${(seconds / maxSubjectSeconds) * 100}%`, background: soloSubjectColors[name] || '#A78BFA' }}></span></div>
                  </div>
                )) : <p className="solo-muted-copy">Your subject totals will appear after you complete a study session.</p>}
              </div>
              {soloSessions.length > 0 && (
                <div className="solo-recent-sessions">
                  <div className="solo-breakdown-title">Recent sessions</div>
                  {soloSessions.slice(0, 3).map((session, index) => (
                    <div className="solo-recent-row" key={session.id || `${session.started_at}-${index}`}>
                      <span>{session.subject}</span>
                      <small>{new Date(session.started_at).toLocaleDateString('en', { day: 'numeric', month: 'short' })}</small>
                      <strong>{formatStudyTime(Number(session.duration_seconds || 0))}</strong>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>

          <section className="solo-panel solo-topic-panel">
            <div className="solo-panel-heading solo-topic-heading">
              <div>
                <span className="solo-section-kicker">CURRICULUM CHECKPOINTS</span>
                <h2>Your learning progress.</h2>
                <p className="solo-muted-copy">Tick a sub-strand when you have completed it. Your progress is saved automatically.</p>
              </div>
              <div className="solo-topic-progress">
                <strong>{topicPercent}%</strong>
                <div><span style={{ width: `${topicPercent}%` }}></span></div>
                <small>{completedTopics} of {topicItems.length} completed</small>
              </div>
            </div>

            {topicItems.length ? (
              <div className="solo-topic-groups">
                {strands.map((strand, index) => (
                  <div className="solo-topic-group" key={strand.name}>
                    <div className="solo-topic-group-title"><span>{String(index + 1).padStart(2, '0')}</span><strong>{strand.name}</strong></div>
                    {(strand.subStrands || []).map(subStrand => {
                      const topic = topicItems.find(item => item.strand_name === strand.name && item.sub_strand_name === subStrand.name)
                      if (!topic) return null
                      const completed = Boolean(soloTopicProgress[topic.topic_key])
                      return (
                        <label className={`solo-topic-row ${completed ? 'is-complete' : ''}`} key={topic.topic_key}>
                          <input type="checkbox" checked={completed} onChange={() => handleTopicToggle(topic)} />
                          <span className="solo-topic-check">{completed ? '✓' : ''}</span>
                          <span className="solo-topic-name">{subStrand.name}</span>
                          {subStrand.lessons ? <small>{subStrand.lessons} lessons</small> : null}
                        </label>
                      )
                    })}
                  </div>
                ))}
              </div>
            ) : (
              <div className="solo-pending-topics">
                <span>✧</span>
                <div><strong>Curriculum detail is being added.</strong><p>We have not entered verified strand and sub-strand information for {soloGrade} · {soloSubject} yet. You can still record study sessions while this curriculum is being completed.</p></div>
              </div>
            )}
          </section>

          <section className="solo-panel solo-media-panel">
            <div className="solo-media-heading">
              <div>
                <span className="solo-section-kicker">SET THE ATMOSPHERE</span>
                <h2>Your background study media.</h2>
                <p className="solo-muted-copy">Add a YouTube study video and/or a direct audio file link. Playback starts only when you choose it.</p>
              </div>
              <span className="solo-media-symbol">♫</span>
            </div>
            <form className="solo-media-form" onSubmit={handleSaveMedia}>
              <label>
                YouTube video link
                <input type="url" value={soloYoutubeDraft} onChange={event => setSoloYoutubeDraft(event.target.value)} placeholder="https://www.youtube.com/watch?v=…" />
                <small>Study with a focus ambience, lecture or background video.</small>
              </label>
              <label>
                Direct audio file link
                <input type="url" value={soloAudioDraft} onChange={event => setSoloAudioDraft(event.target.value)} placeholder="https://example.com/focus.mp3" />
                <small>Use a direct HTTPS MP3, M4A, AAC, OGG or WAV link.</small>
              </label>
              <button className="primary-button solo-save-media" type="submit">Save media settings</button>
            </form>
            {(youtubeId || soloPreferences.audioUrl) && (
              <div className="solo-media-players">
                {youtubeId && (
                  <div className="solo-youtube-player">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0&modestbranding=1`}
                      title="Your Solo Study background video"
                      loading="lazy"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    ></iframe>
                  </div>
                )}
                {soloPreferences.audioUrl && (
                  <div className="solo-audio-player">
                    <span>♫</span><div><strong>Your study audio</strong><small>Use the player controls to start, pause or adjust the volume.</small></div>
                    <audio controls loop preload="none" src={soloPreferences.audioUrl}>Your browser does not support audio playback.</audio>
                  </div>
                )}
              </div>
            )}
          </section>

          <div className="solo-bottom-actions">
            <button className="secondary-button" onClick={() => navigate('learn')}>Enter Learn Space ✦</button>
            <button className="secondary-button" onClick={() => navigate('mastery')}>Open Mastery Dashboard ◈</button>
            <button className="secondary-button" onClick={() => navigate('revision')}>Open Revision Studio ✦</button>
            <button className="secondary-button" onClick={() => navigate('practice')}>Open Practice Lab ◈</button>
            <button className="secondary-button" onClick={() => navigate('curriculum')}>Open curriculum navigator →</button>
            <button className="secondary-button" onClick={() => navigate('discover')}>Back to discovery</button>
          </div>
        </div>
      </PageShell>
    )
  }

  function CreateScreen() {
    const ideas = [
      {
        icon: '🎨',
        title: 'Visualise an idea',
        text: 'Turn a concept into a colourful visual.'
      },
      {
        icon: '🧪',
        title: 'Design an experiment',
        text: 'Explore a question through scientific thinking.'
      },
      {
        icon: '💡',
        title: 'Invent something',
        text: 'Imagine a solution to a real-world problem.'
      },
      {
        icon: '✍️',
        title: 'Write a discovery',
        text: 'Explain an idea in your own words.'
      }
    ]

    return (
      <PageShell screen={screen} header={Header()}>
        <div className="page-intro">
          <span className="eyebrow">CREATOR STUDIO</span>
          <h1>Imagine it. <span>Make it.</span></h1>
          <p>
            Creativity belongs in learning. Choose an idea to start exploring.
          </p>
        </div>

        <div className="create-grid">
          {ideas.map(item => (
            <button
              className={`create-card ${
                selectedIdea === item.title ? 'selected-create-card' : ''
              }`}
              key={item.title}
              onClick={() => {
                setSelectedIdea(item.title)
                showNotice(
                  `You selected "${item.title}". The full Creator Studio workspace is planned for a future phase.`
                )
              }}
            >
              <span>{item.icon}</span>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
              <strong>
                {selectedIdea === item.title
                  ? 'Selected ✓'
                  : 'Choose this idea →'}
              </strong>
            </button>
          ))}
        </div>

        {notice && <div className="notice-panel">{notice}</div>}

        <BackButton destination="welcome">
          ← Back to homepage
        </BackButton>
      </PageShell>
    )
  }

  async function refreshCommunityPosts() {
    const { data, error } = await supabase.from('community_posts').select('*').eq('status', 'visible').order('created_at', { ascending: false }).limit(80)
    if (error) setCommunityError(error.message)
    else setCommunityPosts(data || [])
  }

  async function joinCommunityGroup(groupId) {
    if (!authUser?.id) return navigate('signin')
    setCommunityFeedback('')
    const { error } = await supabase.from('community_memberships').insert({ group_id: groupId, learner_id: authUser.id })
    if (error && error.code !== '23505') setCommunityError(error.message)
    else {
      setCommunityMemberships(current => current.includes(groupId) ? current : [...current, groupId])
      setCommunityFeedback('You joined the group. Welcome to the conversation!')
    }
  }

  async function leaveCommunityGroup(groupId) {
    const { error } = await supabase.from('community_memberships').delete().eq('group_id', groupId).eq('learner_id', authUser.id)
    if (error) setCommunityError(error.message)
    else {
      setCommunityMemberships(current => current.filter(id => id !== groupId))
      setCommunityFeedback('You left the group.')
    }
  }

  async function publishCommunityPost(event) {
    event.preventDefault()
    const content = communityDraft.trim()
    if (!content || !authUser?.id) return
    if (!communityMemberships.includes(selectedCommunityGroup)) {
      setCommunityError('Join this subject group before posting.')
      return
    }
    const { error } = await supabase.from('community_posts').insert({
      group_id: selectedCommunityGroup,
      author_id: authUser.id,
      content,
    })
    if (error) setCommunityError(error.message)
    else {
      setCommunityDraft('')
      setCommunityError('')
      setCommunityFeedback('Your post has been shared with this group.')
      await refreshCommunityPosts()
    }
  }

  async function submitCommunityReport(postId) {
    if (!authUser?.id) return
    const { error } = await supabase.from('community_reports').insert({
      reporter_id: authUser.id,
      post_id: postId,
      reason: reportReason,
    })
    if (error && error.code !== '23505') setCommunityError(error.message)
    else {
      setReportingPost('')
      setCommunityFeedback('Report submitted. Thank you for helping keep the community safe.')
    }
  }

  async function hideReportedCommunityPost(postId) {
    const { error } = await supabase.from('community_posts').update({ status: 'hidden' }).eq('id', postId)
    if (error) {
      setCommunityError(error.message)
      return
    }
    setCommunityReports(current => current.map(report => report.post_id === postId && report.post ? { ...report, post: { ...report.post, status: 'hidden' } } : report))
    await refreshCommunityPosts()
    setCommunityFeedback('The reported post has been hidden from learner discussions.')
  }

  function CommunityScreen() {
    const selectedGroup = communityGroups.find(group => group.id === selectedCommunityGroup)
    const groupPosts = communityPosts.filter(post => post.group_id === selectedCommunityGroup)
    return (
      <PageShell screen={screen} header={Header()}>
        <div className="page-intro">
          <span className="eyebrow">THE STEMORA COMMUNITY</span>
          <h1>Curiosity brings us <span>together.</span></h1>
          <p>Find a subject circle, exchange thoughtful questions and learn alongside other curious minds.</p>
        </div>

        {!authUser ? (
          <section className="community-welcome-panel">
            <div className="community-welcome-art">🌍✨</div>
            <div>
              <span className="eyebrow">A SAFER SPACE TO LEARN TOGETHER</span>
              <h2>Your ideas belong here.</h2>
              <p>Sign in to explore subject groups and participate. Your account name is shown on posts; private contact details are not displayed.</p>
              <button className="primary-button" onClick={() => navigate('signin')}>Sign in to explore groups</button>
            </div>
          </section>
        ) : (
          <>
            <section className="community-welcome-panel">
              <div className="community-welcome-art">🌍✨</div>
              <div>
                <span className="eyebrow">A PLACE FOR EVERY CURIOUS MIND</span>
                <h2>Learn together. Be respectful.</h2>
                <p>Join subject groups, ask academic questions and share ideas. No public direct messages or open stranger-to-stranger calls.</p>
              </div>
            </section>

            {communityError && <div className="community-alert" role="alert">{communityError}</div>}
            {communityFeedback && <div className="community-feedback" role="status">{communityFeedback}</div>}
            {communityLoading && <p className="community-loading">Loading your learning circles…</p>}

            {!communityLoading && !communityError && (
              <>
                <section className="community-groups-section">
                  <div className="section-heading">
                    <span className="eyebrow">FIND YOUR CIRCLE</span>
                    <h2>Subject <span>groups.</span></h2>
                    <p>Join a group to read and share posts in that learning space.</p>
                  </div>
                  <div className="community-live-grid">
                    {communityGroups.map(group => {
                      const joined = communityMemberships.includes(group.id)
                      return (
                        <article className={`community-live-card ${selectedCommunityGroup === group.id ? 'is-selected' : ''}`} key={group.id} style={{ '--topic-color': group.accent }}>
                          <span className="community-live-subject">{group.subject}</span>
                          <h3>{group.name}</h3>
                          <p>{group.description}</p>
                          <div className="community-live-actions">
                            <button className="secondary-button" onClick={() => setSelectedCommunityGroup(group.id)}>Open group</button>
                            {joined
                              ? <button className="quiet-button" onClick={() => leaveCommunityGroup(group.id)}>Leave</button>
                              : <button className="primary-button" onClick={() => joinCommunityGroup(group.id)}>Join group</button>}
                          </div>
                        </article>
                      )
                    })}
                  </div>
                </section>

                {isCommunityModerator && (
                  <section className="community-moderator-panel">
                    <div className="section-heading">
                      <span className="eyebrow">MODERATOR TOOLS</span>
                      <h2>Community <span>review queue.</span></h2>
                      <p>Only designated moderators can view reports. Review reported content and hide posts that breach community rules.</p>
                    </div>
                    {communityReports.length ? communityReports.map(report => (
                      <article className="community-report-card" key={report.id}>
                        <div className="community-post-meta">
                          <strong>{report.reason}</strong>
                          <span>{new Date(report.created_at).toLocaleString()}</span>
                        </div>
                        {report.post ? (
                          <>
                            <p><strong>{report.post.author_display_name || 'Learner'}:</strong> {report.post.content}</p>
                            {report.post.status === 'hidden'
                              ? <span className="community-hidden-label">Post hidden</span>
                              : <button className="quiet-button" onClick={() => hideReportedCommunityPost(report.post_id)}>Hide post</button>}
                          </>
                        ) : <p className="community-hidden-label">The reported post is no longer available.</p>}
                      </article>
                    )) : <div className="community-empty-state">No reports are waiting for review.</div>}
                  </section>
                )}

                {selectedGroup && (
                  <section className="community-discussion-section">
                    <div className="community-discussion-heading">
                      <div>
                        <span className="eyebrow">GROUP DISCUSSION</span>
                        <h2>{selectedGroup.name}</h2>
                      </div>
                      <span className="community-member-state">{communityMemberships.includes(selectedGroup.id) ? 'Member' : 'Previewing group'}</span>
                    </div>

                    {communityMemberships.includes(selectedGroup.id) ? (
                      <form className="community-compose" onSubmit={publishCommunityPost}>
                        <label htmlFor="community-post">Share an academic question or discovery</label>
                        <textarea id="community-post" value={communityDraft} onChange={event => setCommunityDraft(event.target.value)} maxLength={1200} rows={4} placeholder="What are you curious about? Keep posts kind and avoid sharing private information." />
                        <div className="community-compose-footer">
                          <span>{communityDraft.length}/1200 characters</span>
                          <button className="primary-button" type="submit" disabled={!communityDraft.trim()}>Publish post</button>
                        </div>
                      </form>
                    ) : (
                      <div className="community-join-prompt">Join this group to contribute to its discussion.</div>
                    )}

                    <div className="community-post-list">
                      {groupPosts.length ? groupPosts.map(post => (
                        <article className="community-post-card" key={post.id}>
                          <div className="community-post-meta">
                            <strong>{post.author_display_name || 'Learner'}</strong>
                            <span>{new Date(post.created_at).toLocaleString()}</span>
                          </div>
                          <p>{post.content}</p>
                          {post.author_id !== authUser.id && (
                            reportingPost === post.id ? (
                              <div className="community-report-form">
                                <select value={reportReason} onChange={event => setReportReason(event.target.value)}>
                                  <option>Unkind or bullying</option>
                                  <option>Spam</option>
                                  <option>Unsafe personal information</option>
                                  <option>Other concern</option>
                                </select>
                                <button className="quiet-button" onClick={() => submitCommunityReport(post.id)}>Submit report</button>
                                <button className="quiet-button" onClick={() => setReportingPost('')}>Cancel</button>
                              </div>
                            ) : <button className="community-report-link" onClick={() => setReportingPost(post.id)}>Report post</button>
                          )}
                        </article>
                      )) : <div className="community-empty-state">No posts here yet. A thoughtful first question can get the conversation started.</div>}
                    </div>
                  </section>
                )}
              </>
            )}
          </>
        )}

        <div className="community-note">
          <span>🛡️</span>
          <div>
            <strong>Community safety comes first.</strong>
            <p>Posts can be reported. Keep personal contact details, exact locations and private information out of public posts. Direct messaging and open calls are not part of this first release.</p>
          </div>
        </div>
        <BackButton destination="welcome">← Back to homepage</BackButton>
      </PageShell>
    )
  }

  function GatewayScreen() {
    return (
      <PageShell screen={screen} header={Header()}>
        <div className="gateway-panel">
          <div className="gateway-mascot"><CharacterFigure variant="nova" /></div>
          <span className="eyebrow">YOUR NEXT ADVENTURE</span>
          <h1>Welcome to <span>STEMORA.</span></h1>
          <p>
            Explore the learning universe as a visitor,
            or view the account options.
          </p>

          <button
            className="primary-button full-button"
            onClick={() => navigate('curriculum')}
          >
            Explore as a visitor →
          </button>

          <button
            className="secondary-button full-button"
            onClick={() => navigate('signup')}
          >
            Create an account
          </button>

          <button
            className="secondary-button full-button"
            onClick={() => navigate('signin')}
          >
            Sign in
          </button>

          <BackButton destination="welcome">
            ← Back to homepage
          </BackButton>
        </div>
      </PageShell>
    )
  }

  function AccountScreen() {
    const signup = screen === 'signup'

    return (
      <PageShell screen={screen} header={Header()}>
        <div className="gateway-panel account-panel">
          <div className="gateway-mascot"><CharacterFigure variant="ivy" /></div>
          <span className="eyebrow">STEMORA LEARNER ACCOUNTS</span>
          <h1>{signup ? 'Your journey begins.' : 'Welcome back.'}</h1>
          <p>{signup ? 'Create your learner account and begin building your learning journey.' : 'Sign in to continue your learning journey.'}</p>

          {authLoading ? (
            <div className="notice-panel"><p>Checking your account session…</p></div>
          ) : authUser ? (
            <div className="notice-panel">
              <strong>You’re signed in, {authUser.user_metadata?.display_name || 'learner'}.</strong>
              <p>Your STEMORA account is active on this device.</p>
              <button className="primary-button full-button" onClick={() => navigate('curriculum')}>Explore the curriculum →</button>
              <button className="secondary-button full-button" onClick={handleSignOut}>Sign out</button>
            </div>
          ) : (
            <form className="account-form" onSubmit={signup ? handleSignUp : handleSignIn}>
              {signup && (
                <>
                  <label>
                    Display name
                    <input type="text" value={displayName}
                      onChange={event => setDisplayName(event.target.value)}
                      placeholder="What should STEMORA call you?"
                      autoComplete="nickname" minLength="2" maxLength="60" required />
                  </label>
                  <label>
                    School division
                    <select value={profileDivision} onChange={event => {
                      const nextDivision = event.target.value
                      setProfileDivision(nextDivision)
                      setProfileGrade(nextDivision === 'Junior School' ? 'Grade 7' : 'Grade 10')
                    }}>
                      <option>Junior School</option>
                      <option>Senior School</option>
                    </select>
                  </label>
                  <label>
                    Current grade
                    <select value={profileGrade} onChange={event => setProfileGrade(event.target.value)}>
                      {(profileDivision === 'Junior School' ? ['Grade 7', 'Grade 8', 'Grade 9'] : ['Grade 10', 'Grade 11', 'Grade 12']).map(value => <option key={value}>{value}</option>)}
                    </select>
                  </label>
                  <label>
                    Subjects you are studying <span className="account-optional">(optional; separate with commas)</span>
                    <input type="text" value={profileSubjects} onChange={event => setProfileSubjects(event.target.value)} placeholder="e.g. Biology, Chemistry, Physics" maxLength="240" />
                  </label>
                  <label>
                    Subject you are studying right now <span className="account-optional">(optional)</span>
                    <input type="text" value={profileCurrentSubject} onChange={event => setProfileCurrentSubject(event.target.value)} placeholder="e.g. Biology" maxLength="80" />
                  </label>
                  <label>
                    Favourite subject <span className="account-optional">(optional)</span>
                    <input type="text" value={profileFavouriteSubject} onChange={event => setProfileFavouriteSubject(event.target.value)} placeholder="A subject you enjoy" maxLength="80" />
                  </label>
                  <label>
                    Future career interest <span className="account-optional">(optional)</span>
                    <input type="text" value={profileFutureCareer} onChange={event => setProfileFutureCareer(event.target.value)} placeholder="What would you like to explore?" maxLength="100" />
                  </label>
                  <label>
                    School name <span className="account-optional">(optional; private by default)</span>
                    <input type="text" value={profileSchool} onChange={event => setProfileSchool(event.target.value)} placeholder="You can leave this blank" maxLength="120" />
                  </label>
                  <label>
                    Choose your STEMORA avatar
                    <select value={profileAvatar} onChange={event => setProfileAvatar(event.target.value)}>
                      <option value="nova">Nova · Academy Guide</option>
                      <option value="asha">Sumeiya · Biology Explorer</option>
                      <option value="kito">Kito · Physics Adventurer</option>
                      <option value="zuri">Zuri · Chemistry Inventor</option>
                      <option value="ivy">Orioki · Academy Custodian</option>
                    </select>
                  </label>
                  <p className="account-privacy-note">Your school name is private by default. Your profile details are only shown inside your signed-in account in this release.</p>
                </>
              )}
              <label>
                Email address
                <input type="email" value={authEmail}
                  onChange={event => setAuthEmail(event.target.value)}
                  placeholder="you@example.com" autoComplete="email" required />
              </label>
              <label>
                Password
                <span className="password-input-wrap">
                  <input type={passwordVisible ? 'text' : 'password'} value={authPassword}
                    onChange={event => setAuthPassword(event.target.value)}
                    placeholder={signup ? 'At least 8 characters' : 'Enter your password'}
                    autoComplete={signup ? 'new-password' : 'current-password'}
                    minLength={signup ? 8 : undefined} required />
                  <button
                    className="password-visibility-toggle"
                    type="button"
                    onClick={() => setPasswordVisible(visible => !visible)}
                    aria-label={passwordVisible ? 'Hide password' : 'Show password'}
                    aria-pressed={passwordVisible}
                  >
                    <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
                      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
                      <circle cx="12" cy="12" r="3" />
                      {passwordVisible && <path d="M4 20 20 4" />}
                    </svg>
                  </button>
                </span>
              </label>
              {authError && <p className="account-feedback account-error" role="alert">{authError}</p>}
              {authMessage && <p className="account-feedback account-success" role="status">{authMessage}</p>}
              <button className="primary-button full-button" type="submit" disabled={authBusy}>
                {authBusy ? 'Please wait…' : signup ? 'Create learner account ✦' : 'Sign in →'}
              </button>
            </form>
          )}

          {!authUser && !authLoading && (
            <>
              <p className="account-switch">
                {signup ? 'Already have an account?' : 'New to STEMORA?'}{' '}
                <button type="button" onClick={() => {
                  setAuthError('')
                  setAuthMessage('')
                  setAuthPassword('')
                  navigate(signup ? 'signin' : 'signup')
                }}>{signup ? 'Sign in' : 'Create an account'}</button>
              </p>
            </>
          )}
          <BackButton destination="gateway">← Back to options</BackButton>
        </div>
      </PageShell>
    )
  }

  function LearnerProfileScreen() {
    const metadata = authUser?.user_metadata || {}
    const profile = profileDraft
    const avatar = profile.avatar || 'nova'
    if (!authUser) return (
      <PageShell screen={screen} header={Header()}>
        <div className="profile-empty">
          <h1>Your learner profile</h1>
          <p>Sign in to view and manage your STEMORA learner profile.</p>
          <button className="primary-button" onClick={() => navigate('signin')}>Sign in</button>
        </div>
      </PageShell>
    )
    return (
      <PageShell screen={screen} header={Header()}>
        <section className="learner-profile-page">
          <div className="profile-heading">
            <span className="eyebrow">YOUR STEMORA IDENTITY</span>
            <h1>Your learner <span>profile.</span></h1>
            <p>A space to celebrate what you are learning and what you hope to explore next.</p>
          </div>
          <div className="learner-profile-card">
            <div className="profile-avatar-panel">
              <div className="profile-avatar-art"><CharacterFigure variant={avatar} /></div>
              <span className="profile-avatar-caption">{avatar === 'asha' ? 'Sumeiya' : avatar === 'ivy' ? 'Orioki' : avatar === 'zuri' ? 'Zuri' : avatar === 'kito' ? 'Kito' : 'Nova'}</span>
            </div>
            <div className="profile-details-panel">
              {profileEditing ? (
                <form className="profile-edit-form" onSubmit={saveLearnerProfile}>
                  <label>Display name<input value={profile.display_name} maxLength={60} required onChange={event => setProfileDraft(current => ({ ...current, display_name: event.target.value }))} /></label>
                  <label>School division<select value={profile.division} onChange={event => setProfileDraft(current => ({ ...current, division: event.target.value, grade: event.target.value === 'Junior School' ? 'Grade 7' : 'Grade 10' }))}><option>Junior School</option><option>Senior School</option></select></label>
                  <label>Current grade<select value={profile.grade} onChange={event => setProfileDraft(current => ({ ...current, grade: event.target.value }))}>{(profile.division === 'Junior School' ? ['Grade 7','Grade 8','Grade 9'] : ['Grade 10','Grade 11','Grade 12']).map(grade => <option key={grade}>{grade}</option>)}</select></label>
                  <label>Subjects you study <span className="account-optional">(separate with commas)</span><input value={(profile.subjects || []).join(', ')} maxLength={240} onChange={event => setProfileDraft(current => ({ ...current, subjects: event.target.value.split(',').map(value => value.trim()).filter(Boolean).slice(0,12) }))} /></label>
                  <label>Current subject<input value={profile.current_subject} maxLength={80} onChange={event => setProfileDraft(current => ({ ...current, current_subject: event.target.value }))} /></label>
                  <label>Favourite subject<input value={profile.favourite_subject} maxLength={80} onChange={event => setProfileDraft(current => ({ ...current, favourite_subject: event.target.value }))} /></label>
                  <label>Future career interest<input value={profile.future_career} maxLength={100} onChange={event => setProfileDraft(current => ({ ...current, future_career: event.target.value }))} /></label>
                  <label>School name <span className="account-optional">(private)</span><input value={profile.school_name} maxLength={120} onChange={event => setProfileDraft(current => ({ ...current, school_name: event.target.value }))} /></label>
                  <label>Avatar<select value={profile.avatar} onChange={event => setProfileDraft(current => ({ ...current, avatar: event.target.value }))}><option value="nova">Nova</option><option value="asha">Sumeiya</option><option value="kito">Kito</option><option value="zuri">Zuri</option><option value="ivy">Orioki</option></select></label>
                  <p className="account-privacy-note">Your school name stays private. Do not add phone numbers, exact addresses or other contact details to your profile.</p>
                  <div className="profile-edit-actions"><button className="primary-button" type="submit" disabled={profileSaving}>{profileSaving ? 'Saving…' : 'Save profile'}</button><button className="secondary-button" type="button" onClick={() => setProfileEditing(false)}>Cancel</button></div>
                </form>
              ) : (
                <>
                  <div className="profile-name-row"><div><span className="eyebrow">LEARNER</span><h2>{metadata.display_name || authUser.email}</h2><p>{metadata.division || 'Learner'} · {metadata.grade || 'Grade not set'}</p></div><button className="secondary-button" onClick={beginProfileEdit}>Edit profile</button></div>
                  <div className="profile-facts-grid">
                    <div><span>SUBJECTS</span><strong>{Array.isArray(metadata.subjects) && metadata.subjects.length ? metadata.subjects.join(' · ') : 'Not added yet'}</strong></div>
                    <div><span>CURRENT SUBJECT</span><strong>{metadata.current_subject || 'Not added yet'}</strong></div>
                    <div><span>FAVOURITE SUBJECT</span><strong>{metadata.favourite_subject || 'Not added yet'}</strong></div>
                    <div><span>CAREER INTEREST</span><strong>{metadata.future_career || 'Not added yet'}</strong></div>
                    <div><span>SCHOOL</span><strong>{metadata.school_name ? 'Saved privately' : 'Not provided'}</strong></div>
                  </div>
                  <p className="profile-private-note">This is your private account profile. School name and profile details are not published to other learners.</p>
                </>
              )}
              {profileFeedback && <p className="account-feedback account-success" role="status">{profileFeedback}</p>}
            </div>
          </div>
          <div className="profile-next-actions"><button className="primary-button" onClick={() => navigate('study-discovery')}>Find study circles →</button><button className="secondary-button" onClick={() => navigate('community')}>Open Community Hub</button></div>
        </section>
      </PageShell>
    )
  }

  function StudyDiscoveryScreen() {
    const metadata = authUser?.user_metadata || {}
    const interests = [...new Set([...(Array.isArray(metadata.subjects) ? metadata.subjects : []), metadata.favourite_subject].filter(Boolean))]
    const circles = interests.length ? interests : ['Mathematics', 'Biology', 'Physics', 'Chemistry']
    return (
      <PageShell screen={screen} header={Header()}>
        <section className="learner-profile-page">
          <div className="profile-heading">
            <span className="eyebrow">STUDY DISCOVERY</span>
            <h1>Find your learning <span>circle.</span></h1>
            <p>Discover subject spaces where learners can exchange questions and ideas around shared interests.</p>
          </div>
          {!authUser ? <div className="profile-empty"><h2>Sign in to discover study circles.</h2><button className="primary-button" onClick={() => navigate('signin')}>Sign in</button></div> : (
            <>
              <div className="discovery-intro-card"><span>✦</span><div><strong>Your interests help guide your recommendations.</strong><p>We use your subjects and favourite subject to suggest learning circles. We do not reveal your school name or create public learner-location lists.</p></div></div>
              <div className="discovery-circle-grid">
                {circles.map((name, index) => <article className="discovery-circle-card" key={name}><span className="discovery-circle-icon">{['🧬','📐','⚗️','🪐','💻'][index % 5]}</span><span className="eyebrow">INTEREST MATCH</span><h2>{name} circle</h2><p>Explore questions, compare ideas and learn with other STEMORA members interested in {name}.</p><button className="primary-button" onClick={() => navigate('community')}>Explore subject groups →</button></article>)}
              </div>
              <p className="profile-private-note">This first version recommends moderated subject groups rather than exposing individual learner profiles, school identities or private contact details. Direct messaging and stranger matching are not enabled.</p>
            </>
          )}
        </section>
      </PageShell>
    )
  }

  // Application screen routing
  if (screen === 'intro') return IntroScreen()
  if (screen === 'welcome') return WelcomeScreen()
  if (screen === 'discover') return DiscoverScreen()
  if (screen === 'curriculum') return CurriculumScreen()
  if (screen === 'solo') return SoloStudyScreen()
  if (screen === 'mastery') return SoloStudyScreen()
  if (screen === 'learn') return SoloStudyScreen()
  if (screen === 'practice') return (
    <PageShell screen={screen} header={Header()}>
      <PracticeLab division={soloDivision} grade={soloGrade} subject={soloSubject} authUser={authUser} onBack={() => navigate('solo')} />
    </PageShell>
  )
  if (screen === 'revision') return (
    <PageShell screen={screen} header={Header()}>
      <RevisionStudio
        division={soloDivision}
        grade={soloGrade}
        subject={soloSubject}
        authUser={authUser}
        onBack={() => navigate('solo')}
      />
    </PageShell>
  )
  if (screen === 'tertiary') return TertiaryScreen()
  if (screen === 'grades') return GradesScreen()
  if (screen === 'subjects') return SubjectsScreen()
  if (screen === 'subject') return SubjectScreen()
  if (screen === 'create') return CreateScreen()
  if (screen === 'community') return CommunityScreen()
  if (screen === 'profile') return LearnerProfileScreen()
  if (screen === 'study-discovery') return StudyDiscoveryScreen()
  if (screen === 'about') return <AboutStemora onBack={() => navigate('welcome')} />
  if (screen === 'gateway') return GatewayScreen()

  if (screen === 'signup' || screen === 'signin') {
    return AccountScreen()
  }

  return WelcomeScreen()
}

export default App
