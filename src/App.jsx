import React from 'react'
import './App.css'

function App() {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'Arial' }}>
      <h1>Hello, World!</h1>
      <p>This is my first React website hosted on GitHub.</p>
      
      <button 
        style={{ padding: '10px 20px', cursor: 'pointer' }}
        onClick={() => alert('Welcome to my React App!')}
      >
        Click Me!
      </button>
    </div>
  )
}

export default App