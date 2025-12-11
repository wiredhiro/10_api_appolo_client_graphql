// Countries.tsx
import React from 'react';
import { gql, useQuery } from '@apollo/client';

// GraphQLクエリを定義
const GET_COUNTRIES = gql`
  query GetCountries {
    countries {
      code
      name
      currency
    }
  }
`;

const Countries: React.FC = () => {
  // useQueryフックを使ってデータを取得
  const { loading, error, data } = useQuery(GET_COUNTRIES);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <h2>Countries and Currencies</h2>
      <ul>
        {data.countries.map((country: any) => (
          <li key={country.code}>
            <strong>Country:</strong> {country.name} <br />
            <strong>Currency:</strong> {country.currency || 'N/A'}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Countries;
