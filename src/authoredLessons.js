// STEMORA ACADEMY authored lesson pilot.
// This is original instructional content mapped to the Grade 11 Biology
// curriculum entry "1.1 Taxonomy I". It is not a substitute for the full KICD design.
export const authoredLessons = {
  'Senior School|Grade 11|Biology|1.1 Taxonomy I': {
    title: 'Taxonomy I',
    subtitle: 'How biologists identify, name and organise living organisms.',
    estimatedMinutes: 25,
    outcomes: [
      'Explain the meaning and purpose of taxonomy.',
      'Distinguish classification, identification and nomenclature.',
      'Use the hierarchy of taxonomic ranks from domain to species.',
      'Interpret a scientific name using binomial nomenclature.'
    ],
    vocabulary: [
      { term: 'Taxonomy', definition: 'The branch of biology concerned with identifying, naming and classifying organisms.' },
      { term: 'Identification', definition: 'Determining the identity of an organism by observing its features and comparing them with reliable descriptions or keys.' },
      { term: 'Classification', definition: 'Arranging organisms into groups based on shared characteristics and evolutionary relationships.' },
      { term: 'Nomenclature', definition: 'The system of assigning standard scientific names to organisms.' },
      { term: 'Taxon', definition: 'A named group at any rank in a classification system; plural: taxa.' },
      { term: 'Binomial nomenclature', definition: 'The two-part scientific naming system using a genus name and a specific epithet.' }
    ],
    sections: [
      {
        heading: 'Why do biologists classify organisms?',
        paragraphs: [
          'Earth contains an enormous variety of living organisms. Studying each organism separately would make biological information difficult to organise, compare and communicate.',
          'Classification places organisms into groups using shared characteristics. A useful modern classification system also reflects evidence about evolutionary relationships: organisms placed in a closer group generally share a more recent common ancestor.'
        ],
        bullets: [
          'It makes the study of biodiversity more systematic.',
          'It helps scientists identify organisms accurately.',
          'It provides a common language for scientists in different countries.',
          'It helps reveal similarities, differences and relationships among organisms.'
        ],
        callout: 'A group should be based on evidence, not simply on an organism looking similar to another one.'
      },
      {
        heading: 'Three connected activities',
        paragraphs: [
          'Identification, classification and nomenclature are related, but they do not mean the same thing.',
          'Imagine finding an unfamiliar plant. You observe its leaves, flowers and other features and compare them with a field guide. That is identification. You then determine the group to which it belongs: classification. Finally, you use the accepted scientific name for it: nomenclature.'
        ],
        bullets: [
          'Identification asks: “Which organism is this?”',
          'Classification asks: “How should it be grouped with other organisms?”',
          'Nomenclature asks: “What standard name should it be given?”'
        ]
      },
      {
        heading: 'The hierarchy of classification',
        paragraphs: [
          'Organisms are arranged in nested ranks. Moving from domain towards species, groups become more specific and usually contain organisms with more characteristics in common.'
        ],
        hierarchy: [
          ['Domain', 'Broadest rank in this hierarchy'],
          ['Kingdom', 'A major group within a domain'],
          ['Phylum', 'A group of related classes; plants are traditionally grouped into divisions'],
          ['Class', 'A group of related orders'],
          ['Order', 'A group of related families'],
          ['Family', 'A group of related genera'],
          ['Genus', 'A group of closely related species'],
          ['Species', 'The most specific standard rank in this sequence']
        ],
        callout: 'Memory aid: Dear King Philip Came Over For Good Soup — Domain, Kingdom, Phylum, Class, Order, Family, Genus, Species.'
      },
      {
        heading: 'Binomial nomenclature',
        paragraphs: [
          'Each species is given a two-part scientific name. The first word is the genus name and begins with a capital letter. The second word is the specific epithet and begins with a lower-case letter.',
          'When typed, the complete scientific name is written in italics. When handwritten, each word is underlined separately. The name is Latin or latinised and is used internationally.'
        ],
        bullets: [
          'Correct typed form: Homo sapiens (written in italics).',
          'Genus: Homo; specific epithet: sapiens.',
          'After the first full mention, the genus may be abbreviated if the meaning is clear: H. sapiens.',
          'The specific epithet is not normally used alone as the complete species name.'
        ],
        callout: 'Do not capitalise both words. In Homo sapiens, only the genus begins with a capital letter.'
      },
      {
        heading: 'Worked example: classifying a human',
        paragraphs: [
          'A human belongs to Domain Eukarya because its cells have a nucleus and membrane-bound organelles. It belongs to Kingdom Animalia because it is a multicellular animal that obtains nutrients by ingestion.',
          'Its classification continues through Phylum Chordata, Class Mammalia, Order Primates, Family Hominidae, Genus Homo and Species Homo sapiens. Each lower rank narrows the group.'
        ],
        table: [
          ['Rank', 'Human classification'],
          ['Domain', 'Eukarya'],
          ['Kingdom', 'Animalia'],
          ['Phylum', 'Chordata'],
          ['Class', 'Mammalia'],
          ['Order', 'Primates'],
          ['Family', 'Hominidae'],
          ['Genus', 'Homo'],
          ['Species', 'Homo sapiens']
        ],
        callout: 'The classification above is a teaching example. Classification systems can be revised when new evidence becomes available.'
      }
    ],
    questions: [
      {
        prompt: 'Which statement best describes taxonomy?',
        options: [
          'The study of how organisms obtain energy only',
          'The identification, naming and classification of organisms',
          'The study of the structure of cells only',
          'The process by which organisms reproduce'
        ],
        answer: 1,
        explanation: 'Taxonomy brings together identification, nomenclature and classification.'
      },
      {
        prompt: 'Which activity determines the identity of an unfamiliar organism by comparing its observable features with descriptions?',
        options: ['Nomenclature', 'Identification', 'Evolution', 'Respiration'],
        answer: 1,
        explanation: 'Identification is the process of determining which organism has been observed.'
      },
      {
        prompt: 'Which is the correct order from the broadest rank to the most specific rank?',
        options: [
          'Kingdom, Domain, Class, Phylum, Order, Family, Species, Genus',
          'Domain, Kingdom, Phylum, Class, Order, Family, Genus, Species',
          'Species, Genus, Family, Order, Class, Phylum, Kingdom, Domain',
          'Domain, Phylum, Kingdom, Order, Class, Genus, Family, Species'
        ],
        answer: 1,
        explanation: 'The standard sequence is Domain, Kingdom, Phylum, Class, Order, Family, Genus and Species.'
      },
      {
        prompt: 'Which scientific name has the correct capitalisation?',
        options: ['homo Sapiens', 'HOMO SAPIENS', 'Homo sapiens', 'Homo Sapiens'],
        answer: 2,
        explanation: 'The genus starts with a capital letter, the specific epithet is lower-case, and the complete typed name is italicised.'
      },
      {
        prompt: 'Two organisms belong to the same genus. What can you reasonably infer?',
        options: [
          'They must be the same species.',
          'They are more closely related than organisms placed in different genera, according to that classification.',
          'They must live in the same habitat.',
          'They must have identical DNA.'
        ],
        answer: 1,
        explanation: 'A genus groups closely related species, but members of one genus are not necessarily the same species or genetically identical.'
      }
    ]
  }
};

export function getAuthoredLesson({ division, grade, subject, topic }) {
  const key = [division, grade, subject, topic].join('|');
  return authoredLessons[key] || null;
}
