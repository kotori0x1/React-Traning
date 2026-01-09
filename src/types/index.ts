// ゲームのレベル
export type Level = 'beginner' | 'intermediate' | 'advanced';

// Todoアイテムの型
export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

// ゲームのステップ
export interface Step {
  id: number;
  title: string;
  description: string;
  goal: string;
  hints: string[];
  sampleCode?: string; // 初級用のサンプルコード
  explanation?: string; // 初級用の詳しい説明
  startCode: string; // このステップの開始コード
  solution: string; // 解答例
}

// レベルデータ
export interface LevelData {
  level: Level;
  name: string;
  description: string;
  steps: Step[];
}

// ゲームの状態
export interface GameState {
  currentLevel: Level | null;
  currentStepIndex: number;
  completedSteps: { [key: string]: boolean };
  code: string;
}
