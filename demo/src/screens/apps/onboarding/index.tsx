import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { BackHandler } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Toaster } from '@apexrn/ui';

import { type Account, type Nav, type Page, type Preferences, firstName } from './shared';
import { WelcomePage } from './welcome';
import { SignUpPage } from './sign-up';
import { VerifyPage } from './verify';
import { PreferencesPage, DonePage } from './preferences';
import { SignInPage } from './sign-in';

const EMPTY_ACCOUNT: Account = { name: '', email: '', password: '', acceptedTerms: false };
const DEFAULT_PREFERENCES: Preferences = { interests: [], reminders: true, goal: 'monthly', minutes: 20 };

export default function OnboardingApp({ onBack }: { onBack: () => void }) {
  const insets = useSafeAreaInsets();
  const [stack, setStack] = useState<Page[]>(['welcome']);
  const [account, setAccount] = useState<Account>(EMPTY_ACCOUNT);
  const [prefs, setPrefs] = useState<Preferences>(DEFAULT_PREFERENCES);

  const pop = useCallback(() => {
    if (stack.length > 1) setStack((s) => s.slice(0, -1));
    else onBack();
  }, [stack.length, onBack]);

  const nav = useMemo<Nav>(
    () => ({
      push: (page) => setStack((s) => [...s, page]),
      pop,
      reset: (page) => setStack([page]),
      exit: onBack,
    }),
    [pop, onBack],
  );

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      pop();
      return true;
    });
    return () => sub.remove();
  }, [pop]);

  const page = stack[stack.length - 1];

  const startOver = () => {
    setAccount(EMPTY_ACCOUNT);
    setPrefs(DEFAULT_PREFERENCES);
    setStack(['welcome']);
  };

  return (
    <Toaster topInset={insets.top}>
      {page === 'welcome' && <WelcomePage nav={nav} />}
      {page === 'signup' && <SignUpPage nav={nav} account={account} onChange={setAccount} />}
      {page === 'verify' && <VerifyPage nav={nav} email={account.email} />}
      {page === 'preferences' && <PreferencesPage nav={nav} prefs={prefs} onChange={setPrefs} />}
      {page === 'done' && <DonePage nav={nav} name={firstName(account.name)} prefs={prefs} onStartOver={startOver} />}
      {page === 'signin' && <SignInPage nav={nav} />}
    </Toaster>
  );
}

