import type { HandlerKind } from "./handlerKind.raw.model.ts";

export type QueryFactoryHandlerRaw = {
	type: Extract<HandlerKind, "queryFactory">;
	resolve: string;
};
