export const STAKES = [
  { name: '2NL', bb: 0.02, buyin: 2 },
  { name: '5NL', bb: 0.05, buyin: 5 },
  { name: '10NL', bb: 0.1, buyin: 10 },
  { name: '25NL', bb: 0.25, buyin: 25 },
  { name: '50NL', bb: 0.5, buyin: 50 },
  { name: '100NL', bb: 1, buyin: 100 },
  { name: '200NL', bb: 2, buyin: 200 },
];

export const STAKE_NAMES = STAKES.map((s) => s.name);

export const DEFAULT_SETTINGS = {
  startingBankroll: 500,
  currentStake: '5NL',
  weeklyHandsGoal: 4400,
  weeklySessionsGoal: 3,
  weeklyStudyHoursGoal: 4,
};

export const COOKIE_NAME = 'pst_token';
export const SESSION_DAYS = 30;
