
import './About.css'

function About() {
  return (
    <section className="about-page">

      <div className="about-text">
        <h2>OUR STORY!</h2>

        <p>
          Founded in 1950 by Frank Fontana, our family business
          began as a small pillow and cushion workshop in Ozone
          Park, Queens. Our commitment to craftsmanship,
          attention to detail and quality materials has helped
          us grow over seven decades.
        </p>

        <p>
          Today, we operate in Maspeth, Queens, alongside our
          sister companies Atlantic Feather & Down Inc.,
          Kago Upholstery Supply, and Dura Foam Inc.
          Upholstery Outlet is our digital storefront,
          co-founded and managed by Awad Salick.
          We supply custom pillows, feather bolsters,
          high-density foam and cushion inserts.
          With more than 70 years of experience, we provide
          quality upholstery materials to interior designers,
          hotels, furniture makers and creators.
        </p>
      </div>

      <div className="about-image">
        <img src="/logo.png" alt="Upholstery Outlet Logo" />
      </div>

    </section>
  )
}

export default About
