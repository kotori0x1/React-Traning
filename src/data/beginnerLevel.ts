import type { LevelData } from '../types';

export const beginnerLevel: LevelData = {
  level: 'beginner',
  name: '初級コース',
  description: '小学生でもわかる！一緒にTodoアプリを作ろう！',
  steps: [
    {
      id: 1,
      title: 'ステップ1: Todoを表示しよう！',
      description: '画面に「こんにちは！」と表示してみよう',
      goal: 'h1タグで「Todoアプリ」と表示する',
      explanation: `
        <h1>タグは、大きな見出しを表示するためのものだよ！

        HTMLタグの書き方：
        <タグ名>表示したい文字</タグ名>

        例：<h1>こんにちは</h1>

        ReactではJSXという書き方をするよ。
        returnの中に書くと、画面に表示されるんだ！
      `,
      hints: [
        'h1タグを使ってタイトルを表示しよう',
        '答え：<h1>Todoアプリ</h1>',
      ],
      sampleCode: `function TodoApp() {
  return (
    <div>
      <h1>Todoアプリ</h1>
    </div>
  );
}`,
      startCode: `function TodoApp() {
  return (
    <div>
      {/* ここにh1タグで「Todoアプリ」と書こう！ */}
    </div>
  );
}`,
      solution: `function TodoApp() {
  return (
    <div>
      <h1>Todoアプリ</h1>
    </div>
  );
}`,
      pairProgramming: {
        currentTask: '画面に大きなタイトルを表示しよう！',
        nextSteps: [
          'コメント {/* ... */} を削除する',
          '<h1> タグを書く（開始タグ）',
          '「Todoアプリ」という文字を書く',
          '</h1> タグで閉じる（終了タグ）',
        ],
        codeToWrite: '<h1>Todoアプリ</h1>',
        visualAid: {
          type: 'diagram',
          content: `
  書くコード：
  <h1>Todoアプリ</h1>
   ↑     ↑      ↑
   |     |      終了タグ
   |     表示する文字
   開始タグ
          `,
        },
      },
    },
    {
      id: 2,
      title: 'ステップ2: 入力欄を作ろう！',
      description: '文字を入力できる箱を作るよ',
      goal: 'inputタグで入力欄を追加する',
      explanation: `
        <input>タグは、文字を入力できる箱を作るよ！

        typeは「どんな種類の入力欄か」を決めるよ。
        type="text"は、普通の文字を入力できるよ。

        placeholderは、入力欄に薄く表示されるヒントの文字だよ！

        例：<input type="text" placeholder="ここに書いてね" />
      `,
      hints: [
        'inputタグのtype属性を"text"にしよう',
        'placeholderで「新しいTodoを入力」と表示しよう',
        '答え：<input type="text" placeholder="新しいTodoを入力" />',
      ],
      sampleCode: `function TodoApp() {
  return (
    <div>
      <h1>Todoアプリ</h1>
      <input type="text" placeholder="新しいTodoを入力" />
    </div>
  );
}`,
      startCode: `function TodoApp() {
  return (
    <div>
      <h1>Todoアプリ</h1>
      {/* ここにinputタグを書こう！ */}
    </div>
  );
}`,
      solution: `function TodoApp() {
  return (
    <div>
      <h1>Todoアプリ</h1>
      <input type="text" placeholder="新しいTodoを入力" />
    </div>
  );
}`,
      pairProgramming: {
        currentTask: '文字を入力できる欄を作ろう！',
        nextSteps: [
          'コメントを削除する',
          '<input と書く',
          'type="text" を追加（文字入力用）',
          'placeholder="新しいTodoを入力" を追加',
          '/> で閉じる（inputタグは自己終了タグ）',
        ],
        codeToWrite: '<input type="text" placeholder="新しいTodoを入力" />',
        visualAid: {
          type: 'diagram',
          content: `
  inputタグの構造：
  <input type="text" placeholder="..." />
         ↑            ↑              ↑
         |            |              自己終了
         |            ヒント文字
         入力の種類
          `,
        },
      },
    },
    {
      id: 3,
      title: 'ステップ3: ボタンを作ろう！',
      description: '押せるボタンを作るよ',
      goal: '「追加」ボタンを作る',
      explanation: `
        <button>タグは、押せるボタンを作るよ！

        <button>と</button>の間に書いた文字が、
        ボタンに表示されるよ。

        例：<button>クリックしてね</button>
      `,
      hints: [
        'buttonタグを使おう',
        'ボタンの文字は「追加」にしよう',
        '答え：<button>追加</button>',
      ],
      sampleCode: `function TodoApp() {
  return (
    <div>
      <h1>Todoアプリ</h1>
      <input type="text" placeholder="新しいTodoを入力" />
      <button>追加</button>
    </div>
  );
}`,
      startCode: `function TodoApp() {
  return (
    <div>
      <h1>Todoアプリ</h1>
      <input type="text" placeholder="新しいTodoを入力" />
      {/* ここにbuttonタグを書こう！ */}
    </div>
  );
}`,
      solution: `function TodoApp() {
  return (
    <div>
      <h1>Todoアプリ</h1>
      <input type="text" placeholder="新しいTodoを入力" />
      <button>追加</button>
    </div>
  );
}`,
    },
    {
      id: 4,
      title: 'ステップ4: Todoのリストを作ろう！',
      description: '箱にデータを入れて管理するよ',
      goal: 'useStateを使って、Todoリストを管理する',
      explanation: `
        useState（ユーズステート）は、データを覚えておく魔法の箱だよ！

        const [名前, 変える関数] = useState(最初の値);

        例：const [count, setCount] = useState(0);
        - count: 今の値
        - setCount: 値を変える関数
        - 0: 最初の値

        配列[]は、複数のものを入れられる箱だよ！
        例：['りんご', 'バナナ', 'みかん']

        今回は、Todoを入れる配列を作るよ。
        最初は空っぽだから []（空の配列）にするよ。
      `,
      hints: [
        'useStateを使って、todosという名前の配列を作ろう',
        '最初は空の配列 [] にしよう',
        '答え：const [todos, setTodos] = useState<string[]>([]);',
      ],
      sampleCode: `import { useState } from 'react';

function TodoApp() {
  const [todos, setTodos] = useState<string[]>([]);

  return (
    <div>
      <h1>Todoアプリ</h1>
      <input type="text" placeholder="新しいTodoを入力" />
      <button>追加</button>
    </div>
  );
}`,
      startCode: `import { useState } from 'react';

function TodoApp() {
  {/* ここにuseStateを使って、todosを作ろう！ */}

  return (
    <div>
      <h1>Todoアプリ</h1>
      <input type="text" placeholder="新しいTodoを入力" />
      <button>追加</button>
    </div>
  );
}`,
      solution: `import { useState } from 'react';

function TodoApp() {
  const [todos, setTodos] = useState<string[]>([]);

  return (
    <div>
      <h1>Todoアプリ</h1>
      <input type="text" placeholder="新しいTodoを入力" />
      <button>追加</button>
    </div>
  );
}`,
      pairProgramming: {
        currentTask: 'Todoを保存する箱（State）を作ろう！',
        nextSteps: [
          'コメントを削除する',
          'const [ と書く',
          'todos, setTodos と書く（変数名と更新関数）',
          '] = useState と書く',
          '<string[]>([]) と書く（文字列配列で初期値は空）',
          '; で終わる',
        ],
        codeToWrite: 'const [todos, setTodos] = useState<string[]>([]);',
        visualAid: {
          type: 'concept',
          content: `
  useStateの仕組み：
  ┌──────────────────────────┐
  │ const [todos, setTodos]  │
  │     = useState([]);      │
  └──────────────────────────┘
         ↓        ↓
     現在の値  更新関数

  todos → 今のTodoリスト
  setTodos → リストを変える関数
  [] → 最初は空っぽ
          `,
        },
      },
    },
    {
      id: 5,
      title: 'ステップ5: 入力した文字を覚えよう！',
      description: '入力欄に書いた文字を覚える箱を作るよ',
      goal: 'inputの値を管理する',
      explanation: `
        入力欄に書いた文字も、useStateで覚えておくよ！

        const [inputValue, setInputValue] = useState('');
        - inputValue: 今、入力欄に書いてある文字
        - setInputValue: 文字を変える関数
        - '': 最初は空っぽ（何も書いてない）

        inputタグにvalue属性をつけると、
        「この値を表示してね」という意味になるよ。

        onChange属性は、「文字が変わったときに何をするか」を決めるよ。

        e.target.valueは、「今、入力欄に書いてある文字」だよ！
      `,
      hints: [
        'inputValueという名前でuseStateを作ろう',
        'inputタグにvalue={inputValue}を追加しよう',
        'inputタグにonChange={(e) => setInputValue(e.target.value)}を追加しよう',
      ],
      sampleCode: `import { useState } from 'react';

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
}`,
      startCode: `import { useState } from 'react';

function TodoApp() {
  const [todos, setTodos] = useState<string[]>([]);
  {/* ここにinputValueのuseStateを作ろう！ */}

  return (
    <div>
      <h1>Todoアプリ</h1>
      <input
        type="text"
        placeholder="新しいTodoを入力"
        {/* ここにvalueとonChangeを追加しよう！ */}
      />
      <button>追加</button>
    </div>
  );
}`,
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
}`,
    },
    {
      id: 6,
      title: 'ステップ6: ボタンを押したときの動作を作ろう！',
      description: 'ボタンを押したらTodoを追加する機能を作るよ',
      goal: 'addTodo関数を作って、ボタンに繋げる',
      explanation: `
        関数（かんすう）は、「やることをまとめたもの」だよ！

        const 関数名 = () => {
          やりたいこと
        };

        ボタンのonClick属性は、
        「クリックされたときに何をするか」を決めるよ。

        今回は、addTodoという関数を作って、
        ボタンがクリックされたときに実行するよ！

        まだ中身は空っぽだけど、次のステップで作るよ。
      `,
      hints: [
        'addTodoという名前の関数を作ろう',
        'ボタンにonClick={addTodo}を追加しよう',
      ],
      sampleCode: `import { useState } from 'react';

function TodoApp() {
  const [todos, setTodos] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');

  const addTodo = () => {
    // 次のステップで中身を作るよ！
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
}`,
      startCode: `import { useState } from 'react';

function TodoApp() {
  const [todos, setTodos] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');

  {/* ここにaddTodo関数を作ろう！ */}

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
}`,
      solution: `import { useState } from 'react';

function TodoApp() {
  const [todos, setTodos] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');

  const addTodo = () => {
    // 次のステップで中身を作るよ！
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
}`,
    },
    {
      id: 7,
      title: 'ステップ7: Todoを追加する機能を完成させよう！',
      description: 'addTodo関数の中身を作るよ',
      goal: '入力した文字をTodoリストに追加する',
      explanation: `
        いよいよTodoを追加する機能を作るよ！

        if (条件) { }は、「もし〜なら」という意味だよ。
        inputValue.trim() === '' は、
        「入力欄が空っぽかどうか」をチェックしているよ。
        trim()は、前後の空白を取り除くよ。

        return; は、「ここで終わり！」という意味だよ。

        ...todosは、「今あるTodoを全部コピー」という意味だよ。
        スプレッド構文というよ。

        [...todos, inputValue]は、
        「今あるTodoに、新しいTodoを追加」という意味だよ。

        setInputValue('')は、入力欄を空っぽにするよ。
      `,
      hints: [
        '空っぽチェック：if (inputValue.trim() === \'\') return;',
        'Todo追加：setTodos([...todos, inputValue]);',
        '入力欄クリア：setInputValue(\'\');',
      ],
      sampleCode: `import { useState } from 'react';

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
}`,
      startCode: `import { useState } from 'react';

function TodoApp() {
  const [todos, setTodos] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');

  const addTodo = () => {
    {/* ここにaddTodoの中身を書こう！ */}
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
}`,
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
}`,
    },
    {
      id: 8,
      title: 'ステップ8: Todoを表示しよう！',
      description: 'リストに追加したTodoを画面に表示するよ',
      goal: 'ulとliタグを使ってTodoリストを表示する',
      explanation: `
        <ul>タグは、箇条書きリスト（●が付くリスト）を作るよ！
        <li>タグは、リストの1つ1つの項目だよ。

        map()は、配列の中身を1つずつ取り出して、
        何かに変換する魔法だよ！

        todos.map((todo, index) => ...)は、
        「todosの中身を1つずつ取り出して、liタグに変える」
        という意味だよ。

        key属性は、Reactが「どれがどれか」を見分けるための
        目印だよ！index（何番目か）を使うよ。
      `,
      hints: [
        'ulタグでリストを作ろう',
        'todos.map()を使って、todoを1つずつliタグにしよう',
        'keyにindexを設定しよう',
      ],
      sampleCode: `import { useState } from 'react';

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
}`,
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
      {/* ここにulタグとmapを使ってTodoリストを表示しよう！ */}
    </div>
  );
}`,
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
}`,
    },
    {
      id: 9,
      title: 'ステップ9: Todoを削除できるようにしよう！',
      description: '削除ボタンを追加して、Todoを消せるようにするよ',
      goal: '各Todoに削除ボタンを追加する',
      explanation: `
        filter()は、配列から特定のものを取り除く魔法だよ！

        todos.filter((_, i) => i !== index)は、
        「クリックされたindex以外のTodoを全部残す」
        という意味だよ。

        _（アンダースコア）は、「使わない値」という意味だよ。
        今回はtodoの中身は使わないから、_にしているよ。

        !==は、「同じじゃない」という意味だよ。
        i !== indexは、「今見てる番号が、削除したい番号じゃない」
        という意味だよ。
      `,
      hints: [
        'deleteTodo関数を作ろう',
        'filter()を使って、指定したindex以外を残そう',
        '各liタグに削除ボタンを追加しよう',
      ],
      sampleCode: `import { useState } from 'react';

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
}`,
      startCode: `import { useState } from 'react';

function TodoApp() {
  const [todos, setTodos] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');

  const addTodo = () => {
    if (inputValue.trim() === '') return;
    setTodos([...todos, inputValue]);
    setInputValue('');
  };

  {/* ここにdeleteTodo関数を作ろう！ */}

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
            {/* ここに削除ボタンを追加しよう！ */}
          </li>
        ))}
      </ul>
    </div>
  );
}`,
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
}`,
    },
    {
      id: 10,
      title: 'ステップ10: 完成！exportしよう！',
      description: '最後に、作ったコンポーネントをexportするよ',
      goal: 'export defaultを追加して完成',
      explanation: `
        export defaultは、「このファイルの外でも使えるようにする」
        という意味だよ！

        他のファイルから、
        import TodoApp from './TodoApp'
        のように使えるようになるよ。

        これで、Todoアプリの完成だよ！
        おめでとう！！
      `,
      hints: [
        '最後にexport default TodoApp;を追加しよう',
      ],
      sampleCode: `import { useState } from 'react';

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

{/* ここにexport defaultを追加しよう！ */}`,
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
