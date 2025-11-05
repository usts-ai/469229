import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Dashboard />
      <Footer />
    </div>
  );
}

export default App;
