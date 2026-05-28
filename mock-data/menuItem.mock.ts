import type { MenuItemModelRaw } from "../src/models/menu-item-raw-models/index.ts";

export const menuTemRawMock: MenuItemModelRaw = {
	id: "timer-fpr2",
	text: "Timer FPR2",
	icon: "clock",
	iconColor: "text-teal-400",
	isFolder: false,
	items: [
		{
			id: "timer-fpr2-reports",
			text: "Timer FPR2 Reports",
			icon: "chart-bar",
			iconColor: "text-indigo-400",
			isFolder: true,
			items: [
				{
					id: "timer-fpr2-active-staff",
					text: "Active Staff",
					icon: "users",
					iconColor: "text-emerald-400",
					isFolder: false,
					items: [],
					params: {
						screenType: "table",
						tableParams: {
							name: "timer_fpr2_active_staff",
							columns: [
								{
									name: "codef",
									label: "Code",
									type: "string",
									primaryKey: true,
									visible: true,
									retrieve: {
										enabled: true,
										criteria: {
											enabled: true,
											allowedFilters: ["equals"],
										},
									},
								},
								{
									name: "full_name",
									label: "Full name",
									type: "string",
									visible: true,
									retrieve: {
										enabled: true,
										criteria: {
											enabled: true,
											allowedFilters: ["contains", "startsWith"],
										},
									},
								},
							],
							handlers: {
								select: {
									type: "queryFactory",
									resolve:
										"(input) => 'select codef, full_name from timer_fpr2_active_staff where active = 1 and codef = ' + input.criteria.codef",
								},
							},
						},
					},
				},
			],
		},
	],
	params: {
		screenType: "table",
		tableParams: {
			name: "timer_fpr2",
			columns: [
				{
					name: "codef",
					label: "Code",
					type: "string",
					primaryKey: true,
					visible: true,
					sortable: true,
					filterable: true,
					retrieve: {
						enabled: true,
						criteria: {
							enabled: true,
							allowedFilters: ["equals", "greaterThan", "lessThan"],
						},
					},
				},
				{
					name: "epon",
					label: "Surname",
					type: "string",
					visible: true,
					sortable: true,
					filterable: true,
					retrieve: {
						enabled: true,
						criteria: {
							enabled: true,
							allowedFilters: ["contains", "equals", "startsWith"],
						},
					},
					insert: {
						enabled: true,
						required: true,
					},
					update: {
						enabled: true,
						required: true,
					},
				},
				{
					name: "onom",
					label: "Name",
					type: "string",
					visible: true,
					sortable: true,
					filterable: true,
					retrieve: {
						enabled: true,
						criteria: {
							enabled: true,
							allowedFilters: ["contains", "equals", "startsWith"],
						},
					},
					insert: {
						enabled: true,
						required: true,
					},
					update: {
						enabled: true,
						required: true,
					},
				},
				{
					name: "pat",
					label: "Father",
					type: "string",
					visible: true,
					sortable: true,
					filterable: true,
					retrieve: {
						enabled: true,
						criteria: {
							enabled: true,
							allowedFilters: ["contains", "equals", "startsWith"],
						},
					},
					insert: {
						enabled: true,
					},
					update: {
						enabled: true,
					},
				},
				{
					name: "active_from",
					label: "Active From",
					type: "datetime",
					visible: true,
					sortable: true,
					filterable: true,
					retrieve: {
						enabled: true,
						criteria: {
							enabled: true,
							allowedFilters: ["greaterThanOrEqual", "lessThanOrEqual", "between"],
						},
					},
					insert: {
						enabled: true,
					},
					update: {
						enabled: true,
					},
				},
				{
					name: "active_to",
					label: "Active To",
					type: "datetime",
					visible: true,
					sortable: true,
					filterable: true,
					retrieve: {
						enabled: true,
						criteria: {
							enabled: true,
							allowedFilters: ["greaterThanOrEqual", "lessThanOrEqual", "between"],
						},
					},
					insert: {
						enabled: true,
					},
					update: {
						enabled: true,
					},
				},
				{
					name: "sex",
					label: "Sex",
					type: "number",
					visible: true,
					sortable: true,
					filterable: true,
					retrieve: {
						enabled: true,
						criteria: {
							enabled: true,
							allowedFilters: ["equals"],
						},
					},
					insert: {
						enabled: true,
					},
					update: {
						enabled: true,
					},
				},
				{
					name: "employment_status",
					label: "Employment Status",
					type: "string",
					visible: true,
					sortable: true,
					filterable: true,
					retrieve: {
						enabled: true,
						criteria: {
							enabled: true,
							required: true,
							allowedFilters: ["equals", "notEquals", "in"],
						},
					},
					insert: {
						enabled: true,
						required: true,
					},
					update: {
						enabled: true,
						required: true,
					},
					lookup: {
						enabled: true,
						handler: {
							type: "query",
							sql: "select status_code as value, status_label as label from employment_statuses",
						},
					},
				},
				{
					name: "department_id",
					label: "Department",
					type: "number",
					visible: true,
					sortable: true,
					filterable: true,
					retrieve: {
						enabled: true,
						criteria: {
							enabled: true,
							allowedFilters: ["equals", "in"],
						},
					},
					insert: {
						enabled: true,
						required: true,
					},
					update: {
						enabled: true,
					},
					lookup: {
						enabled: true,
						handler: {
							type: "queryFactory",
							resolve:
								"(input) => 'select id as value, name as label from departments where company_id = ' + input.criteria.companyId",
						},
					},
				},
				{
					name: "salary",
					label: "Salary",
					type: "number",
					visible: false,
					sortable: true,
					filterable: false,
					update: {
						enabled: true,
					},
				},
				{
					name: "notes",
					type: "string",
					visible: false,
					sortable: false,
					filterable: true,
					retrieve: {
						enabled: false,
						criteria: {
							enabled: true,
							allowedFilters: ["contains"],
						},
					},
					insert: {
						enabled: true,
					},
					update: {
						enabled: true,
					},
				},
				{
					name: "archived",
					label: "Archived",
					type: "boolean",
					visible: false,
					sortable: true,
					filterable: true,
					retrieve: {
						enabled: true,
						criteria: {
							enabled: false,
							allowedFilters: ["equals"],
						},
					},
					insert: {
						enabled: true,
					},
					update: {
						enabled: true,
					},
				},
				{
					name: "birthday",
					label: "Birthday",
					type: "date",
					visible: true,
					sortable: true,
					filterable: true,
					retrieve: {
						enabled: true,
						criteria: {
							enabled: true,
							allowedFilters: ["equals", "greaterThanOrEqual", "lessThanOrEqual"],
						},
					},
					insert: {
						enabled: true,
					},
					update: {
						enabled: true,
					},
				},
				{
					name: "address",
					label: "Address",
					type: "string",
					visible: true,
					sortable: true,
					filterable: true,
					insert: {
						enabled: true,
					},
					update: {
						enabled: true,
					},
				},
				{
					name: "tel",
					label: "Phone",
					type: "string",
					visible: true,
					sortable: true,
					filterable: true,
					retrieve: {
						enabled: true,
						criteria: {
							enabled: true,
							allowedFilters: ["contains", "equals", "startsWith"],
						},
					},
					insert: {
						enabled: true,
					},
					update: {
						enabled: true,
					},
				},
				{
					name: "email",
					label: "Email",
					type: "string",
					visible: true,
					sortable: true,
					filterable: true,
					retrieve: {
						enabled: true,
						criteria: {
							enabled: true,
							allowedFilters: ["contains", "equals", "startsWith"],
						},
					},
					insert: {
						enabled: true,
					},
					update: {
						enabled: true,
					},
				},
				{
					name: "mht",
					label: "Mother",
					type: "string",
					visible: true,
					sortable: true,
					filterable: true,
					insert: {
						enabled: true,
					},
					update: {
						enabled: true,
					},
				},
				{
					name: "tel2",
					label: "Phone 2",
					type: "string",
					visible: true,
					sortable: true,
					filterable: true,
					insert: {
						enabled: true,
					},
					update: {
						enabled: true,
					},
				},
				{
					name: "adt",
					label: "ID Card",
					type: "string",
					visible: true,
					sortable: true,
					filterable: true,
					retrieve: {
						enabled: true,
						criteria: {
							enabled: true,
							allowedFilters: ["contains", "equals", "startsWith"],
						},
					},
					insert: {
						enabled: true,
					},
					update: {
						enabled: true,
					},
				},
				{
					name: "afm",
					label: "AFM",
					type: "string",
					visible: true,
					sortable: true,
					filterable: true,
					retrieve: {
						enabled: true,
						criteria: {
							enabled: true,
							allowedFilters: ["contains", "equals", "startsWith"],
						},
					},
					insert: {
						enabled: true,
					},
					update: {
						enabled: true,
					},
				},
				{
					name: "amka",
					label: "AMKA",
					type: "string",
					visible: true,
					sortable: true,
					filterable: true,
					retrieve: {
						enabled: true,
						criteria: {
							enabled: true,
							allowedFilters: ["contains", "equals", "startsWith"],
						},
					},
					insert: {
						enabled: true,
					},
					update: {
						enabled: true,
					},
				},
				{
					name: "ama",
					label: "AMA",
					type: "string",
					visible: true,
					sortable: true,
					filterable: true,
					insert: {
						enabled: true,
					},
					update: {
						enabled: true,
					},
				},
				{
					name: "internal_tel",
					label: "Internal Phone",
					type: "string",
					visible: true,
					sortable: true,
					filterable: true,
					retrieve: {
						enabled: true,
						criteria: {
							enabled: true,
							allowedFilters: ["contains", "equals", "startsWith"],
						},
					},
					insert: {
						enabled: true,
					},
					update: {
						enabled: true,
					},
				},
			],
			handlers: {
				select: {
					type: "query",
					sql: "select codef, epon, onom, pat, active_from, active_to, sex, birthday, address, tel, email, mht, tel2, adt, afm, amka, ama, internal_tel from timer_fpr2",
				},
				insert: {
					type: "dataFactory",
					resolve: "(input) => Boolean(input.values.codef || input.values.epon)",
				},
				update: {
					type: "dataFactory",
					resolve: "(input) => Boolean(input.key.codef && input.values)",
				},
				delete: {
					type: "queryFactory",
					resolve: "(input) => 'delete from timer_fpr2 where codef = ' + input.key.codef",
				},
			},
			permissions: {
				insert: true,
				update: true,
				delete: true,
			},
		},
	},
};
