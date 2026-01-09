import { useState } from 'react';
import type { Level } from './types';
import LevelSelector from './components/LevelSelector';
import GameScreen from './components/GameScreen';
import './App.css';

function App() {
  const [selectedLevel, setSelectedLevel] = useState<Level | null>(null);

  const handleSelectLevel = (level: Level) => {
    setSelectedLevel(level);
  };

  const handleBack = () => {
    setSelectedLevel(null);
  };

  return (
    <div className="app">
      {selectedLevel === null ? (
        <LevelSelector onSelectLevel={handleSelectLevel} />
      ) : (
        <GameScreen level={selectedLevel} onBack={handleBack} />
      )}
    </div>
  );
}

export default App;
