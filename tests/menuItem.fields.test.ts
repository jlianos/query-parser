import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { menuTemRawMock } from "../mock-data/menuItem.mock.ts";
import { createMenuItemFields } from "../src/utils/menuItem.fields.ts";
import { transformMenuItemModel } from "../src/utils/menuItem.transformer.ts";

describe("createMenuItemFields", () => {
	it("creates criteria, insert, and update sections from a menu item", () => {
		const menuItem = transformMenuItemModel(menuTemRawMock);
		const fields = createMenuItemFields(menuItem);

		assert.equal(fields.criteria?.title, "Filter Timer FPR2");
		assert.equal(fields.insert?.title, "Add Timer FPR2");
		assert.equal(fields.update?.title, "Update Timer FPR2");

		assert.equal(fields.criteria?.columns.length, 16);
		assert.equal(fields.insert?.columns.length, 21);
		assert.equal(fields.update?.columns.length, 23);
	});

	it("maps criteria metadata from retrievable table columns", () => {
		const menuItem = transformMenuItemModel(menuTemRawMock);
		const fields = createMenuItemFields(menuItem);

		assert.deepEqual(fields.criteria?.columns[0], {
			name: "codef",
			label: "Code",
			type: "string",
			allowedOperators: ["equals", "greaterThan", "lessThan"],
		});
	});

	it("marks required insert and update fields", () => {
		const menuItem = transformMenuItemModel(menuTemRawMock);
		const fields = createMenuItemFields(menuItem);

		assert.deepEqual(
			fields.insert?.columns.find((column) => column.name === "epon"),
			{
				name: "epon",
				label: "Surname",
				type: "string",
				required: true,
			},
		);

		assert.deepEqual(
			fields.update?.columns.find((column) => column.name === "epon"),
			{
				name: "epon",
				label: "Surname",
				type: "string",
				required: true,
			},
		);
	});

	it("includes primary keys as readonly update fields", () => {
		const menuItem = transformMenuItemModel(menuTemRawMock);
		const fields = createMenuItemFields(menuItem);

		assert.deepEqual(fields.update?.columns[0], {
			name: "codef",
			label: "Code",
			type: "string",
			readonly: true,
		});
	});

	it("maps required criteria fields and ignores disabled criteria", () => {
		const menuItem = transformMenuItemModel(menuTemRawMock);
		const fields = createMenuItemFields(menuItem);

		assert.deepEqual(
			fields.criteria?.columns.find((column) => column.name === "employment_status"),
			{
				name: "employment_status",
				label: "Employment Status",
				type: "string",
				allowedOperators: ["equals", "notEquals", "in"],
				required: true,
			},
		);

		assert.equal(
			fields.criteria?.columns.some((column) => column.name === "notes" || column.name === "archived"),
			false,
		);
	});

	it("creates labels from names when a column label is missing", () => {
		const menuItem = transformMenuItemModel(menuTemRawMock);
		const fields = createMenuItemFields(menuItem);

		assert.equal(fields.insert?.columns.find((column) => column.name === "notes")?.label, "Notes");
	});
});
