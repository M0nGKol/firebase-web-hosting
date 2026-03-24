import Section from '../Section/Section';
import styles from './HostingSteps.module.css';

export default function HostingSteps() {
  return (
    <Section id="hosting" title="Hosting a Next.js App on Firebase">
      <div className={styles.container}>
        
        <div className={styles.step}>
          <div className={styles.stepHeader}>
            <div className={styles.stepNumber}>1</div>
            <h3 className={styles.stepTitle}>Install Firebase Tools</h3>
          </div>
          <div className={styles.stepContent}>
            <p className={styles.stepText}>First, install the Firebase CLI globally on your machine.</p>
            <div className={styles.codeBlock}>
              <code>npm install -g firebase-tools</code>
            </div>
          </div>
        </div>

        <div className={styles.step}>
          <div className={styles.stepHeader}>
            <div className={styles.stepNumber}>2</div>
            <h3 className={styles.stepTitle}>Login & Initialize</h3>
          </div>
          <div className={styles.stepContent}>
            <p className={styles.stepText}>Login to your Google account and initialize Firebase in your project root.</p>
            <div className={styles.codeBlock}>
              <code>firebase login{'\n'}firebase init hosting</code>
            </div>
            <p className={styles.stepText} style={{ marginTop: '1rem' }}>
              Select your project. When asked to use a web framework, select <strong>Yes</strong> (Firebase now automatically detects Next.js).
            </p>
          </div>
        </div>

        <div className={styles.step}>
          <div className={styles.stepHeader}>
            <div className={styles.stepNumber}>3</div>
            <h3 className={styles.stepTitle}>Deploy to Production</h3>
          </div>
          <div className={styles.stepContent}>
            <p className={styles.stepText}>Firebase will automatically build your Next.js app and deploy it seamlessly.</p>
            <div className={styles.codeBlock}>
              <code>firebase deploy --only hosting</code>
            </div>
          </div>
        </div>

      </div>
    </Section>
  );
}
