import { CapabilityCard } from './CapabilityCard.js';
import { getJson } from '../api/client.js';

type Workout = { title: string; reason: string };

const userEmail = 'mona@example.com';
const loadWorkouts = () =>
  getJson<Record<string, Workout[]>>(`/api/workouts/suggestions/${encodeURIComponent(userEmail)}`);

export default function Workouts() {
  return (
    <CapabilityCard<Workout>
      title="Workout suggestions"
      description="Recommend workouts from activity patterns."
      loadData={loadWorkouts}
      responseKey="suggestions"
      emptyText="No workout suggestions found."
      renderItem={(workout) => `${workout.title}${workout.reason ? ` — ${workout.reason}` : ''}`}
    />
  );
}
