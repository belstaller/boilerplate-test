import styles from './Hero.module.css';

export const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <h1 className={styles.title}>
          Welcome to{' '}
          <span className={styles.highlight}>Boilerplate Test</span>
        </h1>
        <p className={styles.description}>
          A production-ready Next.js boilerplate built with TypeScript, React,
          and CSS Modules. Start building amazing applications today!
        </p>
        <div className={styles.actions}>
          <button className={`${styles.button} ${styles.primary}`}>
            Get Started
          </button>
          <button className={`${styles.button} ${styles.secondary}`}>
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};