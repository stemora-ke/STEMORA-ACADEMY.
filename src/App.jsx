
import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'
import { curriculumData } from './curriculumData'
import { curriculumCatalog } from './curriculumCatalog'
import { getDailyQuote } from './dailyQuotes'
import RevisionStudio from './RevisionStudio'
import PracticeLab from './PracticeLab'
import MasteryDashboard from './MasteryDashboard'
import LearnSpace from './LearnSpace'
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

const communityIdeas = [
  {
    icon: '🧠',
    title: 'Curious Minds',
    text: 'Ask questions, share discoveries and explore new ideas.',
    color: '#7C3AED'
  },
  {
    icon: '🤝',
    title: 'Study Together',
    text: 'Find learners who enjoy the same subjects and topics.',
    color: '#0891B2'
  },
  {
    icon: '🚀',
    title: 'Future Builders',
    text: 'Share ambitions, projects and the careers you dream about.',
    color: '#EA580C'
  }
]

// STEMORA character profiles.
// Character artwork and recorded voices can be added separately.
const academyCharacters = [
  {
    id: 'nova',
    name: 'Nova',
    role: 'Academy Guide',
    emoji: '🧑🏽‍🚀',
    accent: '#B58CFF',
    description: 'Your friendly guide through the STEMORA universe.',
    personality: 'Confident, warm and encouraging.',
    world: 'Technology and discovery'
  },
  {
    id: 'asha',
    name: 'Asha',
    role: 'Biology Explorer',
    emoji: '👩🏽‍🔬',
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
    emoji: '👩🏾‍🔬',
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
    emoji: '🧑🏿‍🚀',
    accent: '#68B9FF',
    description: 'An analytical adventurer fascinated by motion, energy, forces and space.',
    personality: 'Analytical, adventurous and thoughtful.',
    world: 'Physics'
  },
  {
    id: 'ivy',
    name: 'Ivy',
    role: 'Academy Custodian',
    emoji: '👩🏽‍💼',
    accent: '#D6A36A',
    description: 'The senior guardian and overseer of STEMORA ACADEMY. Ivy helps guide the community and is a point of contact for questions, concerns and complaints.',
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
    speaker: 'ASHA',
    role: 'Biology Explorer',
    emoji: '👩🏽‍🔬',
    dialogue: 'I’m Asha. I love asking how living things work. Come with me and let’s explore the tiny details and big wonders of life.',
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
    speaker: 'IVY',
    role: 'STEMORA Academy Custodian',
    emoji: '👩🏽‍💼',
    dialogue: 'I’m Ivy, the Custodian of STEMORA ACADEMY. I help look after this learning community, guide learners and listen when someone needs help. You belong here.',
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
  const isAsha = variant === 'asha'
  const isZuri = variant === 'zuri'
  const isIvy = variant === 'ivy'
  const isKito = variant === 'kito'
  const isArrival = variant === 'arrival'
  const skin = isAsha ? '#9B634B' : isZuri ? '#B87955' : isIvy ? '#A96F50' : isKito ? '#754A35' : '#B87955'
  const outfit = isAsha ? '#25845D' : isZuri ? '#B94383' : isIvy ? '#403A61' : isKito ? '#286AA8' : '#6851A8'
  const trim = isAsha ? '#C8F1D9' : isZuri ? '#FFD7EA' : isIvy ? '#D8B98D' : isKito ? '#C5E8FF' : '#E2D4FF'

  if (isArrival) {
    return (
      <svg className={`stemora-figure stemora-figure-arrival ${className}`} viewBox="0 0 180 260" role="img" aria-label="STEMORA universe illustration">
        <defs><linearGradient id="arrivalSuit" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#A98AFF"/><stop offset="1" stopColor="#5144A0"/></linearGradient></defs>
        <circle cx="90" cy="118" r="82" fill="#9B7BFF" opacity=".12"/>
        <path d="M57 116 Q43 132 38 171 L54 180 L68 143 M123 116 Q137 132 142 171 L126 180 L112 143" fill="#5144A0" stroke="#D9C9FF" strokeWidth="4" strokeLinejoin="round"/>
        <path d="M69 117 Q90 103 111 117 L119 177 Q90 193 61 177Z" fill="url(#arrivalSuit)" stroke="#D9C9FF" strokeWidth="4"/>
        <path d="M70 178 L65 224 Q78 232 88 224 L91 184 M91 184 L94 224 Q105 232 116 224 L110 178" fill="#34305F" stroke="#BCA9FF" strokeWidth="3"/>
        <path d="M63 224 Q76 220 88 226 L86 238 L57 238 Q54 230 63 224 M94 226 Q106 220 117 224 Q126 230 121 238 L94 238Z" fill="#24213E"/>
        <path d="M61 53 Q62 22 91 20 Q120 22 119 54 L114 85 Q90 105 66 85Z" fill="#272039" stroke="#BCA9FF" strokeWidth="3"/>
        <ellipse cx="90" cy="61" rx="26" ry="31" fill="#B87955"/>
        <path d="M67 52 Q71 25 92 27 Q111 27 116 52 Q99 42 84 45 Q76 48 67 52" fill="#272039"/>
        <circle cx="81" cy="62" r="2.8" fill="#251A25"/><circle cx="100" cy="62" r="2.8" fill="#251A25"/>
        <path d="M84 77 Q90 82 97 77" fill="none" stroke="#6F3E39" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M66 112 Q90 98 114 112 L120 130 Q90 144 60 130Z" fill="#34305F" stroke="#D9C9FF" strokeWidth="3"/>
        <path d="M73 133 L107 133" stroke="#D9C9FF" strokeWidth="3"/>
        <path d="M77 148 L103 148" stroke="#D9C9FF" strokeWidth="3"/>
        <path d="M90 119 L90 165" stroke="#D9C9FF" strokeWidth="2" opacity=".8"/>
        <path d="M48 179 Q38 181 37 191 Q41 201 53 194 L62 181 M132 179 Q142 181 143 191 Q139 201 127 194 L118 181" fill={skin}/>
        <path d="M79 26 L90 8 L101 26" fill="none" stroke="#E6DFFF" strokeWidth="3"/>
        <circle cx="90" cy="8" r="4" fill="#FFCB72"/>
      </svg>
    )
  }

  return (
    <svg className={`stemora-figure stemora-figure-${variant} ${className}`} viewBox="0 0 180 260" role="img" aria-label={isAsha ? 'Asha, Biology Explorer, wearing a hijab' : isZuri ? 'Zuri, Chemistry Inventor, in a traditional-inspired Indian kurta and dupatta' : isIvy ? 'Ivy, Academy Custodian, with natural Afro hair and glasses' : isKito ? 'Kito, Physics Adventurer' : 'Nova, Academy Guide'}>
      <defs>
        <linearGradient id={`outfit-${variant}`} x1="0" y1="0" x2="1" y2="1"><stop stopColor={outfit}/><stop offset="1" stopColor={isAsha ? '#15583F' : isZuri ? '#7F2862' : isIvy ? '#292743' : isKito ? '#194B7D' : '#45377E'}/></linearGradient>
        <linearGradient id={`skin-${variant}`} x1="0" y1="0" x2="0" y2="1"><stop stopColor={skin}/><stop offset="1" stopColor={isKito ? '#5E392A' : '#87533F'}/></linearGradient>
      </defs>
      <ellipse cx="90" cy="245" rx="49" ry="8" fill="#050816" opacity=".28"/>
      {/* Hair or hijab sits behind the face. */}
      {isAsha ? (
        <path d="M54 71 Q47 24 90 19 Q134 24 126 83 L119 120 Q90 137 61 119Z" fill="#287C5D" stroke="#B9E9CE" strokeWidth="3"/>
      ) : isZuri ? (
        <path d="M58 68 Q51 17 91 18 Q132 20 124 82 L128 133 Q113 151 119 174 L62 174 Q68 145 53 126Z" fill="#21151D" stroke="#3C2631" strokeWidth="3"/>
      ) : isIvy ? (
        <path d="M48 78 Q37 33 62 21 Q73 4 91 15 Q111 3 126 22 Q149 32 132 80 L128 111 L52 111Z" fill="#241722" stroke="#3C2838" strokeWidth="3"/>
      ) : (
        <path d="M61 66 Q58 24 91 20 Q125 23 120 69 L114 92 L66 92Z" fill={isKito ? '#17131A' : '#2A2035'}/>
      )}
      {/* Neck, arms, and hands are connected as one continuous silhouette. */}
      <path d="M78 95 L78 119 L102 119 L102 95Z" fill={`url(#skin-${variant})`}/>
      <path d="M66 119 Q54 125 48 150 L34 190 Q32 201 42 205 Q51 207 56 195 L76 151Z" fill={`url(#skin-${variant})`} stroke={skin} strokeWidth="1"/>
      <path d="M114 119 Q126 125 132 150 L146 190 Q148 201 138 205 Q129 207 124 195 L104 151Z" fill={`url(#skin-${variant})`} stroke={skin} strokeWidth="1"/>
      <path d="M36 190 Q27 194 30 204 Q33 214 44 210 L52 201Z M144 190 Q153 194 150 204 Q147 214 136 210 L128 201Z" fill={`url(#skin-${variant})`}/>
      {/* Legs and shoes. */}
      <path d="M69 178 L66 229 Q76 236 88 230 L91 180 M91 180 L94 230 Q106 236 116 229 L111 178Z" fill={isAsha || isZuri ? '#28243B' : '#25243A'}/>
      <path d="M65 226 Q78 222 89 230 L87 240 L57 240 Q55 232 65 226 M94 230 Q105 222 117 226 Q126 232 123 240 L94 240Z" fill="#242139"/>
      {/* Main clothing silhouette. */}
      {isAsha ? (
        <path d="M68 113 Q90 103 112 113 L125 180 Q90 195 55 180Z" fill={`url(#outfit-${variant})`} stroke="#B9E9CE" strokeWidth="3"/>
      ) : isZuri ? (
        <path d="M67 113 Q90 103 113 113 L126 194 Q90 204 54 194Z" fill={`url(#outfit-${variant})`} stroke="#FFD7EA" strokeWidth="3"/>
      ) : isIvy ? (
        <path d="M67 113 Q90 103 113 113 L122 181 L58 181Z" fill={`url(#outfit-${variant})`} stroke="#D8B98D" strokeWidth="3"/>
      ) : (
        <path d="M67 113 Q90 103 113 113 L122 180 L58 180Z" fill={`url(#outfit-${variant})`} stroke={trim} strokeWidth="3"/>
      )}
      {/* Character-specific clothing details. */}
      {isAsha && <path d="M64 117 Q90 135 116 117 L110 149 Q90 160 70 149Z" fill="#2D986E" stroke="#C8F1D9" strokeWidth="2"/>}
      {isZuri && <>
        <path d="M66 112 Q47 132 53 185 L66 190 L82 132Z" fill="#E6A6C9" stroke="#FFD7EA" strokeWidth="3"/>
        <path d="M114 112 Q133 132 127 185 L114 190 L98 132Z" fill="#E6A6C9" stroke="#FFD7EA" strokeWidth="3"/>
        <path d="M90 121 L90 189 M78 145 L102 145 M78 165 L102 165" stroke="#FFD7EA" strokeWidth="2" opacity=".9"/>
        <circle cx="90" cy="137" r="3" fill="#F8D58B"/><circle cx="90" cy="158" r="3" fill="#F8D58B"/>
      </>}
      {isIvy && <>
        <path d="M68 115 L90 135 L112 115 L104 179 L76 179Z" fill="#F0E8F5" opacity=".96"/>
        <path d="M90 135 L82 147 L90 178 L98 147Z" fill="#403A61"/>
        <path d="M72 120 L57 143 L65 151 L79 132 M108 120 L123 143 L115 151 L101 132" fill="none" stroke="#D8B98D" strokeWidth="3"/>
      </>}
      {!isAsha && !isZuri && !isIvy && <path d="M90 119 L90 177 M76 143 L104 143" stroke={trim} strokeWidth="3" opacity=".9"/>}
      {/* Face and visible expression. */}
      <ellipse cx="90" cy="66" rx="25" ry="31" fill={`url(#skin-${variant})`}/>
      {isAsha && <path d="M64 66 Q62 24 90 22 Q119 24 116 66 L112 91 Q90 111 68 91Z" fill="#287C5D" stroke="#B9E9CE" strokeWidth="3"/>}
      {isAsha && <path d="M67 61 Q68 34 90 32 Q112 34 113 61 Q103 53 90 53 Q77 53 67 61Z" fill="#287C5D"/>}
      {isZuri && <path d="M65 57 Q66 23 90 23 Q116 24 116 59 Q108 45 91 43 Q76 44 65 57Z" fill="#21151D"/>}
      {isIvy && <path d="M65 53 Q65 23 90 24 Q115 23 115 53 L110 42 Q90 34 70 43Z" fill="#241722"/>}
      {!isAsha && <path d="M66 64 Q68 34 90 34 Q112 34 114 64" fill="none" stroke={isZuri ? '#21151D' : isIvy ? '#241722' : '#2A2035'} strokeWidth="7" strokeLinecap="round"/>}
      <ellipse cx="80" cy="68" rx="3.2" ry="4.2" fill="#211722"/><ellipse cx="100" cy="68" rx="3.2" ry="4.2" fill="#211722"/>
      <circle cx="81" cy="67" r="1" fill="#FFFFFF"/><circle cx="101" cy="67" r="1" fill="#FFFFFF"/>
      <path d="M89 71 L87 78" stroke="#75463C" strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M82 85 Q90 92 99 85" fill="none" stroke="#6E3938" strokeWidth="2.5" strokeLinecap="round"/>
      {isIvy && <>
        <rect x="68" y="59" width="23" height="18" rx="6" fill="none" stroke="#2B2030" strokeWidth="3"/>
        <rect x="89" y="59" width="23" height="18" rx="6" fill="none" stroke="#2B2030" strokeWidth="3"/>
        <path d="M91 67 L89 67" stroke="#2B2030" strokeWidth="3"/>
      </>}
      {isAsha && <path d="M63 76 Q59 98 79 111 Q90 118 101 111 Q121 98 117 76" fill="none" stroke="#B9E9CE" strokeWidth="3"/>}
      {isZuri && <path d="M119 48 Q139 65 129 96" fill="none" stroke="#D7A14B" strokeWidth="4" strokeLinecap="round"/>}
      {isIvy && <path d="M58 53 Q47 41 57 28 Q67 12 80 20 M122 53 Q134 42 124 28 Q114 12 101 20" fill="none" stroke="#241722" strokeWidth="9" strokeLinecap="round"/>}
    </svg>
  )
}

function App() {
  const [screen, setScreen] = useState('intro')
  const [division, setDivision] = useState('')
  const [grade, setGrade] = useState('')
  const [subject, setSubject] = useState(null)
  const [selectedIdea, setSelectedIdea] = useState('')
  const [notice, setNotice] = useState('')
  const [introIndex, setIntroIndex] = useState(0)
  const [authUser, setAuthUser] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [authBusy, setAuthBusy] = useState(false)
  const [authError, setAuthError] = useState('')
  const [authMessage, setAuthMessage] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [authEmail, setAuthEmail] = useState('')
  const [authPassword, setAuthPassword] = useState('')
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
      } catch (error) {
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
      options: { data: { display_name: displayName.trim() } }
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
    return existing || {
      name: entry.name,
      icon: '📚',
      color: '#A78BFA',
      description: entry.category || 'KICD learning area'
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
        </nav>

        {authUser ? (
          <div className="header-account">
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

  function PageShell({ children }) {
    return (
      <div className={`cosmic-world cosmic-${screen}`}>
        <Header />

        <main className="world-content">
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
      <PageShell>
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

        <BackButton destination="welcome">
          ← Back to homepage
        </BackButton>
      </PageShell>
    )
  }

  function CurriculumScreen() {
    return (
      <PageShell>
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
      <PageShell>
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
      <PageShell>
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
    return (
      <PageShell>
        <BackButton destination="grades" />

        <div className="page-intro">
          <span className="eyebrow">
            {division.toUpperCase()} · {grade.toUpperCase()}
          </span>
          <h1>Pick a subject. <span>Enter its world.</span></h1>
          <p>
            Every subject opens a different universe of questions
            and discoveries.
          </p>
        </div>

        <div className="subject-world-grid">
          {subjects.map(item => (
            <button
              className="subject-world-card"
              key={item.name}
              style={{ '--subject-color': item.color }}
              onClick={() => selectSubject(item)}
            >
              <span className="subject-world-icon">{item.icon}</span>
              <h2>{item.name}</h2>
              <p>{item.description}</p>
              <strong>Enter subject world →</strong>
            </button>
          ))}
        </div>
      </PageShell>
    )
  }


  function SubjectScreen() {
    if (!subject) return <CurriculumScreen />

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
      <PageShell>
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

    if (screen === 'mastery') return <MasteryDashboard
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

    if (screen === 'learn') return <LearnSpace
      division={soloDivision}
      grade={soloGrade}
      subject={soloSubject}
      topicItems={topicItems}
      topicProgress={soloTopicProgress}
      authUser={authUser}
      onBack={() => navigate('solo')}
      onMarkComplete={handleTopicToggle}
    />

    return (
      <PageShell>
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
      <PageShell>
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

  function CommunityScreen() {
    return (
      <PageShell>
        <div className="page-intro">
          <span className="eyebrow">THE STEMORA COMMUNITY</span>
          <h1>Curiosity brings us <span>together.</span></h1>
          <p>
            A welcoming space where learners can share interests,
            exchange ideas and grow together.
          </p>
        </div>

        <section className="community-welcome-panel">
          <div className="community-welcome-art">🌍✨</div>
          <div>
            <span className="eyebrow">A PLACE FOR EVERY CURIOUS MIND</span>
            <h2>Your ideas belong here.</h2>
            <p>
              Discover shared interests, celebrate creativity and
              find inspiration from other learners.
            </p>
          </div>
        </section>

        <div className="community-card-grid">
          {communityIdeas.map(item => (
            <article
              className="community-topic-card"
              key={item.title}
              style={{ '--topic-color': item.color }}
            >
              <span>{item.icon}</span>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </article>
          ))}
        </div>

        <div className="community-note">
          <span>🌟</span>
          <div>
            <strong>The community experience is being designed.</strong>
            <p>
              These are preview sections, not live member accounts or
              conversations. Real community features will include
              privacy, moderation and learner-safety controls.
            </p>
          </div>
        </div>

        <BackButton destination="welcome">
          ← Back to homepage
        </BackButton>
      </PageShell>
    )
  }

  function GatewayScreen() {
    return (
      <PageShell>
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
      <PageShell>
        <div className="gateway-panel account-panel">
          <div className="gateway-mascot"><CharacterFigure variant="ivy" /></div>
          <span className="eyebrow">STEMORA LEARNER ACCOUNTS</span>
          <h1>{signup ? 'Your journey begins.' : 'Welcome back.'}</h1>
          <p>{signup
            ? 'Create your learner account and begin building your learning journey.'
            : 'Sign in to continue your learning journey.'}</p>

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
                <label>
                  Display name
                  <input type="text" value={displayName}
                    onChange={event => setDisplayName(event.target.value)}
                    placeholder="What should STEMORA call you?"
                    autoComplete="name" minLength="2" maxLength="60" required />
                </label>
              )}
              <label>
                Email address
                <input type="email" value={authEmail}
                  onChange={event => setAuthEmail(event.target.value)}
                  placeholder="you@example.com" autoComplete="email" required />
              </label>
              <label>
                Password
                <input type="password" value={authPassword}
                  onChange={event => setAuthPassword(event.target.value)}
                  placeholder={signup ? 'At least 8 characters' : 'Enter your password'}
                  autoComplete={signup ? 'new-password' : 'current-password'}
                  minLength={signup ? 8 : undefined} required />
              </label>
              {authError && <p className="account-feedback account-error" role="alert">{authError}</p>}
              {authMessage && <p className="account-feedback account-success" role="status">{authMessage}</p>}
              <button className="primary-button full-button" type="submit" disabled={authBusy}>
                {authBusy ? 'Please wait…' : signup ? 'Create learner account ✦' : 'Sign in →'}
              </button>
            </form>
          )}

          {!authUser && !authLoading && (
            <p className="account-switch">
              {signup ? 'Already have an account?' : 'New to STEMORA?'}{' '}
              <button type="button" onClick={() => {
                setAuthError('')
                setAuthMessage('')
                setAuthPassword('')
                navigate(signup ? 'signin' : 'signup')
              }}>{signup ? 'Sign in' : 'Create an account'}</button>
            </p>
          )}
          <BackButton destination="gateway">← Back to options</BackButton>
        </div>
      </PageShell>
    )
  }

  // Application screen routing
  if (screen === 'intro') return <IntroScreen />
  if (screen === 'welcome') return <WelcomeScreen />
  if (screen === 'discover') return <DiscoverScreen />
  if (screen === 'curriculum') return <CurriculumScreen />
  if (screen === 'solo') return <SoloStudyScreen />
  if (screen === 'mastery') return <SoloStudyScreen />
  if (screen === 'learn') return <SoloStudyScreen />
  if (screen === 'practice') return (
    <PageShell>
      <PracticeLab division={soloDivision} grade={soloGrade} subject={soloSubject} authUser={authUser} onBack={() => navigate('solo')} />
    </PageShell>
  )
  if (screen === 'revision') return (
    <PageShell>
      <RevisionStudio
        division={soloDivision}
        grade={soloGrade}
        subject={soloSubject}
        authUser={authUser}
        onBack={() => navigate('solo')}
      />
    </PageShell>
  )
  if (screen === 'tertiary') return <TertiaryScreen />
  if (screen === 'grades') return <GradesScreen />
  if (screen === 'subjects') return <SubjectsScreen />
  if (screen === 'subject') return <SubjectScreen />
  if (screen === 'create') return <CreateScreen />
  if (screen === 'community') return <CommunityScreen />
  if (screen === 'gateway') return <GatewayScreen />

  if (screen === 'signup' || screen === 'signin') {
    return <AccountScreen />
  }

  return <WelcomeScreen />
}

export default App
