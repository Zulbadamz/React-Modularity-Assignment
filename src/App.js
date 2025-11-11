import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import { ContentA } from './components/ContentA';
import { ContentB } from './components/ContentB';
import './App.css'; // ✅ This is perfect

function App() {
  return (
    <div className="App"> {/* 👈 Apply the .App class */}
      <header className="App-header"> {/* 👈 Apply the .App-header class */}
        <Header />
      </header>

      <main>
        <ContentA />
        <ContentB />
      </main>

      <Footer />
    </div>
  );
}

export default App;

