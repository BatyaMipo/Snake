export type ScoreEntry = {
  name: string;
  score: number;
  createdAt: string;
};

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export const getScores = async (): Promise<ScoreEntry[]> => {
  const response = await fetch(`${API_BASE}/scores`);
  if (!response.ok) {
    throw new Error('Failed to fetch scores');
  }
  const payload = (await response.json()) as { scores: ScoreEntry[] };
  return payload.scores;
};

export const postScore = async (name: string, score: number): Promise<void> => {
  const response = await fetch(`${API_BASE}/scores`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, score }),
  });
  if (!response.ok) {
    throw new Error('Failed to save score');
  }
};
