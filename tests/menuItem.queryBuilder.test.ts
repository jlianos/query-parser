import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { menuTemRawMock } from "../mock-data/menuItem.mock.ts";
import { menuItemFieldValuesMock } from "../mock-data/menuItemFieldValues.mock.ts";
import type { MenuItemModel } from "../src/models/menu-item-models/index.ts";
import { buildMenuItemQuery } from "../src/utils/menuItem.queryBuilder.ts";
import { transformMenuItemModel } from "../src/utils/menuItem.transformer.ts";

describe("buildMenuItemQuery", () => {
	it("uses configured string queries and only replaces placeholders", async () => {
		const menuItem = withHandlers(transformMenuItemModel(menuTemRawMock), {
			select: {
				type: "query",
				sql: `select * from timer_fpr2 where codef = ${placeholder("codef")} and employment_status in (${placeholder("employment_status")}) and active_from between ${placeholder("active_from")}`,
			},
		});

		const sql = await buildMenuItemQuery({
			action: "select",
			menuItem,
			values: menuItemFieldValuesMock.criteria,
		});

		assert.equal(
			sql,
			"select * from timer_fpr2 where codef = 'A100' and employment_status in ('active', 'probation') and active_from between '2026-01-01T00:00' and '2026-05-28T23:59'",
		);
	});

	it("uses configured query factories and then replaces placeholders", async () => {
		const menuItem = withHandlers(transformMenuItemModel(menuTemRawMock), {
			select: {
				type: "queryFactory",
				resolve: (input) =>
					`select * from timer_fpr2 where codef = '${input.criteria.codef}' and department_id in (${placeholder("department_id")})`,
			},
		});

		const sql = await buildMenuItemQuery({
			action: "select",
			menuItem,
			values: menuItemFieldValuesMock.criteria,
		});

		assert.equal(sql, "select * from timer_fpr2 where codef = 'A100' and department_id in (10, 12, 15)");
	});

	it("uses configured data factories as data producers", async () => {
		const menuItem = transformMenuItemModel(menuTemRawMock);

		const result = await buildMenuItemQuery({
			action: "insert",
			menuItem,
			values: menuItemFieldValuesMock.insert,
		});

		assert.equal(result, true);
	});

	it("builds default select SQL from criteria when no handler exists", async () => {
		const menuItem = withoutHandlers(transformMenuItemModel(menuTemRawMock));

		const sql = await buildMenuItemQuery({
			action: "select",
			menuItem,
			values: menuItemFieldValuesMock.criteria,
		});

		assert.equal(
			sql,
			"select codef, epon, onom, pat, active_from, active_to, sex, employment_status, department_id, birthday, address, tel, email, mht, tel2, adt, afm, amka, ama, internal_tel from timer_fpr2 where codef = 'A100' and epon like '%Pap%' and active_from between '2026-01-01T00:00' and '2026-05-28T23:59' and active_to <= '2026-12-31T23:59' and sex = 1 and employment_status in ('active', 'probation') and department_id in (10, 12, 15) and birthday >= '1980-01-01' and email like 'maria.%' and internal_tel like '%22%'",
		);
	});

	it("builds default insert SQL when no handler exists", async () => {
		const menuItem = withoutHandlers(transformMenuItemModel(menuTemRawMock));

		const sql = await buildMenuItemQuery({
			action: "insert",
			menuItem,
			values: menuItemFieldValuesMock.insert,
		});

		assert.equal(
			sql,
			"insert into timer_fpr2 (codef, epon, onom, pat, active_from, active_to, sex, employment_status, department_id, birthday, address, tel, email, mht, tel2, adt, afm, amka, ama, internal_tel, notes, archived) values ('A100', 'Papadopoulou', 'Maria', 'Nikolaos', '2026-05-28T09:00', null, 1, 'active', 12, '1992-04-12', '15 Example Street', '+302101234567', 'maria.papadopoulou@example.test', 'Eleni', null, 'AB123456', '123456789', '01019212345', 'AMA-2048', '2244', 'New employee imported from the onboarding form.', false)",
		);
	});

	it("builds default update SQL when no handler exists", async () => {
		const menuItem = withoutHandlers(transformMenuItemModel(menuTemRawMock));

		const sql = await buildMenuItemQuery({
			action: "update",
			menuItem,
			values: menuItemFieldValuesMock.update,
		});

		assert.equal(
			sql,
			"update timer_fpr2 set epon = 'Papadopoulou', onom = 'Maria', pat = 'Nikolaos', active_from = '2026-05-28T09:00', active_to = '2027-05-28T17:00', sex = 1, employment_status = 'active', department_id = 15, salary = 2450, birthday = '1992-04-12', address = '21 Updated Street', tel = '+302109876543', email = 'm.papadopoulou@example.test', mht = 'Eleni', tel2 = '+306900000000', adt = 'AB123456', afm = '123456789', amka = '01019212345', ama = 'AMA-2048', internal_tel = '3301', notes = 'Moved to the operations department.', archived = false where codef = 'A100'",
		);
	});

	it("builds default delete SQL from mock key values when no handler exists", async () => {
		const menuItem = withoutHandlers(transformMenuItemModel(menuTemRawMock));

		const sql = await buildMenuItemQuery({
			action: "delete",
			menuItem,
			values: {
				key: menuItemFieldValuesMock.update.key,
			},
		});

		assert.equal(sql, "delete from timer_fpr2 where codef = 'A100'");
	});
});

const withoutHandlers = (menuItem: MenuItemModel): MenuItemModel => {
	const tableParams = menuItem.params?.tableParams;

	if (!tableParams || !menuItem.params) {
		return menuItem;
	}

	const { handlers: _handlers, ...tableParamsWithoutHandlers } = tableParams;

	return {
		...menuItem,
		params: {
			...menuItem.params,
			tableParams: tableParamsWithoutHandlers,
		},
	};
};

const withHandlers = (
	menuItem: MenuItemModel,
	handlers: NonNullable<NonNullable<NonNullable<MenuItemModel["params"]>["tableParams"]>["handlers"]>,
): MenuItemModel => {
	const tableParams = menuItem.params?.tableParams;

	if (!tableParams || !menuItem.params) {
		return menuItem;
	}

	return {
		...menuItem,
		params: {
			...menuItem.params,
			tableParams: {
				...tableParams,
				handlers,
			},
		},
	};
};

const placeholder = (name: string): string => `$\{${name}}`;
