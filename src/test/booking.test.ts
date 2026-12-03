import { describe, expect, it } from "vitest";

import { bookingSchema } from "@/lib/booking";

const valid = { fullName: "Ana Tembe", phone: "86 41 41 111", service: "Ortodontia" };

describe("booking request rules", () => {
  it("accepts a name, a phone number and a clinic service", () => {
    expect(bookingSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects a phone number with fewer than 9 digits", () => {
    expect(bookingSchema.safeParse({ ...valid, phone: "8641" }).success).toBe(false);
  });

  it("rejects a service the clinic does not list", () => {
    expect(bookingSchema.safeParse({ ...valid, service: "Massagem" }).success).toBe(false);
  });

  it("rejects a missing name", () => {
    expect(bookingSchema.safeParse({ ...valid, fullName: " " }).success).toBe(false);
  });
});
