import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { menuTemRawMock } from "../mock-data/menuItem.mock.ts";
import { menuItemFieldValuesMock } from "../mock-data/menuItemFieldValues.mock.ts";
import { MenuItemRuntime } from "../src/classes/menuItemRuntime.class.ts";

describe("MenuItemRuntime", () => {
	it("creates a runtime wrapper from raw menu item data", () => {
		const runtime = MenuItemRuntime.fromRaw(menuTemRawMock);

		assert.equal(runtime.model.id, "timer-fpr2");
		assert.equal(runtime.tableParams?.name, "timer_fpr2");
	});

	it("exposes generated fields", () => {
		const runtime = MenuItemRuntime.fromRaw(menuTemRawMock);
		const fields = runtime.getFields();

		assert.equal(fields.criteria?.title, "Filter Timer FPR2");
		assert.equal(fields.criteria?.columns.length, 16);
		assert.equal(fields.insert?.columns.length, 21);
		assert.equal(fields.update?.columns.length, 23);
	});

	it("exposes UI state derived from the menu item", () => {
		const runtime = MenuItemRuntime.fromRaw(menuTemRawMock);

		assert.equal(runtime.model.id, "timer-fpr2");
		assert.equal(runtime.model.text, "Timer FPR2");
		assert.equal(runtime.model.isFolder, false);
		assert.equal(runtime.hasChildren, true);
		assert.equal(runtime.isTable, true);
		assert.deepEqual(runtime.primaryKeyColumns, ["codef"]);
		assert.equal(runtime.hasPrimaryKey, true);
		assert.equal(runtime.hasCriteriaFields, true);
		assert.equal(runtime.hasInsertFields, true);
		assert.equal(runtime.hasUpdateFields, true);
		assert.equal(runtime.canInsert, true);
		assert.equal(runtime.canUpdate, true);
		assert.equal(runtime.canDelete, true);
	});

	it("requires primary keys for update and delete states", () => {
		const rawWithoutPrimaryKey = structuredClone(menuTemRawMock);

		for (const column of rawWithoutPrimaryKey.params?.tableParams?.columns ?? []) {
			column.primaryKey = false;
		}

		const runtime = MenuItemRuntime.fromRaw(rawWithoutPrimaryKey);

		assert.equal(runtime.hasPrimaryKey, false);
		assert.equal(runtime.canInsert, true);
		assert.equal(runtime.canUpdate, false);
		assert.equal(runtime.canDelete, false);
	});

	it("finds nested menu items by id", () => {
		const runtime = MenuItemRuntime.fromRaw(menuTemRawMock);
		const child = runtime.findById("timer-fpr2-active-staff");

		assert.equal(child?.model.text, "Active Staff");
		assert.equal(child?.tableParams?.name, "timer_fpr2_active_staff");
	});

	it("builds queries through convenience methods", async () => {
		const runtime = MenuItemRuntime.fromRaw(menuTemRawMock);

		assert.equal(
			await runtime.buildSelect(menuItemFieldValuesMock.criteria),
			"select codef, epon, onom, pat, active_from, active_to, sex, birthday, address, tel, email, mht, tel2, adt, afm, amka, ama, internal_tel from timer_fpr2",
		);
		assert.equal(await runtime.buildInsert(menuItemFieldValuesMock.insert), true);
		assert.equal(await runtime.buildUpdate(menuItemFieldValuesMock.update), true);
		assert.equal(
			await runtime.buildDelete({ key: menuItemFieldValuesMock.update.key }),
			"delete from timer_fpr2 where codef = A100",
		);
	});

	it("converts the wrapped runtime model back to raw data", () => {
		const runtime = MenuItemRuntime.fromRaw(menuTemRawMock);
		const raw = runtime.toRaw();

		assert.equal(raw.id, menuTemRawMock.id);
		assert.equal(raw.params?.tableParams?.handlers?.insert?.type, "dataFactory");
	});
});
