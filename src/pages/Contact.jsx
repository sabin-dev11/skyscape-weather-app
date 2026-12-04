
import { useState } from 'react';

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    event.target.reset();
  }

  return (
    <main className="page-content">
      <h1>Contact Us</h1>

      <p>
        Have a question or suggestion? We would
        love to hear from you.
      </p>

      <form
        className="contact-form"
        onSubmit={handleSubmit}
      >
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="Enter your name"
          required
        />

        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="Enter your email"
          required
        />

        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          placeholder="Write your message"
          rows="5"
          required
        />

        <button type="submit">Send Message</button>
      </form>

      {submitted && (
        <p className="success-message" role="status">
          Thank you! Your message has been submitted successfully.
        </p>
      )}
    </main>
  );
}

export default Contact;
