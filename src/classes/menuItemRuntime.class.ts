import type { MenuItemModel, TableScreenParams } from "../models/menu-item-models/index.ts";
import type { MenuItemModelRaw } from "../models/menu-item-raw-models/index.ts";
import { createMenuItemFields, type MenuItemFields } from "../utils/menuItem.fields.ts";
import { buildMenuItemQuery } from "../utils/menuItem.queryBuilder.ts";
import type { SubmittedFields } from "../utils/menuItem.queryBuilder.types.ts";
import { replaceMenuItemModel } from "../utils/menuItem.replacer.ts";
import { transformMenuItemModel } from "../utils/menuItem.reviver.ts";

export class MenuItemRuntime {
	private readonly fields: MenuItemFields;

	constructor(private readonly menuItem: MenuItemModel) {
		this.fields = createMenuItemFields(menuItem);
	}

	static fromRaw(raw: MenuItemModelRaw): MenuItemRuntime {
		return new MenuItemRuntime(transformMenuItemModel(raw));
	}

	get id(): string {
		return this.menuItem.id;
	}

	get text(): string {
		return this.menuItem.text;
	}

	get isFolder(): boolean {
		return this.menuItem.isFolder;
	}

	get hasChildren(): boolean {
		return this.menuItem.items.length > 0;
	}

	get isTable(): boolean {
		return this.menuItem.params?.screenType === "table" && this.tableParams !== undefined;
	}

	get model(): MenuItemModel {
		return this.menuItem;
	}

	get tableParams(): TableScreenParams | undefined {
		return this.menuItem.params?.tableParams;
	}

	get primaryKeyColumns(): string[] {
		return this.tableParams?.columns.filter((column) => column.primaryKey === true).map((column) => column.name) ?? [];
	}

	get hasPrimaryKey(): boolean {
		return this.primaryKeyColumns.length > 0;
	}

	get hasCriteriaFields(): boolean {
		return Boolean(this.fields.criteria?.columns.length);
	}

	get hasInsertFields(): boolean {
		return Boolean(this.fields.insert?.columns.length);
	}

	get hasUpdateFields(): boolean {
		return Boolean(this.fields.update?.columns.length);
	}

	get canInsert(): boolean {
		return this.isTable && this.tableParams?.permissions?.insert !== false && this.hasInsertFields;
	}

	get canUpdate(): boolean {
		return (
			this.isTable && this.tableParams?.permissions?.update !== false && this.hasPrimaryKey && this.hasUpdateFields
		);
	}

	get canDelete(): boolean {
		return this.isTable && this.tableParams?.permissions?.delete !== false && this.hasPrimaryKey;
	}

	getFields(): MenuItemFields {
		return this.fields;
	}

	getChildren(): MenuItemRuntime[] {
		return this.menuItem.items.map((item) => new MenuItemRuntime(item));
	}

	findById(id: string): MenuItemRuntime | undefined {
		if (this.menuItem.id === id) {
			return this;
		}

		for (const child of this.getChildren()) {
			const match = child.findById(id);

			if (match) {
				return match;
			}
		}

		return undefined;
	}

	toRaw(): MenuItemModelRaw {
		return replaceMenuItemModel(this.menuItem);
	}

	buildSelect(values: SubmittedFields): Promise<unknown> {
		return buildMenuItemQuery({
			action: "select",
			menuItem: this.menuItem,
			values,
		});
	}

	buildInsert(values: SubmittedFields): Promise<unknown> {
		return buildMenuItemQuery({
			action: "insert",
			menuItem: this.menuItem,
			values,
		});
	}

	buildUpdate(values: { key: SubmittedFields; values: SubmittedFields }): Promise<unknown> {
		return buildMenuItemQuery({
			action: "update",
			menuItem: this.menuItem,
			values,
		});
	}

	buildDelete(values: { key: SubmittedFields }): Promise<unknown> {
		return buildMenuItemQuery({
			action: "delete",
			menuItem: this.menuItem,
			values,
		});
	}
}
