import { StructuredData } from './notes';

const TASK_KEYWORDS = ['todo', 'task', 'call', 'buy', 'remind', 'finish'];
const IDEA_KEYWORDS = ['idea', 'business idea', 'content idea', 'app idea'];
const IMPORTANT_KEYWORDS = ['important', 'urgent', 'remember', 'don’t forget', "don't forget"];
const EXPENSE_SYMBOLS = ['₹', 'rs', 'rupees'];

/**
 * Rule-based extraction of structured items from note content.
 * Processes line by line to maintain context.
 */
export function extractStructure(content: string): StructuredData {
  const lines = content.split('\n').map(line => line.trim()).filter(line => line.length > 0);
  
  const structured: StructuredData = {
    tasks: [],
    ideas: [],
    expenses: [],
    important: [],
  };

  lines.forEach(line => {
    const lowerLine = line.toLowerCase();

    // Detect Tasks
    if (TASK_KEYWORDS.some(k => lowerLine.includes(k))) {
      structured.tasks.push(line);
    }

    // Detect Ideas
    if (IDEA_KEYWORDS.some(k => lowerLine.includes(k))) {
      structured.ideas.push(line);
    }

    // Detect Important
    if (IMPORTANT_KEYWORDS.some(k => lowerLine.includes(k))) {
      structured.important.push(line);
    }

    // Detect Expenses
    // Pattern: Symbol followed/preceded by numbers, or numbers followed by "rs/rupees"
    const hasExpenseSymbol = EXPENSE_SYMBOLS.some(s => lowerLine.includes(s));
    const hasNumber = /\d+/.test(line);
    
    if (hasExpenseSymbol && hasNumber) {
      structured.expenses.push(line);
    } else if (hasNumber && (lowerLine.includes(' spent') || lowerLine.includes(' cost') || lowerLine.includes(' price'))) {
      structured.expenses.push(line);
    }
  });

  // Deduplicate lines that might fall into multiple categories if desired, 
  // but usually it's better to show them in both if they match both.
  
  return structured;
}
