import { useState } from 'react';
import { ExternalLink, Github, Star } from 'lucide-react';
import { projects } from '@/data/portfolio';
import SectionHeader from '@/components/ui/SectionHeader';
import styles from './ProjectsSection.module.css';
import clsx from 'clsx';

export default function ProjectsSection() {
  const [showAll, setShowAll] = useState(false);
  const displayed = showAll ? projects : projects.slice(0, 3);

  return (
    <section id="projects" className={styles.section}>
      <div className={styles.container}>
        <SectionHeader
          label="Projects"
          title="Things I've"
          titleAccent="built"
          subtitle="A selection of projects that showcase my skills, creativity, and problem-solving ability."
        />

        <div className={styles.grid}>
          {displayed.map((project, i) => (
            <div
              key={project.id}
              className={clsx(styles.card, i === 0 && !showAll && styles.featured)}
            >
              <div className={styles.cardTop}>
                <div className={styles.cardHeader}>
                  {project.featured && i === 0 && !showAll && (
                    <span className={styles.featuredBadge}>
                      <Star size={11} /> Featured
                    </span>
                  )}
                  <div className={styles.cardActions}>
                    {project.githubUrl && (
                      <a href={project.githubUrl} className={styles.iconBtn} aria-label="GitHub">
                        <Github size={18} />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} className={styles.iconBtn} aria-label="Live demo">
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </div>
                </div>
                <h3 className={styles.cardTitle}>{project.title}</h3>
                <p className={styles.cardDesc}>{project.description}</p>
              </div>
              <div className={styles.cardTags}>
                {project.tags.map((tag) => (
                  <span key={tag} className={styles.tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.more}>
          <button className={styles.moreBtn} onClick={() => setShowAll(!showAll)}>
            {showAll ? 'Show Less' : `View All Projects (${projects.length})`}
          </button>
        </div>
      </div>
    </section>
  );
}
