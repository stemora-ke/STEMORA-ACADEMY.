// Official KICD learning-area inventory for STEMORA ACADEMY.
// This is the catalogue layer, not the extracted syllabus content.
// Strand/sub-strand details will be added to curriculumData.js after each
// official grade-and-subject design has been checked.

const JUNIOR_SOURCE = 'https://kicd.ac.ke/cbc-materials/curriculum-designs/junior-school-designs/';
const SENIOR_SOURCE = 'https://kicd.ac.ke/cbc-materials/curriculum-designs/senior-school-designs/';

const juniorCore = [
  'English',
  'Kiswahili',
  'Mathematics',
  'Integrated Science',
  'Social Studies',
  'Agriculture',
  'Pre-Technical Studies',
  'Creative Arts and Sports',
];

const juniorReligiousAndLanguages = [
  'Christian Religious Education',
  'Hindu Religious Education',
  'Islamic Religious Education',
  'Arabic',
  'French',
  'German',
  'Indigenous Language',
  'Mandarin',
];

const juniorGrade9ReligiousAndLanguages = [
  'Hindu Religious Education',
  'Islamic Religious Education',
  'Arabic',
  'French',
  'German',
  'Indigenous Language',
  'Mandarin',
];

const seniorCategories = {
  'Applied Sciences': [
    'Agriculture',
    'Home Science',
    'Computer Studies',
    'Information Communication Technology',
  ],
  'Arts & Sports': [
    'Fine Arts',
    'Music and Dance',
    'Physical Education',
    'Sports and Recreation',
    'Theatre and Film',
  ],
  'Foreign Languages': [
    'Arabic',
    'French',
    'German',
    'Mandarin Chinese',
  ],
  Humanities: [
    'Business Studies',
    'Community Service Learning',
    'Geography',
    'History and Citizenship',
  ],
  Languages: [
    'English',
    'Fasihi ya Kiswahili',
    'Indigenous Languages',
    'Kiswahili',
    'Literature in English',
  ],
  'Pure Sciences': [
    'Biology',
    'Chemistry',
    'Core Mathematics',
    'Essential Mathematics',
    'General Science',
    'Physics',
  ],
  'Religious Education': [
    'Christian Religious Education',
    'Hindu Religious Education',
    'Islamic Religious Education',
  ],
  'Technical Studies': [
    'Aviation',
    'Building Construction',
    'Electricity',
    'Marine & Fisheries Technology',
    'Media Technology',
    'Metalwork',
    'Power Mechanics',
    'Woodwork',
  ],
};

const makeJuniorEntries = (grade) => {
  const religiousAndLanguages =
    grade === 'Grade 9'
      ? juniorGrade9ReligiousAndLanguages
      : juniorReligiousAndLanguages;

  return [...juniorCore, ...religiousAndLanguages].map((name) => ({
    name,
    category: 'Learning Areas',
    officialLibrary: JUNIOR_SOURCE,
    status: 'catalogued',
  }));
};

const makeSeniorEntries = () =>
  Object.entries(seniorCategories).flatMap(([category, subjects]) =>
    subjects.map((name) => ({
      name,
      category,
      officialLibrary: SENIOR_SOURCE,
      status: 'catalogued',
    })),
  );

export const curriculumCatalog = {
  sourceAuthority: 'Kenya Institute of Curriculum Development (KICD)',
  sourceType: 'Official curriculum design libraries',
  junior: {
    'Grade 7': makeJuniorEntries('Grade 7'),
    'Grade 8': makeJuniorEntries('Grade 8'),
    'Grade 9': makeJuniorEntries('Grade 9'),
  },
  senior: {
    'Grade 10': makeSeniorEntries(),
    'Grade 11': makeSeniorEntries(),
    'Grade 12': makeSeniorEntries(),
  },
  verificationNotes: [
    'The current KICD online Junior School library lists 16 learning areas for Grades 7 and 8, and 15 for Grade 9. The Grade 9 list currently omits Christian Religious Education; confirm against the specific Grade 9 library before treating this as a definitive non-offering.',
    'The current KICD online Senior School library lists 39 subject options per grade. A separate KICD 2025 Senior School materials-submission document lists Kenya Sign Language and Sign Language among Grade 11 learning areas; confirm their current curriculum-design availability and grade applicability before adding them to the standard grade inventory.',
    'Senior School subject options are not all taken by every learner. A Grade 10 KICD curriculum design states that learners take seven learning areas: four compulsory and three selected according to pathway. Do not present the catalogue as an individual learner timetable.',
    'The eight Senior School headings in this catalogue are KICD library subject categories, not the three Senior School pathways. Pathways are STEM, Social Sciences, and Arts & Sports Science.',
  ],
};

export const curriculumCatalogSummary = Object.fromEntries(
  Object.entries(curriculumCatalog)
    .filter(([key]) => key === 'junior' || key === 'senior')
    .map(([division, grades]) => [
      division,
      Object.fromEntries(
        Object.entries(grades).map(([grade, entries]) => [
          grade,
          entries.length,
        ]),
      ),
    ]),
);
