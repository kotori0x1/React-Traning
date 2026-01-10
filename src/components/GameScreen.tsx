import { useState } from 'react';
import type { Level } from '../types';
import { levelsData } from '../data';
import CodeEditor from './CodeEditor';
import Preview from './Preview';
import Instructions from './Instructions';
import PairProgrammingAssistant from './PairProgrammingAssistant';

interface GameScreenProps {
  level: Level;
  onBack: () => void;
}

function GameScreen({ level, onBack }: GameScreenProps) {
  const levelData = levelsData[level];
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [code, setCode] = useState(levelData.steps[0].startCode);
  const [showSuccess, setShowSuccess] = useState(false);
  const [pairProgrammingMode, setPairProgrammingMode] = useState(level === 'beginner');

  const currentStep = levelData.steps[currentStepIndex];
  const isLastStep = currentStepIndex === levelData.steps.length - 1;

  const handleNextStep = () => {
    if (isLastStep) {
      setShowSuccess(true);
      return;
    }

    const nextIndex = currentStepIndex + 1;
    setCurrentStepIndex(nextIndex);
    setCode(levelData.steps[nextIndex].startCode);
    window.scrollTo(0, 0);
  };

  const handlePrevStep = () => {
    if (currentStepIndex > 0) {
      const prevIndex = currentStepIndex - 1;
      setCurrentStepIndex(prevIndex);
      setCode(levelData.steps[prevIndex].startCode);
      window.scrollTo(0, 0);
    }
  };

  const handleUseSolution = () => {
    if (window.confirm('答えを使いますか？できれば自分で考えてみよう！')) {
      setCode(currentStep.solution);
    }
  };

  const handleRestart = () => {
    setCurrentStepIndex(0);
    setCode(levelData.steps[0].startCode);
    setShowSuccess(false);
  };

  if (showSuccess) {
    return (
      <div className="success-screen">
        <div className="success-content">
          <h1>🎉 おめでとう！完成したよ！</h1>
          <p className="success-message">
            {level === 'beginner' && '初級コースをクリアしました！次は中級コースに挑戦してみよう！'}
            {level === 'intermediate' && '中級コースをクリアしました！次は上級コースに挑戦してみよう！'}
            {level === 'advanced' && '上級コースをクリアしました！あなたは素晴らしいReact開発者です！'}
          </p>
          <div className="final-preview">
            <h2>完成したアプリ</h2>
            <Preview code={code} />
          </div>
          <div className="success-buttons">
            <button className="btn-primary" onClick={onBack}>
              レベル選択に戻る
            </button>
            <button className="btn-secondary" onClick={handleRestart}>
              もう一度やる
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="game-screen">
      <div className="game-header">
        <button className="back-btn" onClick={onBack}>
          ← レベル選択に戻る
        </button>
        <div className="level-info">
          <span className="level-name">{levelData.name}</span>
          <span className="step-counter">
            ステップ {currentStepIndex + 1} / {levelData.steps.length}
          </span>
        </div>
        <div className="pair-programming-toggle">
          <label className="toggle-label">
            <input
              type="checkbox"
              checked={pairProgrammingMode}
              onChange={(e) => setPairProgrammingMode(e.target.checked)}
            />
            <span className="toggle-text">
              👨‍💻 ペアプロモード
              {pairProgrammingMode && <span className="badge-active">ON</span>}
            </span>
          </label>
        </div>
      </div>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{
            width: `${((currentStepIndex + 1) / levelData.steps.length) * 100}%`,
          }}
        />
      </div>

      <div className="game-content">
        <div className="left-panel">
          <Instructions step={currentStep} level={level} />

          <div className="action-buttons">
            <button
              className="btn-secondary"
              onClick={handlePrevStep}
              disabled={currentStepIndex === 0}
            >
              ← 前のステップ
            </button>
            <button
              className="btn-warning"
              onClick={handleUseSolution}
            >
              💡 答えを使う
            </button>
            <button
              className="btn-primary"
              onClick={handleNextStep}
            >
              {isLastStep ? '完成！' : '次のステップ →'}
            </button>
          </div>
        </div>

        <div className="right-panel">
          {pairProgrammingMode && (
            <PairProgrammingAssistant
              step={currentStep}
              currentCode={code}
              isEnabled={pairProgrammingMode}
            />
          )}
          <CodeEditor code={code} onChange={setCode} />
          <Preview code={code} />
        </div>
      </div>
    </div>
  );
}

export default GameScreen;
