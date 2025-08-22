import { Routes, Route, Navigate } from 'react-router-dom';
import { AppInitializer } from './components/AppInitializer';
import { Home } from './pages/Home';
import { Join } from './pages/Join';
import { Lobby } from './pages/Lobby';
import { Game } from './pages/Game';

function App() {
  return (
    <>
      <AppInitializer />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/join/:roomCode" element={<Join />} />
        <Route path="/lobby/:roomCode" element={<Lobby />} />
        <Route path="/game" element={<Game />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
