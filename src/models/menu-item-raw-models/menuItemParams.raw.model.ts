import type { ScreenType } from "./screenType.raw.model.ts";
import type { TableScreenParamsRaw } from "./tableScreenParams.raw.model.ts";

export type MenuItemParamsRaw = {
	screenType: ScreenType;
	tableParams?: TableScreenParamsRaw;
};
