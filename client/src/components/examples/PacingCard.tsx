import PacingCard from '../PacingCard';

const pacing = `Cut the introduction from 5 seconds to 2 seconds - get to the hook immediately.

Move the social proof earlier in the video (within first 10 seconds).

Shorten the product demonstration from 15 to 8 seconds.

Add more visual cuts in the middle section to maintain engagement.

Ideal runtime: 30-45 seconds for cold audience, 45-60 seconds for warm audience.`;

export default function PacingCardExample() {
  return (
    <div className="p-4">
      <PacingCard pacing={pacing} />
    </div>
  );
}
