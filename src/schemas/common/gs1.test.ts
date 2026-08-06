import { describe, expect, it } from "vitest";
import { GTIN, ISBN13 } from "./gs1.js";

describe("schemas/gs1", () => {
	it("accepts valid ISBN-13", () => {
		expect(ISBN13.parse("978-999990000-3")).toBeTypeOf("string");
		expect(ISBN13.parse("978-999991234-1")).toBeTypeOf("string");
	});

	it("rejects invalid ISBN-13", () => {
		expect(ISBN13.safeParse("9789999900ABC").success).toBe(false);
		expect(ISBN13.safeParse("9789999900009").success).toBe(false);
		expect(ISBN13.safeParse("9789999912340").success).toBe(false);
		expect(ISBN13.safeParse("1234").success).toBe(false);
	});

	it("accepts valid GTIN", () => {
		expect(GTIN.parse(" 952-0000000000-2 ")).toBeTypeOf("string");
		expect(GTIN.parse(" 952-123456786 ")).toBeTypeOf("string");
		expect(GTIN.parse(" 00952-123456786 ")).toBeTypeOf("string");
	});

	it("rejects invalid GTIN", () => {
		expect(GTIN.safeParse("95200000000009").success).toBe(false);
		expect(GTIN.safeParse("95200000000ABC").success).toBe(false);
		expect(GTIN.safeParse("1234").success).toBe(false);
	});
});
