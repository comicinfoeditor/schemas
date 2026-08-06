import z from "zod";

export const EnumYesNo = z.enum(["Unknown", "No", "Yes"]);
export type EnumYesNo = z.infer<typeof EnumYesNo>;

export const EnumManga = z.enum(["Unknown", "No", "Yes", "YesAndRightToLeft"]);
export type EnumManga = z.infer<typeof EnumManga>;

export const EnumAgeRating = z.enum([
	"Unknown",
	"Adults Only 18+",
	"Early Childhood",
	"Everyone",
	"Everyone 10+",
	"G",
	"Kids to Adults",
	"M",
	"MA15+",
	"Mature 17+",
	"PG",
	"R18+",
	"Rating Pending",
	"Teen",
	"X18+",
]);
export type EnumAgeRating = z.infer<typeof EnumAgeRating>;

export const EnumComicPageType = z.enum([
	"FrontCover",
	"InnerCover",
	"Roundup",
	"Story",
	"Advertisement",
	"Editorial",
	"Letters",
	"Preview",
	"BackCover",
	"Other",
	"Deleted",
]);
export type EnumComicPageType = z.infer<typeof EnumComicPageType>;
