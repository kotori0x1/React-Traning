import type { Level } from '../types';
import { levelsData } from '../data';

interface LevelSelectorProps {
  onSelectLevel: (level: Level) => void;
}

function LevelSelector({ onSelectLevel }: LevelSelectorProps) {
  return (
    <div className="level-selector">
      <h1>🎮 React Todo学習ゲーム</h1>
      <p className="subtitle">レベルを選んで、Todoアプリを作ろう！</p>

      <div className="level-cards">
        <div className="level-card beginner" onClick={() => onSelectLevel('beginner')}>
          <div className="level-icon">🌱</div>
          <h2>{levelsData.beginner.name}</h2>
          <p>{levelsData.beginner.description}</p>
          <div className="level-info">
            ステップ数: {levelsData.beginner.steps.length}
          </div>
          <button className="select-btn">このレベルで始める</button>
        </div>

        <div className="level-card intermediate" onClick={() => onSelectLevel('intermediate')}>
          <div className="level-icon">🌿</div>
          <h2>{levelsData.intermediate.name}</h2>
          <p>{levelsData.intermediate.description}</p>
          <div className="level-info">
            ステップ数: {levelsData.intermediate.steps.length}
          </div>
          <button className="select-btn">このレベルで始める</button>
        </div>

        <div className="level-card advanced" onClick={() => onSelectLevel('advanced')}>
          <div className="level-icon">🌳</div>
          <h2>{levelsData.advanced.name}</h2>
          <p>{levelsData.advanced.description}</p>
          <div className="level-info">
            ステップ数: {levelsData.advanced.steps.length}
          </div>
          <button className="select-btn">このレベルで始める</button>
        </div>
      </div>
    </div>
  );
}

export default LevelSelector;
