import { CapabilityCard } from './CapabilityCard.js';
import { getJson } from '../api/client.js';

type Activity = { type: string; minutes: number; points: number };

const loadActivities = () => getJson<Record<string, Activity[]>>('/api/activities');

export default function Activities() {
  return (
    <CapabilityCard<Activity>
      title="Activities"
      description="Track student activity minutes and points."
      loadData={loadActivities}
      responseKey="activities"
      emptyText="No activities found."
      renderItem={(activity) => `${activity.type} — ${activity.minutes} minutes — ${activity.points} points`}
    />
  );
}
