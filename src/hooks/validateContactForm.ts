import type { Dictionary } from "@/i18n";
import { Form } from "./useForm";

export interface Errors {
  name?: string | null | undefined;
  email?: string | null | undefined;
  message?: string | null | undefined;
}

export type ValidationMessages = Dictionary["contact"]["errors"];

const NAME_MAX_LENGTH = 50;
const MESSAGE_MAX_LENGTH = 140;

export const validateContactForm = (
  form: Form,
  messages: ValidationMessages,
) => {
  const errors: Errors = {};
  const regexName = /^[A-Za-zÑñÁáÉéÍíÓóÚúÜü\s]+$/;
  const regexEmail = /^(\w+[/./-]?){1,}@[a-z]+[/.]\w{2,}$/;

  if (!form.name.trim()) {
    errors.name = messages.nameRequired;
  } else if (!regexName.test(form.name.trim())) {
    errors.name = messages.nameInvalid;
  } else if (form.name.length > NAME_MAX_LENGTH) {
    errors.name = messages.nameTooLong(NAME_MAX_LENGTH);
  }

  if (!form.email.trim()) {
    errors.email = messages.emailRequired;
  } else if (!regexEmail.test(form.email.trim())) {
    errors.email = messages.emailInvalid;
  }

  if (!form.message.trim()) {
    errors.message = messages.messageRequired;
  } else if (form.message.length > MESSAGE_MAX_LENGTH) {
    errors.message = messages.messageTooLong(MESSAGE_MAX_LENGTH);
  }

  return errors;
};
