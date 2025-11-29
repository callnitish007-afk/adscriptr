import BiasCard from '../BiasCard';

const usedBiases = [
  { name: "Social Proof", explanation: "The script leverages testimonials and user counts to establish credibility.", strength: 9 },
  { name: "Scarcity", explanation: "Limited time offer creates urgency to act now.", strength: 7 },
  { name: "Authority", explanation: "Expert endorsement adds trust and credibility.", strength: 6 },
];

const missingBiases = [
  { name: "Loss Aversion", how_to_add: "Frame benefits as what users might lose without the product." },
  { name: "Anchoring", how_to_add: "Show a higher original price before revealing the discount." },
];

export default function BiasCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4">
      <BiasCard type="used" biases={usedBiases} />
      <BiasCard type="missing" biases={missingBiases} />
    </div>
  );
}
