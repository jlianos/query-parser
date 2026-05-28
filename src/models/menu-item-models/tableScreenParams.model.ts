import type { DeleteHandler } from "./deleteHandler.model.ts";
import type { InsertHandler } from "./insertHandler.model.ts";
import type { SelectHandler } from "./selectHandler.model.ts";
import type { TableColumnParams } from "./tableColumnParams.model.ts";
import type { UpdateHandler } from "./updateHandler.model.ts";

export type TableScreenParams = {
	name: string;
	columns: TableColumnParams[];

	handlers?: {
		select?: SelectHandler;
		insert?: InsertHandler;
		update?: UpdateHandler;
		delete?: DeleteHandler;
	};

	permissions?: {
		insert?: boolean;
		update?: boolean;
		delete?: boolean;
	};
};
