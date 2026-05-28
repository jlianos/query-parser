import type { PrimaryKey } from "./primaryKey.model.ts";
import type { Row } from "./row.model.ts";

export type UpdateInput = {
	key: PrimaryKey;
	values: Row;
};
