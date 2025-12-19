import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ResultsPage.css';

const ResultsPage = ({ response, action }) => {
  const navigate = useNavigate();

  if (!response) {
    return (
      <div className="results-page">
        <div className="page-container">
          <div className="no-results">
            <p>No results available. Please make a request first.</p>
            <button className="btn btn-primary" onClick={() => navigate('/')}>
              Go to Input Page
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="results-page">
      <div className="page-container">
        <div className="page-header">
          <h1>Results</h1>
          <p className="subtitle">
            {action === 'validate' ? 'Validation Results' : 'Evaluation Results'}
          </p>
        </div>

        <div className="content-card">
          <div className="card-header">
            <h2>GPT Response</h2>
          </div>

          <div className="response-content">
            <pre>{response}</pre>
          </div>

          <div className="action-buttons">
            <button className="btn btn-primary" onClick={() => navigate('/')}>
              Back to Input
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;

