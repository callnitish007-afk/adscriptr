import Header from '../Header';

export default function HeaderExample() {
  return <Header showNewAnalysisButton onNewAnalysis={() => console.log('New analysis clicked')} />;
}
