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

export const StringifiedInteger = z
	.string()
	.transform((v) => v.trim())
	.pipe(
		z
			.string()
			.refine(
				(v) => {
					const n = Number(v);
					return Number.isInteger(n) && !Number.isNaN(n);
				},
				{
					error: (e) => `Invalid Integer "${String(e.input)}"`,
				},
			)
			.regex(/^-?[\d]+$/, {
				error: (e) => `Invalid Integer "${String(e.input)}"`,
			}),
	);
export type StringifiedInteger = z.infer<typeof StringifiedInteger>;

export const StringifiedNumber = z
	.string()
	.transform((v) => v.trim())
	.pipe(
		z
			.string()
			.refine(
				(v) => {
					const n = Number(v);
					return !Number.isNaN(n) && Number.isFinite(n);
				},
				{
					error: (e) => `Invalid Number "${String(e.input)}"`,
				},
			)
			.regex(/^-?[\d]+(\.\d+)?$/, {
				error: (e) => `Invalid Number "${String(e.input)}"`,
			}),
	);
export type StringifiedNumber = z.infer<typeof StringifiedNumber>;

export const CommunityRating = StringifiedNumber.pipe(
	z.string().refine((v) => {
		const n = Number(v);

		if (n < 0 && n > 5) {
			return false;
		}

		if (n.toString().includes(".")) {
			const decimalPlaces = n.toString().split(".")[1] ?? "";
			return decimalPlaces.length <= 2;
		}

		return true;
	}),
);
export type CommunityRating = z.infer<typeof CommunityRating>;
