import Section from '../Section/Section';
import styles from './History.module.css';

const events = [
  { year: '2011', text: 'Envolve, a startup for chatting APIs, was founded by James Tamplin and Andrew Lee. They noticed developers were using it to pass application data, not just chat messages.' },
  { year: '2012', text: 'Firebase was spun out of Envolve as a separate company, officially launching with a real-time database.' },
  { year: '2014', text: 'Google acquired Firebase to enhance its Cloud Platform offerings for mobile and web developers.' },
  { year: '2016', text: 'At Google I/O, Firebase was dramatically expanded into a unified platform with Analytics, Cloud Messaging, Crashlytics, and more.' },
  { year: '2017+', text: 'Introduction of Cloud Firestore, Machine Learning capabilities, and tighter integration with Google Cloud ecosystem.' }
];

export default function History() {
  return (
    <Section id="history" title="The History of Firebase">
      <div className={styles.timeline}>
        {events.map((event, index) => (
          <div key={index} className={`${styles.event} ${index % 2 === 0 ? styles.left : styles.right}`}>
            <div className={styles.content}>
              <div className={styles.year}>{event.year}</div>
              <p className={styles.text}>{event.text}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
