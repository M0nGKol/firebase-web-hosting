import Section from '../Section/Section';
import styles from './WhatIsFirebase.module.css';

export default function WhatIsFirebase() {
  return (
    <Section id="what-is-firebase" title="What is Firebase?">
      <div className={styles.container}>
        <div className={styles.text}>
          <p style={{ marginBottom: '1rem' }}>
            Firebase is a comprehensive app development platform backed by Google. It provides developers with a suite of tools and services to build high-quality apps, grow their user base, and earn more profit.
          </p>
          <p>
            Instead of managing servers and writing APIs, developers can use Firebase as their <span className={styles.highlight}>Backend-as-a-Service (BaaS)</span>. It seamlessly handles everything from databases and authentication to hosting and analytics.
          </p>
        </div>
        <div className={styles.card}>
          <h3 style={{ marginBottom: '1rem', color: 'var(--accent-color)', fontSize: '1.5rem' }}>Core Pillars</h3>
          <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', lineHeight: '1.8', color: 'var(--text-muted)' }}>
            <li><strong style={{ color: 'var(--text-main)' }}>Build:</strong> Firestore, Authentication, Cloud Functions, Storage</li>
            <li><strong style={{ color: 'var(--text-main)' }}>Release & Monitor:</strong> Crashlytics, Performance Monitoring, App Distribution</li>
            <li><strong style={{ color: 'var(--text-main)' }}>Engage:</strong> Google Analytics, Cloud Messaging, A/B Testing</li>
          </ul>
        </div>
      </div>
    </Section>
  );
}
