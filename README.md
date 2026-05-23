# 家計簿 CLI / Household Account Book CLI

![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-v18+-339933?logo=node.js&logoColor=white)
![Jest](https://img.shields.io/badge/Tested_with-Jest-C21325?logo=jest&logoColor=white)
![License](https://img.shields.io/badge/License-ISC-blue)

TypeScript で作ったシンプルな家計簿の CLI ツールです。  
A simple household budgeting CLI tool written in TypeScript.

---

## 概要 / Overview

収入・支出の記録・編集・削除と収支の確認ができる CLI ツールです。  
ツールを終了すると入力したデータは失われます。

`class` · `interface` · ジェネリクス · 配列集計を中心に実装しています。

---

## 機能 / Features

| # | 機能 | Description |
|---|------|-------------|
| 1 | 収入を追加 | Add income |
| 2 | 支出を追加 | Add expense |
| 3 | 収入と支出の一覧を表示 | Display list of income and expenses |
| 4 | 収支の合計を表示 | Display total balance |
| 5 | 収入を編集 | Edit income |
| 6 | 支出を編集 | Edit expense |
| 7 | 収入と支出を削除 | Delete a record |

---

## 技術スタック / Tech Stack

| | |
|---|---|
| Language | TypeScript |
| Runtime | Node.js |
| Test Framework | Jest + ts-jest |
| Module System | CommonJS (NodeNext resolution) |

---

## フォルダ構成 / Project Structure

```
household_account/
├── src/
│   ├── index.ts             # エントリポイント / Entry point
│   ├── account.ts           # 家計簿操作ロジック / Business logic
│   ├── types.ts             # 型定義 / Type definitions
│   └── __tests__/
│       └── account.test.ts  # ユニットテスト / Unit tests
├── jest.config.js
├── tsconfig.json
├── package.json
└── README.md
```

---

## セットアップ / Getting Started

### 必要環境 / Prerequisites

- Node.js v18+
- npm v9+

### インストール / Install

```bash
git clone https://github.com/YOUR_USERNAME/household_account.git
cd household_account
npm install
```

### 起動 / Run

> ⚠️ ツールを終了するとデータは失われます。

```bash
npm start
```

### テスト / Test

```bash
npm test
```

---

## 実行例 / Example

```
================================================
1. 収入を追加
2. 支出を追加
3. 収入と支出の一覧を表示
4. 収支の合計を表示
5. 収入を編集
6. 支出を編集
7. 収入と支出を削除
8. 終了
> 1
金額を入力してください: 1000
日付を入力してください: 2026/05/23
カテゴリは以下のいずれかを選択してください。
給与, 賞与, 副業, その他
カテゴリを入力してください: 給与
説明を入力してください: テスト
収入を追加しました。
================================================
家計簿
================================================
収入:
1: 1000 2026/05/23 給与 テスト
支出:
================================================
...
> 8
終了します。
```

---

## テスト結果 / Test Results

```
 PASS  src/__tests__/account.test.ts
  addIncome
    √ 収入を追加できる
    √ 収入を1つ追加したときにIDが1つ増える
  addExpense
    √ 支出を追加できる
    √ 支出を1つ追加したときにIDが1つ増える
  delete
    √ 収支を削除できる
  editIncome
    √ 収入を編集できる
  editExpense
    √ 支出を編集できる
  isIncomeId
    √ 収入のIDと一致するかを判定できる
    √ 収入のIDと一致しないかを判定できる
  isExpenseId
    √ 支出のIDと一致するかを判定できる
    √ 支出のIDと一致しないかを判定できる
  getIncome
    √ 収入を取得できる
  getExpense
    √ 支出を取得できる

Tests: 13 passed, 13 total
```

---

## 型設計 / Type Design

```typescript
interface EntityDetail<T> {
    id: number;
    amount: number;
    date: string;       // format: YYYY/MM/DD
    category: T;
    description: string;
}

export interface Income  extends EntityDetail<IncomeCategory>  {}
export interface Expense extends EntityDetail<ExpenseCategory> {}

export type Account = {
    nextId: number;
    incomes:  Income[];
    expenses: Expense[];
}
```

---

## License

[ISC](https://opensource.org/licenses/ISC)
