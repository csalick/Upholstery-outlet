
import './Contact.css'

function Contact() {
  return (
    <section className="contact-page">

      <div className="contact-content">
        <h2>ASK<br />QUESTIONS<br />HERE!!!!</h2>

        <h3>
          PLEASE COMPLETE THE INQUIRY FORM TO
          INITIATE A DISCUSSION REGARDING YOUR
          OBJECTIVES.
        </h3>

        <form className="contact-form">
          <p>Name</p>

          <div className="name-fields">
            <div>
              <label htmlFor="first-name">
                First Name (required)
              </label>
              <input id="first-name" type="text" required />
            </div>

            <div>
              <label htmlFor="last-name">
                Last Name (required)
              </label>
              <input id="last-name" type="text" required />
            </div>
          </div>

          <label htmlFor="email">Email (required)</label>
          <input id="email" type="email" required />

          <label htmlFor="message">Message (required)</label>
          <textarea id="message" rows="5" required />

          <button type="button">SEND</button>
        </form>
      </div>

      <div className="contact-image">
        <img src="/chair.png" alt="Friendly cartoon chair" />
      </div>

    </section>
  )
}

export default Contact
