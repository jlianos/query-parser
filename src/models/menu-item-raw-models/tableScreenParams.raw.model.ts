import type { HandlerRaw } from "./handler.raw.model.ts";
import type { TableColumnParamsRaw } from "./tableColumnParams.raw.model.ts";

export type TableScreenParamsRaw = {
	name: string;
	columns: TableColumnParamsRaw[];

	handlers?: {
		select?: HandlerRaw;
		insert?: HandlerRaw;
		update?: HandlerRaw;
		delete?: HandlerRaw;
	};

	permissions?: {
		insert?: boolean;
		update?: boolean;
		delete?: boolean;
	};
};
