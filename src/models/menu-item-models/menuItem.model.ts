import type { MenuItemParams } from "./menuItemParams.model.ts";

export type MenuItemModel = {
	id: string;
	text: string;
	icon: string;
	iconColor: string;
	params?: MenuItemParams;
	isFolder: boolean;
	items: MenuItemModel[];
};
