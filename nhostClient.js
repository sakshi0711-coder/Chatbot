// nhostClient.js - CORRECTED VERSION
import { NhostClient } from '@nhost/react';

const nhost = new NhostClient({
  subdomain: 'bjssdemjcgorlviucwcd',
  region: 'ap-south-1',
  // ❌ REMOVE this line - it's causing issues
  // storageUrl: 'https://backend-bjssdemjcgorlviucwcd.ap-south-1.nhost.run'
  
  // ✅ Optional: Add these for better debugging
  // devTools: process.env.NODE_ENV === 'development',
  
  // ✅ Optional: Configure auto-refresh behavior
  // refreshIntervalTime: 10, // minutes
  
  // ✅ Optional: Add custom headers if needed
  // headers: {
  //   'x-custom-header': 'your-value'
  // }
});

console.log('🔗 Nhost Client created:', nhost);
console.log('🌍 Auth URL:', nhost.auth.url);
console.log('🗂️  Storage URL:', nhost.storage.url);
console.log('🔧 GraphQL URL:', nhost.graphql.getUrl());

export default nhost;