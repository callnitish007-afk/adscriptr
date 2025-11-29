import MentalModelCard from '../MentalModelCard';

const models = [
  { model: "First Principles", what_it_means: "Breaking down complex problems to fundamental truths.", script_analysis: "Good foundation but could simplify the value proposition further." },
  { model: "Inversion", what_it_means: "Thinking about what to avoid rather than what to achieve.", script_analysis: "Missing pain point emphasis at the start." },
  { model: "JTBD", what_it_means: "Jobs to be done - what progress is the customer trying to make.", script_analysis: "Clearly addresses the core job of saving time." },
  { model: "Story Arc", what_it_means: "Narrative structure with beginning, middle, end.", script_analysis: "Strong opening but weak resolution." },
];

export default function MentalModelCardExample() {
  return (
    <div className="p-4">
      <MentalModelCard models={models} />
    </div>
  );
}
