"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export async function submitExerciseComment(exerciseId: string, content: string) {
  const supabase = await createClient()
  const {
    data: { session },
  } = await supabase.auth.getSession()

  if (!session) {
    return { error: "Unauthorized" }
  }

  const { data, error } = await supabase
    .from("exercise_comments")
    .insert({
      exercise_id: exerciseId,
      user_id: session.user.id,
      content,
    })
    .select()

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/esercizi")
  return { success: true, comment: data[0] }
}

export async function likeExercise(exerciseId: string) {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("exercises")
    .update({ likes_count: supabase.raw("likes_count + 1") })
    .eq("id", exerciseId)
    .select()

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/esercizi")
  return { success: true }
}
