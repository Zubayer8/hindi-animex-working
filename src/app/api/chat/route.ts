import { NextRequest, NextResponse } from 'next/server';
import { generateAnimeRecommendations } from '@/lib/googleai';

export const runtime = 'edge'; // Use Edge runtime for better performance

export async function POST(request: NextRequest) {
  try {
    // Parse the request body
    const body = await request.json();
    const { message, chatHistory } = body;
    
    // Validate the request
    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required and must be a string' },
        { status: 400 }
      );
    }
    
    // Generate anime recommendations
    const result = await generateAnimeRecommendations(message, chatHistory || []);
    
    // Return the response
    if (result.success) {
      return NextResponse.json({ response: result.response });
    } else {
      return NextResponse.json(
        { error: result.error || 'Failed to generate recommendations' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Error in chat API route:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}