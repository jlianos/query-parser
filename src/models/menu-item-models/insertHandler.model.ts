import type { Handler } from "./handler.model.ts";
import type { InsertInput } from "./insertInput.model.ts";
import type { MutationOutput } from "./mutationOutput.model.ts";

export type InsertHandler = Handler<InsertInput, MutationOutput>;
