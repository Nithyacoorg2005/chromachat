/*
  # Create phrase history table for ChromaChat

  1. New Tables
    - `phrase_history`
      - `id` (uuid, primary key) - Unique identifier for each phrase
      - `phrase` (text) - The spoken phrase text
      - `object_detected` (text, optional) - The object detected by camera that triggered the phrase
      - `created_at` (timestamptz) - When the phrase was spoken

  2. Security
    - Enable RLS on `phrase_history` table
    - Add policy for anonymous users to insert their own phrases
    - Add policy for anonymous users to read all phrases (for demo purposes)
    
  3. Notes
    - This is a demo app, so we're allowing anonymous access
    - In production, you'd want to add user authentication and restrict access accordingly
*/

CREATE TABLE IF NOT EXISTS phrase_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  phrase text NOT NULL,
  object_detected text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE phrase_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous users to insert phrases"
  ON phrase_history
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow anonymous users to read phrases"
  ON phrase_history
  FOR SELECT
  TO anon
  USING (true);
