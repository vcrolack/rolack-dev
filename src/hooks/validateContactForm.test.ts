import { describe, expect, it } from "vitest";

import { en } from "../i18n/dictionaries/en";
import { validateContactForm } from "./validateContactForm";

const messages = en.contact.errors;
const valid = {
  name: "Ana María",
  email: "ana.maria@example.com",
  message: "Hi!",
};

describe("validateContactForm", () => {
  it("accepts a complete form", () => {
    expect(validateContactForm(valid, messages)).toEqual({});
  });

  it("requires every field", () => {
    expect(
      validateContactForm({ name: " ", email: "", message: "" }, messages),
    ).toEqual({
      name: messages.nameRequired,
      email: messages.emailRequired,
      message: messages.messageRequired,
    });
  });

  it("accepts accented names and rejects other symbols", () => {
    expect(validateContactForm({ ...valid, name: "Víctor Ñúñez" }, messages))
      .toEqual({});
    expect(
      validateContactForm({ ...valid, name: "R2-D2" }, messages).name,
    ).toBe(messages.nameInvalid);
  });

  it("rejects a malformed email", () => {
    expect(
      validateContactForm({ ...valid, email: "ana@example" }, messages).email,
    ).toBe(messages.emailInvalid);
  });

  it("limits the length of the name and the message", () => {
    const errors = validateContactForm(
      { ...valid, name: "a".repeat(51), message: "a".repeat(141) },
      messages,
    );
    expect(errors.name).toBe(messages.nameTooLong(50));
    expect(errors.message).toBe(messages.messageTooLong(140));
  });
});
