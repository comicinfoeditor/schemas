/**
 * Validates check digit of an ISBN-13
 * @param isbn13 Numbers-only ISBN-13 (e.g.: 9780330258647)
 */
export function checkISBN13(isbn13: string): boolean {
	if (/[^\d]/g.test(isbn13) || isbn13.length < 13) {
		return false;
	}

	// eslint-disable-next-line @typescript-eslint/no-misused-spread
	const digits = [...isbn13].map(Number);

	const sum = digits.slice(0, 12).reduce((total, digit, index) => {
		const weight = index % 2 === 0 ? 1 : 3;
		return total + digit * weight;
	}, 0);

	const expectedCheckDigit = (10 - (sum % 10)) % 10;

	return digits[12] === expectedCheckDigit;
}

/**
 * Validates check digit of a GTIN
 * @param gtin Numbers-only GTIN (e.g.: 95200000000002)
 */
export function checkGTIN(gtin: string): boolean {
	if (/[^\d]/g.test(gtin) || gtin.length < 8) {
		return false;
	}

	// eslint-disable-next-line @typescript-eslint/no-misused-spread
	const digits = [...gtin].map(Number);
	// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
	const checkDigit = digits.at(-1)!;

	// Starting from the digit immediately left of the check digit,
	// multiply digits alternately by 3 and 1.
	const sum = digits
		.slice(0, -1)
		.reverse()
		.reduce((total, digit, index) => {
			const weight = index % 2 === 0 ? 3 : 1;
			return total + digit * weight;
		}, 0);

	const expectedCheckDigit = (10 - (sum % 10)) % 10;

	return checkDigit === expectedCheckDigit;
}
