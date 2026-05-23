// --- index.ts ---

import * as readline from "readline";
import { AccountBook } from "./account";
import { Income, Expense, IncomeCategory, IncomeCategoryList, ExpenseCategory, ExpenseCategoryList } from "./types";

const accountBook = new AccountBook();

function main() {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });

    // メニューを表示
    console.log("================================================");
    rl.question("1. 収入を追加\n2. 支出を追加\n3. 収入と支出の一覧を表示\n4. 収支の合計を表示\n5. 収入を編集\n6. 支出を編集\n7. 収入と支出を削除\n8. 終了\n> ", (answer: string) => {
        switch (answer) {
            case "1":
                // 収入を追加
                rl.question("金額を入力してください: ", (amount: string) => {
                    if (isNaN(Number(amount))) {
                        console.log("無効な金額です。");
                        rl.close();
                        main();
                        return;
                    }
                    rl.question("日付を入力してください: ", (date: string) => {
                        const checkDate = new Date(date);
                        if (!/^\d{4}\/\d{2}\/\d{2}$/.test(date) || isNaN(checkDate.getTime())) {
                            console.log("無効な日付です。");
                            rl.close();
                            main();
                            return;
                        }
                        // 選択可能なカテゴリを提示
                        console.log("カテゴリは以下のいずれかを選択してください。");
                        console.log(IncomeCategoryList.join(", "));
                        rl.question("カテゴリを入力してください: ", (inputCategory: string) => {
                            if (!IncomeCategoryList.some(c => c === inputCategory)) {
                                console.log("無効なカテゴリです。カテゴリは以下のいずれかを選択してください。");
                                console.log(IncomeCategoryList.join(", "));
                                rl.close();
                                main();
                                return;
                            }
                            const category: IncomeCategory = inputCategory as IncomeCategory;
                            rl.question("説明を入力してください: ", (description: string) => {
                                const income: Income = {
                                    id: 0, // ここでは0を指定しているが、実際には追加した際にIDが割り当てられる
                                    amount: Number(amount),
                                    date,
                                    category,
                                    description,
                                };
                                accountBook.addIncome(income);
                                rl.close();
                                main();
                                return;
                            });
                        });
                    });
                });
                break;
            case "2":
                // 支出を追加
                rl.question("金額を入力してください: ", (amount: string) => {
                    if (isNaN(Number(amount))) {
                        console.log("無効な金額です。");
                        rl.close();
                        main();
                        return;
                    }
                    rl.question("日付を入力してください: ", (date: string) => {
                        const checkDate = new Date(date);
                        if (!/^\d{4}\/\d{2}\/\d{2}$/.test(date) || isNaN(checkDate.getTime())) {
                            console.log("無効な日付です。");
                            rl.close();
                            main();
                            return;
                        }
                        // 選択可能なカテゴリを提示
                        console.log("カテゴリは以下のいずれかを選択してください。");
                        console.log(ExpenseCategoryList.join(", "));
                        rl.question("カテゴリを入力してください: ", (inputCategory: string) => {
                            if (!ExpenseCategoryList.some(c => c === inputCategory)) {
                                console.log("無効なカテゴリです。カテゴリは以下のいずれかを選択してください。");
                                console.log(ExpenseCategoryList.join(", "));
                                rl.close();
                                main();
                                return;
                            }
                            const category: ExpenseCategory = inputCategory as ExpenseCategory;
                            rl.question("説明を入力してください: ", (description: string) => {
                                const expense: Expense = {
                                    id: 0, // ここでは0を指定しているが、実際には追加した際にIDが割り当てられる
                                    amount: Number(amount),
                                    date,
                                    category,
                                    description,
                                };
                                accountBook.addExpense(expense);
                                rl.close();
                                main();
                                return;
                            });
                        });
                    });
                });
                break;
            case "3":
                // 一覧を表示
                accountBook.displayIncomeAndExpense();
                rl.close();
                main();
                break;
            case "4":
                // 収支の合計を表示
                accountBook.displayTotal();
                rl.close();
                main();
                break;
            case "5":
                // 一覧を表示
                accountBook.displayIncomeAndExpense();
                // 収入を編集
                rl.question("編集する収入のIDを入力してください: ", (id: string) => {
                    if (isNaN(Number(id)) || !accountBook.isIncomeId(Number(id))) {
                        console.log("無効なIDです。");
                        rl.close();
                        main();
                        return;
                    }
                    rl.question("金額を入力してください: ", (amount: string) => {
                        if (isNaN(Number(amount))) {
                            console.log("無効な金額です。");
                            rl.close();
                            main();
                            return;
                        }
                        rl.question("日付を入力してください: ", (date: string) => {
                            const checkDate = new Date(date);
                            if (!/^\d{4}\/\d{2}\/\d{2}$/.test(date) || isNaN(checkDate.getTime())) {
                                    console.log("無効な日付です。");
                                rl.close();
                                main();
                                return;
                            }
                            // 選択可能なカテゴリを提示
                            console.log("カテゴリは以下のいずれかを選択してください。");
                            console.log(IncomeCategoryList.join(", "));
                            rl.question("カテゴリを入力してください: ", (inputCategory: string) => {
                                if (!IncomeCategoryList.some(c => c === inputCategory)) {
                                    console.log("無効なカテゴリです。カテゴリは以下のいずれかを選択してください。");
                                    console.log(IncomeCategoryList.join(", "));
                                    rl.close();
                                    main();
                                    return;
                                }
                                const category: IncomeCategory = inputCategory as IncomeCategory;
                                rl.question("説明を入力してください: ", (description: string) => {
                                    const income: Income = {
                                        id: Number(id),
                                        amount: Number(amount),
                                        date,
                                        category,
                                        description,
                                    };
                                    accountBook.editIncome(Number(id), income);
                                    rl.close();
                                    main();
                                    return;
                                });
                            });
                        });
                    });
                });
                break;
            case "6":
                // 一覧を表示
                accountBook.displayIncomeAndExpense();
                // 支出を編集
                rl.question("編集する支出のIDを入力してください: ", (id: string) => {
                    if (isNaN(Number(id)) || !accountBook.isExpenseId(Number(id))) {
                        console.log("無効なIDです。");
                        rl.close();
                        main();
                        return;
                    }
                    rl.question("金額を入力してください: ", (amount: string) => {
                        if (isNaN(Number(amount))) {
                            console.log("無効な金額です。");
                            rl.close();
                            main();
                            return;
                        }
                        rl.question("日付を入力してください: ", (date: string) => {
                            const checkDate = new Date(date);
                            if (!/^\d{4}\/\d{2}\/\d{2}$/.test(date) || isNaN(checkDate.getTime())) {
                                console.log("無効な日付です。");
                                rl.close();
                                main();
                                return;
                            }
                            // 選択可能なカテゴリを提示
                            console.log("カテゴリは以下のいずれかを選択してください。");
                            console.log(ExpenseCategoryList.join(", "));
                            rl.question("カテゴリを入力してください: ", (inputCategory: string) => {
                                if (!ExpenseCategoryList.some(c => c === inputCategory)) {
                                    console.log("無効なカテゴリです。カテゴリは以下のいずれかを選択してください。");
                                    console.log(ExpenseCategoryList.join(", "));
                                    rl.close();
                                    main();
                                    return;
                                }
                                const category: ExpenseCategory = inputCategory as ExpenseCategory;
                                rl.question("説明を入力してください: ", (description: string) => {
                                    const expense: Expense = {
                                        id: Number(id),
                                        amount: Number(amount),
                                        date,
                                        category,
                                        description,
                                    };
                                    accountBook.editExpense(Number(id), expense);
                                    rl.close();
                                    main();
                                    return;
                                });
                            });
                        });
                    });
                });
                break;
            case "7":
                // 一覧を表示
                accountBook.displayIncomeAndExpense();
                // 収支を削除
                rl.question("削除する収入または支出のIDを入力してください: ", (id: string) => {
                    // 収入または支出のIDと一致するかを判定
                    // 収入のIDと一致しない、かつ支出のIDと一致しない場合は無効なIDと判定
                    if (isNaN(Number(id)) || (!accountBook.isIncomeId(Number(id)) && !accountBook.isExpenseId(Number(id)))) {
                        console.log("無効なIDです。");
                        rl.close();
                        main();
                        return;
                    }
                    accountBook.delete(Number(id));
                    rl.close();
                    main();
                    return;
                });
                break;
            case "8":
                console.log("終了します。");
                rl.close();
                break;
            default:
                console.log("無効な入力です。");
                rl.close();
                main();
                break;
        }
    });
}

main();
