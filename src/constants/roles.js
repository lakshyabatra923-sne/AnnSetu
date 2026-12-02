import { ROUTES } from './routes';

export const USER_ROLES = {
  KITCHEN_ADMIN: 'kitchen_admin',
  NGO_ADMIN: 'ngo_admin',
};

export const ROLE_OPTIONS = [
  {
    id: USER_ROLES.KITCHEN_ADMIN,
    label: 'Kitchen Admin',
    description: 'Donate surplus food',
    ctaLabel: 'Sign in as Kitchen Admin',
    dashboardRoute: ROUTES.KITCHEN_DASHBOARD,
  },
  {
    id: USER_ROLES.NGO_ADMIN,
    label: 'NGO Admin',
    description: 'Discover and collect food',
    ctaLabel: 'Sign in as NGO Admin',
    dashboardRoute: ROUTES.NGO_DASHBOARD,
  },
];

export const ROLE_DASHBOARD_MAP = {
  [USER_ROLES.KITCHEN_ADMIN]: ROUTES.KITCHEN_DASHBOARD,
  [USER_ROLES.NGO_ADMIN]: ROUTES.NGO_DASHBOARD,
};
