/**
 * ---------------------------------------------------------------------------
 * SINGLE SOURCE OF TRUTH FOR ALL SITE CONTENT
 * ---------------------------------------------------------------------------
 * Edit this file to change the structure of the site (names, links, ordering,
 * which project is featured, tech stacks, icons). User-facing *copy* that has
 * to be translated lives in `src/i18n/locales/en.json` and `ru.json`, and is
 * referenced from here through translation keys (`labelKey`, `descriptionKey`).
 *
 * To add a project: append one object to `projects` below, then add the
 * matching `description`/`note` entries under `projects.items` in both
 * `en.json` and `ru.json`. Nothing else has to change.
 */

/** Supported UI languages. */
export const SUPPORTED_LANGUAGES = ['en', 'ru'] as const;
export type Language = (typeof SUPPORTED_LANGUAGES)[number];
export const DEFAULT_LANGUAGE: Language = 'en';

export interface NavItem {
  /** DOM id of the section this link scrolls to. */
  id: string;
  /** Translation key for the visible label. */
  labelKey: string;
}

export interface ContactLink {
  id: 'email' | 'github' | 'linkedin' | 'telegram' | 'portfolio';
  /** Translation key for the visible label. */
  labelKey: string;
  /** Translation key for the short description under the label. */
  hintKey: string;
  /** Icon name resolved through `src/lib/icons.ts`. */
  icon: string;
  /** `mailto:` address, absolute URL, or `null` when not applicable. */
  href: string | null;
  /** Open in a new tab with `rel="noreferrer"`. */
  external: boolean;
}

export interface SkillCategory {
  id: string;
  /** Translation key for the category title. */
  labelKey: string;
  /** Icon name resolved through `src/lib/icons.ts`. */
  icon: string;
  /** Skill names rendered as pills. Proper nouns stay untranslated. */
  skills: string[];
}

export interface Project {
  /** Stable id, also used as the translation key suffix. */
  id: string;
  /** Project title. */
  title: string;
  /** Short summary, translated via `projects.items.<id>.description`. */
  descriptionKey: string;
  /** Tech-stack pills. */
  stack: string[];
  /** Public repository URL, or `null` when the repository is private. */
  repoUrl: string | null;
  /** Show the "code available on request" note instead of a repo link. */
  codeOnRequest: boolean;
  /** Rendered larger, at the top of the grid. */
  featured: boolean;
  /** Translation key for the badge shown on featured projects. */
  badgeKey: string | null;
  /** Icon name resolved through `src/lib/icons.ts`. */
  icon: string;
  /** Optional screenshot placed above the card content (path inside `public/`). */
  image?: string;
}

export interface BeyondCodeItem {
  id: string;
  /** Translation key for the card title. */
  titleKey: string;
  /** Translation key for the card description. */
  descriptionKey: string;
  /** Translation key for the small meta line (tools, format, context). */
  metaKey: string;
  /** Icon name resolved through `src/lib/icons.ts`. */
  icon: string;
}

export interface Contribution {
  /** Stable id, also used as the translation key suffix. */
  id: string;
  /** Upstream project name, e.g. `owner/repository`. */
  repo: string;
  /** URL of the upstream repository. */
  repoUrl: string;
  /** Translation key for the description of the contribution. */
  descriptionKey: string;
  /** Translation key for the small meta line (tools, contribution type). */
  metaKey: string;
  /** Icon name resolved through `src/lib/icons.ts`. */
  icon: string;
}

export interface Profile {
  /** Full name shown in the navbar and hero. */
  name: string;
  /** Short name used in the footer. */
  shortName: string;
  /** Professional title. */
  role: string;
  /** Translation key for the one-line hero tagline. */
  taglineKey: string;
  nav: NavItem[];
  contact: ContactLink[];
  skillCategories: SkillCategory[];
  projects: Project[];
  contributions: Contribution[];
  beyondCode: BeyondCodeItem[];
}

export const profile: Profile = {
  name: 'Vitovt Yudin',
  shortName: 'Vitovt Yudin',
  role: 'Fullstack Developer',

  taglineKey: 'hero.tagline',

  nav: [
    { id: 'about', labelKey: 'nav.about' },
    { id: 'skills', labelKey: 'nav.skills' },
    { id: 'projects', labelKey: 'nav.projects' },
    { id: 'contributions', labelKey: 'nav.contributions' },
    { id: 'beyond', labelKey: 'nav.beyond' },
    { id: 'contact', labelKey: 'nav.contact' },
  ],

  contact: [
    {
      id: 'email',
      labelKey: 'contact.links.email.label',
      hintKey: 'contact.links.email.hint',
      icon: 'mail',
      href: 'mailto:yudin.vitovt@gmail.com',
      external: false,
    },
    {
      id: 'github',
      labelKey: 'contact.links.github.label',
      hintKey: 'contact.links.github.hint',
      icon: 'github',
      href: 'https://github.com/Vitek14',
      external: true,
    },
    {
      id: 'linkedin',
      labelKey: 'contact.links.linkedin.label',
      hintKey: 'contact.links.linkedin.hint',
      icon: 'linkedin',
      href: 'https://www.linkedin.com/in/vitovt-yudin-b12051382/',
      external: true,
    },
    {
      id: 'telegram',
      labelKey: 'contact.links.telegram.label',
      hintKey: 'contact.links.telegram.hint',
      icon: 'telegram',
      href: 'https://t.me/yuvi_lofi',
      external: true,
    },
  ],

  skillCategories: [
    {
      id: 'backend',
      labelKey: 'skills.categories.backend',
      icon: 'server',
      skills: [
        'Python',
        'Django',
        'Django REST Framework',
        'FastAPI',
        'Flask',
        'aiogram',
        'asyncio',
        'Ruby',
        'Ruby on Rails',
      ],
    },
    {
      id: 'frontend',
      labelKey: 'skills.categories.frontend',
      icon: 'layout',
      skills: ['React', 'Vite', 'TypeScript', 'SCSS', 'Tailwind CSS', 'Bootstrap', 'Tauri', 'Konva'],
    },
    {
      id: 'java',
      labelKey: 'skills.categories.java',
      icon: 'coffee',
      skills: ['Spring Boot', 'Ktor', 'Android SDK', 'Java Servlets'],
    },
    {
      id: 'infrastructure',
      labelKey: 'skills.categories.infrastructure',
      icon: 'container',
      skills: ['Docker', 'Git', 'Linux', 'PostgreSQL', 'S3 / SeaweedFS', 'pytest'],
    },
  ],

  projects: [
    {
      id: 'voxon',
      title: 'Voxon',
      descriptionKey: 'projects.items.voxon.description',
      stack: ['Django REST', 'Channels', 'WebRTC', 'React', 'Tauri', 'SeaweedFS'],
      repoUrl: null,
      codeOnRequest: true,
      featured: true,
      badgeKey: 'projects.badges.flagship',
      icon: 'messageSquare',
      image: '/voxon.png',
    },
    {
      id: 'constructionPlanner',
      title: 'Construction Planner',
      descriptionKey: 'projects.items.constructionPlanner.description',
      stack: ['Ruby on Rails', 'React', 'Vite', 'Konva'],
      repoUrl: null,
      codeOnRequest: true,
      featured: true,
      badgeKey: null,
      icon: 'home',
      image: '/construction-project.png',
    },
    {
      id: 'twitterClone',
      title: 'Twitter Clone',
      descriptionKey: 'projects.items.twitterClone.description',
      stack: ['Django', 'DRF', 'React'],
      repoUrl: 'https://github.com/Vitek14/twitter',
      codeOnRequest: false,
      featured: false,
      badgeKey: null,
      icon: 'twitter',
    },
    {
      id: 'animeWatchParty',
      title: 'Anime Watch Party',
      descriptionKey: 'projects.items.animeWatchParty.description',
      stack: ['Django', 'Channels', 'WebSocket'],
      repoUrl: 'https://github.com/Vitek14/watch-together',
      codeOnRequest: false,
      featured: false,
      badgeKey: null,
      icon: 'play',
    },
    {
      id: 'urlShortener',
      title: 'URL Shortener API',
      descriptionKey: 'projects.items.urlShortener.description',
      stack: ['FastAPI', 'PostgreSQL'],
      repoUrl: 'https://github.com/Vitek14/shortlink/tree/dev',
      codeOnRequest: false,
      featured: false,
      badgeKey: null,
      icon: 'link',
    },
    {
      id: 'scheduleBot',
      title: 'Telegram Schedule Bot',
      descriptionKey: 'projects.items.scheduleBot.description',
      stack: ['aiogram', 'asyncio'],
      repoUrl: 'https://github.com/Vitek14/notify_grsu',
      codeOnRequest: false,
      featured: false,
      badgeKey: null,
      icon: 'bot',
    },
  ],

  contributions: [
    {
      id: 'photocraft',
      repo: 'kobaltgit/photocraft-companion',
      repoUrl: 'https://github.com/kobaltgit/photocraft-companion',
      descriptionKey: 'contributions.items.photocraft.description',
      metaKey: 'contributions.items.photocraft.meta',
      icon: 'github',
    },
    {
      id: 'paperTabs',
      repo: 'web-ridge/react-native-paper-tabs',
      repoUrl: 'https://github.com/web-ridge/react-native-paper-tabs',
      descriptionKey: 'contributions.items.paperTabs.description',
      metaKey: 'contributions.items.paperTabs.meta',
      icon: 'github',
    },
  ],

  beyondCode: [
    {
      id: 'gmod',
      titleKey: 'beyond.items.gmod.title',
      descriptionKey: 'beyond.items.gmod.description',
      metaKey: 'beyond.items.gmod.meta',
      icon: 'gamepad',
    },
    {
      id: 'digitalArt',
      titleKey: 'beyond.items.digitalArt.title',
      descriptionKey: 'beyond.items.digitalArt.description',
      metaKey: 'beyond.items.digitalArt.meta',
      icon: 'palette',
    },
    {
      id: 'music',
      titleKey: 'beyond.items.music.title',
      descriptionKey: 'beyond.items.music.description',
      metaKey: 'beyond.items.music.meta',
      icon: 'music',
    },
  ],
};

export default profile;
