import { describe, expect, it } from "vitest";
import { checkGTIN, checkISBN13 } from "./gs1.js";

describe("utils/gs1", () => {
	it("accepts valid ISBN-13", () => {
		expect(checkISBN13("9789999900003")).toBe(true);
		expect(checkISBN13("9789999912341")).toBe(true);
	});

	it("rejects invalid ISBN-13", () => {
		expect(checkISBN13("9789999900ABC")).toBe(false);
		expect(checkISBN13("978-999990000-1")).toBe(false);
		expect(checkISBN13("9789999900009")).toBe(false);
		expect(checkISBN13("9789999912340")).toBe(false);
		expect(checkISBN13("1234")).toBe(false);
	});

	it("accepts valid GTIN", () => {
		expect(checkGTIN("95200000000002")).toBe(true);
		expect(checkGTIN("952123456786")).toBe(true);
		expect(checkGTIN("00952123456786")).toBe(true);
	});

	it("rejects invalid GTIN", () => {
		expect(checkGTIN("95200000000009")).toBe(false);
		expect(checkGTIN("952-0000000000-2")).toBe(false);
		expect(checkGTIN("95200000000ABC")).toBe(false);
		expect(checkGTIN("1234")).toBe(false);
	});
});
