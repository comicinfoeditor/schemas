import { GTIN, ISBN13 } from "@/schemas/common/gs1.js";
import { z } from "zod";
import { EnumAgeRating, EnumManga, EnumYesNo } from "./enums.js";
import {
	CommunityRating,
	LanguageISO,
	ListOfNames,
	ListOfURLs,
	StringifiedInteger,
} from "./other.js";

export const ComicInfo20 = z.strictObject({
	Title: z.object({ "#text": z.string() }).optional(),
	Series: z.object({ "#text": z.string() }).optional(),
	LocalizedSeries: z.object({ "#text": z.string() }).optional(),
	SeriesSort: z.object({ "#text": z.string() }).optional(),
	Number: z.object({ "#text": z.string() }).optional(),
	Count: z.object({ "#text": StringifiedInteger }).optional(),
	Volume: z.object({ "#text": StringifiedInteger }).optional(),

	/** Alternate or crossover series title */
	AlternateSeries: z.object({ "#text": z.string() }).optional(),
	/** Number within the alternate series */
	AlternateNumber: z.object({ "#text": z.string() }).optional(),
	/** Total books in the alternate series, or -1 when unknown */
	AlternateCount: z.object({ "#text": StringifiedInteger }).optional(),

	Summary: z.object({ "#text": z.string() }).optional(),
	Review: z.object({ "#text": z.string() }).optional(),

	/** Free-text application or provenance notes */
	Notes: z.object({ "#text": z.string() }).optional(),
	Year: z.object({ "#text": StringifiedInteger }).optional(),
	Month: z.object({ "#text": StringifiedInteger }).optional(),
	Day: z.object({ "#text": StringifiedInteger }).optional(),
	/** Conventionally comma-separated */
	Writer: z.object({ "#text": ListOfNames }).optional(),
	/** Conventionally comma-separated */
	Penciller: z.object({ "#text": ListOfNames }).optional(),
	/** Conventionally comma-separated */
	Inker: z.object({ "#text": ListOfNames }).optional(),
	/** Conventionally comma-separated */
	Colorist: z.object({ "#text": ListOfNames }).optional(),
	/** Conventionally comma-separated */
	Letterer: z.object({ "#text": ListOfNames }).optional(),
	/** Conventionally comma-separated */
	CoverArtist: z.object({ "#text": ListOfNames }).optional(),
	/** Conventionally comma-separated */
	Editor: z.object({ "#text": ListOfNames }).optional(),
	/** Conventionally comma-separated */
	Translator: z.object({ "#text": ListOfNames }).optional(),
	/** Conventionally comma-separated */
	Other: z.object({ "#text": ListOfNames }).optional(),

	Publisher: z.object({ "#text": z.string() }).optional(),
	Imprint: z.object({ "#text": z.string() }).optional(),

	/** Conventionally comma-separated */
	Genre: z.object({ "#text": ListOfNames }).optional(),
	/** Conventionally comma-separated */
	Tags: z.object({ "#text": ListOfNames }).optional(),

	/** Conventionally space-separated */
	Web: z.object({ "#text": ListOfURLs }).optional(),
	PageCount: z.object({ "#text": StringifiedInteger }).optional(),
	/** Language code; BCP 47 is recommended */
	LanguageISO: z.object({ "#text": LanguageISO }).optional(),
	/** Original binding or presentation format */
	Format: z.object({ "#text": z.string() }).optional(),
	BlackAndWhite: z.object({ "#text": EnumYesNo }).optional(),
	Manga: z.object({ "#text": EnumManga }).optional(),

	/** Conventionally comma-separated */
	Characters: z.object({ "#text": ListOfNames }).optional(),
	/** Conventionally comma-separated */
	Teams: z.object({ "#text": ListOfNames }).optional(),
	/** Conventionally comma-separated */
	Locations: z.object({ "#text": ListOfNames }).optional(),
	MainCharacterOrTeam: z.object({ "#text": z.string() }).optional(),

	/** Free-text information about the scan */
	ScanInformation: z.object({ "#text": z.string() }).optional(),

	/** Story arc or reading-order name(s), conventionally comma-separated */
	StoryArc: z.object({ "#text": ListOfNames }).optional(),
	/** Conventionally comma-separated */
	StoryArcNumber: z.object({ "#text": ListOfNames }).optional(),

	/** Conventionally comma-separated */
	SeriesGroup: z.object({ "#text": ListOfNames }).optional(),
	AgeRating: z.object({ "#text": EnumAgeRating }).optional(),
	CommunityRating: z.object({ "#text": CommunityRating }).optional(),

	GTIN: z.object({ "#text": z.union([ISBN13, GTIN]) }).optional(),
});
export type ComicInfo20 = z.infer<typeof ComicInfo20>;
