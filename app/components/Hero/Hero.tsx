import styles from './Hero.module.css';

export default function Hero() {
  return (
    <div className={styles.hero}>
      <h1 className={styles.title}>Welcome to Firebase Evolution</h1>
      <p className={styles.subtitle}>
        The comprehensive guide to understanding, utilizing, and deploying robust applications with Firebase.
      </p>
      <a href="#what-is-firebase" className={styles.cta}>Explore Now</a>
    </div>
  );
}
