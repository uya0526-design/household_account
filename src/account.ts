// --- account.ts ---

import { Income, Expense, Account } from "./types";

export class AccountBook {
    private account: Account;

    // コンストラクタ
    constructor() {
        this.account = {
            nextId: 1,
            incomes: [],
            expenses: [],
        };
    }

    // 収入を取得
    public getIncome(id: number): Income | undefined {
        return this.account.incomes.find(income => income.id === id);
    }

    // 支出を取得
    public getExpense(id: number): Expense | undefined {
        return this.account.expenses.find(expense => expense.id === id);
    }

    // 収入と支出の一覧を表示
    public displayIncomeAndExpense(): void {
        console.log("================================================");
        console.log("家計簿");
        console.log("================================================");
        console.log("収入:");
        const sortedIncomes = [...this.account.incomes].sort((a, b) => a.id - b.id);
        sortedIncomes.forEach(income => {
            console.log(`${income.id}: ${income.amount} ${income.date} ${income.category} ${income.description}`);
        });
        console.log("支出:");
        const sortedExpenses = [...this.account.expenses].sort((a, b) => a.id - b.id);
        sortedExpenses.forEach(expense => {
            console.log(`${expense.id}: ${expense.amount} ${expense.date} ${expense.category} ${expense.description}`);
        });
    }

    // 収入を追加
    public addIncome(income: Income): void {
        income.id = this.account.nextId++;
        this.account.incomes.push(income);
        console.log("収入を追加しました。");
        this.displayIncomeAndExpense();
    }

    // 支出を追加
    public addExpense(expense: Expense): void {
        expense.id = this.account.nextId++;
        this.account.expenses.push(expense);
        console.log("支出を追加しました。");
        this.displayIncomeAndExpense();
    }

    // 収支の合計を表示
    public displayTotal(): void {
        // 一覧を表示
        this.displayIncomeAndExpense();
        const totalIncome = this.account.incomes.reduce((acc, income) => acc + income.amount, 0);
        const totalExpense = this.account.expenses.reduce((acc, expense) => acc + expense.amount, 0);
        const balance = totalIncome - totalExpense;
        console.log(`収支: ${balance}`);
    }

    // 収支の削除
    public delete(id: number): Account {
        this.account.incomes = this.account.incomes.filter(income => income.id !== id);
        this.account.expenses = this.account.expenses.filter(expense => expense.id !== id);
        console.log("削除しました。");
        // 削除後の一覧を表示
        this.displayIncomeAndExpense();
        return this.account;
    }

    // 収入の編集
    public editIncome(id: number, editedIncome: Income): void {
        editedIncome.id = id;
        this.account.incomes = this.account.incomes.filter(income => income.id !== id);
        this.account.incomes.push(editedIncome);
        console.log("収入を編集しました。");
        // 一覧を表示
        this.displayIncomeAndExpense();
    }

    // 支出の編集
    public editExpense(id: number, editedExpense: Expense): void {
        editedExpense.id = id;
        this.account.expenses = this.account.expenses.filter(expense => expense.id !== id);
        this.account.expenses.push(editedExpense);
        console.log("支出を編集しました。");
        // 一覧を表示
        this.displayIncomeAndExpense();
    }

    // 収入のIDと一致するかを判定
    public isIncomeId(id: number): boolean {
        return this.account.incomes.some(income => income.id === id);
    }

    // 支出のIDと一致するかを判定
    public isExpenseId(id: number): boolean {
        return this.account.expenses.some(expense => expense.id === id);
    }
}
