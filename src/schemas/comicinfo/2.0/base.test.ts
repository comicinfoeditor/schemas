import { describe, expect, it } from "vitest";
import { ComicInfo20 } from "./base.js";

describe("schemas/comicinfo/2.0", () => {
	it("accepts valid ComicInfo", () => {
		expect(
			ComicInfo20.parse({
				Title: { "#text": "The Last Signal" },
				Series: { "#text": "Sentinel Protocol" },
				LocalizedSeries: { "#text": "Sentinel Protocol" },
				SeriesSort: { "#text": "Sentinel Protocol" },
				Number: { "#text": "7" },
				Count: { "#text": "12" },
				Volume: { "#text": "2" },
				AlternateSeries: { "#text": "Event Horizon" },
				AlternateNumber: { "#text": "14" },
				AlternateCount: { "#text": "24" },
				Summary: {
					"#text":
						"A damaged orbital relay begins broadcasting a warning from a future that should not exist. Mara Venn and the Sentinel crew must decide whether preventing the catastrophe will erase the people they have become.",
				},
				Notes: {
					"#text":
						"Complete XSD-valid demonstration record; generated from the supplied ComicInfo.xsd. Creator lists use comma-separated values where multiple contributors share a role.",
				},
				Year: { "#text": "2026" },
				Month: { "#text": "7" },
				Day: { "#text": "15" },
				Writer: { "#text": "Elena Ward, Marcus Vale" },
				Penciller: { "#text": "Tariq Nasser, June Okafor" },
				Inker: { "#text": "June Okafor" },
				Colorist: { "#text": "Pia Laurent" },
				Letterer: { "#text": "Northstar Lettering" },
				CoverArtist: { "#text": "Tariq Nasser, Pia Laurent" },
				Editor: { "#text": "Sofia Chen" },
				Other: { "#text": "Sofia Chen" },
				Publisher: { "#text": "Northstar Comics" },
				Imprint: { "#text": "Parallax" },
				Genre: { "#text": "Science-Fiction, Space Opera, Thriller" },
				Web: {
					"#text":
						"https://example.org/comics/sentinel-protocol/7 https://catalog.example.org/title/the-last-signal",
				},
				PageCount: { "#text": "13" },
				LanguageISO: { "#text": "en-US" },
				Format: { "#text": "Digital" },
				BlackAndWhite: { "#text": "No" },
				Manga: { "#text": "No" },
				Characters: { "#text": "Mara Venn, Ivo Rhee, Kestrel, Director Sato" },
				Teams: { "#text": "Sentinel Crew, Relay Authority" },
				Locations: { "#text": "Low Earth Orbit, Relay Nine, New Geneva" },
				ScanInformation: {
					"#text": "Born-digital source; lossless archive images; metadata embedded at packaging.",
				},
				StoryArc: { "#text": "The Quiet Broadcast, Event Horizon" },
				SeriesGroup: { "#text": "Sentinel Universe, Northstar Science Fiction" },
				AgeRating: { "#text": "Teen" },

				CommunityRating: { "#text": "4.85" },
				MainCharacterOrTeam: { "#text": "Sentinel Crew" },
				Review: {
					"#text":
						"A tense, visually expansive chapter that balances cosmic stakes with intimate character choices. The double-page relay sequence is the issue’s standout moment.",
				},
			}),
		).toBeTypeOf("object");

		expect(
			ComicInfo20.parse({
				Title: { "#text": "Moonlit Vow" },
				Series: { "#text": "Foxfire Academy" },
				LocalizedSeries: { "#text": "Foxfire Academy" },
				SeriesSort: { "#text": "Foxfire Academy" },
				Number: { "#text": "18" },
				Count: { "#text": "24" },
				Volume: { "#text": "1" },
				AlternateSeries: { "#text": "Winter Festival Reading Order" },
				AlternateNumber: { "#text": "3" },
				AlternateCount: { "#text": "8" },
				Summary: {
					"#text":
						"Rei follows a trail of blue foxfire beneath the sealed west wing and discovers a forgotten promise binding the academy to the spirit world. Breaking it may save her friend, but doom the winter festival.",
				},
				Notes: {
					"#text":
						"Complete XSD-valid manga-oriented demonstration record. Right-to-left reading direction is expressed through Manga=YesAndRightToLeft.",
				},
				Year: { "#text": "2025" },
				Month: { "#text": "12" },
				Day: { "#text": "4" },
				Writer: { "#text": "Aiko Mori" },
				Penciller: { "#text": "Aiko Mori, Ren Ishida" },
				Inker: { "#text": "Ren Ishida" },
				Colorist: { "#text": "Studio Lantern" },
				Letterer: { "#text": "Kana Typeworks" },
				CoverArtist: { "#text": "Aiko Mori" },
				Editor: { "#text": "Mina Takahashi" },
				Other: { "#text": "Mina Takahashi" },

				Publisher: { "#text": "Hoshikawa Publishing" },
				Imprint: { "#text": "Silver Petal" },
				Genre: { "#text": "Shonen, Fantasy, School Life, Mystery" },
				Web: {
					"#text":
						"https://example.jp/foxfire-academy/volume-1/chapter-18 https://example.org/catalog/moonlit-vow",
				},
				PageCount: { "#text": "12" },
				LanguageISO: { "#text": "ja-JP" },
				Format: { "#text": "Digital" },
				BlackAndWhite: { "#text": "Yes" },
				Manga: { "#text": "YesAndRightToLeft" },
				Characters: { "#text": "Rei Amamiya, Sora Kisaragi, Kogane, Headmistress Tsukino" },
				Teams: { "#text": "Foxfire Club, Student Council" },
				Locations: { "#text": "Foxfire Academy, West Wing, Spirit Courtyard" },
				ScanInformation: {
					"#text": "Publisher-supplied digital pages; grayscale story pages with color cover.",
				},
				StoryArc: { "#text": "The Sealed West Wing, Winter Festival" },
				SeriesGroup: { "#text": "Foxfire Academy, Silver Petal Manga" },
				AgeRating: { "#text": "Everyone 10+" },

				CommunityRating: { "#text": "4.62" },
				MainCharacterOrTeam: { "#text": "Rei Amamiya" },
				Review: {
					"#text":
						"Atmospheric and carefully paced, with expressive monochrome artwork and a strong emotional payoff. The folklore elements deepen the school mystery without overwhelming it.",
				},
			}),
		).toBeTypeOf("object");

		expect(
			ComicInfo20.parse({
				Title: { "#text": "Cities After Midnight" },
				Series: { "#text": "Midnight Atlas Quarterly" },
				LocalizedSeries: { "#text": "Midnight Atlas Quarterly" },
				SeriesSort: { "#text": "Midnight Atlas Quarterly" },
				Number: { "#text": "2026-Summer" },
				Count: { "#text": "4" },
				Volume: { "#text": "2026" },
				AlternateSeries: { "#text": "Atlas Across Worlds" },
				AlternateNumber: { "#text": "2.5" },
				AlternateCount: { "#text": "6" },
				Summary: {
					"#text":
						"An oversized anthology of three linked stories set in impossible cities: one that moves while its citizens sleep, one built inside a storm, and one remembered only by refugees from alternate histories.",
				},
				Notes: {
					"#text":
						"Complete XSD-valid anthology demonstration record. All schema-defined metadata fields and all ComicPageInfo attributes are populated.",
				},
				Year: { "#text": "2026" },
				Month: { "#text": "6" },
				Day: { "#text": "21" },
				Writer: { "#text": "Nadia Bell, Tomás Echeverría, Lin Wei" },
				Penciller: { "#text": "Ravi Sen, Mei Calder, Oskar Lind" },
				Inker: { "#text": "Mei Calder, Oskar Lind" },
				Colorist: { "#text": "Amara Fields, Kaito Blue Studio" },
				Letterer: { "#text": "Common Thread Lettering" },
				CoverArtist: { "#text": "Ravi Sen" },
				Editor: { "#text": "Leonie Hart, Daniel Brooks" },
				Other: { "#text": "Leonie Hart, Daniel Brooks" },

				Publisher: { "#text": "Atlas House Press" },
				Imprint: { "#text": "Night Map Editions" },
				Genre: { "#text": "Anthology, Magical Realism, Urban Fantasy, Speculative Fiction" },
				Web: {
					"#text":
						"https://example.com/midnight-atlas/2026-summer https://archive.example.net/record/cities-after-midnight",
				},
				PageCount: { "#text": "13" },
				LanguageISO: { "#text": "en-GB" },
				Format: { "#text": "HC" },
				BlackAndWhite: { "#text": "No" },
				Manga: { "#text": "Unknown" },
				Characters: { "#text": "The Cartographer, Inés Vale, Jun Park, The Storm Keeper" },
				Teams: { "#text": "Night Surveyors, Archive Council" },
				Locations: { "#text": "Somnambulant City, Tempest Vault, The Unremembered Borough" },
				ScanInformation: {
					"#text": "600 dpi archival scan of hardcover edition; color-managed and deskewed.",
				},
				StoryArc: { "#text": "Atlas Across Worlds, Cities Cycle" },
				SeriesGroup: { "#text": "Midnight Atlas, Atlas House Anthologies" },
				AgeRating: { "#text": "Mature 17+" },

				CommunityRating: { "#text": "4.40" },
				MainCharacterOrTeam: { "#text": "The Cartographer" },
				Review: {
					"#text":
						"A cohesive anthology with three distinct visual identities. Its framing story turns the collection into more than a set of shorts, and the production design rewards close reading.",
				},
			} satisfies ComicInfo20),
		).toBeTypeOf("object");
	});
});
