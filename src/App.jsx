// App.jsx

import React from 'react';
import Sidebar from './components/Sidebar';
import MenuManager from './components/MenuManager';
import './App.css'; // Estilos globais para o dark mode e layout

const App = () => {
  return (
    <div className="app-container">
      <Sidebar />
      <main className="content">
        <div className="top-bar">
            {/* Aqui poderiamos colocar o ícone de notificação e o avatar do admin */}
            <span role="img" aria-label="sino de notificação">🔔</span>
        </div>
        <MenuManager />
      </main>
    </div>
  );
};

export default App;