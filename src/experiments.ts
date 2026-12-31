import type { ComponentType } from 'react';

/** What each experiment's index.tsx exports as `about`. */
export type About = {
  title: string;
  /** The question the experiment answers about Campo. */
  question: string;
};

type Module = { default: ComponentType; about: About };

// Finds every src/experiments/<name>/index.tsx, so adding a folder is enough.
const modules = import.meta.glob<Module>('./experiments/*/index.tsx', { eager: true });

export const experiments = Object.entries(modules).map(([path, module]) => ({
  // './experiments/notification-settings/index.tsx' → 'notification-settings'
  name: path.split('/')[2],
  Page: module.default,
  ...module.about,
}));
