import { useEffect, useState } from 'react';

interface PreviewProps {
  code: string;
}

function Preview({ code }: PreviewProps) {
  const [PreviewComponent, setPreviewComponent] = useState<React.ComponentType | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      // Reactコードを評価するための実装
      // import文を削除
      let processedCode = code.replace(/import\s+.*?from\s+['"].*?['"];?\n?/g, '');

      // export default を return に置き換え
      processedCode = processedCode.replace(/export\s+default\s+/g, 'return ');

      // JSXをReact.createElementに変換するための簡易処理
      // <tag>を React.createElement('tag', null, に変換
      processedCode = processedCode.replace(/<(\w+)([^>]*)>/g, (_match, tagName, attrs) => {
        // 自己閉じタグの処理
        if (attrs.includes('/')) {
          return `React.createElement('${tagName}', ${attrs.replace(/\s*\/\s*$/, '') || 'null'})`;
        }
        return `React.createElement('${tagName}', ${attrs || 'null'},`;
      });

      // 閉じタグを括弧で閉じる
      processedCode = processedCode.replace(/<\/\w+>/g, ')');

      // useStateを利用可能にする
      const evalCode = `
        const { useState } = React;
        ${processedCode}
      `;

      // eslint-disable-next-line no-new-func
      const component = new Function('React', evalCode)(
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (window as any).React || { useState }
      );

      if (typeof component === 'function') {
        setPreviewComponent(() => component);
        setError(null);
      } else {
        throw new Error('コンポーネント関数が見つかりません');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '不明なエラー';
      // より分かりやすいエラーメッセージに変換
      if (errorMessage.includes('Unexpected token')) {
        setError('JSXの構文エラーがあります。タグの開閉を確認してください。');
      } else {
        setError(errorMessage);
      }
      setPreviewComponent(null);
    }
  }, [code]);

  return (
    <div className="preview">
      <div className="preview-header">
        <span className="preview-title">👀 プレビュー</span>
      </div>
      <div className="preview-content">
        {error ? (
          <div className="preview-error">
            <h3>⚠️ エラー</h3>
            <p>{error}</p>
            <div className="error-hint">
              💡 ヒント: コードにJSXが含まれている場合は、タグが正しく閉じられているか確認してください。
            </div>
          </div>
        ) : PreviewComponent ? (
          <div className="preview-app">
            <PreviewComponent />
          </div>
        ) : (
          <div className="preview-empty">
            <p>コードを書くと、ここにプレビューが表示されます</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Preview;
