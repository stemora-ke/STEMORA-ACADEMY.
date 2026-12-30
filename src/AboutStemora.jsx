import './AboutStemora.css'

export default function AboutStemora({ onBack }) {
  return (
    <main className="about-stemora">
      <button className="secondary-button" onClick={onBack}>← Back</button>
      <header className="about-hero">
        <span className="eyebrow">THE STORY BEHIND THE UNIVERSE</span>
        <h1>Every learning universe begins with a question.</h1>
        <p className="about-lead">What if learners in Kenya had a study space built around their curriculum, their curiosity and their ambitions?</p>
        <div className="about-founder"><span>FOUNDED BY</span><strong>Orioki Ivy</strong><small>Founder &amp; Creator · STEMORA ACADEMY</small></div>
      </header>
      <section className="about-story-grid">
        <article><span className="about-number">01</span><h2>The question</h2><p>STEMORA began with a simple observation: learners need more than a list of topics. They need a place to organise their learning, practise ideas, track progress and learn alongside others. The goal was to create a learning platform shaped around Kenya’s Competency-Based Education journey.</p></article>
        <article><span className="about-number">02</span><h2>The commitment</h2><p>What started as an idea became a focused building project. Over roughly two months, the work moved from planning and research into designing, coding, testing and improving a digital study universe for learners from Grade 7 to Grade 12.</p></article>
        <article><span className="about-number">03</span><h2>Built step by step</h2><p>Curriculum navigation, study planning, revision tools, practice activities and community spaces grew through iteration. The platform is still developing: curriculum coverage and new learning experiences are reviewed and expanded over time.</p></article>
        <article><span className="about-number">04</span><h2>The launch</h2><p>On 29 December 2026, STEMORA ACADEMY reached its official launch milestone. It was not the end of the journey. It was the beginning of a bigger commitment to keep learning, listening, testing and improving.</p></article>
      </section>
      <section className="about-values"><span className="eyebrow">OUR PROMISE</span><h2>Learn. Create. Share. Excel.</h2><p>We want every learner to feel that curiosity has a place here. STEMORA is being built to support independent learning, thoughtful collaboration and confidence through practice—not to promise instant results or replace teachers.</p></section>
      <footer className="about-footer"><strong>STEMORA ACADEMY</strong><span>Created with curiosity and a belief in what learners can build.</span><span>Orioki Ivy · Founder &amp; Creator</span></footer>
    </main>
  )
}
