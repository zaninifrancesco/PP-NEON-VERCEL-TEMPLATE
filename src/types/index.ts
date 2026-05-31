import type { InferSelectModel } from "drizzle-orm";
import type { transactions } from "@/lib/db/schema";

// Shared types. Derive domain types from the Drizzle schema where possible.
export type Transaction = InferSelectModel<typeof transactions>;
