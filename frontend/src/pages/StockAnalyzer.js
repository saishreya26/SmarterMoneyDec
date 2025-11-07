import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { TrendingUp, DollarSign, Activity, AlertCircle, Search, Loader } from 'lucide-react';

const API_URL = 'http://localhost:5000/api';

export default function App() {
  const [dataSource, setDataSource] = useState('stock');
  const [ticker, setTicker] = useState('AAPL.US');
  const [fundName, setFundName] = useState('');
  const [schemes, setSchemes] = useState([]);
  const [selectedScheme, setSelectedScheme] = useState(null);
  const [startDate, setStartDate] = useState('2023-01-01');
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);
  const [predictionDays, setPredictionDays] = useState(30);
  const [loading, setLoading] = useState(false);
  const [searching, setSearching] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const searchMutualFunds = async () => {
    if (fundName.length < 3) {
      setError('Fund name must be at least 3 characters');
      return;
    }

    setSearching(true);
    setError(null);

    try {
      const response = await fetch(`${API_URL}/search-mutual-funds`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fund_name: fundName })
      });

      const data = await response.json();

      if (data.success) {
        setSchemes(data.schemes);
        if (data.schemes.length > 0) {
          setSelectedScheme(data.schemes[0]);
        }
      } else {
        setError(data.message || 'No matching funds found');
        setSchemes([]);
      }
    } catch (err) {
      setError('Error searching mutual funds: ' + err.message);
      setSchemes([]);
    } finally {
      setSearching(false);
    }
  };

  const runAnalysis = async () => {
    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const payload = {
        type: dataSource,
        start_date: startDate,
        end_date: endDate,
        prediction_days: predictionDays
      };

      if (dataSource === 'stock') {
        payload.ticker = ticker;
      } else {
        if (!selectedScheme) {
          setError('Please select a mutual fund');
          setLoading(false);
          return;
        }
        payload.scheme_code = selectedScheme.code;
        payload.scheme_name = selectedScheme.name;
      }

      const response = await fetch(`${API_URL}/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (data.success) {
        setResults(data);
        setActiveTab('overview');
      } else {
        setError(data.error || 'Analysis failed');
      }
    } catch (err) {
      setError('Error running analysis: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const prepareCombinedData = () => {
    if (!results) return [];

    const historical = results.historical_data;
    const future = results.future_predictions;

    const historicalData = historical.dates.slice(-60).map((date, idx) => ({
      date: new Date(date).toLocaleDateString(),
      Historical: historical.close[historical.close.length - 60 + idx],
      Predicted: null
    }));

    const futureData = future.dates.map((date, idx) => ({
      date: new Date(date).toLocaleDateString(),
      Historical: null,
      Predicted: future.values[idx]
    }));

    return [...historicalData, ...futureData];
  };

  const prepareTestData = () => {
    if (!results) return [];
    const test = results.test_predictions;
    return test.dates.map((date, idx) => ({
      date: new Date(date).toLocaleDateString(),
      Actual: test.actual[idx],
      Predicted: test.predicted[idx]
    }));
  };

  const prepareTechnicalData = () => {
    if (!results) return [];
    const tech = results.technical_data;
    return tech.dates.map((date, idx) => ({
      date: new Date(date).toLocaleDateString(),
      Close: tech.close[idx],
      MA20: tech.ma_20[idx],
      BBUpper: tech.bb_upper[idx],
      BBLower: tech.bb_lower[idx],
      RSI: tech.rsi[idx],
      MACD: tech.macd[idx]
    }));
  };

  return (
    <div style={styles.container}>
      <style>{customStyles}</style>

      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerContent}>
          <h1 style={styles.headerTitle}>📈 Stock & Mutual Fund Predictor</h1>
          <p style={styles.headerSubtitle}>AI-Powered Price Prediction with Advanced ML Models</p>
        </div>
      </div>

      <div style={styles.mainContent}>
        <div style={styles.gridContainer}>
          {/* Sidebar */}
          <div style={styles.sidebar}>
            <div className="stock-analyzer" style={styles.sidebarContent}>
              <h2 style={styles.sectionTitle}>Configuration</h2>

              <div className="form-row" style={styles.formGroup}>
                <label style={styles.label}>Data Source</label>
                <select
                  value={dataSource}
                  onChange={(e) => setDataSource(e.target.value)}
                  style={styles.select}
                >
                  <option value="stock">Stock (Stooq)</option>
                  <option value="mutual_fund">Mutual Fund</option>
                </select>
              </div>

              {dataSource === 'stock' && (
                <div className="form-row" style={styles.formGroup}>
                  <label style={styles.label}>Stock Ticker</label>
                  <input
                    type="text"
                    value={ticker}
                    onChange={(e) => setTicker(e.target.value)}
                    placeholder="e.g., AAPL.US"
                    style={styles.input}
                  />
                  <p style={styles.hint}>Format: SYMBOL.US</p>
                </div>
              )}

              {dataSource === 'mutual_fund' && (
                <div className="form-row" style={styles.formGroup}>
                  <label style={styles.label}>Mutual Fund Name</label>
                  <div style={styles.searchContainer}>
                    <input
                      type="text"
                      value={fundName}
                      onChange={(e) => setFundName(e.target.value)}
                      placeholder="e.g., HDFC Top 100"
                      style={{...styles.input, flex: 1}}
                    />
                    <button
                      onClick={searchMutualFunds}
                      disabled={searching}
                      style={styles.searchButton}
                    >
                      {searching ? <Loader className="spin" size={20} /> : <Search size={20} />}
                    </button>
                  </div>

                  {schemes.length > 0 && (
                    <select
                      value={selectedScheme ? selectedScheme.code : ''}
                      onChange={(e) => {
                        const scheme = schemes.find(s => s.code === e.target.value);
                        setSelectedScheme(scheme);
                      }}
                      style={{...styles.select, marginTop: '0.5rem'}}
                    >
                      {schemes.map(scheme => (
                        <option key={scheme.code} value={scheme.code}>
                          {scheme.name.substring(0, 50)}...
                        </option>
                      ))}
                    </select>
                  )}

                  {selectedScheme && (
                    <div style={styles.navInfo}>
                      Current NAV: ₹{selectedScheme.nav}
                    </div>
                  )}
                </div>
              )}

              <div className="form-row" style={styles.formGroup}>
                <label style={styles.label}>Start Date</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  style={styles.input}
                />
              </div>

              <div className="form-row" style={styles.formGroup}>
                <label style={styles.label}>End Date</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  style={styles.input}
                />
              </div>

              <div className="form-row" style={styles.formGroup}>
                <label style={styles.label}>Days to Predict: {predictionDays}</label>
                <input
                  type="range"
                  min="7"
                  max="60"
                  value={predictionDays}
                  onChange={(e) => setPredictionDays(parseInt(e.target.value))}
                  style={styles.slider}
                />
              </div>

              <button
                onClick={runAnalysis}
                disabled={loading}
                style={{...styles.button, ...(loading ? styles.buttonDisabled : {})}}
              >
                {loading ? (
                  <span style={styles.buttonContent}>
                    <Loader className="spin" size={20} />
                    <span style={{marginLeft: '0.5rem'}}>Analyzing...</span>
                  </span>
                ) : (
                  'Run Analysis'
                )}
              </button>

              <div style={styles.infoBox}>
                <p style={styles.infoTitle}>About</p>
                <p style={styles.infoText}>Uses ML models: Random Forest, Gradient Boosting, XGBoost, and Ensemble for high-accuracy predictions.</p>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div style={styles.mainPanel}>
            {error && (
              <div style={styles.errorBox}>
                <AlertCircle style={styles.errorIcon} size={24} />
                <div>
                  <p style={styles.errorTitle}>Error</p>
                  <p style={styles.errorText}>{error}</p>
                </div>
              </div>
            )}

            {!results && !loading && !error && (
              <div className="stock-analyzer" style={styles.emptyState}>
                <TrendingUp size={64} style={styles.emptyIcon} />
                <h3 style={styles.emptyTitle}>Get Started</h3>
                <p style={styles.emptyText}>Configure your analysis parameters and click "Run Analysis" to begin</p>
              </div>
            )}

            {results && (
              <>
                <div style={styles.tabContainer}>
                  {['overview', 'models', 'predictions', 'technical'].map(tab => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      style={{
                        ...styles.tab,
                        ...(activeTab === tab ? styles.tabActive : {})
                      }}
                    >
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  ))}
                </div>

                {activeTab === 'overview' && (
                  <div>
                    <div style={styles.metricsGrid}>
                      <div style={{...styles.metricCard, background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)'}}>
                        <div style={styles.metricHeader}>
                          <span style={styles.metricLabel}>Current Price</span>
                          <DollarSign size={24} style={styles.metricIcon} />
                        </div>
                        <div style={styles.metricValue}>{results.currency_symbol}{results.performance.end_price.toFixed(2)}</div>
                        <div style={{...styles.metricChange, color: results.performance.returns >= 0 ? '#d4edda' : '#f8d7da'}}>
                          {results.performance.returns >= 0 ? '+' : ''}{results.performance.returns.toFixed(2)}%
                        </div>
                      </div>

                      <div style={{...styles.metricCard, background: 'linear-gradient(135deg, #fd7e14 0%, #dc3545 100%)'}}>
                        <div style={styles.metricHeader}>
                          <span style={styles.metricLabel}>Volatility</span>
                          <Activity size={24} style={styles.metricIcon} />
                        </div>
                        <div style={styles.metricValue}>{results.performance.volatility.toFixed(2)}%</div>
                      </div>

                      <div style={{...styles.metricCard, background: 'linear-gradient(135deg, #007bff 0%, #6610f2 100%)'}}>
                        <div style={styles.metricHeader}>
                          <span style={styles.metricLabel}>Sharpe Ratio</span>
                          <TrendingUp size={24} style={styles.metricIcon} />
                        </div>
                        <div style={styles.metricValue}>{results.performance.sharpe_ratio.toFixed(2)}</div>
                      </div>

                      <div style={{...styles.metricCard, background: 'linear-gradient(135deg, #e83e8c 0%, #dc3545 100%)'}}>
                        <div style={styles.metricHeader}>
                          <span style={styles.metricLabel}>Max Drawdown</span>
                          <AlertCircle size={24} style={styles.metricIcon} />
                        </div>
                        <div style={styles.metricValue}>{results.performance.max_drawdown.toFixed(2)}%</div>
                      </div>
                    </div>

                    <div className="stock-analyzer chart-container">
                      <h3 style={styles.chartTitle}>Price History</h3>
                      <div style={{width: '100%', height: '450px', marginTop: '1rem'}}>
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={prepareCombinedData()} margin={{ top: 10, right: 30, left: 0, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="date" angle={-45} textAnchor="end" height={80} />
                            <YAxis />
                            <Tooltip />
                            <Legend wrapperStyle={{ paddingTop: '20px' }} />
                            <Line type="monotone" dataKey="Historical" stroke="#007bff" strokeWidth={2} dot={false} />
                            <Line type="monotone" dataKey="Predicted" stroke="#dc3545" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'models' && (
                  <div>
                    <div className="stock-analyzer">
                      <h3 style={styles.chartTitle}>
                        Best Model: <span style={{color: '#007bff'}}>{results.best_model}</span>
                      </h3>
                      <div className="data-table">
                        <table>
                          <thead>
                            <tr>
                              <th>Model</th>
                              <th>R² Score</th>
                              <th>RMSE</th>
                              <th>Accuracy</th>
                              <th>MAPE</th>
                            </tr>
                          </thead>
                          <tbody>
                            {Object.entries(results.model_results).map(([name, metrics]) => (
                              <tr key={name} style={name === results.best_model ? {backgroundColor: '#e7f3ff'} : {}}>
                                <td style={{fontWeight: name === results.best_model ? 'bold' : 'normal'}}>{name}</td>
                                <td>{metrics.r2.toFixed(4)}</td>
                                <td>{metrics.rmse.toFixed(4)}</td>
                                <td>{metrics.accuracy.toFixed(2)}%</td>
                                <td>{metrics.mape.toFixed(2)}%</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <div className="stock-analyzer chart-container" style={{marginTop: '1.5rem'}}>
                      <h3 style={styles.chartTitle}>Test Set: Actual vs Predicted</h3>
                      <div style={{width: '100%', height: '450px', marginTop: '1rem'}}>
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={prepareTestData()} margin={{ top: 10, right: 30, left: 0, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="date" angle={-45} textAnchor="end" height={80} />
                            <YAxis />
                            <Tooltip />
                            <Legend wrapperStyle={{ paddingTop: '20px' }} />
                            <Line type="monotone" dataKey="Actual" stroke="#007bff" strokeWidth={2} />
                            <Line type="monotone" dataKey="Predicted" stroke="#dc3545" strokeWidth={2} strokeDasharray="5 5" />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'predictions' && (
                  <div>
                    <div className="stock-analyzer chart-container" style={{marginBottom: '4rem', paddingBottom: '2rem'}}>
                      <h3 style={styles.chartTitle}>{predictionDays}-Day Price Forecast</h3>
                      <div style={{width: '100%', height: '500px', marginTop: '1rem'}}>
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={prepareCombinedData()} margin={{ top: 10, right: 30, left: 0, bottom: 100 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis
                              dataKey="date"
                              angle={-45}
                              textAnchor="end"
                              height={100}
                              interval={5}
                              style={{fontSize: '11px'}}
                            />
                            <YAxis />
                            <Tooltip />
                            <Legend wrapperStyle={{ paddingTop: '30px' }} />
                            <Area type="monotone" dataKey="Historical" stroke="#007bff" fill="#007bff" fillOpacity={0.3} />
                            <Area type="monotone" dataKey="Predicted" stroke="#dc3545" fill="#dc3545" fillOpacity={0.2} />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="stock-analyzer" style={{marginTop: '4rem', paddingTop: '2rem', clear: 'both'}}>
                      <h3 style={{...styles.chartTitle, marginBottom: '1.5rem', paddingTop: '1rem'}}>Prediction Summary</h3>
                      <div style={styles.summaryGrid}>
                        <div style={styles.summaryCard}>
                          <p style={styles.summaryLabel}>Current Price</p>
                          <p style={styles.summaryValue}>
                            {results.currency_symbol}{results.performance.end_price.toFixed(2)}
                          </p>
                        </div>
                        <div style={styles.summaryCard}>
                          <p style={styles.summaryLabel}>Predicted Price</p>
                          <p style={styles.summaryValue}>
                            {results.currency_symbol}{results.future_predictions.values[results.future_predictions.values.length - 1].toFixed(2)}
                          </p>
                        </div>
                        <div style={styles.summaryCard}>
                          <p style={styles.summaryLabel}>Avg Predicted</p>
                          <p style={styles.summaryValue}>
                            {results.currency_symbol}{(results.future_predictions.values.reduce((a, b) => a + b, 0) / results.future_predictions.values.length).toFixed(2)}
                          </p>
                        </div>
                        <div style={styles.summaryCard}>
                          <p style={styles.summaryLabel}>Expected Change</p>
                          <p style={{
                            ...styles.summaryValue,
                            color: results.future_predictions.values[results.future_predictions.values.length - 1] >= results.performance.end_price ? '#28a745' : '#dc3545'
                          }}>
                            {(((results.future_predictions.values[results.future_predictions.values.length - 1] - results.performance.end_price) / results.performance.end_price) * 100).toFixed(2)}%
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'technical' && (
                  <div>
                    <div className="stock-analyzer chart-container" style={{marginBottom: '3rem'}}>
                      <h3 style={styles.chartTitle}>Price & Moving Averages</h3>
                      <div style={{width: '100%', height: '400px', marginTop: '1rem', paddingBottom: '2rem'}}>
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={prepareTechnicalData()} margin={{ top: 10, right: 30, left: 0, bottom: 100 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis
                              dataKey="date"
                              angle={-45}
                              textAnchor="end"
                              height={100}
                              interval={5}
                              style={{fontSize: '11px'}}
                            />
                            <YAxis />
                            <Tooltip />
                            <Legend wrapperStyle={{ paddingTop: '30px' }} />
                            <Line type="monotone" dataKey="Close" stroke="#002147" strokeWidth={2} dot={false} />
                            <Line type="monotone" dataKey="MA20" stroke="#007bff" strokeWidth={1} dot={false} />
                            <Line type="monotone" dataKey="BBUpper" stroke="#6c757d" strokeDasharray="3 3" dot={false} />
                            <Line type="monotone" dataKey="BBLower" stroke="#6c757d" strokeDasharray="3 3" dot={false} />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="stock-analyzer chart-container" style={{marginTop: '3rem', marginBottom: '3rem'}}>
                      <h3 style={styles.chartTitle}>RSI (Relative Strength Index)</h3>
                      <div style={{width: '100%', height: '300px', marginTop: '1rem', paddingBottom: '2rem'}}>
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={prepareTechnicalData()} margin={{ top: 10, right: 30, left: 0, bottom: 100 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis
                              dataKey="date"
                              angle={-45}
                              textAnchor="end"
                              height={100}
                              interval={5}
                              style={{fontSize: '11px'}}
                            />
                            <YAxis domain={[0, 100]} />
                            <Tooltip />
                            <Legend wrapperStyle={{ paddingTop: '30px' }} />
                            <Line type="monotone" dataKey="RSI" stroke="#6610f2" strokeWidth={2} dot={false} />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="stock-analyzer chart-container" style={{marginTop: '3rem', marginBottom: '3rem'}}>
                      <h3 style={styles.chartTitle}>MACD</h3>
                      <div style={{width: '100%', height: '300px', marginTop: '1rem', paddingBottom: '2rem'}}>
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={prepareTechnicalData()} margin={{ top: 10, right: 30, left: 0, bottom: 100 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis
                              dataKey="date"
                              angle={-45}
                              textAnchor="end"
                              height={100}
                              interval={5}
                              style={{fontSize: '11px'}}
                            />
                            <YAxis />
                            <Tooltip />
                            <Legend wrapperStyle={{ paddingTop: '30px' }} />
                            <Line type="monotone" dataKey="MACD" stroke="#fd7e14" strokeWidth={2} dot={false} />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div style={{...styles.summaryGrid, marginTop: '3rem'}}>
                      <div className="stock-analyzer" style={{padding: '1rem'}}>
                        <p style={styles.summaryLabel}>RSI</p>
                        <p style={styles.summaryValue}>{results.technical_data.current_rsi.toFixed(2)}</p>
                        <p style={{fontSize: '0.75rem', color: '#6c757d', marginTop: '0.25rem'}}>
                          {results.technical_data.current_rsi > 70 ? 'Overbought' : results.technical_data.current_rsi < 30 ? 'Oversold' : 'Neutral'}
                        </p>
                      </div>
                      <div className="stock-analyzer" style={{padding: '1rem'}}>
                        <p style={styles.summaryLabel}>MACD</p>
                        <p style={styles.summaryValue}>{results.technical_data.current_macd.toFixed(2)}</p>
                      </div>
                      <div className="stock-analyzer" style={{padding: '1rem'}}>
                        <p style={styles.summaryLabel}>20-Day MA</p>
                        <p style={styles.summaryValue}>
                          {results.currency_symbol}{results.technical_data.current_ma_20.toFixed(2)}
                        </p>
                      </div>
                      <div className="stock-analyzer" style={{padding: '1rem'}}>
                        <p style={styles.summaryLabel}>Volatility</p>
                        <p style={styles.summaryValue}>{results.technical_data.current_volatility.toFixed(2)}</p>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const customStyles = `
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  .spin {
    animation: spin 1s linear infinite;
  }
`;

const styles = {
  container: {
    minHeight: '100vh',
    background: '#f8f9fa',
  },
  header: {
    background: '#002147',
    color: '#fff',
    padding: '2rem 1rem',
    boxShadow: '0 2px 8px rgba(0,33,71,0.15)',
  },
  headerContent: {
    maxWidth: '1400px',
    margin: '0 auto',
  },
  headerTitle: {
    fontSize: '2rem',
    fontWeight: 'bold',
    marginBottom: '0.5rem',
    margin: 0,
  },
  headerSubtitle: {
    color: '#ccc',
    fontSize: '1rem',
    margin: 0,
  },
  mainContent: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '2rem 1rem',
  },
  gridContainer: {
    display: 'grid',
    gridTemplateColumns: '300px 1fr',
    gap: '1.5rem',
  },
  sidebar: {
    position: 'sticky',
    top: '1rem',
    alignSelf: 'start',
  },
  sidebarContent: {
    padding: '2rem',
  },
  mainPanel: {
    minHeight: '400px',
  },
  sectionTitle: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#002147',
    marginBottom: '1.5rem',
    marginTop: 0,
  },
  formGroup: {
    marginBottom: '1.5rem',
  },
  label: {
    display: 'block',
    fontSize: '0.875rem',
    fontWeight: '500',
    color: '#002147',
    marginBottom: '0.5rem',
  },
  input: {
    width: '100%',
    padding: '0.65rem',
    border: '1px solid #ccc',
    borderRadius: '4px',
    fontSize: '0.95rem',
    boxSizing: 'border-box',
  },
  select: {
    width: '100%',
    padding: '0.65rem',
    border: '1px solid #ccc',
    borderRadius: '4px',
    fontSize: '0.95rem',
    boxSizing: 'border-box',
  },
  searchContainer: {
    display: 'flex',
    gap: '0.5rem',
  },
  searchButton: {
    padding: '0.65rem 1rem',
    background: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  slider: {
    width: '100%',
  },
  button: {
    width: '100%',
    padding: '0.75rem 1.5rem',
    background: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '1rem',
    transition: 'background 0.3s',
  },
  buttonDisabled: {
    background: '#6c757d',
    cursor: 'not-allowed',
  },
  buttonContent: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  hint: {
    fontSize: '0.75rem',
    color: '#6c757d',
    marginTop: '0.25rem',
    margin: 0,
  },
  navInfo: {
    marginTop: '0.5rem',
    padding: '0.5rem',
    background: '#e7f3ff',
    borderRadius: '4px',
    fontSize: '0.875rem',
    color: '#002147',
  },
  infoBox: {
    marginTop: '1.5rem',
    padding: '1rem',
    background: '#e7f3ff',
    borderRadius: '8px',
  },
  infoTitle: {
    fontWeight: 'bold',
    color: '#002147',
    marginBottom: '0.5rem',
    margin: 0,
  },
  infoText: {
    fontSize: '0.875rem',
    color: '#002147',
    lineHeight: '1.5',
    margin: 0,
  },
  errorBox: {
    marginBottom: '1.5rem',
    background: '#f8d7da',
    border: '1px solid #f5c6cb',
    borderRadius: '8px',
    padding: '1rem',
    display: 'flex',
    gap: '1rem',
  },
  errorIcon: {
    color: '#721c24',
    flexShrink: 0,
  },
  errorTitle: {
    fontWeight: 'bold',
    color: '#721c24',
    marginBottom: '0.25rem',
    margin: 0,
  },
  errorText: {
    color: '#721c24',
    margin: 0,
  },
  emptyState: {
    padding: '4rem 2rem',
    textAlign: 'center',
  },
  emptyIcon: {
    color: '#ccc',
    margin: '0 auto 1rem',
  },
  emptyTitle: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#002147',
    marginBottom: '0.5rem',
    margin: 0,
  },
  emptyText: {
    color: '#6c757d',
    margin: 0,
  },
  tabContainer: {
    display: 'flex',
    gap: '0.5rem',
    background: '#fff',
    borderRadius: '8px',
    padding: '0.5rem',
    boxShadow: '0 0 15px rgba(0,33,71,0.1)',
    marginBottom: '1.5rem',
  },
  tab: {
    flex: 1,
    padding: '0.75rem 1rem',
    background: 'transparent',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: '500',
    color: '#6c757d',
    transition: 'all 0.3s',
  },
  tabActive: {
    background: '#007bff',
    color: '#fff',
  },
  metricsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem',
    marginBottom: '1.5rem',
  },
  metricCard: {
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    color: '#fff',
  },
  metricHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '0.5rem',
  },
  metricLabel: {
    fontSize: '0.875rem',
    fontWeight: '500',
    opacity: 0.9,
  },
  metricIcon: {
    opacity: 0.8,
  },
  metricValue: {
    fontSize: '2rem',
    fontWeight: 'bold',
    marginBottom: '0.25rem',
  },
  metricChange: {
    fontSize: '0.875rem',
    fontWeight: '500',
  },
  chartTitle: {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    color: '#002147',
    marginBottom: '1rem',
    marginTop: 0,
  },
  summaryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '1rem',
  },
  summaryCard: {
    padding: '1rem',
    background: '#f8f9fa',
    borderRadius: '8px',
    border: '1px solid #dee2e6',
  },
  summaryLabel: {
    fontSize: '0.875rem',
    color: '#6c757d',
    marginBottom: '0.5rem',
    margin: 0,
  },
  summaryValue: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#002147',
    margin: 0,
  },
}