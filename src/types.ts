// --- types.ts ---

export type IncomeCategory = "給与" | "賞与" | "副業" | "その他";
export const IncomeCategoryList = ["給与", "賞与", "副業", "その他"];
export type ExpenseCategory = "食費" | "光熱費" | "交通費" | "遊興費" | "その他";
export const ExpenseCategoryList = ["食費", "光熱費", "交通費", "遊興費", "その他"];

interface EntityDetail<T> {
    id: number;
    amount: number;
    date: string;
    category: T;
    description: string;
}
export interface Income extends EntityDetail<IncomeCategory> {}
export interface Expense extends EntityDetail<ExpenseCategory> {}

export type Account = {
    nextId: number;
    incomes: Income[];
    expenses: Expense[];
}
