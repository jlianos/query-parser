import type { HandlerKind } from "./handlerKind.model.ts";
import type { MaybePromise } from "./maybePromise.model.ts";

export type DataFactoryHandler<Input, Output> = {
	type: Extract<HandlerKind, "dataFactory">;
	resolve: (input: Input) => MaybePromise<Output>;
};
