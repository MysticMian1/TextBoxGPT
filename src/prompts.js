export const VALIDATE_PROMPT = `You are a business rules validator. Analyze the following business rules and provide validation feedback. Check for:
- Logical consistency
- Syntax errors
- Potential issues or improvements
- Best practices

Business Rules:
{content}

Please provide a detailed validation report.`;

export const EVALUATE_PROMPT = `You are a business rules evaluator. Evaluate the following business rules against the provided test data and determine which rules are triggered and what the results would be.

Business Rules:
{content}

Please provide a detailed evaluation showing:
- Which rules are triggered
- The results for each rule
- Any relevant calculations or logic applied`;

