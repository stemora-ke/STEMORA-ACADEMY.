import { curriculumData } from '../src/curriculumData.js'
import { curriculumCatalog } from '../src/curriculumCatalog.js'

const expectedCounts = {
  junior: {
    'Grade 7': 16,
    'Grade 8': 16,
    'Grade 9': 15,
  },
  senior: {
    'Grade 10': 39,
    'Grade 11': 39,
    'Grade 12': 39,
  },
}

const errors = []
const summary = []

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0
}

for (const [division, grades] of Object.entries(expectedCounts)) {
  const expectedGradeNames = Object.keys(grades)
  const actualGradeNames = Object.keys(curriculumData?.[division] || {})

  for (const actualGradeName of actualGradeNames) {
    if (!expectedGradeNames.includes(actualGradeName)) {
      errors.push(
        `Unexpected key under curriculumData.${division}: ${actualGradeName}. Subject structures must be nested under their grade.`,
      )
    }
  }

  for (const [grade, expectedCount] of Object.entries(grades)) {
    const catalogueEntries = curriculumCatalog?.[division]?.[grade]
    const gradeData = curriculumData?.[division]?.[grade]

    if (!Array.isArray(catalogueEntries)) {
      errors.push(`Missing catalogue array: ${division} / ${grade}`)
      continue
    }

    if (!gradeData || typeof gradeData !== 'object' || Array.isArray(gradeData)) {
      errors.push(`Missing curriculum data object: ${division} / ${grade}`)
      continue
    }

    if (catalogueEntries.length !== expectedCount) {
      errors.push(
        `${division} / ${grade}: expected ${expectedCount} catalogue entries, found ${catalogueEntries.length}`,
      )
    }

    const catalogueNames = new Set()
    for (const entry of catalogueEntries) {
      if (!isNonEmptyString(entry?.name)) {
        errors.push(`Unnamed catalogue entry: ${division} / ${grade}`)
        continue
      }
      if (catalogueNames.has(entry.name)) {
        errors.push(`Duplicate catalogue subject: ${division} / ${grade} / ${entry.name}`)
      }
      catalogueNames.add(entry.name)
      if (!isNonEmptyString(entry.category) || !isNonEmptyString(entry.officialLibrary)) {
        errors.push(`Incomplete catalogue metadata: ${division} / ${grade} / ${entry.name}`)
      }
    }

    for (const [subjectName, subjectData] of Object.entries(gradeData)) {
      if (!catalogueNames.has(subjectName)) {
        errors.push(`Curriculum subject is not in the grade catalogue: ${division} / ${grade} / ${subjectName}`)
      }

      if (!isNonEmptyString(subjectData?.officialSource) ||
          !subjectData.officialSource.startsWith('https://')) {
        errors.push(`Missing HTTPS official source: ${division} / ${grade} / ${subjectName}`)
      }

      if (!Array.isArray(subjectData?.strands) || subjectData.strands.length === 0) {
        errors.push(`Missing strand list: ${division} / ${grade} / ${subjectName}`)
        continue
      }

      for (const [strandIndex, strand] of subjectData.strands.entries()) {
        if (!isNonEmptyString(strand?.name)) {
          errors.push(`Unnamed strand: ${division} / ${grade} / ${subjectName} / #${strandIndex + 1}`)
        }
        if (!Array.isArray(strand?.subStrands)) {
          errors.push(`Missing sub-strand array: ${division} / ${grade} / ${subjectName} / ${strand?.name || strandIndex + 1}`)
          continue
        }

        for (const subStrand of strand.subStrands) {
          if (!isNonEmptyString(subStrand?.name)) {
            errors.push(`Unnamed sub-strand: ${division} / ${grade} / ${subjectName} / ${strand?.name || strandIndex + 1}`)
          }
          if (subStrand?.lessons !== undefined &&
              (!Number.isInteger(subStrand.lessons) || subStrand.lessons <= 0)) {
            errors.push(
              `Invalid lesson allocation: ${division} / ${grade} / ${subjectName} / ${subStrand?.name || 'unnamed sub-strand'}`,
            )
          }
        }
      }
    }

    const completed = catalogueEntries.filter((entry) =>
      Array.isArray(gradeData[entry.name]?.strands) &&
      gradeData[entry.name].strands.length > 0,
    ).length
    summary.push({
      division,
      grade,
      catalogueCount: catalogueEntries.length,
      detailedCount: completed,
      pendingCount: catalogueEntries.length - completed,
    })
  }
}

if (errors.length > 0) {
  console.error('STEMORA curriculum validation failed:')
  for (const error of errors) console.error(`- ${error}`)
  process.exitCode = 1
} else {
  console.log('STEMORA curriculum structure validation passed.')
}

for (const item of summary) {
  console.log(
    `${item.division} / ${item.grade}: ${item.catalogueCount} listed, ${item.detailedCount} with strand detail, ${item.pendingCount} pending.`,
  )
}

