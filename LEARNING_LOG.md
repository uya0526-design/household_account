# LEARNING LOG / 学習記録

> 作成日: 2026/05/23  
> プロジェクト: 家計簿 CLI（TypeScript）

---

## 自分で実装した部分

### types.ts
- `IncomeCategory` / `ExpenseCategory` の Union 型定義
- `Income` / `Expense` / `Account` の型設計
- `IncomeCategoryList` / `ExpenseCategoryList` の定数定義（バリデーション・表示用）
- `EntityDetail<T>` ジェネリクスインターフェイスへのリファクタリング（AIの提案を受けて自分で実装）

### account.ts
- `AccountBook` クラスの設計・実装
- `addIncome` / `addExpense`：収入・支出の追加とIDの自動採番
- `delete`：`filter` を使った削除
- `editIncome` / `editExpense`：既存エントリの削除＋新エントリの追加による編集
- `displayIncomeAndExpense`：ID昇順ソートを使った一覧表示
- `displayTotal`：`reduce` を使った合計・残高の計算
- `isIncomeId` / `isExpenseId`：`some` を使ったID存在チェック
- `getIncome` / `getExpense`：テスト用のエントリ取得メソッド（自分で追加）
- `[...array].sort()` によるスプレッド構文での非破壊ソート（AIの補足を受けて修正）

### index.ts
- `readline` を使った CLI メニューの実装
- `main()` 再帰呼び出しによるメニューループの実現
- 金額・日付・カテゴリ各入力のバリデーション
- `new Date()` + `isNaN(getTime())` による存在しない日付の検出（自分で追加）
- カテゴリ入力前の選択肢表示（自分で追加）
- バグ修正（`rl.close()` / `main()` の呼び忘れ、削除時の `||` → `&&` の修正）

### account.test.ts
- `beforeEach` を使ったテスト間の独立性の確保
- 全13件のテストケースの設計・実装
- `describe.skip` を使った表示メソッドの除外

---

## AIに頼った部分

| 内容 | 詳細 |
|------|------|
| 仕様の整理 | 日付フォーマット・ID採番方式・表示内容・バリデーション方針を1問ずつ確認 |
| バグの指摘 | `editIncome` の変数シャドウイング、`id` の保持漏れ、`case "3"/"4"` の `main()` 呼び忘れ、削除バリデーションの `||` / `&&` の誤り |
| 設計提案 | `EntityDetail<T>` ジェネリクスの利用提案、スプレッド構文での非破壊ソートの提案 |
| README の整形 | バッジ・テーブル・セクション構成の整理（AI が直接記述） |

---

## 学習したこと

### TypeScript
| 項目 | 内容 |
|------|------|
| Union 型 | `"給与" \| "賞与" \| ...` で文字列の入力ミスをコンパイル時に防ぐ |
| ジェネリクス `<T>` | Java の `List<T>` と同じ考え方。共通構造をまとめて型の柔軟性を持たせる |
| `interface` の継承 | `extends` で共通インターフェイスを継承できる |
| Optional chaining `?.` | `getIncome(1)?.id` のように、`undefined` の場合に安全にアクセスできる |
| `private` / `public` | Java と同じ。クラス外から不必要なアクセスを防ぐ |

### JavaScript / Node.js
| 項目 | 内容 |
|------|------|
| `filter` | 条件に合う要素だけ残した新配列を返す（削除処理に活用） |
| `reduce` | 配列を1つの値に集約する（合計金額の計算に活用） |
| `some` | 1件でも条件に合う要素があれば `true` を返す（ID存在チェックに活用） |
| `find` | 条件に合う最初の要素を返す（ID検索に活用） |
| `[...array].sort()` | 元の配列を変えずにソートするためにスプレッドでコピーしてから `sort` する |
| `readline` | Node.js の標準入力モジュール。Java の `Scanner` に相当する |
| 再帰によるループ | `main()` を再帰的に呼ぶことで、CLIのメニューをループさせる |
| オブジェクト参照 | 同じオブジェクトを渡し続けると参照が共有される。テストでは `{ ...obj }` でコピーを渡すべき |

### テスト（Jest）
| 項目 | 内容 |
|------|------|
| `describe` / `test` | Java の JUnit の `@Nested` / `@Test` に相当 |
| `beforeEach` | 各テスト前に実行される初期化処理。Java の `@BeforeEach` と同じ |
| `expect().toBe()` | 値の等値チェック |
| `expect().toBeUndefined()` | 値が `undefined` であることを確認 |
| `describe.skip` | テスト対象外のグループを明示的にスキップ |

### 設計
| 項目 | 内容 |
|------|------|
| 変数のシャドウイング | 外側のスコープと同名の変数を内側で定義すると外側が隠れる。コールバック引数名に注意 |
| DRY 原則 | 繰り返しのロジックをメソッドに切り出すことで変更に強くなる |
| 責務の分離 | `types.ts`（型）/ `account.ts`（ロジック）/ `index.ts`（UI）に分けることで可読性・保守性が上がる |

---

## 振り返り

- 型設計から始めたことで、実装中に型エラーが事前に防げた
- バリデーションやバグは実際に動かして気づいたものが多く、テストの重要性を実感した
- `readline` の非同期コールバックがネストしやすい点は、`async/await` で書き直すと改善できる（次のステップ候補）
- ジェネリクスは最初から使わなくても動くが、リファクタリングを通じて意味を理解できた
