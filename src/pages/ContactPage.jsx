import { useState } from 'react';

function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="post-card">
      <h2>Contact</h2>
      <form className="contact-form" onSubmit={handleSubmit}>
        <p>
          <label htmlFor="name">Name</label>
          <br />
          <input id="name" name="name" type="text" value={form.name} onChange={handleChange} required />
        </p>
        <p>
          <label htmlFor="email">Email</label>
          <br />
          <input id="email" name="email" type="email" value={form.email} onChange={handleChange} required />
        </p>
        <p>
          <label htmlFor="message">Message</label>
          <br />
          <textarea id="message" name="message" rows="5" value={form.message} onChange={handleChange} required />
        </p>
        <button type="submit">Send</button>
        {sent && <p>Thanks! Your message was received (demo only).</p>}
      </form>
    </div>
  );
}

export default ContactPage;