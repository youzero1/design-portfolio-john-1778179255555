import { Code2, Server, Cloud, Sparkles } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import styles from './AboutSection.module.css';

const highlights = [
  {
    icon: Code2,
    title: 'Frontend Mastery',
    desc: 'Building pixel-perfect, accessible UIs with React, TypeScript, and modern CSS.',
  },
  {
    icon: Server,
    title: 'Backend Excellence',
    desc: 'Designing robust APIs, microservices, and databases that scale to millions.',
  },
  {
    icon: Cloud,
    title: 'Cloud & DevOps',
    desc: 'Deploying and managing cloud-native apps with Docker, Kubernetes, and AWS.',
  },
  {
    icon: Sparkles,
    title: 'AI Integration',
    desc: 'Incorporating ML models and LLMs into production applications intelligently.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.container}>
        <SectionHeader
          label="About Me"
          title="Turning ideas into"
          titleAccent="digital reality"
          subtitle="I'm a full-stack developer with 6+ years of experience building products that people love. I specialize in creating performant, scalable, and beautiful web applications."
        />

        <div className={styles.content}>
          <div className={styles.textBlock}>
            <p>
              I started my journey as a self-taught developer, driven by curiosity and the desire to
              create. Over the years, I've had the privilege of working with startups, agencies, and
              enterprise companies — each experience sharpening my craft.
            </p>
            <p>
              I believe great software is built at the intersection of technical excellence and deep
              empathy for users. I'm obsessed with performance, clean architecture, and shipping
              products that genuinely make a difference.
            </p>
            <p>
              When I'm not coding, you'll find me contributing to open-source, writing technical
              articles, or exploring the latest developments in AI and distributed systems.
            </p>
            <div className={styles.extras}>
              <div className={styles.extraItem}>
                <span className={styles.extraLabel}>Location</span>
                <span>San Francisco, CA</span>
              </div>
              <div className={styles.extraItem}>
                <span className={styles.extraLabel}>Availability</span>
                <span className={styles.available}>Open to opportunities</span>
              </div>
              <div className={styles.extraItem}>
                <span className={styles.extraLabel}>Languages</span>
                <span>English, Spanish</span>
              </div>
            </div>
          </div>

          <div className={styles.highlights}>
            {highlights.map((item) => (
              <div key={item.title} className={styles.highlightCard}>
                <div className={styles.highlightIcon}>
                  <item.icon size={22} />
                </div>
                <div>
                  <h3 className={styles.highlightTitle}>{item.title}</h3>
                  <p className={styles.highlightDesc}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
