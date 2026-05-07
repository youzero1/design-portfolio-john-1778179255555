import { CheckCircle2, Briefcase } from 'lucide-react';
import { experiences } from '@/data/portfolio';
import SectionHeader from '@/components/ui/SectionHeader';
import styles from './ExperienceSection.module.css';

export default function ExperienceSection() {
  return (
    <section id="experience" className={styles.section}>
      <div className={styles.container}>
        <SectionHeader
          label="Experience"
          title="Where I've"
          titleAccent="worked"
          subtitle="My professional journey — building products and solving real-world problems."
        />

        <div className={styles.timeline}>
          {experiences.map((exp, i) => (
            <div key={exp.id} className={styles.item}>
              <div className={styles.connector}>
                <div className={styles.dot}>
                  <Briefcase size={14} />
                </div>
                {i < experiences.length - 1 && <div className={styles.line} />}
              </div>
              <div className={styles.card}>
                <div className={styles.cardHead}>
                  <div>
                    <h3 className={styles.role}>{exp.role}</h3>
                    <p className={styles.company}>{exp.company}</p>
                  </div>
                  <span className={styles.period}>{exp.period}</span>
                </div>
                <p className={styles.desc}>{exp.description}</p>
                <ul className={styles.highlights}>
                  {exp.highlights.map((h) => (
                    <li key={h} className={styles.highlight}>
                      <CheckCircle2 size={15} className={styles.checkIcon} />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
