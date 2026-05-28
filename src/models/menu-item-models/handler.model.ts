import type { DataFactoryHandler } from "./dataFactoryHandler.model.ts";
import type { QueryFactoryHandler } from "./queryFactoryHandler.model.ts";
import type { QueryHandler } from "./queryHandler.model.ts";

export type Handler<Input, Output> = QueryHandler | QueryFactoryHandler<Input> | DataFactoryHandler<Input, Output>;
