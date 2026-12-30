import React, { useRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";

import { Form, useForm, validateContactForm } from "../../hooks";
import {
  Banner,
  Button,
  Input,
  Textarea,
  Loader,
  Message,
  Spaced,
} from "@components/";
import { bannerHome } from "@assets/img";
import { useI18n } from "@/i18n";
import styles from "./Contact.module.css";

const initialForm: Form = {
  name: "",
  email: "",
  message: "",
};

export const Contact = () => {
  const { t } = useI18n();
  const { contact } = t;
  const {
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
  } = useForm(
    initialForm,
    (form) => validateContactForm(form, contact.errors),
    { sent: contact.sent, failed: contact.failed },
  );

  const sendForm = useRef<HTMLFormElement | null>(null);

  return (
    <div className="page">
      <Banner image={bannerHome} />
      <section id="contact" className={styles.contact}>
        <div className="section-title">
          <h1>
            {contact.heading} <br />{" "}
            <strong>
              <Spaced>{contact.title}</Spaced>
            </strong>
          </h1>
        </div>
        <div className={styles.card}>
          <form
            ref={sendForm}
            onSubmit={(e: React.FormEvent<HTMLFormElement>) =>
              handleSubmit(e, sendForm)
            }
            name="contact-form"
            className={styles.form}
            action=""
          >
            <div className={styles.row}>
              <Input
                placeholder={contact.placeholders.name}
                onChange={handleChange}
                onBlur={handleBlur}
                type="text"
                labelText={contact.labels.name}
                name="name"
                value={form.name}
                isRequired={true}
                error={errors.name}
              />
              <Input
                placeholder={contact.placeholders.email}
                onChange={handleChange}
                onBlur={handleBlur}
                type="email"
                labelText={contact.labels.email}
                name="email"
                value={form.email}
                isRequired={true}
                error={errors.email}
              />
            </div>
            <Textarea
              placeholder={contact.placeholders.message}
              onChange={handleChange}
              onBlur={handleBlur}
              labelText={contact.labels.message}
              rows={6}
              name="message"
              value={form.message}
              isRequired={true}
              error={errors.message}
            />
            <div className={styles.actions}>
              <div className={styles.recaptcha}>
                <ReCAPTCHA
                  ref={captchaRef}
                  sitekey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}
                  theme="dark"
                  onChange={(token: string | null) =>
                    setIsCaptchaValid(!!token)
                  }
                />
              </div>
              <Button
                className={styles.submit}
                disabled={loading || !isFormValid() || !isCaptchaValid}
                type="submit"
              >
                {contact.send}
              </Button>
            </div>
          </form>
          {(loading || response) && (
            <div className={styles.feedback}>
              {loading && <Loader />}
              {response && (
                <Message
                  msg={messageResponse?.message ?? contact.unexpectedError}
                  fontColor={messageResponse?.color ?? "var(--color-danger)"}
                />
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
