import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { lesson_id, enrollment_id, completed, watched_duration } = body;

    // Check if progress record exists
    const { data: existingProgress } = await supabase
      .from('lesson_progress')
      .select('*')
      .eq('user_id', user.id)
      .eq('lesson_id', lesson_id)
      .single();

    let data, error;

    if (existingProgress) {
      // Update existing progress
      ({ data, error } = await supabase
        .from('lesson_progress')
        .update({
          completed,
          watched_duration,
          completed_at: completed ? new Date().toISOString() : null,
        })
        .eq('id', existingProgress.id)
        .select()
        .single());
    } else {
      // Create new progress record
      ({ data, error } = await supabase
        .from('lesson_progress')
        .insert({
          user_id: user.id,
          lesson_id,
          enrollment_id,
          completed,
          watched_duration,
          completed_at: completed ? new Date().toISOString() : null,
        })
        .select()
        .single());
    }

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
