import { CapabilityCard } from './CapabilityCard.js';

type Workout = { title: string; reason: string };

export default function Workouts() {
  const userEmail = 'mona@example.com';
  return (
    <CapabilityCard<Workout>
      title="Workout suggestions"
      description="Recommend workouts from activity patterns."
      path={`/api/workouts/suggestions/${encodeURIComponent(userEmail)}`}
      responseKey="suggestions"
      emptyText="No workout suggestions found."
      renderItem={(workout) => `${workout.title}${workout.reason ? ` — ${workout.reason}` : ''}`}
    />
  );
}
