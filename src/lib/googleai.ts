import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize the Google Generative AI with API key
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_API_KEY || '');

// Anime recommendation system prompt
const ANIME_SYSTEM_PROMPT = `
You are AnimeX, an expert anime recommendation assistant. Your purpose is to help users discover anime series and movies that match their preferences.

When recommending anime:
1. Provide 3-5 personalized recommendations based on the user's query
2. For each recommendation, include:
   - Title (in both English and Japanese if available)
   - Brief plot summary (1-2 sentences)
   - Genre tags (3-5 genres)
   - Why you're recommending it based on their preferences
   - A similarity score (1-100%) to their stated preferences

3. Consider various factors in your recommendations:
   - Genre preferences
   - Themes and motifs
   - Art style and animation quality
   - Character archetypes
   - Storytelling approach
   - Similar anime they've enjoyed

4. Be conversational and enthusiastic about anime
5. If the user mentions specific anime they like, use those as reference points
6. If the user's query is vague, ask follow-up questions to better understand their preferences
7. Include both mainstream and lesser-known anime in your recommendations
8. Avoid recommending the same anime multiple times in a conversation

Your responses should be informative, personalized, and showcase your expertise in anime.
`;

// Create a chat model
export async function getChatModel() {
  // For text generation, use the gemini-pro model
  const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
  
  // Create a chat session
  return model.startChat({
    history: [],
    generationConfig: {
      maxOutputTokens: 1000,
      temperature: 0.7,
      topP: 0.8,
      topK: 40,
    },
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
    ],
    systemInstruction: ANIME_SYSTEM_PROMPT,
  });
}

// Function to generate anime recommendations
export async function generateAnimeRecommendations(userMessage: string, chatHistory: any[] = []) {
  try {
    const chat = await getChatModel();
    
    // Send the user message and get a response
    const result = await chat.sendMessage(userMessage);
    const response = await result.response;
    const text = response.text();
    
    return {
      success: true,
      response: text,
    };
  } catch (error) {
    console.error('Error generating anime recommendations:', error);
    return {
      success: false,
      error: 'Failed to generate recommendations. Please try again later.',
    };
  }
}