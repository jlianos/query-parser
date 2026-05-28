import type { MenuItemModelRaw } from "./menuItem.raw.model.ts";

export type MenuDataModelRaw = {
	mainHeaderText: string;
	subHeaderText: string;
	menuItems: MenuItemModelRaw[];
};
