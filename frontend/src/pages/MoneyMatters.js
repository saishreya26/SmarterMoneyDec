import React, { useState, useEffect } from 'react';

const API_BASE_URL = 'http://localhost:5000/api';

export default function FinancialDashboard() {
  const [metalPrices, setMetalPrices] = useState(null);
  const [news, setNews] = useState({ worldwide: [], india: [] });
  const [loading, setLoading] = useState(true);
  const [selectedCarat, setSelectedCarat] = useState('24 Carat');
  const [selectedCity, setSelectedCity] = useState('Bangalore');
  const [newsRegion, setNewsRegion] = useState('Both');

  const cities = ['Bangalore', 'Mumbai', 'Delhi', 'Chennai', 'Kolkata', 'Hyderabad'];
  const carats = ['24 Carat', '22 Carat', '18 Carat'];

  const fetchMetalPrices = async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/metal-prices?city=${selectedCity}&carat=${selectedCarat}`
      );
      const data = await response.json();
      setMetalPrices(data);
    } catch (error) {
      console.error('Error fetching metal prices:', error);
    }
  };

  const fetchNews = async (region) => {
    try {
      const response = await fetch(`${API_BASE_URL}/news?region=${region}`);
      const data = await response.json();
      return data.articles || [];
    } catch (error) {
      console.error('Error fetching news:', error);
      return [];
    }
  };

  const loadAllData = async () => {
    setLoading(true);
    await fetchMetalPrices();

    const [worldwideNews, indiaNews] = await Promise.all([
      fetchNews('worldwide'),
      fetchNews('india'),
    ]);

    setNews({ worldwide: worldwideNews, india: indiaNews });
    setLoading(false);
  };

  useEffect(() => {
    loadAllData();
  }, [selectedCarat, selectedCity]);

  const getPurity = (carat) => {
    switch (carat) {
      case '24 Carat':
        return '99.9% Pure';
      case '22 Carat':
        return '91.67% Pure';
      case '18 Carat':
        return '75% Pure';
      default:
        return '';
    }
  };

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.spinner}></div>
        <p style={styles.loadingText}>Loading financial data...</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <div style={styles.headerTitle}>
            <span style={styles.icon}>📈</span>
            <h1 style={styles.title}>Financial Dashboard</h1>
          </div>
          <button onClick={loadAllData} style={styles.refreshButton}>
            🔄 Refresh
          </button>
        </div>
      </header>

      <div style={styles.mainContent}>
        {/* Controls */}
        <div style={styles.controlsCard}>
          <h3 style={styles.controlsTitle}>Settings</h3>
          <div style={styles.controlsGrid}>
            <div style={styles.controlGroup}>
              <label style={styles.label}>City</label>
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                style={styles.select}
              >
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>
            <div style={styles.controlGroup}>
              <label style={styles.label}>Gold Carat</label>
              <select
                value={selectedCarat}
                onChange={(e) => setSelectedCarat(e.target.value)}
                style={styles.select}
              >
                {carats.map((carat) => (
                  <option key={carat} value={carat}>
                    {carat}
                  </option>
                ))}
              </select>
            </div>
            <div style={styles.controlGroup}>
              <label style={styles.label}>News Region</label>
              <select
                value={newsRegion}
                onChange={(e) => setNewsRegion(e.target.value)}
                style={styles.select}
              >
                <option value="Worldwide">Worldwide</option>
                <option value="India">India</option>
                <option value="Both">Both</option>
              </select>
            </div>
          </div>
        </div>

        {/* Metal Prices */}
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>
            💰 Today's Precious Metal Prices ({selectedCity})
          </h2>
          <div style={styles.pricesGrid}>
            {/* Gold Card */}
            <div style={styles.goldCard}>
              <h3 style={styles.cardTitle}>🥇 Gold ({metalPrices?.gold?.carat})</h3>
              <div style={styles.priceBox}>
                <p style={styles.priceLabel}>Price per Gram</p>
                <p style={styles.priceValue}>
                  ₹{metalPrices?.gold?.price_per_gram.toLocaleString()}
                </p>
                <p style={styles.priceChange}>{metalPrices?.gold?.change}</p>
              </div>
              <div style={styles.priceBox}>
                <p style={styles.priceLabel}>Price per 10g</p>
                <p style={styles.priceValueSmall}>
                  ₹{metalPrices?.gold?.price_per_10g.toLocaleString()}
                </p>
              </div>
              <div style={styles.purityBox}>
                <p style={styles.purityText}>Purity: {getPurity(selectedCarat)}</p>
              </div>
              <p style={styles.timestamp}>
                Updated: {new Date(metalPrices?.gold?.updated).toLocaleString()}
              </p>
            </div>

            {/* Silver Card */}
            <div style={styles.silverCard}>
              <h3 style={styles.cardTitle}>🥈 Silver</h3>
              <div style={styles.priceBox}>
                <p style={styles.priceLabel}>Price per Gram</p>
                <p style={styles.priceValue}>
                  ₹{metalPrices?.silver?.price_per_gram.toLocaleString()}
                </p>
                <p style={styles.priceChange}>{metalPrices?.silver?.change}</p>
              </div>
              <div style={styles.priceBox}>
                <p style={styles.priceLabel}>Price per Kg</p>
                <p style={styles.priceValueSmall}>
                  ₹{metalPrices?.silver?.price_per_kg.toLocaleString()}
                </p>
              </div>
              <p style={styles.timestamp}>
                Updated: {new Date(metalPrices?.silver?.updated).toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        {/* News Section */}
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>📰 Latest Financial News</h2>

          {(newsRegion === 'Worldwide' || newsRegion === 'Both') && (
            <div style={styles.newsSection}>
              <h3 style={styles.newsRegionTitle}>🌍 Worldwide News</h3>
              <div style={styles.newsGrid}>
                {news.worldwide.slice(0, 5).map((article, index) => (
                  <div key={index} style={styles.newsCard}>
                    <h4 style={styles.newsTitle}>{article.title}</h4>
                    <p style={styles.newsDescription}>{article.description}</p>
                    <div style={styles.newsFooter}>
                      <span style={styles.newsSource}>{article.source.name}</span>
                      <span style={styles.newsDate}>
                        {new Date(article.publishedAt).toLocaleDateString()}
                      </span>
                    </div>
                    {article.url && article.url !== '#' && (
                      <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={styles.readMore}
                      >
                        Read more →
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}


        </div>

        {/* Footer */}
        <div style={styles.footer}>
          <p>⚠️ Disclaimer: This is for informational purposes only. Not financial advice.</p>
          <p>📍 Data Source: GoodReturns, NewsAPI</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f0f4f8',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  loadingContainer: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f4f8',
  },
  spinner: {
    width: '50px',
    height: '50px',
    border: '5px solid #e0e0e0',
    borderTop: '5px solid #4f46e5',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  loadingText: {
    marginTop: '20px',
    fontSize: '18px',
    color: '#374151',
  },
  header: {
    backgroundColor: '#ffffff',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    padding: '20px 0',
  },
  headerContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  icon: {
    fontSize: '32px',
  },
  title: {
    margin: 0,
    fontSize: '28px',
    color: '#1f2937',
  },
  refreshButton: {
    backgroundColor: '#4f46e5',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '8px',
    fontSize: '16px',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
  },
  mainContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px',
  },
  section: {
    marginBottom: '30px',
  },
  sectionTitle: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '20px',
  },
  controlsCard: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '24px',
    marginBottom: '30px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  },
  controlsTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: '16px',
  },
  controlsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
  },
  controlGroup: {
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#374151',
    marginBottom: '8px',
  },
  select: {
    padding: '10px',
    fontSize: '16px',
    borderRadius: '8px',
    border: '1px solid #d1d5db',
    backgroundColor: 'white',
    cursor: 'pointer',
  },
  pricesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '24px',
  },
  goldCard: {
    background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
    borderRadius: '12px',
    padding: '24px',
    color: 'white',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
  },
  silverCard: {
    background: 'linear-gradient(135deg, #9ca3af 0%, #6b7280 100%)',
    borderRadius: '12px',
    padding: '24px',
    color: 'white',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
  },
  cardTitle: {
    fontSize: '20px',
    fontWeight: '600',
    marginBottom: '16px',
  },
  priceBox: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: '8px',
    padding: '12px',
    marginBottom: '12px',
  },
  priceLabel: {
    fontSize: '14px',
    opacity: 0.9,
    margin: '0 0 8px 0',
  },
  priceValue: {
    fontSize: '32px',
    fontWeight: 'bold',
    margin: '0',
  },
  priceValueSmall: {
    fontSize: '24px',
    fontWeight: 'bold',
    margin: '0',
  },
  priceChange: {
    fontSize: '14px',
    marginTop: '4px',
  },
  purityBox: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: '8px',
    padding: '8px 12px',
    marginBottom: '12px',
  },
  purityText: {
    fontSize: '14px',
    margin: 0,
  },
  timestamp: {
    fontSize: '12px',
    opacity: 0.8,
    marginTop: '12px',
  },
  newsSection: {
    marginBottom: '30px',
  },
  newsRegionTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#374151',
    marginBottom: '16px',
  },
  newsGrid: {
    display: 'grid',
    gap: '16px',
  },
  newsCard: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '20px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    transition: 'box-shadow 0.3s',
  },
  newsTitle: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#1f2937',
    margin: '0 0 8px 0',
  },
  newsDescription: {
    fontSize: '14px',
    color: '#6b7280',
    margin: '0 0 12px 0',
    lineHeight: '1.5',
  },
  newsFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '12px',
    color: '#9ca3af',
    marginBottom: '8px',
  },
  newsSource: {
    fontWeight: '500',
  },
  newsDate: {},
  readMore: {
    color: '#4f46e5',
    fontSize: '14px',
    textDecoration: 'none',
    fontWeight: '500',
  },
  tableContainer: {
    backgroundColor: 'white',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  tableHeaderRow: {
    backgroundColor: '#f9fafb',
  },
  tableHeader: {
    padding: '12px 16px',
    textAlign: 'left',
    fontSize: '12px',
    fontWeight: '600',
    color: '#6b7280',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  tableRow: {
    borderTop: '1px solid #e5e7eb',
  },
  tableCell: {
    padding: '16px',
    fontSize: '14px',
    color: '#374151',
  },
  tableCellGreen: {
    padding: '16px',
    fontSize: '14px',
    color: '#10b981',
    fontWeight: '600',
  },
  footer: {
    textAlign: 'center',
    fontSize: '14px',
    color: '#6b7280',
    marginTop: '40px',
    padding: '20px',
  },
};
