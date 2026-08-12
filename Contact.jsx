import "./Contact.css";

function Contact() {
  return (
    <section className="contact">

      <div className="contact-container">

        <div className="contact-info">

          <p>
            Get In Touch
          </p>

          <h1>
            Contact Me
          </h1>

          <p>
            Have a project in mind?
            Feel free to contact me.
          </p>

          <div className="contact-details">

            <h3>Email</h3>
            <span>example@gmail.com</span>

            <h3>Phone</h3>
            <span>+92 330  1715383</span>

            <h3>Location</h3>
            <span>Pakistan</span>

          </div>

        </div>


        <form className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="email"
            placeholder="Your Email"
          />

          <input
            type="text"
            placeholder="Subject"
          />

          <textarea
            placeholder="Your Message"
            rows="6"
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;