// Mock data for the training app: a 12-week strength block, week 6.

export type Unit = 'kg' | 'lb';

export interface PlannedSet {
  reps: number;
  /** Working weight in kg; converted for display when the unit is lb. */
  weightKg: number;
}

export interface Exercise {
  id: string;
  name: string;
  muscle: string;
  sets: PlannedSet[];
  rest: string;
  cue: string;
}

export interface Workout {
  id: string;
  name: string;
  focus: string;
  minutes: number;
  exercises: Exercise[];
  warmup: string[];
  notes: string;
}

export const LB_PER_KG = 2.20462;

export function toUnit(kg: number, unit: Unit): number {
  // Plates come in 2.5 kg / 5 lb steps, so round to what can actually be loaded.
  return unit === 'kg' ? Math.round(kg / 2.5) * 2.5 : Math.round((kg * LB_PER_KG) / 5) * 5;
}

export const lowerB: Workout = {
  id: 'lower-b',
  name: 'Lower B',
  focus: 'Squat focus',
  minutes: 55,
  warmup: [
    '5 min bike, easy',
    '90/90 hip switches, 2 × 8 per side',
    'Goblet squat hold, 2 × 30 s',
    'Empty bar squats, 2 × 10',
  ],
  notes:
    'Week 6 is the heaviest week before the deload. Keep the top set at RPE 8: if the bar slows before rep 4, stop there and drop 5% for the back-off sets.',
  exercises: [
    {
      id: 'back-squat',
      name: 'Back squat',
      muscle: 'Quads, glutes',
      sets: [
        { reps: 5, weightKg: 140 },
        { reps: 5, weightKg: 140 },
        { reps: 5, weightKg: 140 },
        { reps: 5, weightKg: 132.5 },
      ],
      rest: '3 min',
      cue: 'Brace before you unrack. Knees track over the second toe.',
    },
    {
      id: 'rdl',
      name: 'Romanian deadlift',
      muscle: 'Hamstrings',
      sets: [
        { reps: 8, weightKg: 100 },
        { reps: 8, weightKg: 100 },
        { reps: 8, weightKg: 100 },
      ],
      rest: '2 min',
      cue: 'Push the hips back until the hamstrings stop you, not the floor.',
    },
    {
      id: 'split-squat',
      name: 'Bulgarian split squat',
      muscle: 'Quads, adductors',
      sets: [
        { reps: 10, weightKg: 22.5 },
        { reps: 10, weightKg: 22.5 },
        { reps: 10, weightKg: 22.5 },
      ],
      rest: '90 s',
      cue: 'Dumbbells per hand. Front shin stays close to vertical.',
    },
    {
      id: 'leg-curl',
      name: 'Seated leg curl',
      muscle: 'Hamstrings',
      sets: [
        { reps: 12, weightKg: 45 },
        { reps: 12, weightKg: 45 },
      ],
      rest: '60 s',
      cue: 'Two-second lowering on every rep.',
    },
    {
      id: 'calf-raise',
      name: 'Standing calf raise',
      muscle: 'Calves',
      sets: [
        { reps: 15, weightKg: 60 },
        { reps: 15, weightKg: 60 },
        { reps: 15, weightKg: 60 },
      ],
      rest: '45 s',
      cue: 'Pause one second at the bottom; no bouncing.',
    },
  ],
};

export interface DayPlan {
  key: string;
  short: string;
  title: string;
  detail: string;
  done: boolean;
}

// Monday-first. The demo is pinned to Thursday so the squat session is always today's card.
export const week: DayPlan[] = [
  { key: 'mon', short: 'Mon', title: 'Upper A', detail: 'Bench 4 × 5 @ 92.5 kg · rows · overhead press', done: true },
  { key: 'tue', short: 'Tue', title: 'Zone 2 run', detail: '40 min at conversational pace, 5.8 km', done: true },
  { key: 'wed', short: 'Wed', title: 'Rest', detail: 'Walk 8k steps. Mobility is optional.', done: false },
  { key: 'thu', short: 'Thu', title: 'Lower B', detail: 'Back squat 4 × 5 @ 140 kg · RDL · split squats', done: false },
  { key: 'fri', short: 'Fri', title: 'Upper B', detail: 'Pull-ups 5 × 5 · incline press · curls', done: false },
  { key: 'sat', short: 'Sat', title: 'Long run', detail: '70 min easy, last 10 at tempo', done: false },
  { key: 'sun', short: 'Sun', title: 'Rest', detail: 'Full rest. Deload week starts tomorrow.', done: false },
];

export const TODAY_KEY = 'thu';

export interface Session {
  id: string;
  daysAgo: number;
  name: string;
  duration: string;
  volume: string;
  topSet: string;
  pr?: boolean;
}

export const sessions: Session[] = [
  { id: 's1', daysAgo: 2, name: 'Zone 2 run', duration: '41 min', volume: '5.8 km', topSet: 'Avg HR 138' },
  { id: 's2', daysAgo: 3, name: 'Upper A', duration: '58 min', volume: '6,420 kg', topSet: 'Bench 92.5 × 5', pr: true },
  { id: 's3', daysAgo: 5, name: 'Long run', duration: '68 min', volume: '11.2 km', topSet: 'Last 10 min at 4:55/km' },
  { id: 's4', daysAgo: 6, name: 'Upper B', duration: '52 min', volume: '5,180 kg', topSet: 'Pull-up +10 × 5' },
  { id: 's5', daysAgo: 7, name: 'Lower B', duration: '61 min', volume: '9,870 kg', topSet: 'Squat 137.5 × 5' },
  { id: 's6', daysAgo: 9, name: 'Zone 2 run', duration: '40 min', volume: '5.6 km', topSet: 'Avg HR 141' },
  { id: 's7', daysAgo: 10, name: 'Upper A', duration: '55 min', volume: '6,105 kg', topSet: 'Bench 90 × 5' },
  { id: 's8', daysAgo: 12, name: 'Lower A', duration: '57 min', volume: '10,240 kg', topSet: 'Deadlift 180 × 3', pr: true },
];

export function sessionDate(daysAgo: number): Date {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - daysAgo);
  return d;
}

export function sameDay(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

export const records = [
  { lift: 'Back squat', best: '145 kg × 3', when: 'Week 2' },
  { lift: 'Deadlift', best: '180 kg × 3', when: '12 days ago' },
  { lift: 'Bench press', best: '92.5 kg × 5', when: '3 days ago' },
  { lift: 'Pull-up', best: '+15 kg × 3', when: 'Week 4' },
];

export const athlete = { name: 'Maya Okafor', block: 'Strength block · week 6 of 12', streak: 12 };
