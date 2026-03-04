/**
 * @fileOverview Structured FAQ data for SHEA (Skyline Higher Education Academy).
 * Used by Layer 1 (Regex) and Layer 2 (Semantic) of the chatbot architecture.
 */

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  patterns: RegExp[]; // For Layer 1: Deterministic matching
  keywords: string[]; // For Layer 2: Semantic/Keyword matching
}

export const FAQ_KNOWLEDGE_BASE: FAQItem[] = [
  {
    id: 'office-hours',
    question: "What are your office hours?",
    answer: "SHEA office hours are Monday to Friday, 8:30 AM to 4:00 PM. The High-Performance Computing (HPC) lab remains open for project work until 6:00 PM.",
    patterns: [/hours/i, /open/i, /time/i, /when/i],
    keywords: ['office', 'hours', 'opening', 'closing', 'schedule', 'lab']
  },
  {
    id: 'admissions',
    question: "How do I apply for the AI or Cybersecurity tracks?",
    answer: "Intake testing for the 2025-2026 academic year begins in February 2025. Applicants must complete a logic and programming assessment. Visit the Admissions portal for the registration form.",
    patterns: [/apply/i, /enroll/i, /admission/i, /intake/i, /join/i],
    keywords: ['apply', 'enrollment', 'admission', 'testing', 'assessment', 'registration']
  },
  {
    id: 'uniform',
    question: "Is there a school uniform?",
    answer: "Our policy is 'Professional Casual'. Students are required to wear the SHEA tech polo specifically on presentation days and during guest lectures.",
    patterns: [/uniform/i, /wear/i, /clothes/i, /dress code/i, /polo/i],
    keywords: ['uniform', 'clothing', 'dress', 'polo', 'apparel', 'attire']
  },
  {
    id: 'lab-access',
    question: "How do I get access to the HPC lab?",
    answer: "Students must complete the 'Ethics in AI' module and pass the safety assessment before gaining unsupervised access to the High-Performance Computing (HPC) lab.",
    patterns: [/lab/i, /hpc/i, /access/i, /gpu/i, /cluster/i],
    keywords: ['lab', 'hpc', 'gpu', 'access', 'permissions', 'ethics', 'module']
  },
  {
    id: 'tuition',
    question: "What are the tuition fees?",
    answer: "Tuition for the specialized AI and Cybersecurity tracks is structured per module. Please contact the finance office at finance@shea.edu.au for a detailed breakdown of the 2024-2025 fee schedule.",
    patterns: [/tuition/i, /fee/i, /cost/i, /pay/i, /price/i, /money/i],
    keywords: ['tuition', 'fees', 'cost', 'payment', 'finance', 'billing']
  },
  {
    id: 'events',
    question: "When is the next CTF competition?",
    answer: "The next Cybersecurity Capture The Flag (CTF) competition is scheduled for October 26th, 2024, from 9:00 AM to 9:00 PM. Registration is available on the student portal.",
    patterns: [/ctf/i, /competition/i, /event/i, /contest/i],
    keywords: ['ctf', 'competition', 'event', 'hacking', 'contest', 'october']
  }
];
