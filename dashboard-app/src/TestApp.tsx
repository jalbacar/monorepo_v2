import React from 'react';

const TestApp: React.FC = () => {
  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <h1>Dashboard Test</h1>
      <p>Si ves esto, React está funcionando correctamente.</p>
      <button onClick={() => alert('¡Funciona!')}>
        Hacer clic aquí
      </button>
    </div>
  );
};

export default TestApp;