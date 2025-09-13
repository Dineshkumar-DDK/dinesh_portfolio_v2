import React, { useEffect, useRef } from 'react';
import styles from '../employee.module.css';
import { gsap } from 'gsap';


const Profile: React.FC = () => {
const rootRef = useRef<HTMLDivElement | null>(null);


useEffect(() => {
if (!rootRef.current) return;
const ctx = gsap.context(() => {
// stagger reveal for children inside the header
gsap.from('.profile-reveal', {
y: 40,
opacity: 0,
duration: 0.8,
ease: 'power3.out',
stagger: 0.12
});
}, rootRef);


return () => ctx.revert();
}, []);


return (
<header className={`${styles.headerContent} ${styles.reveal}`} ref={rootRef}>
<div className={styles.employeeWrap}>
<h1 className={`profile-reveal ${styles.headerTitle}`}>Dinesh Kumar D</h1>
<h2 className={`profile-reveal ${styles.headerSubtitle}`}>Full-Stack-Developer</h2>
<p className={`profile-reveal ${styles.headerText}`}>As a full-stack-developer, I specialize in creating robust web applications.</p>
<p className={`profile-reveal ${styles.headerText}`}>I have completed several certifications and projects to acquire up-to-date knowledge.</p>
</div>
</header>
);
};


export default Profile;