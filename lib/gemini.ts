import { GoogleGenerativeAI } from '@google/generative-ai';

export interface SentimentAnalysis {
  classification: 'Positive' | 'Mixed' | 'Negative';
  summary: string;
}

export async function analyzeSentiment(reviews: string[]): Promise<SentimentAnalysis | null> {
  if (reviews.length === 0) {
    return {
      classification: 'Mixed',
      summary: 'Not enough reviews available to determine audience sentiment. Check back later.',
    };
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === '') {
    // Return mock data if no key is provided to avoid crashing the demo
    return {
      classification: 'Positive',
      summary: 'Mocked AI: Audiences praised the movie for its stunning visuals and compelling narrative, though some noted the pacing was a bit slow in the second act. Overall, it provided a thrilling and thought-provoking experience.'
    };
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `Analyze the following audience reviews for a movie. Provide an overall sentiment classification strictly as one of the following exact words: "Positive", "Mixed", or "Negative". Also provide a short, engaging summary (around 2 to 3 sentences) synthesizing the audience's opinions and key takeaways from these reviews.

Format your response exactly as a JSON object with this shape:
{
  "classification": "Positive" | "Mixed" | "Negative",
  "summary": "String..."
}

Reviews:
${reviews.map((r, i) => `Review ${i + 1}: ${r}`).join('\n\n')}
`;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();

    // Clean up potential markdown formatting from Gemini
    const jsonStr = responseText.replace(/```json\n?/, '').replace(/```/, '').trim();
    const data = JSON.parse(jsonStr) as SentimentAnalysis;

    if (!['Positive', 'Mixed', 'Negative'].includes(data.classification)) {
      data.classification = 'Mixed';
    }

    return data;
  } catch (error: any) {
    console.error('Error analyzing sentiment with Gemini:', error.message);
    return {
      classification: 'Mixed',
      summary: 'Failed to generate AI summary, but the general sentiment could be mixed based on an aggregation error.'
    };
  }
}
