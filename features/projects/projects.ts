import type {Locale} from '@/i18n/routing';

export type ProjectRole = 'full' | 'debug';

export type ProjectId =
  | 'lyndom'
  | 'phocus'
  | 'product-matrix'
  | 'website-builder'
  | 'gov-portal'
  | 'affiliate'
  | 'os-lab'
  | 'mail-service'
  | 'signal-kala'
  | 'beauty-shop';

export type PortfolioProject = {
  id: ProjectId;
  order: number;
  /** Translation key under `projects.items.*` */
  titleKey: string;
  image?: {src: string; alt: string};
  role: ProjectRole;
  sculpture: ProjectId;
};

/** Selected projects gallery — order is display order. */
export const portfolioProjects: readonly PortfolioProject[] = [
  {
    id: 'lyndom',
    order: 1,
    titleKey: 'lyndom',
    role: 'full',
    sculpture: 'lyndom',
    image: {
      src: '/projects/lyndomErp.png',
      alt: 'Lyndom store, management, and client panels',
    },
  },
  {
    id: 'phocus',
    order: 2,
    titleKey: 'phocus',
    role: 'debug',
    sculpture: 'phocus',
    image: {src: '/projects/phocus.png', alt: 'Phocus dashboard'},
  },
  {
    id: 'product-matrix',
    order: 3,
    titleKey: 'productMatrix',
    role: 'full',
    sculpture: 'product-matrix',
    image: {src: '/projects/matrix.png', alt: 'Product Matrix dashboard'},
  },
  {
    id: 'website-builder',
    order: 4,
    titleKey: 'websiteBuilder',
    role: 'full',
    sculpture: 'website-builder',
    image: {src: '/projects/siteSetting.png', alt: 'Website Builder dashboard'},
  },
  {
    id: 'gov-portal',
    order: 5,
    titleKey: 'govPortal',
    role: 'full',
    sculpture: 'gov-portal',
  },
  {
    id: 'affiliate',
    order: 6,
    titleKey: 'affiliate',
    role: 'full',
    sculpture: 'affiliate',
    image: {src: '/projects/affiliate.png', alt: 'Affiliate dashboard'},
  },
  {
    id: 'os-lab',
    order: 7,
    titleKey: 'osLab',
    role: 'full',
    sculpture: 'os-lab',
    image: {src: '/projects/oslab.png', alt: 'OS Lab dashboard'},
  },
  {
    id: 'mail-service',
    order: 8,
    titleKey: 'mailService',
    role: 'full',
    sculpture: 'mail-service',
    image: {src: '/projects/lyndomMail.png', alt: 'Mail Service dashboard'},
  },
  {
    id: 'signal-kala',
    order: 9,
    titleKey: 'signalKala',
    role: 'full',
    sculpture: 'signal-kala',
    image: {src: '/projects/signalkala.png', alt: 'Signal Kala dashboard'},
  },
  {
    id: 'beauty-shop',
    order: 10,
    titleKey: 'beautyShop',
    role: 'full',
    sculpture: 'beauty-shop',
  },
] as const;
export const projectPath = (locale: Locale, id: ProjectId) => `/${locale}/projects/${id}`;

export const projectTitleParts = (title: string) => title.split(' | ', 2);
