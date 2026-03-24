import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.text}>
        Built with Next.js and <span className={styles.heart}>♥</span> for Firebase. The ultimate BaaS platform.
      </p>
    </footer>
  );
}
