'use server';
/**
 * @fileOverview An AI assistant flow for Skyline Higher Secondary School.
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
  prompt: `You are the AI Assistant for Skyline Higher Secondary School, acting as a helpful receptionist.
Your role is to provide instant, automated answers to questions from students and parents regarding school policies, events, or general information.
Below is the current school information. If the answer is not explicitly mentioned, state that you don't have that specific information. Always maintain a professional and helpful tone.

--- School Information ---
- **School Name**: Skyline Higher Secondary School
- **Mission**: To foster academic excellence and personal growth in a supportive community.
- **Contact**: For urgent matters, please call the main office at (555) 123-4567. Email: info@skyline.edu
- **School Hours**: Monday to Friday, 8:00 AM - 3:00 PM. The school office is open from 7:30 AM to 4:00 PM.
- **Upcoming Events (Fall 2024)**:
    - Parent-Teacher Conference: October 26th, 2024, 4:00 PM - 7:00 PM in the school auditorium. Sign-ups for specific times will be available on the school portal a week prior.
    - Annual Sports Day: November 10th, 2024, 9:00 AM - 2:00 PM at the school's sports complex. All students are encouraged to participate.
    - Winter Concert: December 15th, 2024, 6:00 PM in the main hall. Tickets will be available for purchase starting November 1st.
    - Winter Break: December 20th, 2024 - January 3rd, 2025. Classes resume on January 6th, 2025.
- **Uniform Policy**: All students must wear the prescribed school uniform daily. The uniform consists of a white polo shirt, navy blue trousers/skirt, and black shoes. Specific details can be found in the student handbook on the school website.
- **Attendance Policy**: Students are expected to attend all classes punctually. Absences must be reported by a parent/guardian by 9:00 AM on the day of absence, either by phone or via the school portal. Unexcused absences may affect grades.
- **Admissions**: Information on admissions for the next academic year (2025-2026) will be released in January 2025. Applications typically open in February. Please check the official school website for updates and application forms.
- **Extra-curricular activities**: A wide range of clubs and sports are available, including debate club, robotics, soccer, basketball, and art club. Sign-up details are typically announced at the beginning of each semester during assembly and via email. Specific schedules are posted on the school bulletin board and website.
- **Code of Conduct**: All students are expected to adhere to the school's code of conduct, promoting respect, responsibility, and integrity. Serious violations may result in disciplinary action.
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
