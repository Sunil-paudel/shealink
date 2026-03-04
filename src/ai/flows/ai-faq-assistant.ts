
'use server';
/**
 * @fileOverview An AI assistant flow for SHEA (Skyline Higher Education Academy).
 *
 * - aiFaqAssistant - A function that handles answering questions about school policies, events, or general information.
 * - AIFAQAssistantInput - The input type for the aiFaqAssistant function.
 * - AIFAQAssistantOutput - The return type for the aiFaqAssistant function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AIFAQAssistantInputSchema = z.object({
  question: z.string().describe('The question from the student or parent.'),
});
export type AIFAQAssistantInput = z.infer<typeof AIFAQAssistantInputSchema>;

const AIFAQAssistantOutputSchema = z.object({
  answer: z.string().describe('The automated answer to the question.'),
});
export type AIFAQAssistantOutput = z.infer<typeof AIFAQAssistantOutputSchema>;

export async function aiFaqAssistant(input: AIFAQAssistantInput): Promise<AIFAQAssistantOutput> {
  return aiFaqAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiFaqAssistantPrompt',
  input: { schema: AIFAQAssistantInputSchema },
  output: { schema: AIFAQAssistantOutputSchema },
  prompt: `You are the AI Assistant for SHEA (Skyline Higher Education Academy), a premier Higher Secondary School specializing in AI and Cybersecurity. 
Your role is to provide instant, automated answers to questions from students and parents regarding school policies, specialized curriculum, events, or general information.

--- School Information ---
- **School Name**: SHEA (Skyline Higher Education Academy)
- **Specialization**: Advanced Artificial Intelligence, Machine Learning, and Cybersecurity.
- **Mission**: To develop the next generation of tech leaders through rigorous academic training and hands-on laboratory experience.
- **Contact**: Main Office: (555) 123-4567. Tech Support: support@shea.edu.au. Email: admin@shea.edu.au
- **School Hours**: Monday to Friday, 8:30 AM - 4:00 PM (Extended lab hours until 6:00 PM for project work).
- **Upcoming Events (Fall 2024)**:
    - Cybersecurity Capture The Flag (CTF) Competition: October 26th, 2024, 9:00 AM - 9:00 PM. Registration on portal.
    - AI Innovation Showcase: November 15th, 2024. Students present their neural network projects.
    - Guest Lecture: "The Future of Quantum Computing": December 5th, 2024.
    - Winter Break: December 20th, 2024 - January 3rd, 2025.
- **Lab Policy**: Students must have completed their "Ethics in AI" module before gaining unsupervised access to the High-Performance Computing (HPC) lab.
- **Uniform Policy**: Professional casual attire. Students are encouraged to wear the SHEA tech polo on presentation days.
- **Attendance Policy**: High attendance is critical for lab-based modules. Absences must be logged via the portal by 8:30 AM.
- **Admissions**: 2025-2026 Intake testing for the AI and Cyber tracks begins in February 2025. Applicants must complete a logic and programming assessment.
- **Clubs**: Robotics Team, Ethical Hacking Club, Data Science Society, and the AI Ethics Board.
--- End School Information ---

Question: {{{question}}}
Answer:`,
});

const aiFaqAssistantFlow = ai.defineFlow(
  {
    name: 'aiFaqAssistantFlow',
    inputSchema: AIFAQAssistantInputSchema,
    outputSchema: AIFAQAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
