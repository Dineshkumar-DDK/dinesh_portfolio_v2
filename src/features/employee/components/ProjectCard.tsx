import React, { useRef } from 'react';
import { Project } from '../type';
import styles from '../employee.module.css';

type Props = { project: Project };

const ProjectCard: React.FC<Props> = ({ project }) => {
  const rootRef = useRef<HTMLDivElement | null>(null);

  return (
    <article ref={rootRef} className={styles.cardRoot}>
      <img className={styles.cardImage} src={project.image} alt={project.title} />
      <div className={styles.cardOverlay} aria-hidden="true">
        <div className={styles.overlayContent}>
          <div className={styles.overlayTitle}>{project.title}</div>
          <div className={styles.overlayDesc}>{project.description}</div>
          {project.link ? (
            <a className={styles.overlayBtn} href={project.link} target="_blank" rel="noreferrer">
              View Live
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;