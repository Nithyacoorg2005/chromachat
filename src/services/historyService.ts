import { supabase, PhraseHistory } from '../lib/supabase';

export async function savePhrase(phrase: string, objectDetected?: string, isCustom = false): Promise<PhraseHistory | null> {
  const { data, error } = await supabase
    .from('phrase_history')
    .insert({
      phrase,
      object_detected: objectDetected,
      is_custom: isCustom
    })
    .select()
    .maybeSingle();

  if (error) {
    console.error('Error saving phrase:', error);
    return null;
  }

  return data;
}

export async function getRecentPhrases(limit = 50): Promise<PhraseHistory[]> {
  const { data, error } = await supabase
    .from('phrase_history')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) {
    console.error('Error fetching phrases:', error);
    return [];
  }

  return data || [];
}

export async function toggleFavorite(id: string, isFavorite: boolean): Promise<boolean> {
  const { error } = await supabase
    .from('phrase_history')
    .update({ is_favorite: isFavorite })
    .eq('id', id);

  if (error) {
    console.error('Error toggling favorite:', error);
    return false;
  }

  return true;
}
