import "server-only";
import { desc, eq } from "drizzle-orm";
import { db } from "./index";
import { transactions } from "./schema";

// Example reusable queries. Replace with your own.

export async function getTransactions() {
  return db.select().from(transactions).orderBy(desc(transactions.createdAt));
}

export async function getTransactionsByMonth(month: string) {
  return db
    .select()
    .from(transactions)
    .where(eq(transactions.month, month))
    .orderBy(desc(transactions.createdAt));
}
