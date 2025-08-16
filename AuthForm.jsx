import React, { useEffect, useState } from 'react';
import { useSignInEmailPassword, useSignUpEmailPassword } from '@nhost/react';
import nhost from '../nhostClient';

const AuthForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const { 
    signInEmailPassword, 
    isLoading: signInLoading,
    isError: signInError,
    error: signInErrorDetails
  } = useSignInEmailPassword();
  
  const { 
    signUpEmailPassword,
    isLoading: signUpLoading,
    isError: signUpError,
    error: signUpErrorDetails
  } = useSignUpEmailPassword();

  // ✅ FIXED: Test connectivity properly
  useEffect(() => {
    const testConnectivity = async () => {
      try {
        console.log('🔍 Testing Nhost connectivity...');
        console.log('📍 Auth URL:', nhost.auth.url);
        console.log('📍 Storage URL:', nhost.storage.url);
        console.log('📍 GraphQL URL:', nhost.graphql.getUrl());
        
        // Test if auth service is reachable
        const response = await fetch(`${nhost.auth.url}/healthz`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        
        if (response.ok) {
          console.log('✅ Nhost auth service is reachable');
        } else {
          console.log('⚠️ Nhost auth service returned:', response.status);
        }
        
      } catch (err) {
        console.error('❌ Nhost connectivity test failed:', err);
        console.error('❌ This might be a CORS issue or network problem');
        
        // Additional debugging
        console.log('🔧 Debug info:');
        console.log('   - Subdomain:', 'bjssdemjcgorlviucwcd');
        console.log('   - Region:', 'ap-south-1');
        console.log('   - Full auth URL:', nhost.auth.url);
      }
    };

    testConnectivity();
  }, []);

  const handleSignIn = async () => {
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      console.log('🔑 Attempting sign in...');
      const result = await signInEmailPassword({ email, password });
      
      console.log('🔑 Sign in result:', result);
      
      if (result.isError) {
        setError(result.error?.message || 'Sign in failed');
      } else if (result.isSuccess) {
        setSuccess('Sign in successful!');
      }
    } catch (err) {
      console.error('❌ Sign in error:', err);
      setError('Network error. Please check your connection.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUp = async () => {
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters long');
      return;
    }

    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      console.log('📨 Attempting sign up...');
      const result = await signUpEmailPassword({ email, password });
      
      console.log('📨 Sign up result:', result);
      
      if (result.isError) {
        setError(result.error?.message || 'Sign up failed');
      } else if (result.isSuccess) {
        setSuccess('Account created! Please check your email to verify.');
        setEmail('');
        setPassword('');
      }
    } catch (err) {
      console.error('❌ Sign up error:', err);
      setError('Network error. Please check your connection.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id='main' style={{ maxWidth: '400px', margin: '50px auto', padding: '20px' }}>
      <h2>Sign In / Sign Up</h2>
      
      {/* Show current connection status */}
      <div style={{ 
        marginBottom: '20px', 
        padding: '10px', 
        backgroundColor: '#f8f9fa', 
        border: '1px solid #dee2e6',
        borderRadius: '4px',
        fontSize: '12px'
      }}>
        <div>🔗 Connected to: {nhost.auth.url.split('/v1')[0]}</div>
        <div>📍 Region: ap-south-1</div>
        <div>🏷️ Subdomain: bjssdemjcgorlviucwcd</div>
      </div>

      {error && (
        <div style={{
          padding: '10px',
          marginBottom: '15px',
          backgroundColor: '#f8d7da',
          color: '#721c24',
          border: '1px solid #f5c6cb',
          borderRadius: '4px'
        }}>
          ❌ {error}
        </div>
      )}

      {success && (
        <div style={{
          padding: '10px',
          marginBottom: '15px',
          backgroundColor: '#d4edda',
          color: '#155724',
          border: '1px solid #c3e6cb',
          borderRadius: '4px'
        }}>
          ✅ {success}
        </div>
      )}

      <input
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="Email"
        type="email"
        disabled={isLoading}
        style={{
          width: '100%',
          padding: '10px',
          marginBottom: '10px',
          border: '1px solid #ddd',
          borderRadius: '4px'
        }}
      />
      <input
        value={password}
        onChange={e => setPassword(e.target.value)}
        type="password"
        placeholder="Password (min 8 characters)"
        disabled={isLoading}
        style={{
          width: '100%',
          padding: '10px',
          marginBottom: '20px',
          border: '1px solid #ddd',
          borderRadius: '4px'
        }}
      />
      
      <div className='btn' style={{ display: 'flex', gap: '10px' }}>
        <button 
          onClick={handleSignIn}
          disabled={isLoading || signInLoading}
          style={{
            flex: 1,
            padding: '10px',
            backgroundColor: isLoading ? '#ccc' : '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: isLoading ? 'not-allowed' : 'pointer'
          }}
        >
          {isLoading || signInLoading ? 'Signing In...' : 'Sign In'}
        </button>
        <button 
          onClick={handleSignUp}
          disabled={isLoading || signUpLoading}
          style={{
            flex: 1,
            padding: '10px',
            backgroundColor: isLoading ? '#ccc' : '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: isLoading ? 'not-allowed' : 'pointer'
          }}
        >
          {isLoading || signUpLoading ? 'Signing Up...' : 'Sign Up'}
        </button>
      </div>
    </div>
  );
};

export default AuthForm;