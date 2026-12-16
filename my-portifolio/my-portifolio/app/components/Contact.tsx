
"use client";

import { FormEvent, useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // The form is ready visually. Connect an email service to deliver messages.
    setSubmitted(true);
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <div className="contact-heading">
          <h2>Contact me</h2>
          <p>
            Cultivating Connections: Reach Out And Connect With Me
          </p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-fields">
            <input
              type="text"
              name="name"
              placeholder="Name"
              aria-label="Name"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              aria-label="Email"
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              aria-label="Phone Number"
            />

            <select
              name="service"
              defaultValue=""
              aria-label="Service of Interest"
              required
            >
              <option value="" disabled>
                Service Of Interest
              </option>
              <option value="Web Development">Web Development</option>
              <option value="Frontend Development">Frontend Development</option>
              <option value="UI/UX Design">UI/UX Design</option>
              <option value="Mobile App Development">Mobile App Development</option>
              <option value="Other">Other</option>
            </select>

            <input
              type="text"
              name="timeline"
              placeholder="Timeline"
              aria-label="Timeline"
            />

            <textarea
              name="details"
              placeholder="Project Details..."
              aria-label="Project Details"
              required
            />
          </div>

          <div className="contact-submit">
            <button type="submit">Send</button>
          </div>

          {submitted && (
            <p className="contact-message" role="status">
              Thank you! The form is ready, but email delivery still needs
              to be connected.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
