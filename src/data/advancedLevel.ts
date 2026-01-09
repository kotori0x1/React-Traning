import type { LevelData } from '../types';

export const advancedLevel: LevelData = {
  level: 'advanced',
  name: '上級コース',
  description: '自力でTodoアプリを完成させよう！最小限のヒントで挑戦。',
  steps: [
    {
      id: 1,
      title: 'ステップ1: セットアップ',
      description: 'コンポーネントの基本構造を作成する',
      goal: 'useStateのimportとコンポーネントの骨組み',
      hints: ['必要なものをreactからimportする'],
      startCode: `// コードを書いてください

export default TodoApp;`,
      solution: `import { useState } from 'react';

function TodoApp() {
  return (
    <div>
      <h1>Todoアプリ</h1>
    </div>
  );
}

export default TodoApp;`,
    },
    {
      id: 2,
      title: 'ステップ2: 状態管理',
      description: 'アプリケーションの状態を定義する',
      goal: 'useStateで必要な状態を全て作成',
      hints: ['Todoリストと入力値の2つの状態が必要'],
      startCode: `import { useState } from 'react';

function TodoApp() {
  // 状態を定義

  return (
    <div>
      <h1>Todoアプリ</h1>
    </div>
  );
}

export default TodoApp;`,
      solution: `import { useState } from 'react';

function TodoApp() {
  const [todos, setTodos] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');

  return (
    <div>
      <h1>Todoアプリ</h1>
    </div>
  );
}

export default TodoApp;`,
    },
    {
      id: 3,
      title: 'ステップ3: UI実装',
      description: '入力フォームとボタンを実装する',
      goal: '制御されたコンポーネントとして実装',
      hints: ['input要素とbutton要素'],
      startCode: `import { useState } from 'react';

function TodoApp() {
  const [todos, setTodos] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');

  return (
    <div>
      <h1>Todoアプリ</h1>
      {/* UIを実装 */}
    </div>
  );
}

export default TodoApp;`,
      solution: `import { useState } from 'react';

function TodoApp() {
  const [todos, setTodos] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');

  return (
    <div>
      <h1>Todoアプリ</h1>
      <input
        type="text"
        placeholder="新しいTodoを入力"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button>追加</button>
    </div>
  );
}

export default TodoApp;`,
    },
    {
      id: 4,
      title: 'ステップ4: 機能実装',
      description: 'Todo追加・削除機能を実装する',
      goal: 'addTodoとdeleteTodo関数の実装',
      hints: ['空文字チェックを忘れずに'],
      startCode: `import { useState } from 'react';

function TodoApp() {
  const [todos, setTodos] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');

  // 関数を実装

  return (
    <div>
      <h1>Todoアプリ</h1>
      <input
        type="text"
        placeholder="新しいTodoを入力"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button>追加</button>
    </div>
  );
}

export default TodoApp;`,
      solution: `import { useState } from 'react';

function TodoApp() {
  const [todos, setTodos] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');

  const addTodo = () => {
    if (inputValue.trim() === '') return;
    setTodos([...todos, inputValue]);
    setInputValue('');
  };

  const deleteTodo = (index: number) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <div>
      <h1>Todoアプリ</h1>
      <input
        type="text"
        placeholder="新しいTodoを入力"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button onClick={addTodo}>追加</button>
    </div>
  );
}

export default TodoApp;`,
    },
    {
      id: 5,
      title: 'ステップ5: リスト表示',
      description: 'Todoリストを表示し、削除ボタンを追加する',
      goal: 'map関数でリストをレンダリング',
      hints: ['key属性を忘れずに'],
      startCode: `import { useState } from 'react';

function TodoApp() {
  const [todos, setTodos] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');

  const addTodo = () => {
    if (inputValue.trim() === '') return;
    setTodos([...todos, inputValue]);
    setInputValue('');
  };

  const deleteTodo = (index: number) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <div>
      <h1>Todoアプリ</h1>
      <input
        type="text"
        placeholder="新しいTodoを入力"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button onClick={addTodo}>追加</button>
      {/* リストを表示 */}
    </div>
  );
}

export default TodoApp;`,
      solution: `import { useState } from 'react';

function TodoApp() {
  const [todos, setTodos] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');

  const addTodo = () => {
    if (inputValue.trim() === '') return;
    setTodos([...todos, inputValue]);
    setInputValue('');
  };

  const deleteTodo = (index: number) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <div>
      <h1>Todoアプリ</h1>
      <input
        type="text"
        placeholder="新しいTodoを入力"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button onClick={addTodo}>追加</button>
      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            {todo}
            <button onClick={() => deleteTodo(index)}>削除</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;`,
    },
  ],
};
