import { beginnerLevel } from './beginnerLevel';
import { intermediateLevel } from './intermediateLevel';
import { advancedLevel } from './advancedLevel';
import type { LevelData, Level } from '../types';

export const levelsData: { [key in Level]: LevelData } = {
  beginner: beginnerLevel,
  intermediate: intermediateLevel,
  advanced: advancedLevel,
};

export { beginnerLevel, intermediateLevel, advancedLevel };
