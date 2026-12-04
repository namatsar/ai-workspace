import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

export async function POST(request: Request) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ success: false, message: 'Gemini API key is missing' }, { status: 500 });
    }

    const body = await request.json();
    const message = body?.message;

    if (typeof message !== 'string' || !message.trim()) {
      return NextResponse.json({ success: false, message: 'Message must be a non-empty string' }, { status: 400 });
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        contents: message,
      });
      const generatedText = response.text || '';
      return NextResponse.json({ success: true, message: generatedText });
    } catch {
      return NextResponse.json({ success: false, message: 'Gemini request failed' }, { status: 500 });
    }
  } catch {
    return NextResponse.json({ success: false, message: 'Invalid JSON' }, { status: 400 });
  }
}
