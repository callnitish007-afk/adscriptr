import ImprovementsList from '../ImprovementsList';

const improvements = [
  "Add a stronger hook in the first 3 seconds to capture attention.",
  "Include social proof earlier - mention user count or testimonials.",
  "Simplify the value proposition to one clear benefit.",
  "Add urgency with a limited-time offer or scarcity element.",
  "End with a clearer call-to-action that tells viewers exactly what to do next.",
];

export default function ImprovementsListExample() {
  return (
    <div className="p-4">
      <ImprovementsList improvements={improvements} />
    </div>
  );
}
