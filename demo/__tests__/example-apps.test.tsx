jest.mock('react-native-safe-area-context', () => require('react-native-safe-area-context/jest/mock').default);

import { renderInPalettes } from './utils/render';
import ShopApp from '../src/screens/apps/shop';
import FitnessApp from '../src/screens/apps/fitness';
import WalletApp from '../src/screens/apps/wallet';
import MessagesApp from '../src/screens/apps/messages';
import OnboardingApp from '../src/screens/apps/onboarding';
import ProfileApp from '../src/screens/apps/profile';

const apps = [
  { id: 'shop', element: <ShopApp onBack={() => {}} /> },
  { id: 'fitness', element: <FitnessApp onBack={() => {}} /> },
  { id: 'wallet', element: <WalletApp onBack={() => {}} /> },
  { id: 'messages', element: <MessagesApp onBack={() => {}} /> },
  { id: 'onboarding', element: <OnboardingApp onBack={() => {}} /> },
  { id: 'profile', element: <ProfileApp onBack={() => {}} /> },
];

// Each case mounts a whole app four times; under a full parallel run that outgrows Jest's 5s default.
const RENDER_TIMEOUT_MS = 30_000;

describe('example apps', () => {
  it.each(apps)(
    '$id renders its first page in all four palettes',
    async ({ element }) => {
      const results = await renderInPalettes(element);
      expect(results).toHaveLength(4);
      for (const { view } of results) expect(view.toJSON()).toBeTruthy();
    },
    RENDER_TIMEOUT_MS,
  );
});
