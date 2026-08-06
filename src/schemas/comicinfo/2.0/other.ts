import z from "zod";

export const ListOfNames = z.string().transform((v) =>
	v
		.trim()
		.split(",")
		.map((e) => e.trim())
		.join(","),
);
export type ListOfNames = z.infer<typeof ListOfNames>;

export const ListOfURLs = z
	.string()
	.transform((v) =>
		v
			.trim()
			.split(" ")
			.map((e) => e.trim())
			.join(" "),
	)
	.refine((v) => !v.split(" ").some((v) => !z.url().safeParse(v).success));
export type ListOfURLs = z.infer<typeof ListOfURLs>;

export const LanguageISO = z
	.string()
	.regex(/^[a-z]{2,3}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}|\d{3}))?$/, {
		error: (e) => `Invalid Language "${String(e.input)}"`,
	})
	.transform((v) => v.trim());
export type LanguageISO = z.infer<typeof LanguageISO>;

export const CoerceToNumber = z
	.string()
	.transform((v) => Number(v.trim()))
	.refine((v) => !isNaN(v) && isFinite(v), {
		error: (e) => `Invalid Number "${String(e.input)}"`,
	});
export type CoerceToNumber = z.infer<typeof CoerceToNumber>;

export const CoerceToInteger = z
	.string()
	.transform((v) => Number(v.trim()))
	.refine((v) => !isNaN(v) && isFinite(v) && Number.isInteger(v), {
		error: (e) => `Invalid Integer "${String(e.input)}"`,
	})
	.pipe(z.int32());
export type CoerceToInteger = z.infer<typeof CoerceToInteger>;

export const CommunityRating = CoerceToNumber.pipe(z.number().min(0).max(5).multipleOf(0.01));
export type CommunityRating = z.infer<typeof CommunityRating>;
