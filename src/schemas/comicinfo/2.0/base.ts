import { GTIN, ISBN13 } from "@/schemas/common/gs1.js";
import { z } from "zod";
import { EnumAgeRating, EnumComicPageType, EnumManga, EnumYesNo } from "./enums.js";
import { CoerceToInteger, CommunityRating, LanguageISO, ListOfNames, ListOfURLs } from "./other.js";

const ComicPageInfo = z.strictObject({
	/** Page/Image number */
	Image: CoerceToInteger,
	Type: z.union([
		z.array(EnumComicPageType).default(["Story"]),
		EnumComicPageType.default("Story"),
	]),
	/** Whether the image is a double-page spread */
	DoublePage: z.stringbool().default(false),
	/** Image file size, nominally in bytes */
	ImageSize: CoerceToInteger.default(0),
	/** Application-defined page key */
	Key: z.string().optional(),
	/** Bookmark information used by compatible readers */
	Bookmark: z.string().optional(),
	/** Image width in pixels, or -1 when unknown */
	ImageWidth: CoerceToInteger.default(-1),
	/** Image height in pixels, or -1 when unknown */
	ImageHeight: CoerceToInteger.default(-1),
});

export const ComicInfo20 = z.strictObject({
	Title: z.string().optional(),
	Series: z.string().optional(),
	Number: z.string().optional(),
	Count: CoerceToInteger.default(-1).optional(),
	Volume: CoerceToInteger.default(-1).optional(),

	/** Alternate or crossover series title */
	AlternateSeries: z.string().optional(),
	/** Number within the alternate series */
	AlternateNumber: z.string().optional(),
	/** Total books in the alternate series, or -1 when unknown */
	AlternateCount: CoerceToInteger.default(-1).optional(),

	Summary: z.string().optional(),
	Review: z.string().optional(),

	/** Free-text application or provenance notes */
	Notes: z.string().optional(),
	Year: CoerceToInteger.default(-1).optional(),
	Month: CoerceToInteger.default(-1).optional(),
	Day: CoerceToInteger.default(-1).optional(),
	/** Conventionally comma-separated */
	Writer: ListOfNames.optional(),
	/** Conventionally comma-separated */
	Penciller: ListOfNames.optional(),
	/** Conventionally comma-separated */
	Inker: ListOfNames.optional(),
	/** Conventionally comma-separated */
	Colorist: ListOfNames.optional(),
	/** Conventionally comma-separated */
	Letterer: ListOfNames.optional(),
	/** Conventionally comma-separated */
	CoverArtist: ListOfNames.optional(),
	/** Conventionally comma-separated */
	Editor: ListOfNames.optional(),
	/** Conventionally comma-separated */
	Translator: ListOfNames.optional(),

	Publisher: z.string().optional(),
	Imprint: z.string().optional(),

	/** Conventionally comma-separated */
	Genre: ListOfNames.optional(),
	/** Conventionally comma-separated */
	Tags: ListOfNames.optional(),

	/** Conventionally space-separated */
	Web: ListOfURLs.optional(),
	PageCount: CoerceToInteger.optional(),
	/** Language code; BCP 47 is recommended */
	LanguageISO: LanguageISO.optional(),
	/** Original binding or presentation format */
	Format: z.string().optional(),
	BlackAndWhite: EnumYesNo.default("Unknown").optional(),
	Manga: EnumManga.default("Unknown").optional(),

	/** Conventionally comma-separated */
	Characters: ListOfNames.optional(),
	/** Conventionally comma-separated */
	Teams: ListOfNames.optional(),
	/** Conventionally comma-separated */
	Locations: ListOfNames.optional(),
	MainCharacterOrTeam: z.string().optional(),

	/** Free-text information about the scan */
	ScanInformation: z.string().optional(),

	/** Story arc or reading-order name(s), conventionally comma-separated */
	StoryArc: ListOfNames.optional(),
	/** Conventionally comma-separated */
	StoryArcNumber: ListOfNames.optional(),

	/** Conventionally comma-separated */
	SeriesGroup: ListOfNames.optional(),
	AgeRating: EnumAgeRating.default("Unknown").optional(),
	/** Page-level metadata */
	Pages: z.array(ComicPageInfo).optional(),
	CommunityRating: CommunityRating.optional(),

	GTIN: z.union([ISBN13, GTIN]).optional(),
});
export type ComicInfo20 = z.infer<typeof ComicInfo20>;
