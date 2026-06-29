import PricingCard from './PricingCard';

function App() {
  return (
    <PricingCard 
      title="Basic Plan" 
      price="$9.99 /month" 
      features={["1 GB Storage", "Basic Support", "All Core Features"]} 
    />
  );
}

export default App