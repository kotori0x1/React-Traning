import { useState, useEffect } from 'react';
import type { Step, Level } from '../types';
import VisualExplanation from './VisualExplanation';

interface InstructionsProps {
  step: Step;
  level: Level;
}

function Instructions({ step, level }: InstructionsProps) {
  const [showHints, setShowHints] = useState(false);
  const [showSample, setShowSample] = useState(false);
  const [currentHintIndex, setCurrentHintIndex] = useState(0);

  // ステップが変わったら状態をリセット
  useEffect(() => {
    setShowHints(false);
    setShowSample(false);
    setCurrentHintIndex(0);
  }, [step.id]);

  const showNextHint = () => {
    if (currentHintIndex < step.hints.length - 1) {
      setCurrentHintIndex(currentHintIndex + 1);
    }
  };

  return (
    <div className="instructions">
      <div className="step-header">
        <h2>{step.title}</h2>
        <div className="step-badge">ステップ {step.id}</div>
      </div>

      <div className="instruction-section">
        <h3>📋 説明</h3>
        <p>{step.description}</p>
      </div>

      <div className="instruction-section">
        <h3>🎯 目標</h3>
        <p className="goal">{step.goal}</p>
      </div>

      {level === 'beginner' && step.explanation && (
        <div className="instruction-section explanation">
          <h3>💡 詳しい説明</h3>
          <div
            className="explanation-content"
            dangerouslySetInnerHTML={{ __html: step.explanation.replace(/\n/g, '<br>') }}
          />
        </div>
      )}

      {level === 'beginner' && (
        <VisualExplanation step={step} />
      )}

      <div className="instruction-section hints">
        <h3>💭 ヒント</h3>
        {!showHints ? (
          <button
            className="hint-btn"
            onClick={() => setShowHints(true)}
          >
            ヒントを見る
          </button>
        ) : (
          <div className="hints-content">
            {step.hints.slice(0, currentHintIndex + 1).map((hint, index) => (
              <div key={index} className="hint-item">
                <span className="hint-number">ヒント {index + 1}:</span>
                <span className="hint-text">{hint}</span>
              </div>
            ))}
            {currentHintIndex < step.hints.length - 1 && (
              <button
                className="next-hint-btn"
                onClick={showNextHint}
              >
                次のヒントを見る →
              </button>
            )}
          </div>
        )}
      </div>

      {level === 'beginner' && step.sampleCode && (
        <div className="instruction-section sample">
          <h3>📖 サンプルコード</h3>
          {!showSample ? (
            <button
              className="sample-btn"
              onClick={() => setShowSample(true)}
            >
              答えを見る（カンニング）
            </button>
          ) : (
            <pre className="sample-code">
              <code>{step.sampleCode}</code>
            </pre>
          )}
        </div>
      )}
    </div>
  );
}

export default Instructions;
