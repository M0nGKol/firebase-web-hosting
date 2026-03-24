import Section from '../Section/Section';
import styles from './Advantages.module.css';

const advantagesList = [
  {
    icon: '⚡',
    title: 'Development Speed',
    description: 'Bypass the tedious backend setup. With Firebase, developers can focus purely on the frontend, dramatically reducing time-to-market.'
  },
  {
    icon: '🔄',
    title: 'Real-time Synchronization',
    description: 'Unlike traditional request-response databases, Firebase pushes updates instantly to all connected clients, perfect for collaborative apps.'
  },
  {
    icon: '📈',
    title: 'Effortless Scalability',
    description: 'Backed by Google Cloud Infrastructure, Firebase scales automatically from 1 to 1,000,000 users without any DevOps required.'
  },
  {
    icon: '🔒',
    title: 'Built-in Security',
    description: 'Secure data using Firebase Security Rules. Combine it with Firebase Authentication to easily implement granular access control.'
  },
  {
    icon: '💰',
    title: 'Cost-Effective Tiering',
    description: 'Generous free tiers (Spark Plan) make it perfect for startups and side projects. You only pay when your app starts seeing real traffic.'
  }
];

export default function Advantages() {
  return (
    <Section id="advantages" title="Why Choose Firebase?">
      <div className={styles.container}>
        {advantagesList.map((adv, idx) => (
          <div key={idx} className={styles.advantage}>
            <div className={styles.icon}>{adv.icon}</div>
            <div className={styles.content}>
              <h3>{adv.title}</h3>
              <p>{adv.description}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
