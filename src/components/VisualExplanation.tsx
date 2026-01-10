import type { Step } from '../types';

interface VisualExplanationProps {
  step: Step;
}

// React概念の図解データ
const conceptDiagrams: { [key: number]: string } = {
  1: `
  ┌─────────────────────────┐
  │   React Component       │
  │  (関数コンポーネント)      │
  │                         │
  │  function TodoApp() {   │
  │    return (             │
  │      <div>              │
  │        ここに表示したい   │
  │        内容を書くよ！     │
  │      </div>             │
  │    );                   │
  │  }                      │
  └─────────────────────────┘
           ↓
  ┌─────────────────────────┐
  │   ブラウザに表示される    │
  │      HTML要素            │
  └─────────────────────────┘
  `,
  4: `
  useState の仕組み

  ┌──────────────────────────────┐
  │  const [todos, setTodos] =   │
  │    useState([]);             │
  └──────────────────────────────┘
       ↓      ↓         ↓
       │      │         └─ 最初の値（空の配列）
       │      └─ 値を変える関数
       └─ 今の値を入れる変数

  使い方：
  1. todos を読む → 今の値がわかる
  2. setTodos(新しい値) → 値が変わる
  3. 値が変わると → 画面が自動で更新される！
  `,
  8: `
  map() の仕組み

  配列：['りんご', 'バナナ', 'みかん']
           ↓ map() で変換
  JSX：
    <li>りんご</li>
    <li>バナナ</li>
    <li>みかん</li>

  コード：
  {todos.map((todo, index) => (
    <li key={index}>{todo}</li>
  ))}

  1つずつ取り出して ──→ liタグに変換
  `,
};

function VisualExplanation({ step }: VisualExplanationProps) {
  const diagram = conceptDiagrams[step.id];

  if (!diagram) {
    return null;
  }

  return (
    <div className="visual-explanation">
      <div className="visual-header">
        <span className="visual-icon">🎨</span>
        <h3>図で理解しよう</h3>
      </div>
      <div className="diagram-container">
        <pre className="diagram-content">{diagram}</pre>
      </div>
      <div className="visual-tips">
        <div className="tip-item">
          <span className="tip-icon">💡</span>
          <p>図を見ながらコードを書くと、理解しやすいよ！</p>
        </div>
      </div>
    </div>
  );
}

export default VisualExplanation;
