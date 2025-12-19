import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FormattedTextEditor from '../components/FormattedTextEditor';
import { callGPT } from '../services/api';
import './InputPage.css';

const InputPage = ({ setResponse, setAction }) => {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleValidate = async () => {
    if (!content.trim()) {
      setError('Please enter some content before validating.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await callGPT('validate', content);
      setResponse(response);
      setAction('validate');
      navigate('/results');
    } catch (err) {
      setError(err.message || 'Failed to validate. Please check your API key and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleEvaluate = async () => {
    if (!content.trim()) {
      setError('Please enter some content before evaluating.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await callGPT('evaluate', content);
      setResponse(response);
      setAction('evaluate');
      navigate('/results');
    } catch (err) {
      setError(err.message || 'Failed to evaluate. Please check your API key and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="input-page">
      <div className="page-container">
        <div className="page-header">
          <h1>Business Rules Engine</h1>
          <p className="subtitle">Define business rules in plain English using markdown format</p>
        </div>

        <div className="content-card">
          <div className="card-header">
            <h2>Business Rules (Markdown)</h2>
            <p className="card-subtitle">Write your rules in plain English using markdown lists</p>
          </div>

          <FormattedTextEditor
            value={content}
            onChange={setContent}
            placeholder="Write your rules here..."
          />

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <div className="action-buttons">
            <button
              className="btn btn-validate"
              onClick={handleValidate}
              disabled={loading}
            >
              <span className="btn-icon">✓</span>
              Validate
            </button>
            <button
              className="btn btn-evaluate"
              onClick={handleEvaluate}
              disabled={loading}
            >
              <span className="btn-icon">▶</span>
              Evaluate
            </button>
          </div>

          {loading && (
            <div className="loading-indicator">
              Processing...
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InputPage;

