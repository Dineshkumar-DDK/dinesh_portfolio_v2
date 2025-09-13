import React from 'react';
import styles from '../employee.module.css';
import { certifications } from '../constant';
import CertificationCard from './CertificationCard';

const Certifications: React.FC = () => {
  return (
    <section id="certification" className={styles.certifiSection}>
      <div className={styles.employeeWrap}>
        <h2 className="text-2xl font-semibold mb-4">Certifications</h2>
        <div className="space-y-4">
          {certifications.map((c, i) => (
            <CertificationCard key={i} cert={c} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;