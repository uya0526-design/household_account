// --- account.test.ts ---

import { describe, test, expect, beforeEach } from "@jest/globals";
import { AccountBook } from "../account";
import { Income, Expense, IncomeCategory, ExpenseCategory } from "../types";

// 表示のみの関数はテスト対象外とする
describe.skip("displayIncomeAndExpense", () => {});
describe.skip("displayTotal", () => {});

describe("addIncome", () => {
    let accountBook: AccountBook;
    beforeEach(() => {
        accountBook = new AccountBook();
    });
    // 収入を追加できる
    test("収入を追加できる", () => {
        const income: Income = {
            id: 1,
            amount: 10000,
            date: "2026/05/23",
            category: "給与",
            description: "給与",
        };
        accountBook.addIncome(income);
        expect(accountBook.getIncome(1)).toBe(income);
    });
    // 収入を1つ追加したときにIDが1つ増える
    test("収入を1つ追加したときにIDが1つ増える", () => {
        const income: Income = {
            id: 1,
            amount: 10000,
            date: "2026/05/23",
            category: "給与",
            description: "給与",
        };
        accountBook.addIncome({...income});
        expect(accountBook.getIncome(1)?.id).toBe(1);
        accountBook.addIncome({...income});
        expect(accountBook.getIncome(2)?.id).toBe(2);
        accountBook.addIncome({...income});
        expect(accountBook.getIncome(3)?.id).toBe(3);
    });
});

describe("addExpense", () => {
    let accountBook: AccountBook;
    beforeEach(() => {
        accountBook = new AccountBook();
    });
    // 支出を追加できる
    test("支出を追加できる", () => {
        const expense: Expense = {
            id: 1,
            amount: 10000,
            date: "2026/05/23",
            category: "食費",
            description: "食費",
        };
        accountBook.addExpense(expense);
        expect(accountBook.getExpense(1)).toBe(expense);
    });
    // 支出を1つ追加したときにIDが1つ増える
    test("支出を1つ追加したときにIDが1つ増える", () => {
        const expense: Expense = {
            id: 1,
            amount: 10000,
            date: "2026/05/23",
            category: "食費",
            description: "食費",
        };
        accountBook.addExpense(expense);
        expect(accountBook.getExpense(1)?.id).toBe(1);
        accountBook.addExpense(expense);
        expect(accountBook.getExpense(2)?.id).toBe(2);
        accountBook.addExpense(expense);
        expect(accountBook.getExpense(3)?.id).toBe(3);
    });
});

describe("delete", () => {
    let accountBook: AccountBook;
    beforeEach(() => {
        accountBook = new AccountBook();
    });
    // 収支を削除できる
    test("収支を削除できる", () => {
        const income: Income = {
            id: 1,
            amount: 10000,
            date: "2026/05/23",
            category: "給与",
            description: "給与",
        };
        accountBook.addIncome(income);
        accountBook.delete(1);
        expect(accountBook.getIncome(1)).toBeUndefined();
    });
});

describe("editIncome", () => {
    let accountBook: AccountBook;
    beforeEach(() => {
        accountBook = new AccountBook();
    });
    // 収入を編集できる
    test("収入を編集できる", () => {
        const income: Income = {
            id: 1,
            amount: 10000,
            date: "2026/05/23",
            category: "給与",
            description: "給与",
        };
        accountBook.addIncome(income);
        const editedIncome: Income = {
            id: 1,
            amount: 20000,
            date: "2026/05/24",
            category: "賞与",
            description: "賞与",
        };
        accountBook.editIncome(1, editedIncome);
        expect(accountBook.getIncome(1)?.id).toBe(1);
        expect(accountBook.getIncome(1)?.amount).toBe(20000);
        expect(accountBook.getIncome(1)?.date).toBe("2026/05/24");
        expect(accountBook.getIncome(1)?.category).toBe("賞与");
        expect(accountBook.getIncome(1)?.description).toBe("賞与");
    });
});

describe("editExpense", () => {
    let accountBook: AccountBook;
    beforeEach(() => {
        accountBook = new AccountBook();
    });
    // 支出を編集できる
    test("支出を編集できる", () => {
        const expense: Expense = {
            id: 1,
            amount: 10000,
            date: "2026/05/23",
            category: "食費",
            description: "食費",
        };
        accountBook.addExpense(expense);
        const editedExpense: Expense = {
            id: 1,
            amount: 20000,
            date: "2026/05/24",
            category: "光熱費",
            description: "光熱費",
        };
        accountBook.editExpense(1, editedExpense);
        expect(accountBook.getExpense(1)?.id).toBe(1);
        expect(accountBook.getExpense(1)?.amount).toBe(20000);
        expect(accountBook.getExpense(1)?.date).toBe("2026/05/24");
        expect(accountBook.getExpense(1)?.category).toBe("光熱費");
        expect(accountBook.getExpense(1)?.description).toBe("光熱費");
    });
});

describe("isIncomeId", () => {
    let accountBook: AccountBook;
    beforeEach(() => {
        accountBook = new AccountBook();
    });
    // 収入のIDと一致するかを判定できる
    test("収入のIDと一致するかを判定できる", () => {
        const income: Income = {
            id: 1,
            amount: 10000,
            date: "2026/05/23",
            category: "給与",
            description: "給与",
        };
        accountBook.addIncome(income);
        expect(accountBook.isIncomeId(1)).toBe(true);
    });
    // 収入のIDと一致しないかを判定できる
    test("収入のIDと一致しないかを判定できる", () => {
        const income: Income = {
            id: 1,
            amount: 10000,
            date: "2026/05/23",
            category: "給与",
            description: "給与",
        };
        accountBook.addIncome(income);
        expect(accountBook.isIncomeId(2)).toBe(false);
    });
});

describe("isExpenseId", () => {
    let accountBook: AccountBook;
    beforeEach(() => {
        accountBook = new AccountBook();
    });
    // 支出のIDと一致するかを判定できる
    test("支出のIDと一致するかを判定できる", () => {
        const expense: Expense = {
            id: 1,
            amount: 10000,
            date: "2026/05/23",
            category: "食費",
            description: "食費",
        };
        accountBook.addExpense(expense);
        expect(accountBook.isExpenseId(1)).toBe(true);
    });
    // 支出のIDと一致しないかを判定できる
    test("支出のIDと一致しないかを判定できる", () => {
        const expense: Expense = {
            id: 1,
            amount: 10000,
            date: "2026/05/23",
            category: "食費",
            description: "食費",
        };
        accountBook.addExpense(expense);
        expect(accountBook.isExpenseId(2)).toBe(false);
    });
});

describe("getIncome", () => {
    let accountBook: AccountBook;
    beforeEach(() => {
        accountBook = new AccountBook();
    });
    // 収入を取得できる
    test("収入を取得できる", () => {
        const income: Income = {
            id: 1,
            amount: 10000,
            date: "2026/05/23",
            category: "給与",
            description: "給与",
        };
        accountBook.addIncome(income);
        expect(accountBook.getIncome(1)?.id).toBe(1);
        expect(accountBook.getIncome(1)?.amount).toBe(10000);
        expect(accountBook.getIncome(1)?.date).toBe("2026/05/23");
        expect(accountBook.getIncome(1)?.category).toBe("給与");
        expect(accountBook.getIncome(1)?.description).toBe("給与");
    });
});

describe("getExpense", () => {
    let accountBook: AccountBook;
    beforeEach(() => {
        accountBook = new AccountBook();
    });
    // 支出を取得できる
    test("支出を取得できる", () => {
        const expense: Expense = {
            id: 1,
            amount: 10000,
            date: "2026/05/23",
            category: "食費",
            description: "食費",
        };
        accountBook.addExpense(expense);
        expect(accountBook.getExpense(1)?.id).toBe(1);
        expect(accountBook.getExpense(1)?.amount).toBe(10000);
        expect(accountBook.getExpense(1)?.date).toBe("2026/05/23");
        expect(accountBook.getExpense(1)?.category).toBe("食費");
        expect(accountBook.getExpense(1)?.description).toBe("食費");
    });
});
