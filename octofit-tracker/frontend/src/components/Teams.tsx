import { CapabilityCard } from './CapabilityCard.js';
import { getJson } from '../api/client.js';

type Team = { name: string; members: string[] };

const loadTeams = () => getJson<Record<string, Team[]>>('/api/teams');

export default function Teams() {
  return (
    <CapabilityCard<Team>
      title="Teams"
      description="Manage teams and members."
      loadData={loadTeams}
      responseKey="teams"
      emptyText="No teams found."
      renderItem={(team) => `${team.name}${team.members?.length ? ` — ${team.members.join(', ')}` : ''}`}
    />
  );
}
