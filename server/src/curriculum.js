import { readFileSync } from 'node:fs';

const raw = readFileSync(new URL('./seed.json', import.meta.url), 'utf8');

export const SEED = JSON.parse(raw);

export const LESSON_IDS = new Set();
export const GATE_COUNTS = {};
for (const stage of SEED.stages) {
  GATE_COUNTS[stage.id] = stage.gateItems.length;
  for (const lesson of stage.lessons) LESSON_IDS.add(lesson.id);
}

export const DRILL_TYPES = new Set(SEED.drillTypes);
