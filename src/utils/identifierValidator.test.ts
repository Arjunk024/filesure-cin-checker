
import { describe, it, expect } from "vitest";
import { validateIdentifier } from "./identifierValidator";

describe("CIN and LLPIN validation", () => {
  it("accepts a correctly structured CIN", () => {
    const result = validateIdentifier(
      "L17110MH1973PLC019786"
    );

    expect(result.status).toBe("valid");
    expect(result.identifierType).toBe("CIN");
    expect(result.cinDetails?.stateName).toBe("Maharashtra");
    expect(result.cinDetails?.incorporationYear).toBe(1973);
  });

  it("decodes an unlisted private company format", () => {
    const result = validateIdentifier(
      "U74140DL2020PTC123456"
    );

    expect(result.status).toBe("valid");
    expect(result.cinDetails?.listingStatus).toBe("Unlisted");
    expect(result.cinDetails?.companyTypeName)
      .toBe("Private Limited Company");
  });

  it("rejects an incorrect CIN length", () => {
    const result = validateIdentifier(
      "L17110MH1973PLC"
    );

    expect(result.status).toBe("invalid");
  });

  it("rejects an invalid listing character", () => {
    const result = validateIdentifier(
      "X17110MH1973PLC019786"
    );

    expect(result.status).toBe("invalid");
  });

  it("rejects an unknown future incorporation year", () => {
    const futureYear = new Date().getFullYear() + 1;

    const result = validateIdentifier(
      `L17110MH${futureYear}PLC019786`
    );

    expect(result.status).toBe("invalid");
  });

  it("returns review for an unknown company type", () => {
    const result = validateIdentifier(
      "L17110MH1973XYZ019786"
    );

    expect(result.status).toBe("review");
  });

  it("accepts a correctly structured LLPIN", () => {
    const result = validateIdentifier("AAA-1234");

    expect(result.status).toBe("valid");
    expect(result.identifierType).toBe("LLPIN");
  });

  it("rejects an incorrectly structured LLPIN", () => {
    const result = validateIdentifier("ABC-12");

    expect(result.status).toBe("invalid");
  });

  it("normalizes lowercase CIN input", () => {
    const result = validateIdentifier(
      "l17110mh1973plc019786"
    );

    expect(result.status).toBe("valid");
    expect(result.normalizedInput)
      .toBe("L17110MH1973PLC019786");
  });

  it("rejects internal whitespace", () => {
    const result = validateIdentifier(
      "L17110 MH1973PLC019786"
    );

    expect(result.status).toBe("invalid");
  });
});
