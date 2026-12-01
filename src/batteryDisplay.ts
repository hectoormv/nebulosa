export type BatteryDisplay = "auto" | "show" | "hide";

/** How the PC battery is shown: "auto" hides it on PCs with no battery. */
export function asBatteryDisplay(value: unknown): BatteryDisplay {
	return value === "show" || value === "hide" ? value : "auto";
}
