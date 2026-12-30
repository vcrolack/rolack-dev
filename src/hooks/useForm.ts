import { useRef, useState } from "react";

import emailjs from "@emailjs/browser";
import type ReCAPTCHA from "react-google-recaptcha";
import { Errors } from "./validateContactForm";

export interface Form {
  name: string;
  email: string;
  message: string;
}

export interface MessageResponse {
  message?: string | null | undefined;
  color?: string | null | undefined;
}

/* handleBlur reuses handleChange, so it takes both kinds of field event */
/** Feedback shown after sending, in the current language. */
export interface SendMessages {
  sent: string;
  failed: string;
}

type FieldEvent =
  | React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  | React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>;

export const useForm = (
  initialForm: Form,
  validateForm: (form: Form) => Errors,
  sendMessages: SendMessages,
) => {
  const [form, setForm] = useState<Form>(initialForm);
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [response, setResponse] = useState<boolean | null>(null);
  const [messageResponse, setMessageResponse] = useState<MessageResponse>();
  const [isCaptchaValid, setIsCaptchaValid] = useState(false);
  /* A reCAPTCHA token is good for one send only */
  const captchaRef = useRef<ReCAPTCHA | null>(null);

  const resetCaptcha = () => {
    captchaRef.current?.reset();
    setIsCaptchaValid(false);
  };

  const handleChange = (e: FieldEvent) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    const nextForm = { ...form, [name]: value };

    setForm(nextForm);
    setErrors(validateForm(nextForm));
  };

  const isFormValid = () => {
    return (
      Object.keys(errors).length === 0 &&
      form.name &&
      form.email &&
      form.message &&
      isCaptchaValid &&
      !loading
    );
  };

  const sendEmail = (formElement: HTMLFormElement) => {
    emailjs
      .sendForm(
        import.meta.env.VITE_EMAIL_SERVICE!,
        import.meta.env.VITE_TEMPLATE_ID!,
        formElement,
        { publicKey: import.meta.env.VITE_PUBLIC_KEY! },
      )
      .then(
        () => {
          setLoading(false);
          setResponse(true);
          resetCaptcha();
          formElement.reset();
          setForm({
            name: "",
            email: "",
            message: "",
          });

          setMessageResponse({
            message: sendMessages.sent,
            color: "var(--color-accent)",
          });

          setTimeout(() => {
            setResponse(false);
          }, 3000);
        },
        (error) => {
          console.log(error);
          setLoading(false);
          setResponse(true);
          setMessageResponse({
            message: sendMessages.failed,
            color: "var(--color-danger)",
          });
          /* Keep what was typed, so it can be sent again */
          resetCaptcha();

          setTimeout(() => {
            setResponse(false);
          }, 3000);
        },
      )
      .catch((e) => {
        console.log(e.message);
      });
  };

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>,
    sendForm: React.RefObject<HTMLFormElement | null>,
  ) => {
    e.preventDefault();
    /* Check the errors of this validation: the errors state only updates
       on the next render */
    const nextErrors = validateForm(form);
    setErrors(nextErrors);

    const formElement = sendForm.current;
    if (Object.keys(nextErrors).length === 0 && formElement) {
      setLoading(true);
      sendEmail(formElement);
    }
  };

  return {
    form,
    errors,
    loading,
    response,
    messageResponse,
    isCaptchaValid,
    captchaRef,
    handleChange,
    handleBlur,
    handleSubmit,
    isFormValid,
    setIsCaptchaValid,
  };
};
