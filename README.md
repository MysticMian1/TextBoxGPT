# Business Rules Engine

A React application for defining and validating business rules with GPT integration.

## Features

- Rich text editor with BOLD formatting support
- Validate business rules using GPT
- Evaluate business rules using GPT
- Results page to view GPT responses
- Navigation between input and results pages

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure your API key:
   - Open `src/settings.js`
   - Replace `'your-api-key-here'` with your OpenAI API key

3. Start the development server:
```bash
npm start
```

## Usage

1. Enter your business rules in the text editor
2. Use Ctrl+B (or Cmd+B on Mac) to make text bold
3. Click "Validate" to validate your rules
4. Click "Evaluate" to evaluate your rules
5. View results on the Results page

## Project Structure

- `src/pages/InputPage.js` - Main input page with text editor
- `src/pages/ResultsPage.js` - Results display page
- `src/components/FormattedTextEditor.js` - Text editor component with formatting
- `src/components/Navigation.js` - Navigation component
- `src/services/api.js` - GPT API integration
- `src/prompts.js` - Prompts for Validate and Evaluate actions
- `src/settings.js` - API key configuration

