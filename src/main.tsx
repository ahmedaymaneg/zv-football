import React from 'react';
import { createRoot } from 'react-dom/client';
import Game from './ui/Game';
import './style.css';

function Shell() {
  return (
    <div className="zv-page">
      <Game />
    </div>
  );
}
createRoot(document.getElementById('root')!).render(<Shell />);
