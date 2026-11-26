
import React from "react";

const gradePages = {
  7: "https://kicd.ac.ke/cbc-materials/curriculum-designs/grade-seven-designs/",
  8: "https://kicd.ac.ke/cbc-materials/curriculum-designs/grade-eight-designs/",
  9: "https://kicd.ac.ke/cbc-materials/curriculum-designs/grade-nine-designs/",
  10: "https://kicd.ac.ke/cbc-materials/curriculum-designs/grade-ten/",
  11: "https://kicd.ac.ke/cbc-materials/curriculum-designs/grade-eleven/",
  12: "https://kicd.ac.ke/cbc-materials/curriculum-designs/grade-twelve/"
};

const subjects = [
  {
    id: "mathematics",
    name: "Mathematics",
    icon: "∑",
    level: "Junior and Senior School",
    description: "Mathematical knowledge, reasoning and problem-solving.",
    grades: [7, 8, 9, 10, 11, 12],
    note: "Senior School offers Core Mathematics and Essential Mathematics. Check the applicable design."
  },
  {
    id: "integrated-science",
    name: "Integrated Science",
    icon: "⚛",
    level: "Junior School",
    description: "Scientific investigation, discovery and practical learning.",
    grades: [7, 8, 9]
  },
  {
    id: "pre-technical",
    name: "Pre-Technical Studies",
    icon: "⚙",
    level: "Junior School",
    description: "Technology, design, materials, tools and production.",
    grades: [7, 8, 9]
  },
  {
    id: "biology",
    name: "Biology",
    icon: "♧",
    level: "Senior School",
    description: "Living organisms, biological systems and life processes.",
    grades: [10, 11, 12]
  },
  {
    id: "chemistry",
    name: "Chemistry",
    icon: "⚗",
    level: "Senior School",
    description: "Matter, chemical processes and experimental investigation.",
    grades: [10, 11, 12]
  },
  {
    id: "physics",
    name: "Physics",
    icon: "◉",
    level: "Senior School",
    description: "Physical systems, energy, motion and scientific principles.",
    grades: [10, 11, 12]
  }
];

export default function CurriculumGrid() {
  return (
    <main className="curriculum-library">
      <header className="curriculum-library-header">
        <p>STEMORA ACADEMY · CURRICULUM LIBRARY</p>
        <h1>Explore Your Curriculum</h1>
        <p>
          Select a subject and open the official KICD curriculum
          design for your grade.
        </p>
      </header>

      <section className="curriculum-subject-grid">
        {subjects.map((subject) => (
          <article
            className="curriculum-subject-card"
            key={subject.id}
          >
            <div className="curriculum-subject-icon">
              {subject.icon}
            </div>

            <p className="curriculum-level">
              {subject.level}
            </p>

            <h2>{subject.name}</h2>

            <p>{subject.description}</p>

            {subject.note && (
              <p className="curriculum-note">
                {subject.note}
              </p>
            )}

            <h3>Available Grade Designs</h3>

            <div className="curriculum-grade-list">
              {subject.grades.map((grade) => (
                <a
                  key={grade}
                  href={gradePages[grade]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="curriculum-grade-link"
                >
                  Grade {grade} ↗
                </a>
              ))}
            </div>

            <p className="curriculum-source">
              Source: Kenya Institute of Curriculum Development
            </p>
          </article>
        ))}
      </section>
    </main>
  );
}
