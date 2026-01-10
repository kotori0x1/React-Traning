import { useState } from 'react';
import type { Level } from '../types';
import { levelsData } from '../data';
import CodeEditor from './CodeEditor';
import Preview from './Preview';
import Instructions from './Instructions';
import Modal from './Modal';
import InlineGuide from './InlineGuide';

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

  // モーダルの表示状態
  const [showInstructionsModal, setShowInstructionsModal] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);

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
  };

  const handlePrevStep = () => {
    if (currentStepIndex > 0) {
      const prevIndex = currentStepIndex - 1;
      setCurrentStepIndex(prevIndex);
      setCode(levelData.steps[prevIndex].startCode);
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
    <div className="game-screen-fullscreen">
      {/* コンパクトなヘッダー */}
      <div className="game-header-compact">
        <button className="back-btn-compact" onClick={onBack}>
          ← 戻る
        </button>
        <div className="level-info-compact">
          <span className="level-name">{levelData.name}</span>
          <span className="step-counter">
            {currentStepIndex + 1} / {levelData.steps.length}
          </span>
        </div>
        <div className="pair-programming-toggle-compact">
          <label className="toggle-label-compact">
            <input
              type="checkbox"
              checked={pairProgrammingMode}
              onChange={(e) => setPairProgrammingMode(e.target.checked)}
            />
            <span className="toggle-text-compact">
              👨‍💻 ペアプロ {pairProgrammingMode && '✓'}
            </span>
          </label>
        </div>
      </div>

      {/* プログレスバー */}
      <div className="progress-bar-thin">
        <div
          className="progress-fill"
          style={{
            width: `${((currentStepIndex + 1) / levelData.steps.length) * 100}%`,
          }}
        />
      </div>

      {/* メインコンテンツエリア - エディタを最大化 */}
      <div className="editor-main-container">
        {/* ペアプロガイドをエディタ上に表示 */}
        {pairProgrammingMode && (
          <InlineGuide step={currentStep} code={code} />
        )}

        {/* コードエディタ - 画面全体 */}
        <div className="code-editor-fullscreen">
          <CodeEditor
            code={code}
            onChange={setCode}
            suggestion={pairProgrammingMode ? currentStep.pairProgramming?.codeToWrite : undefined}
          />
        </div>
      </div>

      {/* フローティングアクションボタン */}
      <div className="floating-actions">
        <button
          className="fab fab-instructions"
          onClick={() => setShowInstructionsModal(true)}
          title="問題文と説明"
        >
          📖
        </button>
        <button
          className="fab fab-preview"
          onClick={() => setShowPreviewModal(true)}
          title="プレビュー"
        >
          👁️
        </button>
      </div>

      {/* ボトムアクションバー */}
      <div className="bottom-action-bar">
        <button
          className="bottom-btn bottom-btn-secondary"
          onClick={handlePrevStep}
          disabled={currentStepIndex === 0}
        >
          ← 前へ
        </button>
        <button
          className="bottom-btn bottom-btn-warning"
          onClick={handleUseSolution}
        >
          💡 答え
        </button>
        <button
          className="bottom-btn bottom-btn-primary"
          onClick={handleNextStep}
        >
          {isLastStep ? '✓ 完成！' : '次へ →'}
        </button>
      </div>

      {/* 説明モーダル */}
      <Modal
        isOpen={showInstructionsModal}
        onClose={() => setShowInstructionsModal(false)}
        title={`ステップ ${currentStepIndex + 1}: ${currentStep.title}`}
        size="large"
      >
        <Instructions step={currentStep} level={level} />
      </Modal>

      {/* プレビューモーダル */}
      <Modal
        isOpen={showPreviewModal}
        onClose={() => setShowPreviewModal(false)}
        title="プレビュー"
        size="large"
      >
        <Preview code={code} />
      </Modal>
    </div>
  );
}

export default GameScreen;
