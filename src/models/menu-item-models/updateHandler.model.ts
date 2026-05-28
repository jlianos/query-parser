import type { Handler } from "./handler.model.ts";
import type { MutationOutput } from "./mutationOutput.model.ts";
import type { UpdateInput } from "./updateInput.model.ts";

export type UpdateHandler = Handler<UpdateInput, MutationOutput>;
