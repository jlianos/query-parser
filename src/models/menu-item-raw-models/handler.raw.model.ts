import type { DataFactoryHandlerRaw } from "./dataFactoryHandler.raw.model.ts";
import type { QueryFactoryHandlerRaw } from "./queryFactoryHandler.raw.model.ts";
import type { QueryHandlerRaw } from "./queryHandler.raw.model.ts";

export type HandlerRaw = QueryHandlerRaw | QueryFactoryHandlerRaw | DataFactoryHandlerRaw;
