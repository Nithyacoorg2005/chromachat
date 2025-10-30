/*
  # Add favorites support to phrase history

  1. Changes
    - Add `is_favorite` column to phrase_history table (boolean, defaults to false)
    - Add `is_custom` column to phrase_history table (boolean, defaults to false)
    - Add policy for anonymous users to update phrases (for toggling favorites)
    
  2. Notes
    - is_favorite: Tracks which phrases user has starred
    - is_custom: Tracks user-created custom phrases vs AI-generated ones
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'phrase_history' AND column_name = 'is_favorite'
  ) THEN
    ALTER TABLE phrase_history ADD COLUMN is_favorite boolean DEFAULT false;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'phrase_history' AND column_name = 'is_custom'
  ) THEN
    ALTER TABLE phrase_history ADD COLUMN is_custom boolean DEFAULT false;
  END IF;
END $$;

CREATE POLICY "Allow anonymous users to update phrases"
  ON phrase_history
  FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);
