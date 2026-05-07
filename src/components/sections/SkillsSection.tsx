import { skills } from '@/data/portfolio';
import SectionHeader from '@/components/ui/SectionHeader';
import styles from './SkillsSection.module.css';

const categories = ['Frontend', 'Backend', 'DevOps'];

export default function SkillsSection() {
  return (
    <section id="skills" className={styles.section}>
      <div className={styles.container}>
        <SectionHeader
          label="Skills"
          title="My technical"
          titleAccent="toolkit"
          subtitle="Technologies and tools I work with daily to build exceptional software."
        />

        <div className={styles.categories}>
          {categories.map((cat) => (
            <div key={cat} className={styles.category}>
              <h3 className={styles.categoryTitle}>{cat}</h3>
              <div className={styles.skillList}>
                {skills
                  .filter((s) => s.category === cat)
                  .map((skill) => (
                    <div key={skill.name} className={styles.skillItem}>
                      <div className={styles.skillMeta}>
                        <span className={styles.skillName}>{skill.name}</span>
                        <span className={styles.skillLevel}>{skill.level}%</span>
                      </div>
                      <div className={styles.bar}>
                        <div
                          className={styles.barFill}
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.extras}>
          <div className={styles.extraCard}>
            <h4 className={styles.extraTitle}>Also proficient in</h4>
            <div className={styles.extraTags}>
              {['GraphQL', 'Redis', 'Elasticsearch', 'Terraform', 'Figma', 'Git', 'Linux', 'Nginx'].map((t) => (
                <span key={t} className={styles.extraTag}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
