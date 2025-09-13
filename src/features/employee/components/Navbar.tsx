import React from 'react';
import styles from '../employee.module.css';

const Navbar: React.FC = () => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.navInner}>
        <a className={styles.navLink} href="#projectspace">Projects</a>
        <a className={styles.navLink} href="#certification">Certifications</a>
        <a className={styles.navLink} href="#edu">Education</a>
        <a className={styles.navLink} href="#contact">Contact</a>
      </div>
    </nav>
  );
};

export default Navbar;
