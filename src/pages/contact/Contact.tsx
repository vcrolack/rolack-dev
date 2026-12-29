import React, { useRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";

import { Form, useForm, useValidationsForm } from "../../hooks";
import {
  Banner,
  Button,
  Input,
  Textarea,
  Loader,
  Message,
} from "@components/";
import { bannerHome } from "@assets/img";
import styles from "./Contact.module.css";

const initialForm: Form = {
  name: "",
  email: "",
  message: "",
};

export const Contact = () => {
  const {
    form,
    errors,
    loading,
    response,
    messageResponse,
    isCaptchaValid,
    handleChange,
    handleBlur,
    handleSubmit,
    isFormValid,
    setIsCaptchaValid,
  } = useForm(initialForm, useValidationsForm);

  const sendForm = useRef<HTMLFormElement | null>(null);

  return (
    <div className="page">
      <Banner image={bannerHome} />
      <section id="contact" className={styles.contact}>
        <div className="section-title">
          <h1>
            Do you have a project in mind? <br />{" "}
            <strong>C O N T A C T &nbsp; M E</strong>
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
                placeholder="Josh"
                onChange={handleChange}
                onBlur={handleBlur}
                type="text"
                labelText="Name"
                name="name"
                value={form.name}
                isRequired={true}
                error={errors.name}
              />
              <Input
                placeholder="example@example.com"
                onChange={handleChange}
                onBlur={handleBlur}
                type="email"
                labelText="Email"
                name="email"
                value={form.email}
                isRequired={true}
                error={errors.email}
              />
            </div>
            <Textarea
              placeholder="Hi, I'm ..."
              onChange={handleChange}
              onBlur={handleBlur}
              labelText="Message"
              rows={6}
              name="message"
              value={form.message}
              isRequired={true}
              error={errors.message}
            />
            <div className={styles.actions}>
              <div className={styles.recaptcha}>
                <ReCAPTCHA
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
                Send
              </Button>
            </div>
          </form>
          {(loading || response) && (
            <div className={styles.feedback}>
              {loading && <Loader />}
              {response && (
                <Message
                  msg={messageResponse?.message ?? "Unexpected error"}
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
