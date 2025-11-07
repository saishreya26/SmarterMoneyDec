import React from 'react';
import { Tabs, Tab } from '@mui/material';
import Assets from '../components/MyData/Assets';
import Debts from '../components/MyData/Debts';
import Goals from '../components/MyData/Goals';
import Transactions from '../components/MyData/Transactions';
import Investments from '../components/MyData/Investments';


function MyDataModule() {
  const [tab, setTab] = React.useState(0);

  return (
    <div className="container">
      <h1>💰 Personal Finance Calculators</h1>
      <Tabs value={tab} onChange={(e, val) => setTab(val)} centered>
        <Tab label="Assets" />
        <Tab label="Debts" />
        <Tab label="Goals" />
        <Tab label="Transactions"/>
        <Tab label="Investments"/>
      </Tabs>
      <div className="tab-content">
        {tab === 0 && <Assets />}
        {tab === 1 && <Debts />}
        {tab === 2 && <Goals />}
        {tab === 3 && <Transactions />}
        {tab === 4 && <Investments />}
      </div>
    </div>
  );
}

export default MyDataModule;