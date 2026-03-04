/**
 * @fileOverview The three-layer intelligent cascade architecture for the SHEA Chatbot.
 */

import { FAQ_KNOWLEDGE_BASE, FAQItem } from './faq-data';
import { aiFaqAssistant } from '@/ai/flows/ai-faq-assistant';

export type ResponseLayer = 'LAYER_1_REGEX' | 'LAYER_2_SEMANTIC' | 'LAYER_3_LLM';

export interface ChatbotResponse {
  answer: string;
  layer: ResponseLayer;
  confidence: number;
}

/**
 * Main function to process user queries through the cascade.
 * Following the Project Charter:
 * Layer 1: Deterministic (Regex)
 * Layer 2: Semantic (Threshold >= 0.82)
 * Layer 3: LLM Fallback (Gemini)
 */
export async function processQuery(query: string): Promise<ChatbotResponse> {
  // --- LAYER 1: JSON Pattern Matching (Deterministic) ---
  const layer1Match = findLayer1Match(query);
  if (layer1Match) {
    return {
      answer: layer1Match.answer,
      layer: 'LAYER_1_REGEX',
      confidence: 1.0
    };
  }

  // --- LAYER 2: Keyword Similarity Matching (Heuristic Semantic) ---
  const layer2Match = findLayer2Match(query);
  // Charter requirement: Returns best match if similarity score >= 0.82
  if (layer2Match && layer2Match.score >= 0.82) {
    return {
      answer: layer2Match.item.answer,
      layer: 'LAYER_2_SEMANTIC',
      confidence: layer2Match.score
    };
  }

  // --- LAYER 3: LLM Fallback (Gemini) ---
  try {
    const llmResult = await aiFaqAssistant({ question: query });
    return {
      answer: llmResult.answer,
      layer: 'LAYER_3_LLM',
      confidence: 0.9
    };
  } catch (error) {
    return {
      answer: "I'm having trouble connecting to my central processor. Please contact admin@shea.edu.au for assistance.",
      layer: 'LAYER_3_LLM',
      confidence: 0
    };
  }
}

/**
 * Layer 1: Direct Regex Pattern Matching
 */
function findLayer1Match(query: string): FAQItem | null {
  const normalizedQuery = query.toLowerCase();
  for (const item of FAQ_KNOWLEDGE_BASE) {
    if (item.patterns.some(pattern => pattern.test(normalizedQuery))) {
      return item;
    }
  }
  return null;
}

/**
 * Layer 2: Keyword overlap similarity
 */
function findLayer2Match(query: string): { item: FAQItem, score: number } | null {
  const queryWords = query.toLowerCase().split(/\W+/);
  let bestMatch: { item: FAQItem, score: number } | null = null;

  for (const item of FAQ_KNOWLEDGE_BASE) {
    let matches = 0;
    item.keywords.forEach(kw => {
      if (queryWords.includes(kw.toLowerCase())) {
        matches++;
      }
    });

    const score = matches / Math.max(queryWords.length, 1);
    if (!bestMatch || score > bestMatch.score) {
      bestMatch = { item, score };
    }
  }

  return bestMatch;
}
