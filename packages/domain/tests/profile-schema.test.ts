// Boundary contracts: what the API accepts. If these change, the client and
// the server change together — that's why they live in one shared package.
import { describe, it, expect } from "vitest";
import { CreateUserProfile, UpdateUserProfile } from "../src/schemas/profile";

describe("CreateUserProfile schema", () => {
  const validProfile = {
    name: "John Doe",
    email: "johndoe@gmail.com",
    schedule: "Available at nights and on weekends",
    budget: 150.25,
    livingSpace: "Apartment",
    activityLevel: "Moderate",
  };

  it("accepts a valid user profile", () => {
    const result = CreateUserProfile.safeParse(validProfile);
    expect(result.success).toBe(true);
    if (result.success) {
        expect(result.data).toEqual(validProfile)
    }
  });

  it("trims names and emails", () => {
    const result1 = CreateUserProfile.safeParse({ ...validProfile, name: "        Jane Doe     " });
    expect(result1.success).toBe(true);
    if (result1.success) {
        expect(result1.data.name).toBe("Jane Doe");
    }

    const result2 = CreateUserProfile.safeParse({ ...validProfile, email: "  janedoe@gmail.com      " });
    expect(result2.success).toBe(true);
    if (result2.success) {
        expect(result2.data.email).toBe("janedoe@gmail.com");
    }
  });

  it("fails when required fields are missing", () => {
    expect(CreateUserProfile.safeParse({}).success).toBe(false);
  })

  it("rejects invalid emails", () => {
    expect(CreateUserProfile.safeParse({ ...validProfile, email: "not an email" }).success).toBe(false);
    expect(CreateUserProfile.safeParse({ ...validProfile, email: "@false.com" }).success).toBe(false);
  });

  it("rejects nonpositive budgets and floats with more than two decimal places", () => {
    expect(CreateUserProfile.safeParse({ ...validProfile, budget: -2500 }).success).toBe(false);
    expect(CreateUserProfile.safeParse({ ...validProfile, budget: 0 }).success).toBe(false);
    expect(CreateUserProfile.safeParse({ ...validProfile, budget: 250.855 }).success).toBe(false);
  })
});

describe("UpdateUserProfile schema", () => {
  const existingProfile = {
    name: "John Doe",
    email: "johndoe@gmail.com",
    schedule: "Available at nights and on weekends",
    budget: 150.25,
    livingSpace: "Apartment",
    activityLevel: "Moderate",
  }

  it("accepts empty fields without updating", () => {
    const result = UpdateUserProfile.safeParse({});
    const updated = { ...existingProfile, ...result.data };
    expect(result.success).toBe(true);
    if (result.success) {
        expect(updated).toEqual(existingProfile)
    }
  });

  it("updates a single field while preserving the rest", () => {
    const result = UpdateUserProfile.safeParse({ budget: 250.00 });
    expect(result.success).toBe(true);
    if (result.success) {
        const updated = { ...existingProfile, ...result.data };
        expect(updated).toEqual({
            name: "John Doe",
            email: "johndoe@gmail.com",
            schedule: "Available at nights and on weekends",
            budget: 250.00,
            livingSpace: "Apartment",
            activityLevel: "Moderate",
        });
    }
  });

  it("updates multiple fields while preserving the rest", () => {
    const result = UpdateUserProfile.safeParse({ livingSpace: "House", activityLevel: "High", });
    expect(result.success).toBe(true);
    if (result.success) {
        const updated = { ...existingProfile, ...result.data };
        expect(updated).toEqual({
            name: "John Doe",
            email: "johndoe@gmail.com",
            schedule: "Available at nights and on weekends",
            budget: 150.25,
            livingSpace: "House",
            activityLevel: "High",
        });
    }
  });

  it("updates all fields", () => {
    const updated = {
        name: "Jane Doe",
        email: "janedoe@gmail.com",
        schedule: "Available 24/7",
        budget: 375.00,
        livingSpace: "Studio",
        activityLevel: "Low",
    };

    const result = UpdateUserProfile.safeParse(updated);
    expect(result.success).toBe(true);
    if (result.success) {
        expect(result.data).toEqual(updated);
    }
  });

  it("trims names and emails", () => {
    const result = UpdateUserProfile.safeParse({ name: "        Jane Smith     " });
    expect(result.success).toBe(true);
    if (result.success) {
        expect(result.data.name).toBe("Jane Smith");
    }
  });

  it("upholds email validation", () => {
    expect(UpdateUserProfile.safeParse({ email: "I'm trapped in the basement with no way out" }).success).toBe(false);
    expect(UpdateUserProfile.safeParse({ email: "help@me" }).success).toBe(false);
  });

  it("upholds budget validation", () => {
    expect(UpdateUserProfile.safeParse({ budget: -1234567890 }).success).toBe(false);
    expect(UpdateUserProfile.safeParse({ budget: 0 }).success).toBe(false);
    expect(UpdateUserProfile.safeParse({ budget: 12345.678 }).success).toBe(false);
  });
});