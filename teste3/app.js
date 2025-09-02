import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from './components/ui/toaster';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import RecipeDetailPage from './pages/RecipeDetailPage';
import HelpPage from './pages/HelpPage';
import { SafetyProvider } from './contexts/SafetyContext';
import './App.css';

function App() {
  return (
    <SafetyProvider>
      <Router>
        <div className="App min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/recipe/:id" element={<RecipeDetailPage />} />
              <Route path="/cooking-tips" element={<HelpPage />} />
            </Routes>
          </main>
          <Toaster />
        </div>
      </Router>
    </SafetyProvider>
  );
}

export default App;