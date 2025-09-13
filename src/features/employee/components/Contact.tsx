import React, { useEffect, useRef } from 'react';
import styles from '../employee.module.css';
import { contacts } from '../constant';
import { gsap } from 'gsap';

const Contact: React.FC = () => {
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    // capture current value once and check for null
    const el = rootRef.current;
    if (!el) return;

    // scope animations to `el` using gsap.context
    const ctx = gsap.context(() => {
      const anchors = el.querySelectorAll('a');
      gsap.from(anchors, {
        y: 12,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <footer id="contact" className={styles.contactSection} ref={rootRef}>
      <div className={styles.employeeWrap}>
        <h2 className="text-2xl font-semibold mb-4">Let's Keep in Touch!</h2>
        <ul className={styles.contactList}>
          {contacts.map((c) => (
            <li key={c.href}>
              <a
                className={styles.contactLink}
                href={c.href}
                target={c.href.startsWith('mailto:') ? '_self' : '_blank'}
                rel={c.href.startsWith('mailto:') ? undefined : 'noreferrer'}
                aria-label={c.label}
              >
                {c.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
};

export default Contact;