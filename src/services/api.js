import { settings } from '../settings';
import { VALIDATE_PROMPT, EVALUATE_PROMPT } from '../prompts';

const API_URL = 'https://api.openai.com/v1/chat/completions';

// Helper function to extract text from HTML
const extractTextFromHTML = (html) => {
  if (!html) return '';
  // Create a temporary div to parse HTML
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = html;
  return tempDiv.textContent || tempDiv.innerText || '';
};

// Helper function to sanitize error messages and remove API keys
const sanitizeErrorMessage = (message, apiKey) => {
  if (!message || !apiKey) return message;
  // Remove API key from error message if present
  return message.replace(new RegExp(apiKey.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), '[API_KEY_HIDDEN]');
};

export const callGPT = async (action, content) => {
  const apiKey = settings.apiKey;

  if (!apiKey || apiKey === 'your-api-key-here' || apiKey === 'API KEY HERE') {
    throw new Error('Please configure your API key in src/settings.js');
  }

  // Extract plain text from HTML content
  const textContent = extractTextFromHTML(content);
  
  if (!textContent.trim()) {
    throw new Error('Please enter some content before making a request.');
  }

  // Get the appropriate prompt based on action
  const basePrompt = action === 'validate' ? VALIDATE_PROMPT : EVALUATE_PROMPT;
  const prompt = basePrompt.replace('{content}', textContent);

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 1000
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const errorMessage = errorData.error?.message || `API error: ${response.status}`;
      // Sanitize error message to prevent API key exposure
      const sanitizedMessage = sanitizeErrorMessage(errorMessage, apiKey);
      throw new Error(sanitizedMessage);
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || 'No response from GPT';
  } catch (error) {
    // Sanitize any error message that might contain the API key
    if (error.message) {
      error.message = sanitizeErrorMessage(error.message, apiKey);
    }
    throw error;
  }
};

