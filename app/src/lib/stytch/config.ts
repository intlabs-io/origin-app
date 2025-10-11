'use client';

import { AdminPortalB2BProducts } from '@stytch/nextjs/b2b/adminPortal';
import {
  AuthFlowType,
  B2BOAuthProviders,
  B2BProducts,
} from '@stytch/vanilla-js/b2b';
import { Geist } from 'next/font/google';

import { getDomainFromWindow } from './util';

const authenticateUrl = `${getDomainFromWindow()}/authenticate`;

const customFont = Geist({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: 'normal',
});

type Role = {
  role_id: string;
  description: string;
};

export const adminPortalConfig = {
  allowedAuthMethods: [
    AdminPortalB2BProducts.emailMagicLinks,
    AdminPortalB2BProducts.sso,
    AdminPortalB2BProducts.oauthGoogle,
  ],
  getRoleDescription: (role: Role) => {
    if (role.role_id == 'stytch_admin') {
      return 'Able to manage settings and members';
    } else if (role.role_id == 'stytch_member') {
      return 'Able to view settings and members, but cannot edit';
    } else {
      return role.description;
    }
  },
  getRoleDisplayName: (role: Role) => {
    if (role.role_id == 'stytch_admin') {
      return 'Admin';
    } else if (role.role_id == 'stytch_member') {
      return 'Member';
    } else {
      return role.role_id;
    }
  },
};

export const discoveryConfig = {
  authFlowType: AuthFlowType.Discovery,
  products: [B2BProducts.sso, B2BProducts.oauth, B2BProducts.emailMagicLinks],
  sessionOptions: {
    sessionDurationMinutes: 60,
  },
  ssoOptions: {
    loginRedirectURL: authenticateUrl,
    signupRedirectURL: authenticateUrl,
  },
  oauthOptions: {
    discoveryRedirectURL: authenticateUrl,
    loginRedirectURL: authenticateUrl,
    signupRedirectURL: authenticateUrl,
    providers: [{ type: B2BOAuthProviders.Google }],
  },
  emailMagicLinkOptions: {
    discoveryRedirectURL: authenticateUrl,
    loginRedirectURL: authenticateUrl,
    signupRedirectURL: authenticateUrl,
  },
};

export const adminPortalStyles = {
  fontFamily: customFont.style.fontFamily,
  colors: {
    success: '#45bb87',
    error: '#dd5126',
  },
  buttons: {
    primary: {
      backgroundColor: '#2d90cd',
      textColor: '#ffffff',
      borderColor: '#2d90cd',
      borderRadius: '6px',
    },
  },
};

export const adminPortalStylesDark = {
  ...adminPortalStyles,
  colors: {
    ...adminPortalStyles.colors,
    primary: '#ffffff',
    secondary: '#a1a1a1',
    accent: '#3f3f46',
    accentText: '#ffffff',
    subtle: '#52525b',
  },
  container: {
    backgroundColor: '#000000',
    borderColor: 'transparent',
  },
  buttons: {
    primary: {
      backgroundColor: '#2d90cd',
      textColor: '#ffffff',
      borderColor: '#2d90cd',
    },
    secondary: {
      backgroundColor: 'transparent',
      textColor: '#a1a1a1',
      borderColor: '#3a3a3a',
    },
    disabled: {
      backgroundColor: '#2a2a2a',
      textColor: '#6b7280',
      borderColor: '#2a2a2a',
    },
  },
  inputs: {
    backgroundColor: '#1a1a1a',
    textColor: '#ffffff',
    placeholderColor: '#6b7280',
    borderColor: '#27272a',
  },
};

export const discoveryStyles = {
  container: {
    width: '500px',
  },
  fontFamily: customFont.style.fontFamily,
  buttons: {
    primary: {
      backgroundColor: '#2d90cd',
      textColor: '#ffffff',
      borderColor: '#2d90cd',
    },
  },
};

export const discoveryStylesDark = {
  ...discoveryStyles,
  container: {
    backgroundColor: '#0f0f0f',
    borderColor: '#27272a',
  },
  colors: {
    primary: '#ffffff',
    secondary: '#a1a1a1',
    accent: '#3f3f46',
    accentText: '#ffffff',
    subtle: '#52525b',
  },
  buttons: {
    ...discoveryStyles.buttons,
    secondary: {
      backgroundColor: '#27272a',
      textColor: '#a1a1a1',
      borderColor: '#27272a',
    },
  },
  inputs: {
    backgroundColor: '#1a1a1a',
    textColor: '#ffffff',
    placeholderColor: '#6b7280',
    borderColor: '#27272a',
  },
};
