import Section from '../Section/Section';
import styles from './ApplicationsAndUseCases.module.css';

const useCases = [
  {
    icon: '📱',
    title: 'Mobile Applications',
    description: 'Perfect for iOS and Android apps requiring real-time data sync, offline support, and push notifications.',
  },
  {
    icon: '💻',
    title: 'Web Platforms',
    description: 'Build scalable single-page applications (SPAs) and progressive web apps (PWAs) with lightning-fast hosting and databases.',
  },
  {
    icon: '🎮',
    title: 'Gaming Leaderboards',
    description: 'Utilize Realtime Database and Cloud Functions to manage global leaderboards and multiplayer state synchronization.',
  },
  {
    icon: '🛒',
    title: 'E-commerce Apps',
    description: 'Handle user authentication, shopping carts with Firestore, and trigger purchase emails via Cloud Functions.',
  },
  {
    icon: '💬',
    title: 'Real-time Chat Apps',
    description: 'The definitive use case for Realtime Database: instant message delivery with online presence indicators.',
  },
  {
    icon: '📊',
    title: 'Admin Dashboards',
    description: 'Quickly spin up internal tools and dashboards backed by Firebase Authentication and Firestore data listeners.',
  }
];

export default function ApplicationsAndUseCases() {
  return (
    <Section id="applications" title="Applications & Use Cases">
      <div className={styles.grid}>
        {useCases.map((useCase, index) => (
          <div key={index} className={styles.card}>
            <div className={styles.icon}>{useCase.icon}</div>
            <h3 className={styles.title}>{useCase.title}</h3>
            <p className={styles.description}>{useCase.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
