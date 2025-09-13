import React from 'react';
import styles from '../employee.module.css';
import { education } from '../constant';
import EducationItem from './EducationItem';

const Education: React.FC = () => {
  return (
    <section id="edu" className={styles.eduSection}>
      <div className={styles.employeeWrap}>
        <h2 className="text-2xl font-semibold mb-4">Education</h2>
        {education.map((e, idx) => (
          <EducationItem key={idx} item={e} />
        ))}
      </div>
    </section>
  );
};

export default Education;