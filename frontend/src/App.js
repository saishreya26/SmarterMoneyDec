import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import FinancialPath from './pages/FinancialPath';
import FinancialLiteracy from './pages/FinancialLiteracy';
import MoneyMatters from './pages/MoneyMatters';
import './App.css';
import Chatbot from './components/Chatbot';
import Calculators from './pages/Calculators';
import StockAnalyzer from './pages/StockAnalyzer';
import ChatbotWidget from './components/ChatbotWidget';
import Register from './pages/Register';
import Login from './pages/Login';
import MyDataModule from './pages/MyDataModule';
import LoginWidget from './components/LoginWidget';
import Recommendations from './pages/Recommendations';
import Dashboard from './pages/Dashboard';
import DashboardLit from "./components/Literacy/DashboardLit";
import ContentViewer from "./components/Literacy/ContentViewer";
import LearningModule from "./components/Literacy/LearningModule";
import ForgotPassword from "./pages/ForgotPassword";


function App() {
  return (
    <Router>
      <Navbar />
      <div className="main-content">
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Home />} />
          <Route path="/financial-path" element={<FinancialPath />} />
          <Route path="/financial-literacy" element={<FinancialLiteracy />} />
          <Route path="/money-matters" element={<MoneyMatters />} />
          <Route path="/chatbot" element={<Chatbot />} />
          <Route path="/calculators" element={<Calculators />} />
          <Route path="/stock-analyzer" element={<StockAnalyzer/>} />
          <Route path="/my-data" element={<MyDataModule/>} />
          <Route path="/recommendations" element={<Recommendations />} />
          <Route path="/dashboard_summary" element={<Dashboard />} />
          <Route path="/financial-literacy/dashboard" element={<DashboardLit />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/content/:id" element={<ContentViewer />} />
        <Route path="/module/:moduleId" element={<LearningModule />} />
        </Routes>
        <ChatbotWidget />
        <LoginWidget />
      </div>
    </Router>
  );
}

export default App;
