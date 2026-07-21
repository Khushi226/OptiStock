import React, { useState } from 'react';
import { predictDemand } from '../services/forecastService';

const DemandForecast = () => {
  const [formData, setFormData] = useState({
    product: 'Milk',
    brand: 'Amul',
    store_id: 'S101',
    selling_price_inr: 60.0,
    opening_stock: 100,
    day_of_week: 2,
    month: 5,
    day: 20,
    lag_1: 45.0,
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await predictDemand(formData);
      if (data.status === 'success') {
        setResult(data.predicted_demand);
      } else {
        setError(data.message || 'Error occurred while fetching prediction');
      }
    } catch (err) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: '2rem auto', padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2>Dairy Demand Forecasting</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Product:</label>
          <input type="text" name="product" value={formData.product} onChange={handleChange} required />
        </div>
        <div>
          <label>Brand:</label>
          <input type="text" name="brand" value={formData.brand} onChange={handleChange} required />
        </div>
        <div>
          <label>Store ID:</label>
          <input type="text" name="store_id" value={formData.store_id} onChange={handleChange} required />
        </div>
        <div>
          <label>Selling Price (INR):</label>
          <input type="number" step="0.01" name="selling_price_inr" value={formData.selling_price_inr} onChange={handleChange} required />
        </div>
        <div>
          <label>Opening Stock:</label>
          <input type="number" name="opening_stock" value={formData.opening_stock} onChange={handleChange} required />
        </div>
        <div>
          <label>Day of Week (1-7):</label>
          <input type="number" name="day_of_week" value={formData.day_of_week} onChange={handleChange} required />
        </div>
        <div>
          <label>Month (1-12):</label>
          <input type="number" name="month" value={formData.month} onChange={handleChange} required />
        </div>
        <div>
          <label>Day (1-31):</label>
          <input type="number" name="day" value={formData.day} onChange={handleChange} required />
        </div>
        <div>
          <label>Lag 1 Demand:</label>
          <input type="number" step="0.01" name="lag_1" value={formData.lag_1} onChange={handleChange} required />
        </div>

        <button type="submit" disabled={loading} style={{ marginTop: '1rem', padding: '0.5rem 1rem' }}>
          {loading ? 'Predicting...' : 'Get Forecast'}
        </button>
      </form>

      {/* Output Section */}
      {result !== null && (
        <div style={{ marginTop: '1.5rem', padding: '1rem', backgroundColor: '#e6ffe6', borderRadius: '5px' }}>
          <h3>Predicted Demand: <strong>{result} units</strong></h3>
        </div>
      )}

      {error && (
        <div style={{ marginTop: '1.5rem', padding: '1rem', backgroundColor: '#ffe6e6', color: 'red', borderRadius: '5px' }}>
          <p><strong>Error:</strong> {error}</p>
        </div>
      )}
    </div>
  );
};

export default DemandForecast;