export type Folder = 'inbox' | 'archived' | 'spam';

export interface Message {
  id: string;
  from: 'me' | 'them';
  text: string;
  time: string;
}

export interface Thread {
  id: string;
  name: string;
  folder: Folder;
  unread: number;
  muted: boolean;
  messages: Message[];
}

export const FOLDERS: { value: Folder; label: string }[] = [
  { value: 'inbox', label: 'Inbox' },
  { value: 'archived', label: 'Archived' },
  { value: 'spam', label: 'Spam' },
];

export const CONTACTS = [
  'Priya Raman',
  'Marcus Oyelaran',
  'Hana Kobayashi',
  'Tomás Ferreira',
  'Leah Brennan',
  'Dad',
  'Ines Castillo',
  'Jonah Whitfield',
  'Ruth Adeyemi',
];

let seq = 0;
const m = (from: Message['from'], text: string, time: string): Message => ({ id: `m${++seq}`, from, text, time });

export function newMessageId() {
  return `m${++seq}`;
}

export const THREADS: Thread[] = [
  {
    id: 't1',
    name: 'Priya Raman',
    folder: 'inbox',
    unread: 2,
    muted: false,
    messages: [
      m('me', 'Sent you the checkout flow. The address step is the one I am least sure about.', '9:02'),
      m('them', 'Looking now. The postcode lookup is nice, but the manual entry link is easy to miss.', '9:40'),
      m('them', 'Can we move review to 3:30? Legal pushed their sync into my 2pm.', '9:41'),
    ],
  },
  {
    id: 't2',
    name: 'Marcus Oyelaran',
    folder: 'inbox',
    unread: 1,
    muted: false,
    messages: [
      m('them', 'Wall opens at 10 on Saturday. Want to try the new overhang set?', 'Yesterday'),
      m('me', 'Yes, but my forearms are still wrecked from Thursday.', 'Yesterday'),
      m('them', 'Then we warm up on the slab and you complain the whole time. Bring chalk, I am out.', '8:15'),
    ],
  },
  {
    id: 't3',
    name: 'Hana Kobayashi',
    folder: 'inbox',
    unread: 0,
    muted: false,
    messages: [
      m('them', 'The agent confirmed the viewing for Thursday at 6.', 'Tue'),
      m('me', 'Great. Ask whether the second bedroom actually fits a double bed. The photos look wide-angle.', 'Tue'),
      m('them', 'Asked. She said "cosy". So, no.', 'Tue'),
    ],
  },
  {
    id: 't4',
    name: 'Dad',
    folder: 'inbox',
    unread: 3,
    muted: false,
    messages: [
      m('them', 'Your mother wants to know if you are coming on the 14th.', 'Mon'),
      m('them', 'Also the router is blinking orange again.', 'Mon'),
      m('them', 'I unplugged it and plugged it back in. Still orange.', '7:58'),
    ],
  },
  {
    id: 't5',
    name: 'Tomás Ferreira',
    folder: 'inbox',
    unread: 0,
    muted: true,
    messages: [
      m('them', 'Invoice 2041 for the October retainer is attached. Net 30 as usual.', 'Oct 31'),
      m('me', 'Received, thanks. Finance runs payments on the 15th.', 'Nov 1'),
    ],
  },
  {
    id: 't6',
    name: 'Leah Brennan',
    folder: 'inbox',
    unread: 0,
    muted: false,
    messages: [
      m('them', 'Book club is at mine this month. We are on chapter nine, no spoilers past that.', 'Oct 29'),
      m('me', 'I finished it on the train. I will keep a straight face.', 'Oct 29'),
    ],
  },
  {
    id: 't7',
    name: 'Greenline Dental',
    folder: 'archived',
    unread: 0,
    muted: false,
    messages: [
      m('them', 'Reminder: check-up with Dr Okafor on 12 Nov at 08:40. Reply C to confirm.', 'Oct 20'),
      m('me', 'C', 'Oct 20'),
    ],
  },
  {
    id: 't8',
    name: 'Parcel Desk',
    folder: 'spam',
    unread: 1,
    muted: false,
    messages: [
      m('them', 'Your parcel is held at the depot. A 1.99 redelivery fee is due within 24 hours via the link below.', 'Oct 27'),
    ],
  },
];
