import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { menuTemRawMock } from "../mock-data/menuItem.mock.ts";
import type { MenuItemModelRaw } from "../src/models/menu-item-raw-models/index.ts";
import { transformMenuItemModel } from "../src/utils/menuItem.transformer.ts";

describe("transformMenuItemModel", () => {
	it("transforms the raw menu item mock into a runtime menu item", () => {
		const menuItem = transformMenuItemModel(menuTemRawMock);

		assert.equal(menuItem.id, menuTemRawMock.id);
		assert.equal(menuItem.text, menuTemRawMock.text);
		assert.equal(menuItem.items.length, 1);
		assert.equal(menuItem.items[0]?.items.length, 1);
		assert.equal(menuItem.params?.screenType, "table");
		assert.equal(menuItem.params?.tableParams?.name, "timer_fpr2");
		assert.equal(menuItem.params?.tableParams?.columns.length, 23);
		assert.deepEqual(menuItem.params?.tableParams?.permissions, {
			insert: true,
			update: true,
			delete: true,
		});
	});

	it("keeps query handlers as SQL handlers", () => {
		const menuItem = transformMenuItemModel(menuTemRawMock);
		const selectHandler = menuItem.params?.tableParams?.handlers?.select;

		assert.equal(selectHandler?.type, "query");

		if (selectHandler?.type !== "query") {
			assert.fail("Expected select handler to be a query handler");
		}

		assert.match(selectHandler.sql, /from timer_fpr2/);
	});

	it("compiles nested menu item query factories", async () => {
		const menuItem = transformMenuItemModel(menuTemRawMock);
		const nestedSelectHandler = menuItem.items[0]?.items[0]?.params?.tableParams?.handlers?.select;

		assert.equal(nestedSelectHandler?.type, "queryFactory");

		if (nestedSelectHandler?.type !== "queryFactory") {
			assert.fail("Expected nested select handler to be a query factory handler");
		}

		const sql = await nestedSelectHandler.resolve({ criteria: { codef: 42 } });

		assert.equal(sql, "select codef, full_name from timer_fpr2_active_staff where active = 1 and codef = 42");
	});

	it("compiles mutation handlers from the raw mock", async () => {
		const menuItem = transformMenuItemModel(menuTemRawMock);
		const insertHandler = menuItem.params?.tableParams?.handlers?.insert;
		const deleteHandler = menuItem.params?.tableParams?.handlers?.delete;

		assert.equal(insertHandler?.type, "dataFactory");
		assert.equal(deleteHandler?.type, "queryFactory");

		if (insertHandler?.type !== "dataFactory") {
			assert.fail("Expected insert handler to be a data factory handler");
		}

		if (deleteHandler?.type !== "queryFactory") {
			assert.fail("Expected delete handler to be a query factory handler");
		}

		assert.equal(await insertHandler.resolve({ values: { codef: "A1" } }), true);
		assert.equal(await deleteHandler.resolve({ key: { codef: "A1" } }), "delete from timer_fpr2 where codef = A1");
	});

	it("compiles raw factory handler source into callable functions", async () => {
		const raw: MenuItemModelRaw = {
			id: "factory-test",
			text: "Factory Test",
			icon: "code",
			iconColor: "text-blue-400",
			isFolder: false,
			items: [],
			params: {
				screenType: "table",
				tableParams: {
					name: "factory_test",
					columns: [],
					handlers: {
						select: {
							type: "queryFactory",
							resolve: "(input) => 'select * from factory_test where id = ' + input.criteria.id",
						},
					},
				},
			},
		};

		const menuItem = transformMenuItemModel(raw);
		const selectHandler = menuItem.params?.tableParams?.handlers?.select;

		assert.equal(selectHandler?.type, "queryFactory");

		if (selectHandler?.type !== "queryFactory") {
			assert.fail("Expected select handler to be a query factory handler");
		}

		const sql = await selectHandler.resolve({ criteria: { id: 7 } });

		assert.equal(sql, "select * from factory_test where id = 7");
	});
});
