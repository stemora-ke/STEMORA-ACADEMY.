# STEMORA ACADEMY

**Learn. Create. Share. Excel.**

STEMORA ACADEMY is a digital learning space being built around Kenya's Competency-Based Education (CBE) curriculum for Junior School and Senior School learners.

## Current prototype

- Browse the learning areas catalogue for Grades 7–12.
- Explore the curriculum navigator and the currently entered strand/sub-strand content.
- Register and sign in with Supabase email/password authentication, with private learner profiles.
- Use Solo Study for a focus timer, session history, weekly activity, topic checkpoints, study streaks, media preferences and a dated Study Planner.
- Open Learn Space for a four-stage active-learning workflow with topic-specific draft notes and study checkpoints.
- View a Mastery Dashboard that summarises curriculum progress, focus time, revision cards, practice accuracy and planner tasks.
- Build flashcard decks and revision notes in Revision Studio, with spaced-repetition review.
- Create multiple-choice, true/false and short-answer practice sets in Practice Lab, with explanations and attempt history.
- See one of 150 original STEMORA daily study thoughts on the signed-in curriculum landing page and in Solo Study.
- Join authenticated subject groups in the first Community Hub release, publish group discussions, and report posts that need moderator attention.
- Save guest work locally and sync supported study data to a private Supabase account after the relevant SQL migrations are installed.

Some areas of the wider STEMORA vision are still previews and are not yet connected to live services.

## Local development

Requirements: Node.js 22 or later and npm.

```bash
npm ci
npm run dev
```

Create a `.env.local` file in the project root with the following public client settings:

```env
VITE_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
```

Use the Supabase **publishable** key only. Never put a Supabase service-role key or other secret key in frontend code, `.env.local` committed to Git, or Vercel client environment variables.

## Supabase setup

1. Open the STEMORA project in the Supabase Dashboard.
2. Open **SQL Editor** and run the contents of `supabase/schema.sql` once.
3. In the Vercel project settings, add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` for the environments you intend to test.
4. Redeploy the preview after changing environment variables.
5. Run `supabase/solo_study.sql`, `supabase/revision_studio.sql`, and `supabase/practice_lab.sql` for the corresponding private study features.
6. Run `supabase/community_hub.sql` to enable subject groups, group memberships, discussions, and post reports.

The SQL creates the `public.profiles` table, applies row-level security so learners can access only their own profile, and creates a profile automatically when an authentication user is registered.

If Supabase email confirmation is enabled, a new learner must confirm their email before signing in. The registration screen displays a confirmation message in that case.

## Community Hub database setup

The first Community Hub release requires `supabase/community_hub.sql`. Run it once after `supabase/schema.sql` has created learner profiles. It creates subject groups, learner-owned memberships, group posts, and a private report queue. Learners must join a group before posting. Reports are readable only by accounts explicitly assigned in `public.community_moderators`; those accounts receive a private review queue and can hide posts. Assign moderators through a trusted Supabase admin session or SQL Editor only. Never grant ordinary learners permission to assign moderators.

This release intentionally has no direct messages, public contact details, or open stranger-to-stranger calls. Keep personal contact information and precise location out of posts. The Community Hub is for academic discussion and must be actively moderated before a broad public launch.

## Validation

```bash
npm run build
```

GitHub Actions runs `npm ci`, `npm audit --omit=dev`, `npm run build`, and `npm run validate:curriculum` for the configured branch and pull-request events. The production dependency audit is separated from development-tooling advisories so runtime exposure is checked directly. A broader ESLint audit has identified existing React Compiler and unused-code findings; these are being handled separately rather than making the release gate fail on unrelated legacy warnings.

## Curriculum sources

Curriculum content is being transcribed and checked against the Kenya Institute of Curriculum Development (KICD) curriculum designs. The source links and verification notes are kept alongside the curriculum data. Unverified content should be marked pending rather than guessed.

## Project safety

- Develop larger changes on feature branches, validate them with GitHub Actions, and merge only after review.
- Do not commit environment files, passwords, access tokens, or service-role keys.
- Do not collect unnecessary learner information.


## Solo Study database setup

The Solo Study workspace uses the secure tables in `supabase/solo_study.sql` for topic completion, study sessions, personal media preferences, and private study planner tasks. After deploying the updated application, run that SQL script once in the Supabase SQL Editor. It is separate from `supabase/schema.sql`, which creates learner profiles.

Until the Solo Study tables are installed, the workspace keeps progress on the current browser/device and labels it as local-only. Authenticated learners can sync progress and statistics to their private account after the migration is applied.

## Revision Studio database setup

The Revision Studio adds private flashcard decks and revision notebooks. After the Solo Study migration, run `supabase/revision_studio.sql` once in the Supabase SQL Editor. It creates learner-owned tables protected by row-level security. Until the migration is installed, flashcards and notes remain saved in the current browser/device.

 
## Practice Lab database setup

The Practice & Mastery Lab stores learner-created multiple-choice and short-answer question sets and practice attempts. After the Revision Studio migration, run `supabase/practice_lab.sql` once in the Supabase SQL Editor. The table is protected by row-level security so each authenticated learner can access only their own practice sets. Until the migration is installed, practice sets remain saved in the current browser/device.


## Revision Studio spaced repetition

Flashcards now track review dates. Mark a card as needing another attempt to bring it back in about ten minutes; successful recall schedules progressively longer intervals (1, 3, 7, 14, then 30 days). The overview shows cards that are due, and learners can review only the due queue. Existing cards without a review date are treated as due.

## Solo Study planner

The Solo Study planner supports dated tasks, priorities, completion tracking, and deletion. Tasks save locally and sync to the signed-in learner's private Supabase account when the updated `supabase/solo_study.sql` migration has been run. Guest planner tasks are carried into the signed-in browser session on the same device and uploaded during sync.

Revision Studio and Practice Lab merge local records with account records by most recent update time when syncing. Guest-created decks, notes, and practice sets are uploaded to the signed-in learner's private account after a successful database setup.


## Daily study thought

STEMORA includes 150 original, internally written study reflections. A learner sees the day's quote after signing in on the curriculum landing screen and again in Solo Study. The quote is selected by the learner's local calendar date, so it stays the same throughout that day and changes on the next day. These are STEMORA original lines, not quotations attributed to public figures.


## Practice question formats

Practice Lab supports multiple-choice questions with four options, true/false questions, and short-answer questions with an expected answer. Both formats require an explanation so learners can review the reasoning after submitting an answer. The current question bank is learner-created; it is not an official or preloaded KICD exam question bank.


## Learn Space and Mastery Dashboard

The Solo Study workspace now includes a guided Learn Space with four active-learning stages: prior knowledge, learner-written explanation, worked example/reasoning, and retrieval reflection. Drafts are saved locally per learner and topic. The learner can record a topic checkpoint after studying; a checkpoint is a coverage signal, not a guarantee of mastery. Learn Space is currently a guided note-and-retrieval workspace, not a claim that every topic already has a fully authored lesson.

The Mastery Dashboard brings together the currently selected subject's curriculum checkpoint completion, recorded study time, Revision Studio flashcard/note counts, Practice Lab question/attempt counts, and open planner tasks. It reads local browser records for the current account/device. Cross-device analytics and a deeper mastery model require further verified account-level data integration.


## Learn Space authored lesson pilot

Learn Space now includes nine focused guided lesson pilots for Senior School Grade 11: Biology **1.1 Taxonomy I** and **1.2 Ecology**; Chemistry **1.1 The mole**, **1.2 Non-metals**, **2.1 Salts**, and **2.2 Gas Laws**; Physics **1.1 Dynamics** and **1.2 Linear Motion**; and Core Mathematics **1.1 Quadratic Expressions and Equations**. The pilots include learning outcomes, key vocabulary, structured explanations, worked examples, subject-specific tables or hierarchies, and explained retrieval questions. They are focused sub-strand pilots, not complete Grade 11 or Grades 7–12 lesson coverage.

Topics without a reviewed authored lesson continue to use the active-study workbench and are clearly labelled as awaiting lesson preparation. Additional authored lesson pilots now cover Grade 11 Physics Dynamics, Grade 11 Physics Linear Motion, Grade 11 Biology Ecology, and Grade 11 Core Mathematics Quadratic Expressions and Equations. The original Grade 11 Biology Taxonomy I and Chemistry The Mole pilots remain available. These are focused sub-strand pilots, not complete coverage of every Grade 11 topic or the full Grades 7–12 curriculum. A completed lesson checkpoint is kept separate from the quiz score.

Signed-in guided lesson progress can now sync to the learner's private account through `supabase/lesson_progress.sql`. Run this migration once in the Supabase SQL Editor. Until it has been applied and account syncing has been tested, learners should treat the local browser copy as the fallback. Manual two-device verification remains required before claiming cross-device syncing is fully tested.
