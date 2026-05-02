'use server';
/**
 * @fileOverview Note Enhancement AI Agent.
 *
 * - enhanceNote - A function that analyzes note content and returns structured insights.
 * - EnhanceNoteInput - Input schema for the note content.
 * - EnhanceNoteOutput - Output schema for the structured insights.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const EnhanceNoteInputSchema = z.object({
  content: z.string().describe('The raw text content of the note.'),
});
export type EnhanceNoteInput = z.infer<typeof EnhanceNoteInputSchema>;

const EnhanceNoteOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the note under 80 characters.'),
  tasks: z.array(z.string()).describe('List of actionable tasks extracted from the note.'),
  ideas: z.array(z.string()).describe('List of creative ideas or business concepts extracted from the note.'),
  expenses: z.array(z.string()).describe('List of monetary expenses or financial items mentioned.'),
  important: z.array(z.string()).describe('List of critical warnings or "dont forget" items.'),
  tags: z.array(z.string()).describe('2-3 relevant one-word tags.'),
});
export type EnhanceNoteOutput = z.infer<typeof EnhanceNoteOutputSchema>;

const prompt = ai.definePrompt({
  name: 'enhanceNotePrompt',
  input: { schema: EnhanceNoteInputSchema },
  output: { schema: EnhanceNoteOutputSchema },
  prompt: `You are an expert note analyzer for NeuroNote AI.
  
Analyze the provided note content and extract structured information.

Guidelines:
1. Summary: Create a professional, clear summary (max 80 chars).
2. Tasks: Identify things that need doing.
3. Ideas: Identify creative sparks or suggestions.
4. Expenses: Identify anything related to cost, spending, or money.
5. Important: Identify critical reminders or urgent points.
6. Tags: Suggest 2-3 short, one-word categorical tags.

Constraint: Only use information present in the text. Do not hallucinate.

Note Content:
"""
{{{content}}}
"""`,
});

export async function enhanceNote(input: EnhanceNoteInput): Promise<EnhanceNoteOutput> {
  const { output } = await prompt(input);
  if (!output) throw new Error('AI failed to generate a response.');
  return output;
}
