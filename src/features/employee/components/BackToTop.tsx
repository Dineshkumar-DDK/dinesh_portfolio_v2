import React, { useEffect, useState } from 'react';
import styles from '../employee.module.css';

const BackToTop: React.FC = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShow(window.scrollY > 220);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={`${styles.backToTop} ${show ? 'show' : ''}`}>
      <a href="#home" className="inline-block bg-gray-300 p-3 rounded-full">up</a>
    </div>
  );
};

export default BackToTop;