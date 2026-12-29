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
  },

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

  'Senior School|Grade 11|Biology|1.2 Ecology': {
    title: 'Ecology: organisms and their environment',
    subtitle: 'Explore how organisms interact with one another and with the non-living environment.',
    estimatedMinutes: 30,
    outcomes: ['Define key ecological terms and distinguish levels of organisation.', 'Explain how biotic and abiotic factors affect organisms.', 'Interpret food chains, food webs and energy transfer.', 'Describe how ecologists sample organisms in a habitat.'],
    vocabulary: [
      { term: 'Ecology', definition: 'The study of interactions among organisms and between organisms and their environment.' },
      { term: 'Habitat', definition: 'The place where an organism lives.' },
      { term: 'Population', definition: 'All individuals of the same species living in a particular area at a particular time.' },
      { term: 'Community', definition: 'All the populations of different species living and interacting in an area.' },
      { term: 'Ecosystem', definition: 'A community of organisms interacting with one another and with the non-living parts of their environment.' },
      { term: 'Niche', definition: 'The role of a species in its ecosystem, including how it uses resources and interacts with other organisms.' }
    ],
    sections: [
      {
        heading: 'Levels of ecological organisation',
        paragraphs: [
          'Ecology examines relationships rather than studying an organism in isolation. An individual organism belongs to a population, populations form a community, and a community interacts with the non-living environment as an ecosystem.',
          'A habitat is the place where an organism lives. A niche describes the role the organism plays and how it uses resources, tolerates conditions and interacts with other species.'
        ],
        bullets: ['Organism: one individual living thing.', 'Population: individuals of one species in an area.', 'Community: populations of different species in an area.', 'Ecosystem: the community plus its physical environment.'],
        callout: 'Habitat is the organism’s address; niche is its role and way of life.'
      },
      {
        heading: 'Biotic and abiotic factors',
        paragraphs: [
          'Biotic factors are the living components and biological interactions in an ecosystem. Examples include competition, predation, parasitism, disease and the availability of food.',
          'Abiotic factors are non-living physical and chemical conditions. Examples include light intensity, temperature, water availability, soil pH, mineral ions, wind and dissolved oxygen.',
          'These factors influence where organisms can live, how actively they grow and reproduce, and the size of their populations. A factor that restricts growth or distribution is called a limiting factor.'
        ],
        bullets: ['Plants depend on light, water, carbon dioxide and suitable mineral supply.', 'Aquatic organisms may be affected by water temperature and dissolved oxygen.', 'Temperature and water availability can affect the distribution of terrestrial organisms.']
      },
      {
        heading: 'Feeding relationships and energy flow',
        paragraphs: [
          'A food chain shows one pathway through which energy and nutrients move as organisms feed. It begins with a producer, usually a photosynthetic organism, followed by consumers.',
          'Arrows point from the organism being eaten to the organism that eats it. They show the direction of energy transfer, not the direction an animal moves.',
          'A food web links several food chains. It gives a more realistic picture because many organisms have more than one food source and may be eaten by several predators.',
          'Energy is transferred between trophic levels, but not all energy is passed on. Organisms use energy in respiration and movement, and some energy is lost as heat or remains in uneaten or undigested material.'
        ],
        bullets: ['Producer: makes organic food, commonly by photosynthesis.', 'Primary consumer: feeds on producers.', 'Secondary consumer: feeds on primary consumers.', 'Decomposer: breaks down dead organisms and waste, returning nutrients to the environment.'],
        callout: 'Do not confuse energy flow with nutrient cycling: energy flows through an ecosystem, while nutrients are recycled.'
      },
      {
        heading: 'Population size and sampling',
        paragraphs: [
          'Ecologists estimate the abundance and distribution of organisms using sampling methods. A quadrat is a square frame used to sample plants or slow-moving organisms in a defined area.',
          'Quadrats should be placed using a fair sampling method, such as random coordinates, to reduce selection bias. Several samples are usually needed to make an estimate more reliable.',
          'A transect is a line or belt across a habitat. Sampling at regular points along a transect can show how the distribution of organisms changes with an environmental gradient, such as distance from a water source.',
          'When comparing sites, keep the sampling area and method consistent and record relevant abiotic conditions.'
        ],
        bullets: ['Use random placement when estimating abundance across a habitat.', 'Use a line transect to record changes along a line.', 'Use a belt transect when abundance is recorded in a series of adjacent quadrats.', 'Repeat measurements and calculate a mean where appropriate.'],
        callout: 'A sample is an estimate of the whole habitat. Explain how the method reduces bias and improves reliability.'
      },
      {
        heading: 'Worked example: interpreting a food chain',
        paragraphs: [
          'Consider the food chain: grass → grasshopper → frog → snake. Grass is the producer. The grasshopper is the primary consumer, the frog is the secondary consumer and the snake is the tertiary consumer.',
          'If the number of frogs falls, grasshopper numbers may rise because fewer grasshoppers are eaten. Increased feeding by grasshoppers may then reduce grass abundance. The actual outcome also depends on other predators, food sources and environmental conditions.',
          'This is a prediction based on the relationships shown. In a real ecosystem, use observations and repeated measurements before concluding that one change caused another.'
        ],
        table: [['Organism', 'Role'], ['Grass', 'Producer'], ['Grasshopper', 'Primary consumer'], ['Frog', 'Secondary consumer'], ['Snake', 'Tertiary consumer']]
      }
    ],
    questions: [
      { prompt: 'Which statement best defines an ecosystem?', options: ['Only the animals living in a habitat', 'A community interacting with its non-living environment', 'All individuals of one species in an area', 'The physical place where one organism lives'], answer: 1, explanation: 'An ecosystem includes the community of organisms and the abiotic environment with which they interact.' },
      { prompt: 'Which of the following is an abiotic factor?', options: ['Competition', 'Predation', 'Soil pH', 'Parasitism'], answer: 2, explanation: 'Soil pH is a non-living chemical condition, so it is abiotic.' },
      { prompt: 'In a food chain, what do the arrows show?', options: ['The direction organisms move', 'The direction of energy transfer', 'The size of each population', 'The age of each organism'], answer: 1, explanation: 'Arrows point from the food organism to the consumer and show the direction of energy transfer.' },
      { prompt: 'Which method is commonly used to estimate the abundance of plants in a habitat?', options: ['A quadrat', 'A thermometer only', 'A stopwatch', 'A balance'], answer: 0, explanation: 'Quadrats sample a known area and can be used to estimate plant abundance or percentage cover.' },
      { prompt: 'Why should quadrats be placed randomly when estimating abundance across a habitat?', options: ['To make every quadrat contain the same species', 'To reduce selection bias', 'To avoid recording the habitat', 'To guarantee an exact population count'], answer: 1, explanation: 'Random placement reduces the chance that the investigator chooses only areas that support a preferred result.' },
      { prompt: 'Which statement about energy and nutrients in ecosystems is correct?', options: ['Both energy and nutrients are recycled in exactly the same way.', 'Energy flows through trophic levels while nutrients are recycled.', 'Energy is created by consumers.', 'Decomposers stop all energy losses.'], answer: 1, explanation: 'Energy is transferred and eventually dissipated as heat, whereas nutrients can be returned to the environment and reused.' }
    ]
  },

  'Senior School|Grade 11|Physics|1.2 Linear Motion': {
    title: 'Linear motion: describing movement',
    subtitle: 'Use displacement, velocity, acceleration and motion graphs to describe movement in a straight line.',
    estimatedMinutes: 30,
    outcomes: [
      'Distinguish distance from displacement and speed from velocity.',
      'Calculate average velocity and acceleration using appropriate units.',
      'Interpret displacement-time and velocity-time graphs.',
      'Apply equations of uniformly accelerated motion when acceleration is constant.'
    ],
    vocabulary: [
      { term: 'Distance', definition: 'The total length of the path travelled. It is a scalar quantity.' },
      { term: 'Displacement', definition: 'The change in position in a specified direction. It is a vector quantity.' },
      { term: 'Speed', definition: 'The rate of change of distance with time.' },
      { term: 'Velocity', definition: 'The rate of change of displacement with time; it includes direction.' },
      { term: 'Acceleration', definition: 'The rate of change of velocity with time.' },
      { term: 'Uniform acceleration', definition: 'Acceleration that remains constant in magnitude and direction.' }
    ],
    sections: [
      {
        heading: 'Distance and displacement',
        paragraphs: [
          'Motion describes a change in position with time. Distance measures the entire path travelled, while displacement compares the final position with the initial position and includes direction.',
          'A learner who walks 5 m east and then 2 m west travels a distance of 7 m. The final position is 3 m east of the starting point, so the displacement is 3 m east.'
        ],
        bullets: [
          'Distance is a scalar: it has magnitude only and is never negative.',
          'Displacement is a vector: it has magnitude and direction.',
          'The magnitude of displacement is never greater than the distance travelled.'
        ],
        callout: 'A round trip can have a non-zero distance but zero displacement if the final position is the starting position.'
      },
      {
        heading: 'Speed and velocity',
        paragraphs: [
          'Average speed is the total distance travelled divided by the total time taken. Average velocity is the displacement divided by the time taken.',
          'For example, if a cyclist travels 120 m east in 20 s, the average speed is 6 m s⁻¹ and the average velocity is 6 m s⁻¹ east. If the cyclist returns to the starting point, the total distance increases but the overall displacement becomes zero.'
        ],
        bullets: [
          'Average speed = total distance ÷ total time.',
          'Average velocity = displacement ÷ time taken.',
          'The SI unit for both speed and velocity is metre per second (m s⁻¹).'
        ]
      },
      {
        heading: 'Acceleration',
        paragraphs: [
          'Acceleration describes how quickly velocity changes. An object accelerates if its speed changes, its direction changes, or both change.',
          'Average acceleration is the change in velocity divided by the time interval. A negative value may indicate acceleration in the negative direction; it does not automatically mean that an object is slowing down.'
        ],
        bullets: [
          'a = (v − u) ÷ t',
          'a is acceleration in m s⁻², u is initial velocity in m s⁻¹, v is final velocity in m s⁻¹ and t is time in seconds.',
          'Always choose a positive direction and use signs consistently.'
        ],
        callout: 'Deceleration means acceleration opposite to the direction of velocity. Check the chosen direction before interpreting a negative sign.'
      },
      {
        heading: 'Motion graphs',
        paragraphs: [
          'A displacement-time graph shows how displacement changes with time. Its gradient gives velocity. A horizontal line means the displacement is constant, so the object is at rest.',
          'A velocity-time graph shows how velocity changes with time. Its gradient gives acceleration, while the signed area between the graph and the time axis gives displacement.'
        ],
        bullets: [
          'Straight sloping line on a displacement-time graph: constant velocity.',
          'Curved displacement-time graph: changing velocity.',
          'Horizontal velocity-time graph: constant velocity.',
          'Straight sloping velocity-time graph: constant acceleration.',
          'Area below the time axis on a velocity-time graph represents negative displacement.'
        ]
      },
      {
        heading: 'Equations for constant acceleration',
        paragraphs: [
          'When acceleration is constant in a straight line, the following equations can connect displacement, initial velocity, final velocity, acceleration and time.',
          'The equations are not universal shortcuts for every motion problem. Use them only when the motion is along a straight line and acceleration is constant over the interval.'
        ],
        bullets: [
          'v = u + at',
          's = ut + ½at²',
          'v² = u² + 2as',
          's = ½(u + v)t'
        ],
        callout: 'Write down the known quantities, identify the unknown, select an equation containing those quantities, substitute with units, and check whether the answer is reasonable.'
      },
      {
        heading: 'Worked example: a vehicle accelerating uniformly',
        paragraphs: [
          'A vehicle increases its velocity from 4 m s⁻¹ to 16 m s⁻¹ in 6 s. Find its acceleration and the displacement during this interval, assuming constant acceleration.',
          'Acceleration: a = (v − u) ÷ t = (16 − 4) ÷ 6 = 2 m s⁻².',
          'Displacement: s = ½(u + v)t = ½(4 + 16) × 6 = 60 m.',
          'The acceleration is 2 m s⁻² and the displacement is 60 m in the direction of motion.'
        ],
        table: [
          ['Quantity', 'Value'],
          ['Initial velocity, u', '4 m s⁻¹'],
          ['Final velocity, v', '16 m s⁻¹'],
          ['Time, t', '6 s'],
          ['Acceleration, a', '2 m s⁻²'],
          ['Displacement, s', '60 m']
        ]
      }
    ],
    questions: [
      { prompt: 'A learner walks 8 m east and then 3 m west. What is the total distance travelled?', options: ['5 m', '8 m', '11 m', '24 m'], answer: 2, explanation: 'Distance is the total path length: 8 m + 3 m = 11 m.' },
      { prompt: 'For the same journey, what is the displacement from the starting point?', options: ['11 m east', '5 m east', '5 m west', '24 m east'], answer: 1, explanation: 'The learner finishes 8 − 3 = 5 m east of the starting point.' },
      { prompt: 'Which quantity is the gradient of a displacement-time graph?', options: ['Acceleration', 'Force', 'Velocity', 'Distance'], answer: 2, explanation: 'The gradient is change in displacement divided by change in time, which is velocity.' },
      { prompt: 'A velocity-time graph has a constant horizontal line above the time axis. What does this show?', options: ['The object is at rest', 'The object has constant positive velocity', 'The object has increasing acceleration', 'The object is moving with decreasing velocity'], answer: 1, explanation: 'A horizontal line means velocity is constant. Above the axis indicates positive velocity in the chosen direction.' },
      { prompt: 'A body changes velocity from 5 m s⁻¹ to 17 m s⁻¹ in 4 s. What is its average acceleration?', options: ['2 m s⁻²', '3 m s⁻²', '4 m s⁻²', '5.5 m s⁻²'], answer: 1, explanation: 'a = (v − u) ÷ t = (17 − 5) ÷ 4 = 3 m s⁻².' },
      { prompt: 'Which condition is required when applying the standard constant-acceleration equations?', options: ['The object must be stationary', 'The object must move in a circle', 'Acceleration must be constant along a straight line', 'The object must travel equal distances every second'], answer: 2, explanation: 'These equations apply to straight-line motion with constant acceleration over the interval considered.' }
    ]
  },

  'Senior School|Grade 11|Chemistry|1.2 Non-metals': {
    title: 'Non-metals',
    subtitle: 'Explore the characteristic properties, bonding and reactions of non-metallic elements.',
    estimatedMinutes: 30,
    outcomes: [
      'Describe common physical properties of non-metals and recognise important exceptions.',
      'Relate the position of non-metals in the periodic table to their electron arrangements.',
      'Explain how non-metal atoms form covalent bonds.',
      'Describe selected reactions of non-metals with oxygen and hydrogen.',
      'Distinguish acidic, neutral and other types of non-metal oxides using evidence.'
    ],
    vocabulary: [
      { term: 'Non-metal', definition: 'An element that generally does not show the typical metallic properties such as malleability, ductility and high electrical conductivity.' },
      { term: 'Covalent bond', definition: 'A chemical bond formed when atoms share one or more pairs of electrons.' },
      { term: 'Molecule', definition: 'A group of atoms held together by covalent bonds and acting as a discrete unit.' },
      { term: 'Allotrope', definition: 'One of two or more different structural forms of the same element in the same physical state.' },
      { term: 'Acidic oxide', definition: 'An oxide that reacts with water to form an acid or reacts with a base to form a salt and water.' },
      { term: 'Amphoteric oxide', definition: 'An oxide that reacts with both acids and bases.' }
    ],
    sections: [
      {
        heading: 'Where non-metals are found',
        paragraphs: [
          'Most non-metallic elements are found on the right-hand side of the periodic table. Hydrogen is an important exception: it is placed at the top of Group 1 because of its electron arrangement, but it is a non-metal.',
          'Non-metals include elements such as hydrogen, carbon, nitrogen, oxygen, phosphorus, sulfur and the halogens. The noble gases are also non-metals. Their properties vary, so a single description should be treated as a general pattern rather than a rule with no exceptions.'
        ],
        bullets: [
          'Many non-metals have relatively high electronegativity and tend to gain or share electrons in chemical reactions.',
          'Non-metals commonly form covalent compounds with other non-metals.',
          'Some non-metals exist as small molecules, while others form giant covalent structures.'
        ],
        callout: 'Hydrogen is a non-metal even though it appears in Group 1. Always use both the element’s position and its properties when classifying it.'
      },
      {
        heading: 'Physical properties and exceptions',
        paragraphs: [
          'At room temperature, many non-metals are gases, bromine is a liquid, and several are solids. Solid non-metals are often brittle rather than malleable or ductile.',
          'Non-metals generally conduct heat and electricity poorly. Graphite is a major exception because it conducts electricity due to delocalised electrons within its layers. Diamond, another form of carbon, does not conduct electricity under ordinary conditions.'
        ],
        table: [
          ['General pattern', 'Illustration or exception'],
          ['Often dull when solid', 'Iodine crystals have a noticeable lustre.'],
          ['Usually poor electrical conductors', 'Graphite conducts electricity.'],
          ['Solid forms are often brittle', 'They do not normally form malleable sheets or ductile wires.'],
          ['Many are gases at room temperature', 'Bromine is a liquid; carbon and sulfur are solids.']
        ],
        callout: 'Do not write that every non-metal is a gas or that no non-metal conducts electricity. Graphite and iodine are useful exceptions.'
      },
      {
        heading: 'Electron arrangement and covalent bonding',
        paragraphs: [
          'Many non-metal atoms have outer electron shells that are close to being full. When two non-metal atoms combine, they commonly share pairs of electrons so that each atom achieves a more stable outer-shell arrangement.',
          'A shared pair of electrons forms one covalent bond. Two shared pairs form a double bond, while three shared pairs form a triple bond. The number of bonds depends on the atoms and their electron arrangements.'
        ],
        bullets: [
          'Hydrogen forms H₂ with one shared pair: a single covalent bond.',
          'Oxygen forms O₂ with two shared pairs: a double covalent bond.',
          'Nitrogen forms N₂ with three shared pairs: a triple covalent bond.',
          'Water, H₂O, contains two O–H covalent bonds.'
        ],
        callout: 'In a covalent bond, electrons are shared. This differs from ionic bonding, in which electrons are transferred to form oppositely charged ions.'
      },
      {
        heading: 'Reactions with oxygen',
        paragraphs: [
          'Several non-metals react with oxygen to form non-metal oxides. Many of these oxides are acidic, although some are neutral and a few show other behaviour.',
          'Carbon burns in oxygen to form carbon dioxide when oxygen is plentiful. Sulfur burns in oxygen to form sulfur dioxide. These equations are balanced by ensuring that each element has the same number of atoms on both sides.'
        ],
        table: [
          ['Reaction', 'Balanced equation', 'Typical oxide behaviour'],
          ['Carbon in sufficient oxygen', 'C + O₂ → CO₂', 'Acidic oxide'],
          ['Sulfur in oxygen', 'S + O₂ → SO₂', 'Acidic oxide'],
          ['Hydrogen in oxygen', '2H₂ + O₂ → 2H₂O', 'Water is neutral under ordinary acid–base classification']
        ],
        bullets: [
          'Carbon dioxide dissolves in water to form a weakly acidic solution.',
          'Sulfur dioxide dissolves in water to form an acidic solution.',
          'Carbon monoxide is an example of a neutral oxide; not all non-metal oxides are acidic.'
        ],
        callout: 'Balance chemical equations using atoms, not by changing the formula of a compound.'
      },
      {
        heading: 'Reactions with hydrogen and the wider pattern',
        paragraphs: [
          'Some non-metals combine directly with hydrogen to form covalent compounds. For example, hydrogen combines with chlorine to form hydrogen chloride: H₂ + Cl₂ → 2HCl.',
          'Hydrogen chloride gas forms hydrochloric acid when dissolved in water. The acid behaviour belongs to the aqueous solution; the gas itself should not be casually described as hydrochloric acid.',
          'Non-metals also form a wide range of compounds with one another. Their bonding and properties depend on the elements involved and the structure formed.'
        ],
        bullets: [
          'Hydrogen chloride: HCl, a covalent molecular compound.',
          'Ammonia: NH₃, a covalent molecular compound of nitrogen and hydrogen.',
          'Water: H₂O, a covalent molecular compound of hydrogen and oxygen.'
        ]
      },
      {
        heading: 'Worked example: predicting an oxide',
        paragraphs: [
          'A learner burns sulfur in oxygen and dissolves some of the product in water. Predict the likely type of oxide and the nature of the resulting solution.',
          'Step 1: Write the balanced equation: S + O₂ → SO₂.',
          'Step 2: Recognise sulfur dioxide as a common acidic oxide.',
          'Step 3: When sulfur dioxide dissolves in water, it forms an acidic solution containing sulfurous acid in equilibrium with dissolved sulfur dioxide.',
          'Conclusion: the product is an acidic oxide and the resulting solution is acidic. This prediction is based on the chemical behaviour of the oxide, not simply on the fact that sulfur is a non-metal.'
        ],
        callout: 'Use a reaction or an indicator result as evidence when identifying whether a solution is acidic.'
      }
    ],
    questions: [
      { prompt: 'Which statement about the position of non-metals in the periodic table is most accurate?', options: ['All non-metals are in Group 1.', 'Most are on the right-hand side, while hydrogen is a non-metal in Group 1.', 'All non-metals are in the transition block.', 'Non-metals are not included in the periodic table.'], answer: 1, explanation: 'Most non-metals are on the right-hand side. Hydrogen is the important non-metal placed in Group 1.' },
      { prompt: 'Which substance is a well-known non-metal that conducts electricity?', options: ['Diamond', 'Sulfur', 'Graphite', 'Oxygen'], answer: 2, explanation: 'Graphite has delocalised electrons that can move along its layers and carry electrical charge.' },
      { prompt: 'What happens when two non-metal atoms form a typical covalent bond?', options: ['They share one or more pairs of electrons.', 'One atom always loses all its electrons.', 'They form a sea of mobile electrons.', 'Their nuclei combine.'], answer: 0, explanation: 'Covalent bonding involves the sharing of electron pairs between atoms.' },
      { prompt: 'Which equation correctly represents the complete combustion of carbon in oxygen?', options: ['C + O₂ → CO₂', 'C + O → CO₂', '2C + O₂ → CO₂', 'C₂ + O₂ → 2CO₂'], answer: 0, explanation: 'One carbon atom and two oxygen atoms are present on both sides of C + O₂ → CO₂.' },
      { prompt: 'Which statement about non-metal oxides is correct?', options: ['Every non-metal oxide is acidic.', 'Many are acidic, but some such as carbon monoxide are neutral.', 'All non-metal oxides are basic.', 'Oxides cannot dissolve in water.'], answer: 1, explanation: 'Many non-metal oxides are acidic, but carbon monoxide is a neutral oxide. Avoid treating a general pattern as universal.' },
      { prompt: 'A gas formed when hydrogen reacts with chlorine dissolves in water and produces an acidic solution. Which compound is formed?', options: ['H₂O', 'NH₃', 'HCl', 'CO₂'], answer: 2, explanation: 'Hydrogen and chlorine form hydrogen chloride, HCl. Its aqueous solution is hydrochloric acid.' }
    ]
  },

  'Senior School|Grade 11|Chemistry|2.1 Salts': {
    title: 'Salts',
    subtitle: 'Understand how salts form and choose a suitable method for preparing them.',
    estimatedMinutes: 30,
    outcomes: [
      'Define salts and identify the ions present in common examples.',
      'Write word and balanced symbol equations for selected salt-forming reactions.',
      'Choose a suitable preparation method for soluble and insoluble salts.',
      'Describe how to obtain a pure, dry sample of a salt.',
      'Use solubility information to predict whether a precipitate forms.'
    ],
    vocabulary: [
      { term: 'Salt', definition: 'An ionic compound formed when the hydrogen ion of an acid is wholly or partly replaced by a metal ion or ammonium ion.' },
      { term: 'Neutralisation', definition: 'A reaction in which an acid reacts with a base; in a typical acid–alkali reaction, hydrogen ions react with hydroxide ions to form water.' },
      { term: 'Precipitate', definition: 'An insoluble solid formed when suitable solutions react.' },
      { term: 'Filtration', definition: 'A separation method that uses a porous barrier to separate an insoluble solid from a liquid.' },
      { term: 'Crystallisation', definition: 'The formation of solid crystals from a solution, commonly as it becomes concentrated and cools.' },
      { term: 'Solubility', definition: 'The extent to which a substance dissolves in a specified solvent under stated conditions.' }
    ],
    sections: [
      {
        heading: 'What is a salt?',
        paragraphs: [
          'A salt is an ionic compound that can be formed when the replaceable hydrogen ion of an acid is replaced by a metal ion or an ammonium ion. Salts contain positive and negative ions arranged in an ionic lattice.',
          'The name of a salt usually identifies its positive ion and the negative ion derived from the acid. For example, sodium chloride contains sodium ions and chloride ions; copper(II) sulfate contains copper(II) ions and sulfate ions.'
        ],
        table: [
          ['Salt', 'Positive ion', 'Negative ion'],
          ['Sodium chloride, NaCl', 'Na⁺', 'Cl⁻'],
          ['Potassium nitrate, KNO₃', 'K⁺', 'NO₃⁻'],
          ['Copper(II) sulfate, CuSO₄', 'Cu²⁺', 'SO₄²⁻'],
          ['Ammonium chloride, NH₄Cl', 'NH₄⁺', 'Cl⁻']
        ],
        callout: 'Check that the total positive and negative charges balance in the formula of an ionic salt.'
      },
      {
        heading: 'Common reactions that form salts',
        paragraphs: [
          'Acids react with different substances to form salts. The products depend on the reactants, so learn the reaction patterns and practise balancing the equations.',
          'An acid reacting with an alkali produces a salt and water. An acid reacting with a suitable metal oxide or hydroxide also produces a salt and water. An acid reacting with a carbonate produces a salt, water and carbon dioxide.'
        ],
        table: [
          ['Reactants', 'General products', 'Example equation'],
          ['Acid + alkali', 'Salt + water', 'HCl + NaOH → NaCl + H₂O'],
          ['Acid + metal oxide', 'Salt + water', 'H₂SO₄ + CuO → CuSO₄ + H₂O'],
          ['Acid + carbonate', 'Salt + water + carbon dioxide', '2HCl + CaCO₃ → CaCl₂ + H₂O + CO₂']
        ],
        bullets: [
          'The salt name depends on the metal or ammonium ion and the acid used.',
          'Hydrochloric acid forms chloride salts.',
          'Nitric acid forms nitrate salts.',
          'Sulfuric acid forms sulfate salts.'
        ],
        callout: 'A carbonate reaction can be recognised by the production of carbon dioxide, which turns limewater milky.'
      },
      {
        heading: 'Preparing a soluble salt using an insoluble base',
        paragraphs: [
          'A soluble salt can be prepared by reacting a suitable acid with an excess of an insoluble base such as copper(II) oxide. The excess base ensures that all the acid is used up.',
          'Warm the dilute acid gently, add the insoluble base in small portions while stirring, and continue until some solid remains unreacted. Filter the mixture to remove the excess solid. Heat the filtrate gently to concentrate it, then allow it to cool so crystals form. Finally, separate and dry the crystals.'
        ],
        bullets: [
          'Warm the dilute acid gently; do not boil it vigorously.',
          'Add the insoluble base until no more reacts and a little remains.',
          'Filter to remove excess unreacted base.',
          'Concentrate the filtrate and allow it to cool for crystallisation.',
          'Collect and dry the crystals using a suitable method.'
        ],
        callout: 'Do not use an excess of a soluble alkali when preparing a soluble salt this way: the extra alkali would remain dissolved and contaminate the product.'
      },
      {
        heading: 'Preparing a soluble salt by titration',
        paragraphs: [
          'When both reactants are soluble, such as an acid and an alkali, an excess reactant cannot be removed by simple filtration. Titration is used to find the exact volumes that neutralise each other.',
          'Measure a known volume of alkali into a flask, add a suitable indicator, and titrate with the acid until the end-point is reached. Record the volumes. Repeat the reaction using the same measured volumes but without indicator, so the salt solution is not contaminated by the indicator. Then concentrate the solution and crystallise the salt.'
        ],
        bullets: [
          'Use an indicator to identify the end-point in the trial titration.',
          'Record the volumes needed for neutralisation.',
          'Repeat with the measured volumes without indicator to obtain a cleaner salt solution.',
          'Concentrate and crystallise the solution.'
        ],
        callout: 'The indicator is useful for finding the end-point, but the indicator should not be left in the final pure salt sample.'
      },
      {
        heading: 'Preparing an insoluble salt by precipitation',
        paragraphs: [
          'An insoluble salt can be prepared by mixing two suitable soluble salt solutions. The ions exchange partners; if one product is insoluble, it forms a precipitate.',
          'For example, mixing aqueous silver nitrate and sodium chloride forms insoluble silver chloride. The precipitate can be separated by filtration, washed with distilled water to remove soluble impurities, and dried.'
        ],
        table: [
          ['Step', 'What happens'],
          ['Mix', 'Combine measured solutions containing the required ions.'],
          ['Precipitate', 'The insoluble salt forms as a solid.'],
          ['Filter', 'Separate the solid from the solution.'],
          ['Wash', 'Rinse the solid with distilled water to remove soluble impurities.'],
          ['Dry', 'Allow the washed solid to dry using a suitable method.']
        ],
        bullets: [
          'AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq).',
          'The state symbol (s) indicates the insoluble solid precipitate.',
          'The filtrate contains the soluble substances that remain in solution.'
        ],
        callout: 'Use solubility information to decide whether precipitation is possible before choosing the reactants.'
      },
      {
        heading: 'Worked example: choosing a preparation method',
        paragraphs: [
          'A learner needs to prepare pure copper(II) sulfate crystals from dilute sulfuric acid. Copper(II) oxide is available. Which method should be used?',
          'Step 1: Copper(II) oxide is an insoluble base, while copper(II) sulfate is soluble.',
          'Step 2: Warm the dilute sulfuric acid gently and add copper(II) oxide in portions until some remains unreacted.',
          'Step 3: Filter to remove excess copper(II) oxide.',
          'Step 4: Concentrate the blue filtrate gently and allow it to cool so copper(II) sulfate crystals form.',
          'Step 5: Collect and dry the crystals. The insoluble excess base was removed by filtration, leaving the soluble salt in the filtrate.'
        ],
        table: [
          ['Stage', 'Purpose'],
          ['Add excess CuO', 'Ensure the acid is fully reacted.'],
          ['Filter', 'Remove unreacted copper(II) oxide.'],
          ['Concentrate and cool', 'Allow copper(II) sulfate crystals to form.'],
          ['Collect and dry', 'Obtain the solid salt sample.']
        ]
      }
    ],
    questions: [
      { prompt: 'Which pair of ions is present in sodium sulfate, Na₂SO₄?', options: ['Na⁺ and SO₄²⁻', 'Na²⁺ and SO₄⁻', 'Na⁺ and S²⁻', 'Na²⁺ and O²⁻'], answer: 0, explanation: 'Sodium forms Na⁺ ions and sulfate is SO₄²⁻. Two sodium ions balance the 2− charge of one sulfate ion.' },
      { prompt: 'What are the products when hydrochloric acid reacts with sodium hydroxide?', options: ['Sodium chloride and water', 'Sodium oxide and hydrogen', 'Sodium chloride and carbon dioxide', 'Sodium and chlorine'], answer: 0, explanation: 'An acid reacting with an alkali forms a salt and water: HCl + NaOH → NaCl + H₂O.' },
      { prompt: 'Why is excess copper(II) oxide added when preparing copper(II) sulfate from sulfuric acid?', options: ['To make the salt insoluble', 'To ensure all the acid reacts; excess solid can then be filtered off', 'To produce carbon dioxide', 'To act as an indicator'], answer: 1, explanation: 'Copper(II) oxide is insoluble. Any unreacted excess can be removed by filtration after the acid has reacted.' },
      { prompt: 'Which method is most suitable for preparing an insoluble salt from two soluble salt solutions?', options: ['Distillation only', 'Precipitation followed by filtration', 'Titration followed by evaporation only', 'Chromatography'], answer: 1, explanation: 'Mixing suitable solutions forms the insoluble salt as a precipitate, which can be filtered, washed and dried.' },
      { prompt: 'What is the purpose of washing a precipitate with distilled water?', options: ['To dissolve the precipitate completely', 'To remove soluble impurities left on the solid', 'To turn it into a gas', 'To make it react with the filter paper'], answer: 1, explanation: 'Washing removes soluble substances adhering to the precipitate without intentionally dissolving the insoluble product.' },
      { prompt: 'Which acid forms nitrate salts?', options: ['Hydrochloric acid', 'Sulfuric acid', 'Nitric acid', 'Ethanoic acid'], answer: 2, explanation: 'Nitric acid forms nitrate salts; hydrochloric acid forms chlorides and sulfuric acid forms sulfates.' }
    ]
  },

  'Senior School|Grade 11|Chemistry|2.2 Gas Laws': {
    title: 'Gas laws',
    subtitle: 'Use particle motion and measurable variables to explain how gases behave.',
    estimatedMinutes: 30,
    outcomes: [
      'Describe the assumptions of the kinetic particle model for an ideal gas.',
      'State Boyle’s law and use it to solve pressure–volume problems.',
      'State Charles’s law and the pressure law using absolute temperature.',
      'Apply the combined gas equation to a fixed amount of gas.',
      'Convert temperatures from degrees Celsius to kelvin before gas-law calculations.'
    ],
    vocabulary: [
      { term: 'Pressure', definition: 'Force exerted per unit area; gas pressure results from particles colliding with the walls of their container.' },
      { term: 'Absolute temperature', definition: 'Temperature measured from absolute zero on the kelvin scale.' },
      { term: 'Boyle’s law', definition: 'For a fixed amount of gas at constant temperature, pressure is inversely proportional to volume.' },
      { term: 'Charles’s law', definition: 'For a fixed amount of gas at constant pressure, volume is directly proportional to absolute temperature.' },
      { term: 'Pressure law', definition: 'For a fixed amount of gas at constant volume, pressure is directly proportional to absolute temperature.' },
      { term: 'Ideal gas', definition: 'A simplified model of a gas whose particles have negligible volume and no intermolecular forces except during collisions.' }
    ],
    sections: [
      {
        heading: 'The kinetic particle model of a gas',
        paragraphs: [
          'A gas consists of particles moving continuously and randomly. The particles are far apart compared with their own size, and they collide with one another and with the walls of the container.',
          'Gas pressure is caused by particles colliding with the container walls and changing their momentum. Increasing the frequency or strength of collisions per unit area increases the pressure.',
          'The average kinetic energy of gas particles increases when the absolute temperature increases. This helps explain why gas pressure or volume changes when a gas is heated, depending on which conditions are held constant.'
        ],
        bullets: [
          'Gas particles move randomly in all directions.',
          'Collisions are treated as elastic in the ideal-gas model.',
          'The particles are assumed to occupy negligible volume compared with the container.',
          'Intermolecular attractions are neglected in the ideal-gas model.'
        ],
        callout: 'The ideal-gas model is an approximation. Real gases behave most ideally at relatively low pressure and high temperature.'
      },
      {
        heading: 'Boyle’s law: pressure and volume',
        paragraphs: [
          'For a fixed amount of gas at constant temperature, reducing the volume makes particles hit the container walls more frequently. The pressure therefore increases.',
          'Boyle’s law states that pressure is inversely proportional to volume when temperature and amount of gas are constant. The relationship can be written as P₁V₁ = P₂V₂.'
        ],
        bullets: [
          'P₁ and V₁ are the initial pressure and volume.',
          'P₂ and V₂ are the final pressure and volume.',
          'Use the same pressure units on both sides and the same volume units on both sides.',
          'If volume is halved at constant temperature, pressure doubles.'
        ],
        callout: 'Boyle’s law only applies when the amount of gas and temperature remain constant.'
      },
      {
        heading: 'Charles’s law: volume and temperature',
        paragraphs: [
          'At constant pressure, heating a fixed amount of gas increases the average kinetic energy of its particles. The gas expands until the collision effects are consistent with the same external pressure.',
          'Charles’s law states that volume is directly proportional to absolute temperature at constant pressure. The relationship is V₁/T₁ = V₂/T₂.'
        ],
        bullets: [
          'Temperature must be measured in kelvin, not degrees Celsius.',
          'Convert using T(K) = t(°C) + 273.15; school calculations may use 273 when instructed.',
          'If absolute temperature doubles at constant pressure, volume doubles.'
        ],
        callout: 'Never substitute a Celsius temperature directly into a gas-law ratio. Convert to kelvin first.'
      },
      {
        heading: 'The pressure law: pressure and temperature',
        paragraphs: [
          'When a gas is heated in a sealed, rigid container, its volume remains constant. The particles move faster and collide with the walls more frequently and with greater momentum change, so the pressure increases.',
          'The pressure law states that pressure is directly proportional to absolute temperature for a fixed amount of gas at constant volume. It can be written as P₁/T₁ = P₂/T₂.'
        ],
        bullets: [
          'The container must have constant volume.',
          'The amount of gas must remain fixed.',
          'Use kelvin for both temperatures.',
          'At constant volume, doubling absolute temperature doubles pressure.'
        ]
      },
      {
        heading: 'The combined gas equation',
        paragraphs: [
          'For a fixed amount of gas when pressure, volume and temperature may all change, the combined gas equation links the initial and final states: P₁V₁/T₁ = P₂V₂/T₂.',
          'This equation combines the relationships described by Boyle’s law, Charles’s law and the pressure law. Temperatures must be in kelvin, and units for pressure and volume must be consistent.'
        ],
        bullets: [
          'Write down the known initial and final quantities.',
          'Convert all temperatures to kelvin.',
          'Substitute values carefully, keeping units consistent.',
          'Rearrange the equation for the unknown and check whether the result is reasonable.'
        ],
        callout: 'The combined gas equation assumes the same amount of gas is present in both states.'
      },
      {
        heading: 'Worked example: applying Boyle’s law',
        paragraphs: [
          'A gas occupies 300 cm³ at a pressure of 100 kPa. It is compressed at constant temperature until its volume is 200 cm³. Calculate the final pressure.',
          'Step 1: Identify the known values: P₁ = 100 kPa, V₁ = 300 cm³ and V₂ = 200 cm³.',
          'Step 2: Apply Boyle’s law: P₁V₁ = P₂V₂.',
          'Step 3: Rearrange: P₂ = (P₁V₁) ÷ V₂.',
          'Step 4: Substitute: P₂ = (100 × 300) ÷ 200 = 150 kPa.',
          'The final pressure is 150 kPa. The pressure is higher because the gas occupies a smaller volume at the same temperature.'
        ],
        table: [
          ['Quantity', 'Value'],
          ['Initial pressure, P₁', '100 kPa'],
          ['Initial volume, V₁', '300 cm³'],
          ['Final volume, V₂', '200 cm³'],
          ['Final pressure, P₂', '150 kPa']
        ]
      }
    ],
    questions: [
      { prompt: 'What causes the pressure of a gas in a sealed container?', options: ['Particles dissolving in the walls', 'Gas particles colliding with the container walls', 'The gas particles becoming heavier', 'The container producing new particles'], answer: 1, explanation: 'Gas pressure is due to collisions of moving gas particles with the walls of the container.' },
      { prompt: 'A fixed amount of gas is compressed at constant temperature. What happens to its pressure?', options: ['It decreases', 'It stays unchanged', 'It increases', 'It becomes zero'], answer: 2, explanation: 'Boyle’s law states that pressure is inversely proportional to volume at constant temperature.' },
      { prompt: 'Which equation represents Charles’s law?', options: ['P₁V₁ = P₂V₂', 'V₁/T₁ = V₂/T₂', 'P₁/T₁ = P₂/T₂', 'P₁V₁T₁ = P₂V₂T₂'], answer: 1, explanation: 'Charles’s law relates volume and absolute temperature at constant pressure.' },
      { prompt: 'A gas is at 27 °C. What is its approximate absolute temperature?', options: ['27 K', '246 K', '300 K', '327 K'], answer: 2, explanation: 'T(K) = 27 + 273 = 300 K using the school-level conversion.' },
      { prompt: 'Which conditions are required for the pressure law?', options: ['Constant pressure and changing volume', 'Constant volume and a fixed amount of gas', 'Constant temperature and changing amount of gas', 'Constant volume and changing amount of gas'], answer: 1, explanation: 'The pressure law applies to a fixed amount of gas at constant volume.' },
      { prompt: 'A gas has P₁ = 100 kPa, V₁ = 300 cm³ and V₂ = 200 cm³ at constant temperature. What is P₂?', options: ['66.7 kPa', '100 kPa', '150 kPa', '200 kPa'], answer: 2, explanation: 'P₂ = P₁V₁/V₂ = (100 × 300)/200 = 150 kPa.' }
    ]
  },

  'Senior School|Grade 11|Core Mathematics|1.1 Quadratic Expressions and Equations': {
    title: 'Quadratic expressions and equations',
    subtitle: 'Expand, factorise and solve quadratic expressions using clear algebraic reasoning.',
    estimatedMinutes: 30,
    outcomes: [
      'Recognise a quadratic expression and identify its coefficients.',
      'Expand products of linear expressions.',
      'Factorise simple quadratic expressions.',
      'Solve quadratic equations by factorisation and check the solutions.'
    ],
    vocabulary: [
      { term: 'Quadratic expression', definition: 'An expression that can be written as ax² + bx + c, where a is not zero.' },
      { term: 'Coefficient', definition: 'A numerical factor multiplying a variable or term.' },
      { term: 'Expand', definition: 'Multiply out brackets to write an equivalent expression without those brackets.' },
      { term: 'Factorise', definition: 'Write an expression as a product of simpler factors.' },
      { term: 'Quadratic equation', definition: 'An equation involving a squared variable, commonly written ax² + bx + c = 0, where a is not zero.' },
      { term: 'Root or solution', definition: 'A value of the variable that makes an equation true.' }
    ],
    sections: [
      {
        heading: 'Recognising quadratic expressions',
        paragraphs: [
          'A quadratic expression has degree two. Its standard form is ax² + bx + c, where a, b and c are constants and a ≠ 0.',
          'For example, 3x² − 5x + 2 is quadratic. The coefficient of x² is 3, the coefficient of x is −5 and the constant term is 2. The coefficient of x² cannot be zero, otherwise the expression would not be quadratic.'
        ],
        bullets: [
          'The highest power of the variable is 2.',
          'The expression may have an x² term, an x term and a constant term.',
          'A quadratic expression is not the same as a quadratic equation: an equation includes an equals sign.'
        ],
        callout: 'Put the expression in descending powers before identifying a, b and c.'
      },
      {
        heading: 'Expanding two brackets',
        paragraphs: [
          'To expand two brackets, multiply every term in the first bracket by every term in the second bracket, then collect like terms.',
          'For (x + 3)(x + 2), multiply to obtain x² + 2x + 3x + 6. Collecting like terms gives x² + 5x + 6.'
        ],
        bullets: [
          '(x + p)(x + q) = x² + (p + q)x + pq.',
          'Keep track of negative signs when multiplying terms.',
          'Check by substituting a simple value of x into both forms.'
        ]
      },
      {
        heading: 'Factorising simple quadratic expressions',
        paragraphs: [
          'Factorising reverses expansion. For x² + 5x + 6, find two numbers whose product is 6 and whose sum is 5. The numbers are 2 and 3, so x² + 5x + 6 = (x + 2)(x + 3).',
          'For x² − x − 6, the two numbers must multiply to −6 and add to −1. They are −3 and 2, giving (x − 3)(x + 2).'
        ],
        bullets: [
          'For x² + bx + c, look for numbers p and q such that p + q = b and pq = c.',
          'If c is negative, the two numbers have opposite signs.',
          'If c is positive, the two numbers have the same sign; their sum determines which sign is needed.'
        ],
        callout: 'Always expand your factors again to check that they reproduce the original expression.'
      },
      {
        heading: 'Solving by factorisation',
        paragraphs: [
          'To solve a quadratic equation by factorisation, first write it in the form ax² + bx + c = 0. Factorise the left-hand side, then use the zero-product property: if two factors multiply to zero, at least one factor must be zero.',
          'For x² + 5x + 6 = 0, factorise to get (x + 2)(x + 3) = 0. Therefore x + 2 = 0 or x + 3 = 0, giving x = −2 or x = −3.'
        ],
        bullets: [
          'Set the equation equal to zero before applying the zero-product property.',
          'Set each factor equal to zero separately.',
          'A quadratic equation may have two, one or no real solutions.'
        ],
        callout: 'Do not divide both sides by a factor containing the variable: that can remove a valid solution.'
      },
      {
        heading: 'Worked example: solve a quadratic equation',
        paragraphs: [
          'Solve x² − x − 6 = 0.',
          'Step 1: Find two numbers with product −6 and sum −1. They are −3 and 2.',
          'Step 2: Factorise: (x − 3)(x + 2) = 0.',
          'Step 3: Set each factor to zero: x − 3 = 0 or x + 2 = 0.',
          'Step 4: The solutions are x = 3 or x = −2.',
          'Check: when x = 3, 9 − 3 − 6 = 0. When x = −2, 4 + 2 − 6 = 0. Both values satisfy the original equation.'
        ],
        table: [
          ['Step', 'Working'],
          ['Factorise', '(x − 3)(x + 2) = 0'],
          ['First factor', 'x − 3 = 0, so x = 3'],
          ['Second factor', 'x + 2 = 0, so x = −2'],
          ['Solutions', 'x = 3 or x = −2']
        ]
      }
    ],
    questions: [
      { prompt: 'Which expression is quadratic?', options: ['4x + 7', 'x³ − 2x', '3x² − 5x + 2', '9'], answer: 2, explanation: 'The highest power of x is 2, and the coefficient of x² is non-zero.' },
      { prompt: 'Expand (x + 4)(x + 1).', options: ['x² + 5x + 4', 'x² + 4x + 1', 'x² + 5', 'x² + 4x + 4'], answer: 0, explanation: 'x×x + x×1 + 4×x + 4×1 = x² + 5x + 4.' },
      { prompt: 'Which is the correct factorisation of x² + 7x + 12?', options: ['(x + 2)(x + 6)', '(x + 3)(x + 4)', '(x − 3)(x − 4)', '(x + 1)(x + 12)'], answer: 1, explanation: 'The numbers 3 and 4 multiply to 12 and add to 7.' },
      { prompt: 'Factorise x² − 2x − 8.', options: ['(x − 4)(x + 2)', '(x + 4)(x − 2)', '(x − 4)(x − 2)', '(x + 4)(x + 2)'], answer: 0, explanation: '−4 × 2 = −8 and −4 + 2 = −2.' },
      { prompt: 'Solve (x − 5)(x + 1) = 0.', options: ['x = 5 only', 'x = −1 only', 'x = 5 or x = −1', 'x = −5 or x = 1'], answer: 2, explanation: 'The zero-product property gives x − 5 = 0 or x + 1 = 0.' },
      { prompt: 'Why should a quadratic equation be rearranged to equal zero before using the zero-product property?', options: ['Because the factors must multiply to zero', 'Because all quadratic coefficients must be positive', 'Because the variable must be removed', 'Because the constant term must be one'], answer: 0, explanation: 'The zero-product property applies when a product of factors equals zero.' }
    ]
  },
};

export function getAuthoredLesson({ division, grade, subject, topic }) {
  const key = [division, grade, subject, topic].join('|');
  return authoredLessons[key] || null;
}
