import type { HandlerKind } from "./handlerKind.model.ts";
import type { SqlQuery } from "./sqlQuery.model.ts";

export type QueryHandler = {
	type: Extract<HandlerKind, "query">;
	sql: SqlQuery;
};
