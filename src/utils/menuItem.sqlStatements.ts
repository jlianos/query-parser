import type { TableScreenParams } from "../models/menu-item-models/index.ts";
import type { SubmittedFields } from "./menuItem.queryBuilder.types.ts";
import { buildWhereClause } from "./menuItem.sqlConditions.ts";
import { formatSqlValue } from "./menuItem.sqlValues.ts";

export const buildSelectSql = (tableParams: TableScreenParams, criteria: SubmittedFields): string => {
	const columnNames = tableParams.columns
		.filter((column) => column.visible !== false)
		.map((column) => column.name)
		.join(", ");
	const whereClause = buildWhereClause(criteria);

	return [`select ${columnNames || "*"} from ${tableParams.name}`, whereClause].filter(Boolean).join(" ");
};

export const buildInsertSql = (tableParams: TableScreenParams, values: SubmittedFields): string => {
	const entries = Object.entries(values);
	const columns = entries.map(([name]) => name).join(", ");
	const sqlValues = entries.map(([, field]) => formatSqlValue(field.value)).join(", ");

	return `insert into ${tableParams.name} (${columns}) values (${sqlValues})`;
};

export const buildUpdateSql = (
	tableParams: TableScreenParams,
	key: SubmittedFields,
	values: SubmittedFields,
): string => {
	const setClause = Object.entries(values)
		.map(([name, field]) => `${name} = ${formatSqlValue(field.value)}`)
		.join(", ");
	const whereClause = buildWhereClause(key);

	if (!whereClause) {
		throw new Error(`Cannot build update query for "${tableParams.name}" without key values`);
	}

	return `update ${tableParams.name} set ${setClause} ${whereClause}`;
};

export const buildDeleteSql = (tableParams: TableScreenParams, key: SubmittedFields): string => {
	const whereClause = buildWhereClause(key);

	if (!whereClause) {
		throw new Error(`Cannot build delete query for "${tableParams.name}" without key values`);
	}

	return `delete from ${tableParams.name} ${whereClause}`;
};
