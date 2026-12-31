import { readFileSync } from 'node:fs'

const source = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8')
const appStart = source.indexOf('function App()')
const shellStart = source.indexOf('function PageShell(')

if (appStart < 0 || shellStart < 0 || shellStart > appStart) {
  throw new Error('PageShell must remain declared at module scope before App().')
}

const screenHelpers = [
  'IntroScreen',
  'WelcomeScreen',
  'DiscoverScreen',
  'CurriculumScreen',
  'SoloStudyScreen',
  'TertiaryScreen',
  'GradesScreen',
  'SubjectsScreen',
  'SubjectScreen',
  'CreateScreen',
  'CommunityScreen',
  'GatewayScreen',
  'AccountScreen',
]

const incorrectlyRendered = screenHelpers.filter((name) => {
  const declaration = new RegExp('function\\s+' + name + '\\s*\\(')
  const componentElement = new RegExp('<' + name + '(?:\\s|/|>)')
  return declaration.test(source) && componentElement.test(source)
})

if (incorrectlyRendered.length) {
  throw new Error(
    'Screen helpers must be called directly, not rendered as nested React component types: ' +
    incorrectlyRendered.join(', ')
  )
}

console.log('Screen stability guard passed: PageShell is module-scoped and nested screen helpers are not rendered as component types.')
