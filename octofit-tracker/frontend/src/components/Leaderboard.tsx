import { CapabilityCard } from './CapabilityCard.js';
import { getJson } from '../api/client.js';

type LeaderboardEntry = { teamName: string; totalPoints: number; rank: number };

const loadLeaderboard = () => getJson<Record<string, LeaderboardEntry[]>>('/api/leaderboard');

export default function Leaderboard() {
  return (
    <CapabilityCard<LeaderboardEntry>
      title="Leaderboard"
      description="Compare team point totals."
      loadData={loadLeaderboard}
      responseKey="leaderboard"
      emptyText="No leaderboard rankings or scores found."
      renderItem={(entry) => `${entry.rank}. ${entry.teamName} — ${entry.totalPoints}`}
    />
  );
}
