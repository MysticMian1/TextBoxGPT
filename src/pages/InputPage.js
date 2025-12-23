import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FormattedTextEditor from '../components/FormattedTextEditor';
import { callGPT } from '../services/api';
import './InputPage.css';

const C_SHARP_CODE = `using System.Collections.Generic;
using System.Linq;

public class EmailRuleEvaluator
{
    public string Evaluate(
        string subject,
        string body,
        IEnumerable<string> attachments,
        string senderEmail
    )
    {
        var binderKeywords = new List<string> { "bind", "binding", "binder" };
        var negatedBinderPhrases = new List<string>
        {
            "within 10 days of binding", "Binder, Endorsement or Reinstatement", "BINDING NOTICE",
            "You cannot bind,", "IF BINDING BY EMAIL", "CONFIRMATION THAT YOUR BIND REQUEST WAS", 
            "RT Binding Authority"
        };
        var submissionKeywords = new List<string>
        {
            "acord", "acord_", "accord", "clearance", "please clear", "please quote", "application",
            "quote needed", "need quote", "submission", "submitting", "renewal", "renewal quote",
            "renewals", "need a quote", "quotation", "provide a quote", "please offer terms",
            "please provide", "need an excess quote", "rush", "submit", "new business"
        };
        var negatedSubmissionPhrases = new List<string>
        {
            "thanks for the submission", "thanks for the renewal submission",
            "we have received a submission for this risk from another source",
            "thank you for the submission", "renewal policy number", "previous submission",
            "appreciate the submission"
        };
        var medicalKeywords = new List<string> { "DDS", "BDS", "MBBS", "MD", "healthcare", "patient", "medical" };
        var propertyKeywords = new List<string> { "TIV", "SOV", "property", "statement of values", "total insured value" };
        var casualtyKeywords = new List<string> { "excess", "umbrella", "casualty" };

        var casualtyUnderwriters = new List<string>
        {
            "brice.doyle@generalstar.com", "brianna.gatto@generalstar.com", "brianna.colletti@generalstar.com",
            "brandon.stevis@generalstar.com", "carolyn.calcutt@generalstar.com", "cole.palmer@generalstar.com",
            "dan.costello@generalstar.com", "edward.felcyn@generalstar.com", "eric.wisniewski@generalstar.com",
            "ethan.witting@generalstar.com", "gregory.woods@generalstar.com", "irina.reym@generalstar.com",
            "johanna.brooks@generalstar.com", "joseph.cioffi@generalstar.com", "jennifer.doak@generalstar.com",
            "james.sleys@generalstar.com", "leah.winfrey@generalstar.com", "margaret.breden@generalstar.com",
            "munira.kingdollar@generalstar.com", "maria.manuli@generalstar.com", "matt.marrin@generalstar.com",
            "michael.recanatini@generalstar.com", "max.wojtowicz@generalstar.com", "cristina.castanon@generalstar.com",
            "amber.segura@generalstar.com", "sean.schaefer@generalstar.com", "james.richardson@generalstar.com",
            "stephanie.arnold@generalstar.com", "megan.jaeger@generalstar.com", "shannon.melamed@generalstar.com",
            "hunter.davella@generalstar.com", "katie.moran@generalstar.com", "kathy.exson@generalstar.com",
            "nicholas.johnston@generalstar.com", "derric.fray@generalstar.com", "christian.elizalde@generalstar.com",
            "walton.redden@generalstar.com", "karolina.kuchta@generalstar.com", "kiley.rabjohns@generalstar.com",
            "sergio.castillo@generalstar.com", "john.tumino@generalstar.com"
        };
        var propertyUnderwriters = new List<string>
        {
            "john.nunneley@generalstar.com", "edward.kostyk@generalstar.com", "kathy.aurand@generalstar.com",
            "mike.crenshaw@generalstar.com", "bruce.thomas@generalstar.com", "emily.miller@generalstar.com",
            "katrice.buck@generalstar.com", "tara.eibe@generalstar.com", "jeremy.southall@generalstar.com",
            "regina.corson@generalstar.com", "brett.glaser@generalstar.com", "stan.yanz@generalstar.com",
            "maggie.sullivan@generalstar.com", "tara.bridges@generalstar.com", "david.madore@generalstar.com",
            "shelby.burmeister@generalstar.com", "robert.orff@generalstar.com", "collin.hutchison@generalstar.com",
            "kaileann.halls@generalstar.com", "whitney.miles@generalstar.com", "joi.blume@generalstar.com",
            "kimberly.cochran@generalstar.com", "logan.petersen@generalstar.com", "jennifer.quezada@generalstar.com",
            "christian.pappas@generalstar.com", "jonathan.ball@generalstar.com", "jared.fish@generalstar.com",
            "kieron.johnson@generalstar.com", "eric.locke@generalstar.com", "robert.cucchi@generalstar.com",
            "thomas.lemke@generalstar.com"
        };
        var medicalUnderwriters = new List<string>
        {
            "liana.tufariello@generalstar.com", "susan.frager@generalstar.com", "staci.hughes@generalstar.com",
            "brian.lewis@generalstar.com", "sean.martinez@generalstar.com", "antonio.kearney@generalstar.com",
            "carrie.roberts@genre.com", "peter.santulli@generalstar.com", "garrett.taliaferro@generalstar.com",
            "mike.cupo@generalstar.com", "reba.eng@generalstar.com", "sarita.fox@generalstar.com",
            "joshua.morris@generalstar.com", "brian.golinski@generalstar.com", "rob.doria@generalstar.com"
        };

        var subjectBody = subject + " " + body;
        var attachmentContent = string.Join(" ", attachments);

        bool hasBinderKeyword = binderKeywords.Any(k => subjectBody.Contains(k));
        bool hasNegatedBinderPhrase = negatedBinderPhrases.Any(p => subjectBody.Contains(p));

        if (hasBinderKeyword)
        {
            bool hasMultipleBinderHits = binderKeywords.Count(k => subjectBody.Contains(k)) > 1;
            if (hasNegatedBinderPhrase && !hasMultipleBinderHits)
            {
                return "BrkGStarLater";
            }
            else
            {
                bool hasSubmissionKeyword = submissionKeywords.Any(k => subjectBody.Contains(k) || attachmentContent.Contains(k));
                if (hasSubmissionKeyword)
                {
                    bool hasAttachments = attachments.Any();
                    if (hasAttachments)
                    {
                        bool hasNegatedSubmissionPhrase = negatedSubmissionPhrases.Any(p => subjectBody.Contains(p) || attachmentContent.Contains(p));
                        if (!hasNegatedSubmissionPhrase)
                        {
                            return DetermineLOBQueue(subject, body, attachments, senderEmail);
                        }
                    }
                }
            }
            return "BrkGStarLater";
        }
        else
        {
            bool hasSubmissionKeyword = submissionKeywords.Any(k => subjectBody.Contains(k) || attachmentContent.Contains(k));
            if (hasSubmissionKeyword)
            {
                bool hasAttachments = attachments.Any();
                if (hasAttachments)
                {
                    bool hasNegatedSubmissionPhrase = negatedSubmissionPhrases.Any(p => subjectBody.Contains(p) || attachmentContent.Contains(p));
                    if (!hasNegatedSubmissionPhrase)
                    {
                        return DetermineLOBQueue(subject, body, attachments, senderEmail);
                    }
                }
            }
            return "BrkGStarLater";
        }
    }

    private string DetermineLOBQueue(
        string subject,
        string body,
        IEnumerable<string> attachments,
        string senderEmail
    )
    {
        if (casualtyUnderwriters.Contains(senderEmail))
        {
            return "Casualty";
        }
        if (propertyUnderwriters.Contains(senderEmail))
        {
            return "Property";
        }
        if (medicalUnderwriters.Contains(senderEmail))
        {
            return "Medical";
        }

        var subjectBody = subject + " " + body;
        var attachmentContent = string.Join(" ", attachments);

        if (propertyKeywords.Any(k => subjectBody.Contains(k) || attachmentContent.Contains(k)))
        {
            return "Property";
        }
        if (medicalKeywords.Any(k => subjectBody.Contains(k) || attachmentContent.Contains(k)))
        {
            return "Medical";
        }
        if (casualtyKeywords.Any(k => subjectBody.Contains(k) || attachmentContent.Contains(k)))
        {
            return "Casualty";
        }

        return "BrkGStarLater";
    }
}`;

const InputPage = ({ setResponse, setAction }) => {
  const [content, setContent] = useState('');
  const [testData, setTestData] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showCode, setShowCode] = useState(false);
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

  const handleGenerateCode = () => {
    setShowCode(true);
    setError(null);
  };

  return (
    <div className="input-page">
      <div className="page-container">
        <div className="page-header">
          <h1>Business Rules Engine</h1>
          <p className="subtitle">Define business rules in plain English using markdown format</p>
        </div>

        <div className="content-card">
          <div className="text-boxes-container">
            <div className="text-box-wrapper">
              <div className="card-header">
                <h2>Business Rules (Markdown)</h2>
                <p className="card-subtitle">Write your rules in plain English using markdown lists</p>
              </div>

              <FormattedTextEditor
                value={content}
                onChange={setContent}
                placeholder="Write your rules here..."
              />
            </div>

            <div className="text-box-wrapper">
              <div className="card-header">
                <h2>Test Data (Plain text)</h2>
              </div>

              <textarea
                className="test-data-input"
                value={testData}
                onChange={(e) => setTestData(e.target.value)}
                placeholder="Enter test data here..."
              />
            </div>
          </div>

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
              onClick={handleGenerateCode}
              disabled={loading}
            >
              <span className="btn-icon">▶</span>
              Generate Code
            </button>
          </div>

          {loading && (
            <div className="loading-indicator">
              Processing...
            </div>
          )}
        </div>

        {showCode && (
          <div className="content-card code-display-card">
            <div className="card-header">
              <h2>Generated C# Code</h2>
            </div>
            <pre className="code-display">
              <code>{C_SHARP_CODE}</code>
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};

export default InputPage;

