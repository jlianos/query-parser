import type { CriteriaOperator } from "./criteriaOperator.model.ts";
import type { DynamicLookupHandler } from "./dynamicLookupHandler.model.ts";
import type { TableColumnType } from "./tableColumnType.model.ts";

export type TableColumnParams = {
	name: string;
	label?: string;
	type: TableColumnType;

	primaryKey?: boolean;

	visible?: boolean;
	sortable?: boolean;
	filterable?: boolean;

	retrieve?: {
		enabled?: boolean;
		criteria?: {
			enabled?: boolean;
			required?: boolean;
			allowedFilters?: CriteriaOperator[];
		};
	};

	insert?: {
		enabled?: boolean;
		required?: boolean;
	};

	update?: {
		enabled?: boolean;
		required?: boolean;
	};

	lookup?: {
		enabled?: boolean;
		handler?: DynamicLookupHandler;
	};
};
