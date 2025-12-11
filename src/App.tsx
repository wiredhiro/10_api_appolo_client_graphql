// App.tsx
import React from 'react';
import { ApolloProvider } from '@apollo/client';
import client from './ApolloClient';
import Countries from './Countries';

const App: React.FC = () => {
  return (
    <ApolloProvider client={client}>
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h1>Apollo Client GraphQL Example</h1>
        <Countries />
      </div>
    </ApolloProvider>
  );
};

export default App;
