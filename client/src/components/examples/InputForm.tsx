import InputForm from '../InputForm';

export default function InputFormExample() {
  return (
    <div className="p-4 max-w-2xl mx-auto">
      <InputForm 
        onSubmit={(data) => console.log('Form submitted:', data)} 
        isLoading={false}
      />
    </div>
  );
}
