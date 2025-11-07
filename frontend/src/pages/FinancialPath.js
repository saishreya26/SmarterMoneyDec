import React,{ useState } from 'react';
// import InputForm and ResultDisplay if needed
import InputForm from '../components/InputForm';
import ResultDisplay from '../components/ResultDisplay';
import AllocationPieChart from '../components/PieChart';

function FinancialPath() {
    const [result, setResult] = useState(null);
  return (
    <div className="App">
      <h1>📊 Financial Path - Investment Planner</h1>
      <p>Plan your investments based on goals and risk tolerance.</p>
      <InputForm setResult={setResult} />
      <ResultDisplay result={result} />
      <AllocationPieChart allocation={result?.allocation} />
    </div>
  );
}

export default FinancialPath;
