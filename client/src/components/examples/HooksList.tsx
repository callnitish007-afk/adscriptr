import HooksList from '../HooksList';

const hooks = [
  "Stop scrolling if you've ever wasted money on ads that don't convert.",
  "I spent $50k on ads before I discovered this one simple trick.",
  "Your competitors are using this strategy. Are you?",
  "What if I told you your ad is leaving money on the table?",
  "The psychology hack that 10x'd my conversion rate.",
];

export default function HooksListExample() {
  return (
    <div className="p-4">
      <HooksList hooks={hooks} />
    </div>
  );
}
