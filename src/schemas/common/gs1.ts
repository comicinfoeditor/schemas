import { checkGTIN, checkISBN13 } from "@/utils/common/gs1.js";
import z from "zod";

export const ISBN13 = z
	.string()
	.transform((v) => v.replaceAll(/[^\d]/g, ""))
	.pipe(
		z
			.string()
			.regex(/^97[89]\d{10}$/, {
				error: (e) => `Invalid ISBN-13 "${String(e.input)}"`,
			})
			.refine((v) => checkISBN13(v), { error: "Invalid ISBN-13 check digit" }),
	);
export type ISBN13 = z.infer<typeof ISBN13>;

export const GTIN = z
	.string()
	.transform((v) => v.replaceAll(/[^\d]/g, ""))
	.pipe(
		z
			.string()
			.regex(/^(?:\d{8}|\d{12}|\d{13}|\d{14})$/, {
				error: (e) => `Invalid GTIN "${String(e.input)}"`,
			})
			.refine((v) => checkGTIN(v), { error: "Invalid GTIN check digit" }),
	);
export type GTIN = z.infer<typeof GTIN>;
