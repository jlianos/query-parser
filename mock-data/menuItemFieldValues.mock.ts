import type { CriteriaOperator, Scalar } from "../src/models/menu-item-models/index.ts";

type FieldValue = Scalar | Scalar[];

export type CriteriaFieldValue = {
	operator: CriteriaOperator;
	value: FieldValue;
};

export type MenuItemFieldValuesMock = {
	criteria: Record<string, CriteriaFieldValue>;
	insert: Record<string, CriteriaFieldValue>;
	update: {
		key: Record<string, CriteriaFieldValue>;
		values: Record<string, CriteriaFieldValue>;
	};
};

export const menuItemFieldValuesMock: MenuItemFieldValuesMock = {
	criteria: {
		codef: {
			operator: "equals",
			value: "A100",
		},
		epon: {
			operator: "contains",
			value: "Pap",
		},
		active_from: {
			operator: "between",
			value: ["2026-01-01T00:00", "2026-05-28T23:59"],
		},
		active_to: {
			operator: "lessThanOrEqual",
			value: "2026-12-31T23:59",
		},
		sex: {
			operator: "equals",
			value: 1,
		},
		employment_status: {
			operator: "in",
			value: ["active", "probation"],
		},
		department_id: {
			operator: "in",
			value: [10, 12, 15],
		},
		birthday: {
			operator: "greaterThanOrEqual",
			value: "1980-01-01",
		},
		email: {
			operator: "startsWith",
			value: "maria.",
		},
		internal_tel: {
			operator: "contains",
			value: "22",
		},
	},
	insert: {
		codef: {
			operator: "equals",
			value: "A100",
		},
		epon: {
			operator: "equals",
			value: "Papadopoulou",
		},
		onom: {
			operator: "equals",
			value: "Maria",
		},
		pat: {
			operator: "equals",
			value: "Nikolaos",
		},
		active_from: {
			operator: "equals",
			value: "2026-05-28T09:00",
		},
		active_to: {
			operator: "equals",
			value: null,
		},
		sex: {
			operator: "equals",
			value: 1,
		},
		employment_status: {
			operator: "equals",
			value: "active",
		},
		department_id: {
			operator: "equals",
			value: 12,
		},
		birthday: {
			operator: "equals",
			value: "1992-04-12",
		},
		address: {
			operator: "equals",
			value: "15 Example Street",
		},
		tel: {
			operator: "equals",
			value: "+302101234567",
		},
		email: {
			operator: "equals",
			value: "maria.papadopoulou@example.test",
		},
		mht: {
			operator: "equals",
			value: "Eleni",
		},
		tel2: {
			operator: "equals",
			value: null,
		},
		adt: {
			operator: "equals",
			value: "AB123456",
		},
		afm: {
			operator: "equals",
			value: "123456789",
		},
		amka: {
			operator: "equals",
			value: "01019212345",
		},
		ama: {
			operator: "equals",
			value: "AMA-2048",
		},
		internal_tel: {
			operator: "equals",
			value: "2244",
		},
		notes: {
			operator: "equals",
			value: "New employee imported from the onboarding form.",
		},
		archived: {
			operator: "equals",
			value: false,
		},
	},
	update: {
		key: {
			codef: {
				operator: "equals",
				value: "A100",
			},
		},
		values: {
			epon: {
				operator: "equals",
				value: "Papadopoulou",
			},
			onom: {
				operator: "equals",
				value: "Maria",
			},
			pat: {
				operator: "equals",
				value: "Nikolaos",
			},
			active_from: {
				operator: "equals",
				value: "2026-05-28T09:00",
			},
			active_to: {
				operator: "equals",
				value: "2027-05-28T17:00",
			},
			sex: {
				operator: "equals",
				value: 1,
			},
			employment_status: {
				operator: "equals",
				value: "active",
			},
			department_id: {
				operator: "equals",
				value: 15,
			},
			salary: {
				operator: "equals",
				value: 2450,
			},
			birthday: {
				operator: "equals",
				value: "1992-04-12",
			},
			address: {
				operator: "equals",
				value: "21 Updated Street",
			},
			tel: {
				operator: "equals",
				value: "+302109876543",
			},
			email: {
				operator: "equals",
				value: "m.papadopoulou@example.test",
			},
			mht: {
				operator: "equals",
				value: "Eleni",
			},
			tel2: {
				operator: "equals",
				value: "+306900000000",
			},
			adt: {
				operator: "equals",
				value: "AB123456",
			},
			afm: {
				operator: "equals",
				value: "123456789",
			},
			amka: {
				operator: "equals",
				value: "01019212345",
			},
			ama: {
				operator: "equals",
				value: "AMA-2048",
			},
			internal_tel: {
				operator: "equals",
				value: "3301",
			},
			notes: {
				operator: "equals",
				value: "Moved to the operations department.",
			},
			archived: {
				operator: "equals",
				value: false,
			},
		},
	},
};
