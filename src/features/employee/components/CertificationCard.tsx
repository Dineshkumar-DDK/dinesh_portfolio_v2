
import React, { useEffect, useRef } from 'react';
import styles from '../employee.module.css';
import { Certification } from '../type';
import { gsap } from 'gsap';

type Props = {
  cert: Certification;
};

const CertificationCard: React.FC<Props> = ({ cert }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(rootRef.current, { x: -20, opacity: 0, duration: 0.6, ease: 'power2.out' });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className={styles.certRow}>
      <div>
        <img className={styles.certImage} src={cert.image} alt="certification" />
      </div>
      <div className={styles.certText}>
        <p>{cert.text}</p>
      </div>
    </div>
  );
};

export default CertificationCard;