import React from 'react';
import { NhostProvider, useAuthenticationStatus } from '@nhost/react';
import nhost from './nhostClient';
import AuthForm from './components/AuthForm';
import ChatList from './components/ChatList';

function AuthGate() {
  const { isAuthenticated, isLoading, error } = useAuthenticationStatus();
  
  console.log('👀 Auth status:', { 
    isAuthenticated, 
    isLoading, 
    error,
    // Additional debugging info
    hasUser: !!nhost.auth.getUser(),
    hasToken: !!nhost.auth.getAccessToken()
  });

  // ✅ Add timeout handling for stuck loading state
  const [timeoutReached, setTimeoutReached] = React.useState(false);
  
  React.useEffect(() => {
    // If loading takes more than 10 seconds, something is wrong
    const timeout = setTimeout(() => {
      if (isLoading) {
        console.error('❌ Authentication timeout - forcing error state');
        setTimeoutReached(true);
      }
    }, 10000);
    
    return () => clearTimeout(timeout);
  }, [isLoading]);

  // Show loading spinner
  if (isLoading && !timeoutReached) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        flexDirection: 'column',
        fontFamily: 'Arial, sans-serif'
      }}>
        <div style={{ fontSize: '48px', marginBottom: '20px' }}>⏳</div>
        <div>Connecting to Nhost...</div>
        <div style={{ fontSize: '12px', color: '#666', marginTop: '10px' }}>
          {nhost.auth.url}
        </div>
      </div>
    );
  }

  // Show error state if timeout reached or there's an error
  if (error || timeoutReached) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        flexDirection: 'column',
        fontFamily: 'Arial, sans-serif',
        padding: '20px'
      }}>
        <div style={{ fontSize: '48px', marginBottom: '20px' }}>❌</div>
        <div style={{ color: 'red', textAlign: 'center' }}>
          <h3>Connection Error</h3>
          <p>{error?.message || 'Unable to connect to Nhost backend'}</p>
          <p style={{ fontSize: '12px', color: '#666' }}>
            Auth URL: {nhost.auth.url}
          </p>
          <button 
            onClick={() => window.location.reload()} 
            style={{
              marginTop: '20px',
              padding: '10px 20px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return isAuthenticated ? <ChatList /> : <AuthForm />;
}

export default function App() {
  return (
    <NhostProvider nhost={nhost}>
      <div className="App">
        <AuthGate />
      </div>
    </NhostProvider>
  );
}
