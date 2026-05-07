import styles from './SectionHeader.module.css';

type SectionHeaderProps = {
  label: string;
  title: string;
  titleAccent: string;
  subtitle: string;
};

export default function SectionHeader({ label, title, titleAccent, subtitle }: SectionHeaderProps) {
  return (
    <div className={styles.header}>
      <span className={styles.label}>{label}</span>
      <h2 className={styles.title}>
        {title}{' '}
        <span className={styles.accent}>{titleAccent}</span>
      </h2>
      <p className={styles.subtitle}>{subtitle}</p>
    </div>
  );
}
