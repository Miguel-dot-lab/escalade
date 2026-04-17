import React from 'react';

// Chaves protegidas por crases para evitar o erro de string do terminal
const SUPABASE_URL = `https://qxrojsxauojqopfsiivv.supabase.co`;
const SUPABASE_ANON_KEY = `sb_publishable_LWe5wcIrUUlDwZLBnDNKIg_CFn2WbVj`;

const App = () => {
  return (
    <div style={{ 
      backgroundColor: 'black', 
      color: 'white', 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      fontFamily: 'sans-serif' 
    }}>
      <h1 style={{ 
        fontSize: '64px', 
        fontWeight: '900', 
        fontStyle: 'italic', 
        letterSpacing: '-0.05em',
        margin: 0 
      }}>
        SCALADE
      </h1>
      <p style={{ 
        color: '#52525b', 
        fontSize: '10px', 
        fontWeight: 'bold', 
        letterSpacing: '0.5em', 
        marginTop: '10px',
        textTransform: 'uppercase'
      }}>
        The Next Scale | Status: Ativo
      </p>
    </div>
  );
};

export default App;