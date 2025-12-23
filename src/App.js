import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import InputPage from './pages/InputPage';
import ResultsPage from './pages/ResultsPage';
import './App.css';

function App() {
  const [response, setResponse] = useState(null);
  const [action, setAction] = useState(null);

  return (
    <Router>
      <div className="App">
        <Navigation />
        <Routes>
          <Route
            path="/"
            element={
              <InputPage
                setResponse={setResponse}
                setAction={setAction}
              />
            }
          />
          <Route
            path="/results"
            element={
              <ResultsPage
                response={response}
                action={action}
              />
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

