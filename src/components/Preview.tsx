import { useEffect, useState } from 'react';

interface PreviewProps {
  code: string;
}

function Preview({ code }: PreviewProps) {
  const [PreviewComponent, setPreviewComponent] = useState<React.ComponentType | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      // Reactコードを評価するための簡易実装
      // import文を削除
      let processedCode = code.replace(/import\s+.*?from\s+['"].*?['"];?\n?/g, '');
      processedCode = processedCode.replace(/export\s+default\s+/g, 'return ');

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

      setPreviewComponent(() => component);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : '不明なエラー');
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
