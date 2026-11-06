import React, { useCallback, useEffect, useRef, useState } from 'react';
import { BackHandler, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  AppBarAction,
  Drawer,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerItem,
  DrawerList,
  DrawerSection,
  MenuIcon,
  Text,
  Toaster,
  useTheme,
} from '@apexrn/ui';

import { initialProfile, type Page, type Profile } from './data';
import { EditPage } from './edit-page';
import { PageFrame } from './page-frame';
import { ProfilePage } from './profile-page';
import { SettingsPage } from './settings-page';
import { SubscriptionPage } from './subscription-page';

const TITLES: Record<Page, string> = {
  profile: 'Profile',
  edit: 'Edit profile',
  settings: 'Settings',
  subscription: 'Subscription',
};

const NAV: Page[] = ['profile', 'edit', 'settings', 'subscription'];

export default function ProfileApp({ onBack }: { onBack: () => void }) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const [stack, setStack] = useState<Page[]>(['profile']);
  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [menuOpen, setMenuOpen] = useState(false);

  const page = stack[stack.length - 1];

  const push = useCallback((next: Page) => setStack((s) => (s[s.length - 1] === next ? s : [...s, next])), []);
  const pop = useCallback(() => {
    if (stack.length > 1) setStack((s) => s.slice(0, -1));
    else onBack();
  }, [stack.length, onBack]);
  // Drawer destinations are top-level: they sit directly on the profile root, not on the history.
  const jump = (next: Page) => setStack(next === 'profile' ? ['profile'] : ['profile', next]);

  // The listener reads the latest pop through a ref so it is registered once.
  const popRef = useRef(pop);
  popRef.current = pop;
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      popRef.current();
      return true;
    });
    return () => sub.remove();
  }, []);

  const menu = (
    <AppBarAction label="Open menu" icon={(color) => <MenuIcon size={20} color={color} />} onPress={() => setMenuOpen(true)} />
  );

  return (
    <Toaster topInset={insets.top}>
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <Drawer open={menuOpen} onOpenChange={setMenuOpen}>
          <PageFrame
            title={TITLES[page]}
            subtitle={page === 'profile' ? `@${profile.handle}` : undefined}
            onBack={pop}
            action={menu}
          >
            {page === 'profile' ? <ProfilePage profile={profile} onEdit={() => push('edit')} /> : null}
            {page === 'edit' ? (
              <EditPage
                profile={profile}
                onCancel={pop}
                onSave={(next) => {
                  setProfile(next);
                  pop();
                }}
              />
            ) : null}
            {page === 'settings' ? <SettingsPage onNavigate={push} onSignOut={onBack} /> : null}
            {page === 'subscription' ? <SubscriptionPage /> : null}
          </PageFrame>

          <DrawerContent side="right" topInset={insets.top} bottomInset={insets.bottom} edgeWidth={0}>
            <DrawerHeader title={profile.name} subtitle={`@${profile.handle} · Pro`} />
            <DrawerList>
              <DrawerSection label="Account" />
              {NAV.map((p, i) => (
                <DrawerItem key={p} number={i + 1} label={TITLES[p]} active={page === p} onPress={() => jump(p)} />
              ))}
            </DrawerList>
            <DrawerFooter>
              <Text variant="mono" tone="muted">
                Danfo 4.12.0
              </Text>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </View>
    </Toaster>
  );
}
