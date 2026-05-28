import type { HandlerKind } from "./handlerKind.raw.model.ts";
import type { SqlQuery } from "./sqlQuery.raw.model.ts";

export type QueryHandlerRaw = {
	type: Extract<HandlerKind, "query">;
	sql: SqlQuery;
};
