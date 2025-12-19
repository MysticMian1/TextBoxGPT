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

export const callGPT = async (action, content) => {
  const apiKey = settings.apiKey;

  if (!apiKey || apiKey === 'your-api-key-here') {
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
      throw new Error(errorData.error?.message || `API error: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || 'No response from GPT';
  } catch (error) {
    throw error;
  }
};

