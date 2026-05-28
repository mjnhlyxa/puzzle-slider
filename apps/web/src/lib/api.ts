const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export async function fetchLeaderboard(limit = 100, offset = 0) {
  const res = await fetch(`${API_BASE}/api/leaderboard?limit=${limit}&offset=${offset}`);
  if (!res.ok) throw new Error('Failed to fetch leaderboard');
  return res.json();
}

export async function submitScore(score: {
  player_name: string;
  moves: number;
  time: number;
  board_seed: string;
}) {
  const res = await fetch(`${API_BASE}/api/leaderboard`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(score),
  });
  if (!res.ok) throw new Error('Failed to submit score');
  return res.json();
}
