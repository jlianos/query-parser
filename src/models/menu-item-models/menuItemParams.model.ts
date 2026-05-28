import type { ScreenType } from "./screenType.model.ts";
import type { TableScreenParams } from "./tableScreenParams.model.ts";

export type MenuItemParams = {
	screenType: ScreenType;
	tableParams?: TableScreenParams;
};
