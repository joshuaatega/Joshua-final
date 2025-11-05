import React from 'react';

const Home = () => (
  <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
    <h1 style={{ textAlign: 'center' }}>Shoe Database System</h1>

    {[ 
      { id: 1, name: 'Nike Air Max', price: 120 },
      { id: 2, name: 'Adidas Ultraboost', price: 180 },
      { id: 3, name: 'Puma RS-X', price: 100 }
    ].map(shoe => (
      <div 
        key={shoe.id} 
        style={{
          backgroundColor: '#f9f9f9',
          margin: '10px 0',
          padding: '15px',
          borderRadius: '8px',
          boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
        }}
      >
        <strong>{shoe.name}</strong> — ${shoe.price}
      </div>
    ))}
  </div>
);

export default Home;
