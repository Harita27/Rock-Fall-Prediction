import React, { useState } from 'react';

function PredictionForm() {
  const [result, setResult] = useState(null);

  const handlePredict = async () => {
    const payload = {
      rainfall_mm: 50,
      temp_C: 25,
      slope_angle_deg: 30,
      terrain_roughness: 0.3,
      vibration: 0.5,
      displacement: 1.0
    };

    try {
      const response = await fetch('http://127.0.0.1:8000/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <div>
      <button onClick={handlePredict}>Get Prediction</button>
      {result && <pre>{JSON.stringify(result, null, 2)}</pre>}
    </div>
  );
}

export default PredictionForm;
