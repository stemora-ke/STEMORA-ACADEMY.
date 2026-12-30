import './FounderPage.css'

export default function FounderPage({ onBack }) {
  return (
    <section className="founder-page">
      <button className="secondary-button founder-back" onClick={onBack}>← Back to STEMORA</button>

      <section className="founder-hero">
        <div className="founder-orbit founder-orbit-one" aria-hidden="true" />
        <div className="founder-orbit founder-orbit-two" aria-hidden="true" />
        <span className="eyebrow">THE PERSON, PURPOSE AND POSSIBILITY BEHIND STEMORA</span>
        <p className="founder-kicker">A NOTE FROM THE FOUNDER</p>
        <h1>A learning universe should make room for <span>every curious mind.</span></h1>
        <p className="founder-intro">STEMORA ACADEMY began with a question: what could learning feel like if curriculum, practice, creativity and community had a home together?</p>
        <div className="founder-signature">
          <span>FOUNDED BY</span>
          <strong>Orioki Ivy</strong>
          <small>Founder &amp; Creator · STEMORA ACADEMY</small>
        </div>
      </section>

      <section className="founder-story">
        <div className="founder-section-heading">
          <span className="eyebrow">WHY I STARTED</span>
          <h2>One idea. <span>A bigger purpose.</span></h2>
        </div>
        <article className="founder-story-card">
          <p>I founded STEMORA ACADEMY because I believe learners deserve a study space that takes their curiosity and ambitions seriously. Learning is not only about moving through a syllabus. It is also about asking better questions, practising until ideas become clearer, creating things, and having a supportive place to grow.</p>
          <p>I wanted to bring those parts of the learning journey together in one digital space shaped around the Kenyan Competency-Based Education pathway. A learner should be able to explore curriculum topics, organise study, revise, practise, reflect on progress and discover ideas beyond the classroom.</p>
          <p>STEMORA is being built step by step. It is a continuing project: features are tested, learning resources are expanded and the experience is improved as the platform grows. The goal is not to make empty promises. It is to build something useful, thoughtful and worthy of learners’ trust.</p>
        </article>
      </section>

      <section className="founder-mission-grid">
        <article className="founder-purpose-card founder-mission">
          <span className="founder-card-symbol">✦</span>
          <span className="eyebrow">OUR MISSION</span>
          <h2>Make meaningful learning more organised, active and engaging.</h2>
          <p>To create a learner-centred digital study environment that helps students explore their curriculum, practise understanding, build useful habits and learn with purpose.</p>
        </article>
        <article className="founder-purpose-card founder-vision">
          <span className="founder-card-symbol">✧</span>
          <span className="eyebrow">OUR VISION</span>
          <h2>Become a trusted learning platform for CBE students.</h2>
          <p>To grow into a high-quality learning universe recognised for thoughtful curriculum support, strong learning tools, creativity, accessibility and a safe academic community.</p>
        </article>
      </section>

      <section className="founder-principles">
        <div className="founder-section-heading">
          <span className="eyebrow">WHAT WE ARE BUILDING TOWARDS</span>
          <h2>Four principles. <span>One learning journey.</span></h2>
        </div>
        <div className="founder-principle-grid">
          <article><span>01</span><h3>Curriculum with direction</h3><p>Help learners navigate topics and understand what they are working towards, while steadily expanding verified curriculum coverage.</p></article>
          <article><span>02</span><h3>Learning by doing</h3><p>Make room for retrieval, practice, explanations, revision and reflection—not just passive reading.</p></article>
          <article><span>03</span><h3>Creativity and curiosity</h3><p>Encourage learners to ask questions, explore interests, make useful work and share what they discover.</p></article>
          <article><span>04</span><h3>Trust and responsibility</h3><p>Build with privacy, accessibility, learner safety, honest communication and continuous improvement in mind.</p></article>
        </div>
      </section>

      <section className="founder-closing">
        <span className="eyebrow">THE PROMISE WE WORK TOWARDS</span>
        <h2>Learn. Create. Share. <span>Excel.</span></h2>
        <p>Not a promise of instant success. A commitment to keep building better ways to learn, one thoughtful improvement at a time.</p>
        <button className="primary-button" onClick={onBack}>Explore STEMORA ACADEMY →</button>
      </section>

      <footer className="founder-footer">
        <strong>STEMORA ACADEMY</strong>
        <span>Founded by Orioki Ivy · Founder &amp; Creator</span>
        <span>Learn. Create. Share. Excel.</span>
      </footer>
    </section>
  )
}
