import { FeatureCard } from './FeatureCard';
import styles from './FeatureGrid.module.css';

const features = [
  {
    title: '⚡ Next.js 14',
    description: 'Built on the latest Next.js with App Router for optimal performance and developer experience.',
  },
  {
    title: '🔷 TypeScript',
    description: 'Full type safety with TypeScript for better code quality and development experience.',
  },
  {
    title: '⚛️ React 18',
    description: 'Latest React features including Suspense, concurrent rendering, and automatic batching.',
  },
  {
    title: '🎨 CSS Modules',
    description: 'Scoped CSS styling that prevents conflicts and keeps your styles organized.',
  },
  {
    title: '📏 ESLint & Prettier',
    description: 'Consistent code formatting and linting rules configured out of the box.',
  },
  {
    title: '🔧 Developer Tools',
    description: 'Pre-configured with absolute imports, type checking, and development scripts.',
  },
];

export const FeatureGrid = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Built for Modern Development</h2>
        <p className={styles.subtitle}>
          Everything you need to build production-ready applications
        </p>
        <div className={styles.grid}>
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};