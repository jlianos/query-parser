import type { Handler } from "./handler.model.ts";
import type { SelectInput } from "./selectInput.model.ts";
import type { SelectOutput } from "./selectOutput.model.ts";

export type SelectHandler = Handler<SelectInput, SelectOutput>;
