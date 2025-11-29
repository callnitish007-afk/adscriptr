import ScoreCard from '../ScoreCard';

export default function ScoreCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4">
      <ScoreCard title="Hook Score" score={78} size="large" />
      <ScoreCard title="Cold Audience" score={65} variant="cold" />
      <ScoreCard title="Warm Audience" score={82} variant="warm" />
    </div>
  );
}
