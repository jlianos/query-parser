import type { HandlerKind } from "./handlerKind.raw.model.ts";

export type DataFactoryHandlerRaw = {
	type: Extract<HandlerKind, "dataFactory">;
	resolve: string;
};
