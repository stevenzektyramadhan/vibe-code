
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { command } = body;

    // Simulate AI processing delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Mock analysis logic
    let responseText = '';
    
    if (command && command.includes('BBCA')) {
      responseText = `> TARGET: PT Bank Central Asia Tbk (BBCA)
> PERIOD: 1 Year

[ANALYSIS REPORT]
• Trend: BULLISH (Strong Uptrend detected)
• RSI (14): 62.5 (Neutral-Bullish)
• MACD: Positive crossover confirmed
• Volume: Above average (Accumulation phase)

[AI RECOMMENDATION]
ACTION: BUY
ENTRY: 10,200 - 10,350
TARGET: 11,500 (+12%)
STOP LOSS: 9,800

Note: Strong banking sector performance supports this outlook.`;
    } else {
       responseText = `> Command received: ${command}\n\n[SYSTEM] No specific analysis available for this input in DEMO mode. Try 'analyze BBCA'.`;
    }

    return NextResponse.json({ analysis: responseText });
    
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to process command' },
      { status: 500 }
    );
  }
}
