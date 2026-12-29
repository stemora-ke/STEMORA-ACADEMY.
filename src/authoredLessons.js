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
  },

  'Senior School|Grade 11|Chemistry|1.1 The mole': {
    title: 'The mole',
    subtitle: 'Connect the tiny particle world to quantities that can be measured in the laboratory.',
    estimatedMinutes: 25,
    outcomes: [
      'Explain why chemists use the mole as a counting unit.',
      'State the Avogadro constant and use its units correctly.',
      'Calculate amount of substance from mass and molar mass.',
      'Relate amount of substance to the number of particles.'
    ],
    vocabulary: [
      { term: 'Amount of substance', definition: 'A physical quantity that measures the number of specified elementary entities in a sample; its SI unit is the mole (mol).' },
      { term: 'Mole', definition: 'The amount of substance containing exactly 6.02214076 × 10²³ specified elementary entities.' },
      { term: 'Avogadro constant', definition: 'The number of specified entities per mole: 6.02214076 × 10²³ mol⁻¹.' },
      { term: 'Molar mass', definition: 'The mass of one mole of a substance, commonly expressed in grams per mole (g mol⁻¹).' },
      { term: 'Relative formula mass', definition: 'The sum of the relative atomic masses in a chemical formula; its numerical value corresponds to molar mass in g mol⁻¹.' }
    ],
    sections: [
      {
        heading: 'Why chemists need the mole',
        paragraphs: [
          'Atoms, ions and molecules are far too small to count one by one in an ordinary laboratory sample. A visible sample contains an enormous number of particles.',
          'Chemists therefore use a counting unit called the mole, just as a dozen represents 12 items. One mole represents 6.02214076 × 10²³ specified entities. The entities must always be identified: they may be atoms, molecules, ions or formula units.'
        ],
        bullets: [
          '1 mol of carbon atoms contains 6.02214076 × 10²³ carbon atoms.',
          '1 mol of water contains 6.02214076 × 10²³ water molecules.',
          '1 mol of sodium chloride contains 6.02214076 × 10²³ formula units of sodium chloride.'
        ],
        callout: 'Always state what is being counted. One mole of atoms is not the same description as one mole of molecules.'
      },
      {
        heading: 'The Avogadro constant',
        paragraphs: [
          'The Avogadro constant is represented by Nₐ. Its value is 6.02214076 × 10²³ mol⁻¹. In many school calculations it is rounded to 6.02 × 10²³ mol⁻¹.',
          'If the amount of substance is known, multiply it by the Avogadro constant to find the number of entities.'
        ],
        bullets: [
          'Number of entities: N = n × Nₐ',
          'Amount of substance: n = N ÷ Nₐ',
          'N is a count of entities; n is measured in moles.'
        ]
      },
      {
        heading: 'Molar mass',
        paragraphs: [
          'Molar mass is the mass of one mole of a substance. It is represented by M and is commonly measured in g mol⁻¹.',
          'For an element, the molar mass in g mol⁻¹ has the same numerical value as its relative atomic mass. For a compound, add the relative atomic masses of all atoms shown in its formula.'
        ],
        table: [
          ['Substance', 'Calculation', 'Molar mass'],
          ['Carbon, C', 'Ar = 12', '12 g mol⁻¹'],
          ['Water, H₂O', '(2 × 1) + 16', '18 g mol⁻¹'],
          ['Carbon dioxide, CO₂', '12 + (2 × 16)', '44 g mol⁻¹'],
          ['Magnesium oxide, MgO', '24 + 16', '40 g mol⁻¹']
        ],
        callout: 'Use the relative atomic masses supplied in the question or the data booklet. The values in this table are rounded school-level examples.'
      },
      {
        heading: 'Calculating moles from mass',
        paragraphs: [
          'The relationship between mass, amount of substance and molar mass is n = m ÷ M. Make sure mass and molar mass use compatible units.',
          'The same relationship can be rearranged: m = n × M and M = m ÷ n.'
        ],
        bullets: [
          'n = amount of substance in mol',
          'm = mass in g',
          'M = molar mass in g mol⁻¹'
        ],
        callout: 'A useful unit check: g ÷ (g mol⁻¹) leaves mol.'
      },
      {
        heading: 'Worked example',
        paragraphs: [
          'Calculate the amount of substance in 9.0 g of water. The relative atomic masses are H = 1 and O = 16.',
          'Step 1: Calculate the molar mass of water: M(H₂O) = (2 × 1) + 16 = 18 g mol⁻¹.',
          'Step 2: Apply n = m ÷ M: n = 9.0 g ÷ 18 g mol⁻¹ = 0.50 mol.',
          'Therefore, 9.0 g of water contains 0.50 mol of water molecules.',
          'To find the number of molecules: N = 0.50 × 6.02 × 10²³ = 3.01 × 10²³ molecules.'
        ],
        callout: 'Write the formula, substitute values with units, calculate, then state the answer with its unit and the entity being counted.'
      }
    ],
    questions: [
      {
        prompt: 'What does one mole of a substance contain?',
        options: ['12 particles', '6.02 × 10²³ specified entities', '1 gram of particles', '6.02 × 10²³ grams'],
        answer: 1,
        explanation: 'One mole contains exactly 6.02214076 × 10²³ specified elementary entities.'
      },
      {
        prompt: 'What is the usual unit for molar mass?',
        options: ['mol', 'g', 'g mol⁻¹', 'mol g⁻¹'],
        answer: 2,
        explanation: 'Molar mass is mass per amount of substance, commonly expressed in grams per mole.'
      },
      {
        prompt: 'Calculate the molar mass of carbon dioxide, CO₂. (C = 12, O = 16)',
        options: ['28 g mol⁻¹', '32 g mol⁻¹', '44 g mol⁻¹', '48 g mol⁻¹'],
        answer: 2,
        explanation: 'CO₂ contains one carbon and two oxygen atoms: 12 + (2 × 16) = 44 g mol⁻¹.'
      },
      {
        prompt: 'How many moles are present in 10 g of calcium carbonate if its molar mass is 100 g mol⁻¹?',
        options: ['0.01 mol', '0.10 mol', '1.0 mol', '10 mol'],
        answer: 1,
        explanation: 'Use n = m ÷ M = 10 g ÷ 100 g mol⁻¹ = 0.10 mol.'
      },
      {
        prompt: 'What is the number of molecules in 0.25 mol of a molecular substance? Use Nₐ = 6.02 × 10²³ mol⁻¹.',
        options: ['1.505 × 10²³', '2.408 × 10²⁴', '6.02 × 10²³', '2.408 × 10²²'],
        answer: 0,
        explanation: 'N = n × Nₐ = 0.25 × 6.02 × 10²³ = 1.505 × 10²³ molecules.'
      }
    ]
  },,

  'Senior School|Grade 11|Physics|1.1 Dynamics': {
    title: 'Dynamics: forces and motion',
    subtitle: 'Explain how forces change motion, and use Newton’s laws to solve familiar problems.',
    estimatedMinutes: 30,
    outcomes: [
      'Distinguish balanced and unbalanced forces.',
      'State and apply Newton’s three laws of motion.',
      'Use the relationship resultant force = mass × acceleration.',
      'Interpret simple force diagrams and explain everyday motion.'
    ],
    vocabulary: [
      { term: 'Force', definition: 'A push or pull that can change an object’s motion or shape. Force is a vector quantity measured in newtons (N).' },
      { term: 'Resultant force', definition: 'The single force that has the same effect as all the forces acting together.' },
      { term: 'Inertia', definition: 'The tendency of an object to resist a change in its state of rest or uniform straight-line motion.' },
      { term: 'Mass', definition: 'A measure of the amount of matter in an object and, in this context, its resistance to acceleration. Its SI unit is the kilogram (kg).' },
      { term: 'Acceleration', definition: 'The rate of change of velocity with time. Its SI unit is metres per second squared (m s⁻²).' },
      { term: 'Friction', definition: 'A contact force that opposes relative motion, or the tendency of relative motion, between surfaces.' }
    ],
    sections: [
      {
        heading: 'Forces and changes in motion',
        paragraphs: [
          'A force is a push or pull. It can change an object’s speed, direction or shape. Because force has both magnitude and direction, it is a vector quantity.',
          'Several forces may act on an object at the same time. Their combined effect is represented by the resultant force. If forces in opposite directions are equal, they balance and the resultant force is zero.',
          'Zero resultant force does not necessarily mean an object is stationary. An object may remain at rest or continue moving at constant velocity in a straight line.'
        ],
        bullets: [
          'Balanced forces: resultant force = 0 N; acceleration = 0 m s⁻².',
          'Unbalanced forces: resultant force is not zero; the object accelerates.',
          'Acceleration can mean speeding up, slowing down or changing direction.'
        ],
        callout: 'A moving object does not need a continuous resultant force to keep moving at constant velocity. A resultant force is needed to change its velocity.'
      },
      {
        heading: 'Newton’s first law: inertia',
        paragraphs: [
          'An object remains at rest, or continues moving with constant velocity in a straight line, unless acted on by a non-zero resultant external force.',
          'This tendency to resist a change in motion is called inertia. Greater mass means greater inertia, so a larger resultant force is needed to produce the same acceleration in a more massive object.'
        ],
        bullets: [
          'A book resting on a desk remains at rest because the upward support force balances its weight.',
          'When a vehicle changes velocity, passengers tend to maintain their previous state of motion. Seat belts help restrain passengers safely.'
        ]
      },
      {
        heading: 'Newton’s second law: resultant force and acceleration',
        paragraphs: [
          'The acceleration of an object is directly proportional to the resultant force and inversely proportional to its mass, provided the mass is constant.',
          'For constant mass, the relationship is F = ma, where F is resultant force in newtons, m is mass in kilograms and a is acceleration in metres per second squared.'
        ],
        bullets: [
          'Resultant force: F = ma',
          'Acceleration: a = F ÷ m',
          'Mass: m = F ÷ a',
          'Check units: kg × m s⁻² = N.'
        ],
        callout: 'Use the resultant force, not just one of the forces, in F = ma.'
      },
      {
        heading: 'Worked example: a trolley',
        paragraphs: [
          'A trolley of mass 4.0 kg is pulled horizontally with a force of 18 N. A frictional force of 6 N acts in the opposite direction. Find the trolley’s acceleration.',
          'Step 1: Choose the direction of the pull as positive.',
          'Step 2: Calculate the resultant force: F = 18 N − 6 N = 12 N.',
          'Step 3: Apply Newton’s second law: a = F ÷ m = 12 N ÷ 4.0 kg = 3.0 m s⁻².',
          'The trolley accelerates at 3.0 m s⁻² in the direction of the pull.'
        ],
        table: [
          ['Quantity', 'Value'],
          ['Applied force', '18 N forwards'],
          ['Friction', '6 N backwards'],
          ['Resultant force', '12 N forwards'],
          ['Mass', '4.0 kg'],
          ['Acceleration', '3.0 m s⁻² forwards']
        ],
        callout: 'Show the force directions, calculate the resultant, then substitute into F = ma. Include the direction in the final statement.'
      },
      {
        heading: 'Newton’s third law: interaction pairs',
        paragraphs: [
          'When object A exerts a force on object B, object B simultaneously exerts a force of equal magnitude and opposite direction on object A.',
          'The two forces act on different objects, so they do not cancel each other on a single free-body diagram.',
          'For example, when a person pushes against a wall, the wall pushes back on the person with an equal and opposite force.'
        ],
        bullets: [
          'The forces are equal in magnitude.',
          'They act in opposite directions.',
          'They act on different objects.',
          'They are the same type of interaction force.'
        ],
        callout: 'Do not draw a Newton’s third-law pair as two forces acting on the same object.'
      },
      {
        heading: 'Reading a simple force diagram',
        paragraphs: [
          'A free-body diagram represents one chosen object and the external forces acting on it. Draw the object simply, then use labelled arrows to show the direction of each force.',
          'For a box resting on a horizontal floor, the weight acts vertically downwards and the normal contact force from the floor acts vertically upwards. If the box is not accelerating vertically, these vertical forces balance.',
          'On a horizontal surface, friction acts parallel to the surface and opposes relative motion or the tendency to move. The normal contact force acts perpendicular to the surface.'
        ],
        bullets: [
          'Weight acts towards the centre of the Earth.',
          'Normal contact force acts perpendicular to the contact surface.',
          'Friction acts parallel to the surface.',
          'Tension acts along a taut string or cable, pulling away from the object.'
        ],
        callout: 'Draw only forces acting on the chosen object. Do not include forces that the object exerts on its surroundings.'
      }
    ],
    questions: [
      {
        prompt: 'A book rests on a level desk. Which statement best describes the resultant vertical force on the book?',
        options: ['It acts downwards and equals the weight.', 'It is zero because the support force balances the weight.', 'It acts upwards because the desk pushes the book.', 'It increases while the book remains still.'],
        answer: 1,
        explanation: 'The upward normal contact force balances the downward weight, so the resultant vertical force is zero.'
      },
      {
        prompt: 'Which statement describes Newton’s first law?',
        options: ['Every action has an equal and opposite reaction.', 'Acceleration is always equal to velocity.', 'An object maintains its state of rest or uniform straight-line motion unless acted on by a non-zero resultant external force.', 'Force is mass divided by acceleration.'],
        answer: 2,
        explanation: 'Newton’s first law describes inertia and the conditions under which velocity remains unchanged.'
      },
      {
        prompt: 'A resultant force of 15 N acts on a 3 kg object. What is its acceleration?',
        options: ['5 m s⁻²', '12 m s⁻²', '18 m s⁻²', '45 m s⁻²'],
        answer: 0,
        explanation: 'Using a = F ÷ m gives 15 N ÷ 3 kg = 5 m s⁻².'
      },
      {
        prompt: 'A student pushes a wall. According to Newton’s third law, what is the interaction partner to the student’s force on the wall?',
        options: ['The student’s weight.', 'The floor’s support force on the student.', 'The wall’s force on the student, equal in magnitude and opposite in direction.', 'A force that acts on the wall in the same direction.'],
        answer: 2,
        explanation: 'The wall exerts an equal and opposite force on the student. The two forces act on different objects.'
      },
      {
        prompt: 'A 10 N force acts east and a 4 N force acts west on the same object. What is the resultant force?',
        options: ['14 N east', '6 N east', '6 N west', '40 N east'],
        answer: 1,
        explanation: 'Opposite forces are subtracted: 10 N − 4 N = 6 N east.'
      },
      {
        prompt: 'Which statement about mass and inertia is correct?',
        options: ['An object with greater mass generally has greater inertia.', 'Inertia is measured in newtons.', 'Inertia only acts when an object is moving.', 'Objects with different masses always have equal acceleration under the same resultant force.'],
        answer: 0,
        explanation: 'Mass is a measure of inertia. For the same resultant force, a greater mass has a smaller acceleration.'
      }
    ]
  },
};

export function getAuthoredLesson({ division, grade, subject, topic }) {
  const key = [division, grade, subject, topic].join('|');
  return authoredLessons[key] || null;
}
