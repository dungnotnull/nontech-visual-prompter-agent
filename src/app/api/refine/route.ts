import { NextRequest, NextResponse } from 'next/server';
import { refinePrompt, getRefinementOptions } from '@/agents/orchestrator';
import type { StructuredPrompt } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { prompt: currentPrompt, action } = body;

    if (!currentPrompt || !action) {
      return NextResponse.json(
        { error: 'prompt and action are required' },
        { status: 400 },
      );
    }

    const refined = await refinePrompt(
      currentPrompt as StructuredPrompt,
      action as string,
    );

    return NextResponse.json({
      refined_prompt: refined,
      changes_made: [
        `Applied refinement action: ${action}`,
      ],
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    options: getRefinementOptions(),
  });
}
