import React from 'react';
import { Tabs, Tab } from '@mui/material';
import FIRECalculator from '../components/calculators/FIRECalculator';
import EMICalculator from '../components/calculators/EMICalculator';
import SIPCalculator from '../components/calculators/SIPCalculator';
import SWPCalculator from '../components/calculators/SWPCalculator';

function Calculators() {
  const [tab, setTab] = React.useState(0);

  return (
    <div className="container">
      <h1>💰 Personal Finance Calculators</h1>
      <Tabs value={tab} onChange={(e, val) => setTab(val)} centered>
        <Tab label="FIRE" />
        <Tab label="EMI" />
        <Tab label="SIP" />
        <Tab label="SWP" />
      </Tabs>
      <div className="tab-content">
        {tab === 0 && <FIRECalculator />}
        {tab === 1 && <EMICalculator />}
        {tab === 2 && <SIPCalculator />}
        {tab === 3 && <SWPCalculator />}
      </div>
    </div>
  );
}

export default Calculators;