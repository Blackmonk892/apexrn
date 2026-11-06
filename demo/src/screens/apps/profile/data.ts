export type Page = 'profile' | 'edit' | 'settings' | 'subscription';

export interface Profile {
  name: string;
  handle: string;
  bio: string;
  birthday: Date | null;
  country: string;
}

export const initialProfile: Profile = {
  name: 'Mara Okonkwo',
  handle: 'mara.builds',
  bio: 'Product designer in Lagos. I write about type systems, transit maps and the occasional failed sourdough.',
  birthday: new Date(1994, 2, 17),
  country: 'NG',
};

export const roles = [
  { label: 'Pro member', variant: 'primary' },
  { label: 'Top writer', variant: 'accent' },
  { label: 'Verified', variant: 'success' },
] as const;

export const stats = [
  { label: 'Posts', value: '128' },
  { label: 'Followers', value: '4.2k' },
  { label: 'Following', value: '311' },
];

export const posts = [
  {
    id: 'p1',
    title: 'Why our bus map dropped the river',
    excerpt: 'Removing the one landmark everyone knew made the route lines readable again. Here is the before and after.',
    meta: '2d',
    replies: 34,
  },
  {
    id: 'p2',
    title: 'A type scale with six steps is enough',
    excerpt: 'We cut our scale from eleven sizes to six and shipped the redesign two weeks early.',
    meta: '1w',
    replies: 61,
  },
  {
    id: 'p3',
    title: 'Notes from Lagos Design Week',
    excerpt: 'Three talks worth your time, one workshop that was not, and the best jollof near the venue.',
    meta: '3w',
    replies: 12,
  },
];

export const about = [
  { title: 'Based in', value: 'Lagos, Nigeria' },
  { title: 'Works at', value: 'Danfo Labs' },
  { title: 'Website', value: 'mara.design' },
  { title: 'Member since', value: 'Mar 2021' },
];

export const countries = [
  { value: 'NG', label: 'Nigeria' },
  { value: 'GH', label: 'Ghana' },
  { value: 'KE', label: 'Kenya' },
  { value: 'ZA', label: 'South Africa' },
  { value: 'GB', label: 'United Kingdom' },
  { value: 'DE', label: 'Germany' },
  { value: 'US', label: 'United States' },
  { value: 'CA', label: 'Canada' },
  { value: 'BR', label: 'Brazil' },
  { value: 'IN', label: 'India' },
  { value: 'JP', label: 'Japan' },
];

export const notificationSettings = [
  { id: 'replies', title: 'Replies', description: 'When someone replies to your post', defaultOn: true },
  { id: 'mentions', title: 'Mentions', description: 'When someone tags @mara.builds', defaultOn: true },
  { id: 'followers', title: 'New followers', description: 'A daily digest, not every follow', defaultOn: false },
  { id: 'product', title: 'Product news', description: 'Release notes, at most twice a month', defaultOn: false },
];

export const privacyTopics = [
  {
    id: 'visibility',
    title: 'Who can see my profile',
    body: 'Your name, bio and posts are public. Your birthday and country are only shown to people you follow back.',
  },
  {
    id: 'partners',
    title: 'What we share with partners',
    body: 'Nothing that identifies you. We send aggregated reading counts to publishers whose posts you open.',
  },
  {
    id: 'export',
    title: 'Exporting your data',
    body: 'Request an archive of your posts, replies and settings. It is emailed to you as a ZIP within 48 hours.',
  },
];

export const plans = [
  { id: 'free', name: 'Free', price: '$0', period: 'forever', blurb: '5 GB storage, public posts, basic stats.' },
  { id: 'pro', name: 'Pro', price: '$6', period: 'per month', blurb: '50 GB storage, drafts, scheduled posts, full stats.' },
  { id: 'team', name: 'Team', price: '$18', period: 'per seat / month', blurb: '1 TB shared, roles, review queue, SSO.' },
];

export const comparison = [
  { feature: 'Storage', free: '5 GB', pro: '50 GB', team: '1 TB' },
  { feature: 'Scheduled posts', free: 'No', pro: 'Yes', team: 'Yes' },
  { feature: 'Reader stats', free: '7 days', pro: '1 year', team: 'All time' },
  { feature: 'Custom domain', free: 'No', pro: 'Yes', team: 'Yes' },
  { feature: 'Editors per space', free: '1', pro: '1', team: 'Unlimited' },
  { feature: 'Support', free: 'Forum', pro: 'Email', team: 'Priority' },
];

export const storage = { usedGb: 38.4, totalGb: 50 };
