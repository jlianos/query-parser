import type { DeleteInput } from "./deleteInput.model.ts";
import type { Handler } from "./handler.model.ts";
import type { MutationOutput } from "./mutationOutput.model.ts";

export type DeleteHandler = Handler<DeleteInput, MutationOutput>;
