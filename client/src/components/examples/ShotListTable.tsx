import ShotListTable from '../ShotListTable';

const shots = [
  { shot: "Opening", camera: "Close-up", action: "Speaker delivers hook looking at camera", purpose: "Capture attention with pattern interrupt" },
  { shot: "Problem", camera: "Medium", action: "Show frustration with current solution", purpose: "Build relatability and pain point connection" },
  { shot: "Solution", camera: "Wide", action: "Reveal product in use", purpose: "Visual demonstration of value" },
  { shot: "Social Proof", camera: "B-roll", action: "Show testimonials or user count", purpose: "Establish credibility and trust" },
  { shot: "CTA", camera: "Close-up", action: "Direct viewer to take action", purpose: "Drive conversion with clear next step" },
];

export default function ShotListTableExample() {
  return (
    <div className="p-4">
      <ShotListTable shots={shots} />
    </div>
  );
}
