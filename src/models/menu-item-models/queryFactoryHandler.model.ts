import type { HandlerKind } from "./handlerKind.model.ts";
import type { MaybePromise } from "./maybePromise.model.ts";
import type { SqlQuery } from "./sqlQuery.model.ts";

export type QueryFactoryHandler<Input> = {
	type: Extract<HandlerKind, "queryFactory">;
	resolve: (input: Input) => MaybePromise<SqlQuery>;
};
