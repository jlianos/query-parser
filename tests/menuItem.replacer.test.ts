import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { menuTemRawMock } from "../mock-data/menuItem.mock.ts";
import { replaceMenuItemModel } from "../src/utils/menuItem.replacer.ts";
import { transformMenuItemModel } from "../src/utils/menuItem.reviver.ts";

describe("replaceMenuItemModel", () => {
	it("turns a runtime menu item back into raw JSON-safe data", () => {
		const menuItem = transformMenuItemModel(menuTemRawMock);
		const raw = replaceMenuItemModel(menuItem);

		assert.equal(raw.id, menuTemRawMock.id);
		assert.equal(raw.text, menuTemRawMock.text);
		assert.equal(raw.items.length, 1);
		assert.equal(raw.items[0]?.items.length, 1);
		assert.equal(raw.params?.tableParams?.columns.length, 23);
		assert.equal(raw.params?.tableParams?.handlers?.select?.type, "query");
		assert.equal(raw.params?.tableParams?.handlers?.insert?.type, "dataFactory");
	});

	it("serializes runtime handler functions as source text", () => {
		const menuItem = transformMenuItemModel(menuTemRawMock);
		const raw = replaceMenuItemModel(menuItem);
		const insertHandler = raw.params?.tableParams?.handlers?.insert;
		const nestedSelectHandler = raw.items[0]?.items[0]?.params?.tableParams?.handlers?.select;

		assert.equal(insertHandler?.type, "dataFactory");
		assert.equal(nestedSelectHandler?.type, "queryFactory");

		if (insertHandler?.type !== "dataFactory") {
			assert.fail("Expected insert handler to be a raw data factory");
		}

		if (nestedSelectHandler?.type !== "queryFactory") {
			assert.fail("Expected nested select handler to be a raw query factory");
		}

		assert.match(insertHandler.resolve, /Boolean\(input\.values\.codef/);
		assert.match(nestedSelectHandler.resolve, /timer_fpr2_active_staff/);
	});

	it("can revive replaced raw data again", async () => {
		const menuItem = transformMenuItemModel(menuTemRawMock);
		const raw = replaceMenuItemModel(menuItem);
		const revived = transformMenuItemModel(raw);
		const insertHandler = revived.params?.tableParams?.handlers?.insert;

		assert.equal(revived.id, menuItem.id);
		assert.equal(insertHandler?.type, "dataFactory");

		if (insertHandler?.type !== "dataFactory") {
			assert.fail("Expected revived insert handler to be a data factory");
		}

		assert.equal(await insertHandler.resolve({ values: { codef: "A1" } }), true);
	});
});
