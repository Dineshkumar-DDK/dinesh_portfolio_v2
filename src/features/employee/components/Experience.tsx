import React from 'react';
import styles from '../employee.module.css';
import { experiences } from '../constant';

const Experience: React.FC = () => {
  return (
    <section id="experience" className={styles.experienceSection}>
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-2xl font-semibold mb-4">Experience</h2>
        {experiences.map((exp:any, idx:any) => (
          <div key={idx} className={styles.experienceItem}>
            <div className={styles.experienceCompany}>{exp.company}</div>
            <div className={styles.experienceRole}>
              {exp.role} • {exp.location} • {exp.startDate} {exp.endDate ? `- ${exp.endDate}` : '- Present'}
            </div>
            <ul className={styles.experienceBullets}>
              {exp.bullets.map((b:any, i:any) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
            {exp.tech && <div className="mt-2 text-sm">Tech: {exp.tech.join(', ')}</div>}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;