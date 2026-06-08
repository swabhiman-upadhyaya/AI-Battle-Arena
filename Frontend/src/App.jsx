import React from 'react';
import { useBattleArena } from './hooks/useBattleArena';
import ArenaLayout from './components/ArenaLayout';

const App = () => {
  const arenaState = useBattleArena();

  return <ArenaLayout {...arenaState} />;
};

export default App;