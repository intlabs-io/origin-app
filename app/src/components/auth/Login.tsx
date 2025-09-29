'use client';

import { StytchB2B } from '@stytch/nextjs/b2b';
import { StytchEventType } from '@stytch/vanilla-js';
import { useTheme } from 'next-themes';
import { useRouter } from 'next/navigation';

import {
  discoveryConfig,
  discoveryStyles,
  discoveryStylesDark,
} from '@/lib/stytch/config';

/*
 * Login configures and renders the StytchLogin component which is a prebuilt UI component for auth powered by Stytch.
 *
 * This component accepts style, config, and callbacks props. To learn more about possible options review the documentation at
 * https://stytch.com/docs/b2b/sdks/ui-config
 */

export function Login() {
  const router = useRouter();
  const { theme } = useTheme(); //TODO: @mike-anderson just did this to stop the build error
  return (
    <div className="flex items-center justify-center min-h-screen w-full">
      <StytchB2B
        config={discoveryConfig}
        styles={theme === 'dark' ? discoveryStylesDark : discoveryStyles}
        callbacks={{
          onEvent: (event) => {
            if (event.type === StytchEventType.AuthenticateFlowComplete) {
              router.replace('/');
            }
          },
        }}
      />
    </div>
  );
}
