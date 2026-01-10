import type { LevelData } from '../types';

export const intermediateLevel: LevelData = {
  level: 'intermediate',
  name: '中級コース',
  description: 'Reactの基礎を理解している人向け。自分で考えながら進めよう！',
  steps: [
    {
      id: 1,
      title: 'ステップ1: プロジェクトのセットアップ',
      description: 'Todoアプリの基本構造を作ります',
      goal: 'コンポーネントの骨組みとimportを追加',
      hints: [
        'useStateをインポートする',
        'TodoApp関数コンポーネントを作成する',
        'h1タグでタイトルを表示する',
      ],
      startCode: `// ここにimport文を書こう

function TodoApp() {
  return (
    <div>
      {/* タイトルを追加 */}
    </div>
  );
}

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
      description: 'useStateを使って状態を管理します',
      goal: 'todosとinputValueの状態を作成',
      hints: [
        'todosは文字列の配列（string[]）で初期値は空配列',
        'inputValueは文字列で初期値は空文字',
      ],
      startCode: `import { useState } from 'react';

function TodoApp() {
  // ここに状態を追加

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
      title: 'ステップ3: 入力フォーム',
      description: '入力欄とボタンを追加します',
      goal: 'inputタグとbuttonタグを実装',
      hints: [
        'inputのtype属性は"text"',
        'placeholderで入力のヒントを表示',
        'valueとonChangeで双方向バインディング',
        'ボタンのテキストは"追加"',
      ],
      startCode: `import { useState } from 'react';

function TodoApp() {
  const [todos, setTodos] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');

  return (
    <div>
      <h1>Todoアプリ</h1>
      {/* ここに入力欄とボタンを追加 */}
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
      title: 'ステップ4: Todo追加機能',
      description: 'Todoを追加する関数を実装します',
      goal: 'addTodo関数を作成してボタンに接続',
      hints: [
        '空文字チェックを忘れずに（trim使用）',
        'スプレッド演算子で既存のtodosをコピー',
        '追加後は入力欄をクリア',
        'ボタンのonClickイベントに関数を設定',
      ],
      startCode: `import { useState } from 'react';

function TodoApp() {
  const [todos, setTodos] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');

  // ここにaddTodo関数を追加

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
      title: 'ステップ5: Todoリストの表示',
      description: '追加したTodoを一覧表示します',
      goal: 'ulとliでリストをレンダリング',
      hints: [
        'ulタグで囲む',
        'map関数でtodosを展開',
        'key属性にindexを設定',
        'liタグの中にtodoのテキストを表示',
      ],
      startCode: `import { useState } from 'react';

function TodoApp() {
  const [todos, setTodos] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');

  const addTodo = () => {
    if (inputValue.trim() === '') return;
    setTodos([...todos, inputValue]);
    setInputValue('');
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
      {/* ここにTodoリストを表示 */}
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
          <li key={index}>{todo}</li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;`,
    },
    {
      id: 6,
      title: 'ステップ6: Todo削除機能',
      description: 'Todoを削除する機能を追加します',
      goal: 'deleteTodo関数を実装',
      hints: [
        'filter関数を使って指定のindexを除外',
        '削除するindexを引数で受け取る',
      ],
      startCode: `import { useState } from 'react';

function TodoApp() {
  const [todos, setTodos] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');

  const addTodo = () => {
    if (inputValue.trim() === '') return;
    setTodos([...todos, inputValue]);
    setInputValue('');
  };

  // ここにdeleteTodo関数を追加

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
          <li key={index}>{todo}</li>
        ))}
      </ul>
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
          <li key={index}>{todo}</li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;`,
    },
    {
      id: 7,
      title: 'ステップ7: 削除ボタンの追加',
      description: '各Todoに削除ボタンを追加します',
      goal: '削除ボタンを実装してクリック時の処理を設定',
      hints: [
        '各liタグの中にbuttonを追加',
        'onClickでdeleteTodo関数を呼ぶ',
        'アロー関数を使ってindexを渡す',
        'ボタンのテキストは"削除"',
      ],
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
      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            {todo}
            {/* ここに削除ボタンを追加 */}
          </li>
        ))}
      </ul>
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
    {
      id: 8,
      title: 'ステップ8: 完成！',
      description: 'Todoアプリが完成しました！',
      goal: 'コードの最終確認',
      hints: [
        'すべての機能が正しく動作するか確認しよう',
      ],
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
    {
      id: 8,
      title: 'ステップ8: useEffectでローカルストレージに保存',
      description: 'Todoを自動保存して、ページを更新しても消えないようにしよう',
      goal: 'useEffectを使ってローカルストレージに保存・復元する',
      hints: [
        'useEffectをimportする',
        'useEffect(() => { ... }, [todos])でtodosが変わるたびに実行',
        'localStorage.setItem()で保存',
        'localStorage.getItem()で復元',
        '初期値の設定に注意（空配列ではなく、ローカルストレージから取得）',
      ],
      startCode: `import { useState } from 'react';
// ここにuseEffectをimportしよう

function TodoApp() {
  // ローカルストレージから初期値を取得するように変更しよう
  const [todos, setTodos] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');

  // ここにuseEffectを追加してtodosが変わったら保存しよう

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
      <h1>Todoアプリ（自動保存付き）</h1>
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
      solution: `import { useState, useEffect } from 'react';

function TodoApp() {
  // ローカルストレージから初期値を取得
  const [todos, setTodos] = useState<string[]>(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });
  const [inputValue, setInputValue] = useState('');

  // todosが変わったらローカルストレージに保存
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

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
      <h1>Todoアプリ（自動保存付き）</h1>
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
    {
      id: 9,
      title: 'ステップ9: カスタムフックを作ろう',
      description: 'ローカルストレージの処理をカスタムフックにまとめて再利用しやすくしよう',
      goal: 'useLocalStorageカスタムフックを作成する',
      hints: [
        'useLocalStorageという関数を作る',
        'keyとinitialValueを引数に取る',
        '中でuseStateとuseEffectを使う',
        '戻り値は[value, setValue]',
      ],
      startCode: `import { useState, useEffect } from 'react';

// ここにカスタムフックuseLocalStorageを作ろう
// function useLocalStorage<T>(key: string, initialValue: T) { ... }

function TodoApp() {
  // useLocalStorageを使うように変更しよう
  const [todos, setTodos] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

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
      <h1>Todoアプリ（カスタムフック版）</h1>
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
      solution: `import { useState, useEffect } from 'react';

// カスタムフック：ローカルストレージと連動するstate
function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue] as const;
}

function TodoApp() {
  const [todos, setTodos] = useLocalStorage<string[]>('todos', []);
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
      <h1>Todoアプリ（カスタムフック版）</h1>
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
