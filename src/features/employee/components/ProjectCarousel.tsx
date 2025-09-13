import React, { useRef } from 'react';
import { Project } from '../type';
import styles from '../employee.module.css';
import ProjectCard from './ProjectCard';

type Props = {
  title: string;
  projects: Project[];
};

const ProjectCarousel: React.FC<Props> = ({ title, projects }) => {
  const trackRef = useRef<HTMLDivElement | null>(null);

  const scrollBy = (distance: number) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: distance, behavior: 'smooth' });
  };

  return (
    <section className={styles.carouselWrap}>
      <div className="max-w-4xl mx-auto px-6">
        <h3 className="text-2xl font-semibold mb-3">{title}</h3>
        <div ref={trackRef} className={styles.carouselTrack}>
          {projects.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>

        <div className={styles.carouselControls}>
          <button
            aria-label="Scroll left"
            className={styles.carouselButton}
            onClick={() => scrollBy(-360)}
          >
            ◀
          </button>
          <button
            aria-label="Scroll right"
            className={styles.carouselButton}
            onClick={() => scrollBy(360)}
          >
            ▶
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProjectCarousel;