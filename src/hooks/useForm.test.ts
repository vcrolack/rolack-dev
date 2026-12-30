import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import emailjs from "@emailjs/browser";

import { en } from "../i18n/dictionaries/en";
import { useForm, type Form } from "./useForm";
import { validateContactForm } from "./validateContactForm";

vi.mock("@emailjs/browser", () => ({ default: { sendForm: vi.fn() } }));
const sendForm = vi.mocked(emailjs.sendForm);

const empty: Form = { name: "", email: "", message: "" };
const valid: Form = {
  name: "Ana",
  email: "ana@example.com",
  message: "Hi!",
};

const renderForm = (initialForm: Form) =>
  renderHook(() =>
    useForm(
      initialForm,
      (form) => validateContactForm(form, en.contact.errors),
      { sent: "sent", failed: "failed" },
    ),
  );

/** Submits the hook's form, as the contact page's onSubmit does. */
const submit = (result: ReturnType<typeof renderForm>["result"]) => {
  const element = document.createElement("form");
  const event = { preventDefault: vi.fn() } as unknown as React.FormEvent<
    HTMLFormElement
  >;
  act(() => result.current.handleSubmit(event, { current: element }));
};

const field = (name: keyof Form, value: string) =>
  ({ target: { name, value } }) as React.FocusEvent<HTMLInputElement>;

describe("useForm", () => {
  beforeEach(() => {
    sendForm.mockReset();
    sendForm.mockResolvedValue({ status: 200, text: "OK" });
  });

  it("does not send an invalid form, even on the first submit", () => {
    const { result } = renderForm(empty);

    submit(result);

    expect(sendForm).not.toHaveBeenCalled();
    expect(result.current.errors.name).toBe(en.contact.errors.nameRequired);
  });

  it("sends a valid form", () => {
    const { result } = renderForm(valid);

    submit(result);

    expect(sendForm).toHaveBeenCalledOnce();
    expect(result.current.loading).toBe(true);
  });

  it("validates a field with the value it had when it lost focus", () => {
    const { result } = renderForm(empty);

    act(() => result.current.handleBlur(field("name", "Ana")));

    expect(result.current.form.name).toBe("Ana");
    expect(result.current.errors.name).toBeUndefined();
  });

  it("keeps what was typed when sending fails", async () => {
    sendForm.mockRejectedValue(new Error("network"));
    vi.spyOn(console, "log").mockImplementation(() => {});
    /* A copy: the form must not change the object it started from either */
    const { result } = renderForm({ ...valid });

    submit(result);
    await act(async () => {});

    expect(result.current.messageResponse?.message).toBe("failed");
    expect(result.current.form).toEqual(valid);
  });
});
