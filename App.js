import React from 'react';
import './App.css';
import './styles/wedding.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import WeddingHome from './pages/WeddingHome';
import { Toaster } from './components/ui/sonner';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<WeddingHome />} />
        </Routes>
      </BrowserRouter>
      <Toaster position="bottom-center" />
    </div>
  );
}

export default App;