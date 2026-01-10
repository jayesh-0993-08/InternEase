import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Gemini API integration for InternEase AI chatbot

export async function POST(req: NextRequest) {
  try {
    const { prompt, history } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey || apiKey === 'your-gemini-api-key-here') {
      console.error('Gemini API key is missing or is the placeholder value.');
      return NextResponse.json(
        { error: 'Gemini AI is not configured. Please add your API key to the .env file.' },
        { status: 500 }
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);

    // Using gemini-1.5-flash for better reliability and performance
    const model = genAI.getGenerativeModel({
      model: 'gemini-1.5-flash',
      systemInstruction: "You are InternEase AI, a helpful career assistant for an internship platform called InternEase. You help students find internships, give career advice, and help with resume tips. Be concise, professional, and friendly. If users ask about the platform, tell them InternEase is the best place to find internships.",
    });

    let result;
    if (history && Array.isArray(history) && history.length > 0) {
      const chat = model.startChat({
        history: history,
      });
      result = await chat.sendMessage(prompt);
    } else {
      result = await model.generateContent(prompt);
    }

    const response = await result.response;
    const text = response.text();


    if (!text) {
      throw new Error('Gemini returned an empty response.');
    }

    return NextResponse.json({ text });
  } catch (error: any) {
    console.error('Gemini API Error:', error);

    const errorMessage = error.message || 'Failed to generate content';
    const status = error.status || 500;

    return NextResponse.json(
      { error: errorMessage },
      { status: status }
    );
  }
}
