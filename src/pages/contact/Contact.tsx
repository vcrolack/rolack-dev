import React, { useRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";

import { Form, useForm, useScreenSize, useValidationsForm } from "../../hooks";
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
  const { width } = useScreenSize();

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
        <div className={styles.wrapper}>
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
              <div className={styles.inputs}>
                <div className={styles.personalInfo}>
                  <Input
                    placeholder="Josh"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    type="text"
                    labelText="Name"
                    name="name"
                    value={form.name}
                    isRequired={true}
                  />
                  <div className={styles.errorContainer}>
                    {errors.name && <p className={styles.error}>{errors.name}</p>}
                  </div>
                  <Input
                    placeholder="example@example.com"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    type="email"
                    labelText="Email"
                    name="email"
                    value={form.email}
                    isRequired={true}
                  />
                  <div className={styles.errorContainer}>
                    {errors.email && <p className={styles.error}>{errors.email}</p>}
                  </div>
                </div>
                <div>
                  {width > 767 && (
                    <Textarea
                      placeholder="Hi, I'm ..."
                      onChange={handleChange}
                      onBlur={handleBlur}
                      labelText="Message"
                      rows={7}
                      cols={50}
                      name="message"
                      value={form.message}
                      isRequired={true}
                    />
                  )}
                  {width < 767 && (
                    <Textarea
                      placeholder="Hi, I'm ..."
                      onChange={handleChange}
                      onBlur={handleBlur}
                      labelText="Message"
                      rows={10}
                      cols={20}
                      name="message"
                      value={form.message}
                      isRequired={true}
                    />
                  )}
                  <div className={styles.errorContainer}>
                    {errors.message && (
                      <p className={styles.error}>{errors.message}</p>
                    )}
                  </div>
                </div>
              </div>
              <div className={styles.recaptcha}>
                <ReCAPTCHA
                  sitekey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}
                  onChange={(token: string | null) =>
                    setIsCaptchaValid(!!token)
                  }
                ></ReCAPTCHA>
              </div>
              <div className={styles.submit}>
                <Button
                  disabled={loading || !isFormValid() || !isCaptchaValid}
                  type="submit"
                >
                  Send
                </Button>
              </div>
            </form>
            <div className={styles.feedback}>
              {loading && <Loader />}
              {response && (
                <Message
                  msg={messageResponse?.message ?? "Unexpected error"}
                  fontColor={messageResponse?.color ?? "var(--color-danger)"}
                />
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
