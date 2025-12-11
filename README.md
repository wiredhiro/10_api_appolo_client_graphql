# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

---

# Apollo Client + GraphQL Learning Sample

Apollo Client と GraphQL を使ったデータ取得パターンを学習するための React アプリケーションです。公開 GraphQL API（Countries API）から世界各国の情報を取得して表示します。

## 📚 学習目的

- Apollo Client の基本的な使い方を理解する
- GraphQL クエリの定義方法を学ぶ
- `useQuery`フックによるデータ取得パターンを習得する
- ローディング状態とエラーハンドリングの実装方法を学ぶ

## 🚀 技術スタック

- **React 18**
- **TypeScript**
- **Apollo Client** - GraphQL クライアントライブラリ
- **GraphQL** - クエリ言語
- **Countries GraphQL API** - 公開 GraphQL API

## 📦 プロジェクト構成

```
10_api_appolo_client_graphql/
├── src/
│   ├── ApolloClient.ts      # Apollo Clientの設定
│   ├── App.tsx               # メインアプリケーション
│   ├── Countries.tsx         # 国情報を表示するコンポーネント
│   └── index.tsx             # エントリーポイント
├── package.json
├── tsconfig.json
└── README.md
```

## 🔧 セットアップ

### 1. 依存パッケージのインストール

```bash
npm install
```

### 2. 開発サーバーの起動

```bash
npm start
```

ブラウザで `http://localhost:3000` にアクセスします。

## 💡 主要な実装ポイント

### 1. Apollo Client の設定 (`ApolloClient.ts`)

```typescript
import { ApolloClient, InMemoryCache } from '@apollo/client';

const client = new ApolloClient({
  uri: 'https://countries.trevorblades.com/',
  cache: new InMemoryCache(),
});

export default client;
```

- `uri`: GraphQL API のエンドポイント
- `cache`: データキャッシュの管理（InMemoryCache を使用）

### 2. ApolloProvider でアプリをラップ (`App.tsx`)

```typescript
import { ApolloProvider } from '@apollo/client';
import client from './ApolloClient';

const App: React.FC = () => {
  return (
    <ApolloProvider client={client}>
      <div>
        <h1>Apollo Client GraphQL Example</h1>
        <Countries />
      </div>
    </ApolloProvider>
  );
};
```

`ApolloProvider`を使用することで、アプリケーション全体で Apollo Client を利用可能にします。

### 3. GraphQL クエリの定義 (`Countries.tsx`)

```typescript
import { gql, useQuery } from '@apollo/client';

const GET_COUNTRIES = gql`
  query GetCountries {
    countries {
      code
      name
      currency
    }
  }
`;
```

- `gql`タグを使って GraphQL クエリを定義
- 取得したいフィールド（code, name, currency）を指定

### 4. useQuery フックでデータ取得

```typescript
const Countries: React.FC = () => {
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
```

**useQuery が返す主要な値:**

- `loading`: データ取得中かどうか
- `error`: エラー情報
- `data`: 取得したデータ

## 🎯 Apollo Client の特徴

### REST API クライアントとの違い

| 機能       | Apollo Client                  | React Query / SWR    |
| ---------- | ------------------------------ | -------------------- |
| 対象       | GraphQL API                    | REST API             |
| クエリ定義 | GraphQL クエリ                 | エンドポイント URL   |
| データ取得 | 必要なフィールドのみ           | レスポンス全体       |
| キャッシュ | 自動正規化キャッシュ           | キーベースキャッシュ |
| 型安全性   | GraphQL Codegen で自動生成可能 | 手動で型定義         |

### Apollo Client の主な利点

1. **必要なデータだけ取得** - GraphQL クエリで必要なフィールドのみ指定
2. **強力なキャッシュ機構** - 自動的にデータを正規化してキャッシュ
3. **楽観的 UI 更新** - API レスポンス前に UI を更新可能
4. **リアルタイム対応** - GraphQL Subscriptions をサポート
5. **開発者ツール** - Apollo Client DevTools で状態を可視化

## 📖 学習のポイント

### 1. GraphQL クエリの理解

GraphQL では、必要なデータ構造をクエリで明示的に指定します：

```graphql
query GetCountries {
  countries {
    code # 国コード
    name # 国名
    currency # 通貨
  }
}
```

### 2. 宣言的なデータ取得

`useQuery`フックを使用することで、宣言的にデータを取得できます：

```typescript
const { loading, error, data } = useQuery(GET_COUNTRIES);
```

- コンポーネントのマウント時に自動的にクエリを実行
- ローディング状態とエラー状態を簡単にハンドリング

### 3. 自動キャッシュ管理

Apollo Client は取得したデータを自動的にキャッシュします。同じクエリを再実行する場合、キャッシュからデータを返すため高速です。

## 🔍 動作確認

アプリを起動すると、以下の動作が確認できます：

1. **ローディング表示** - データ取得中は "Loading..." を表示
2. **国一覧の表示** - 各国の名前と通貨情報をリスト表示
3. **エラーハンドリング** - API 接続エラー時はエラーメッセージを表示

## 📚 参考リソース

- [Apollo Client 公式ドキュメント](https://www.apollographql.com/docs/react/)
- [GraphQL 公式サイト](https://graphql.org/)
- [Countries GraphQL API](https://countries.trevorblades.com/)
- [GraphQL クエリの基礎](https://graphql.org/learn/queries/)

## 📝 ライセンス

MIT

---

**作成者**: wiredhiro  
**目的**: Apollo Client + GraphQL の学習用サンプル
