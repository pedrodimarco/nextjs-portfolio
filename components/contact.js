import styles from "./contact.module.css";

export default function Contact() {
  return (
    <section id="contact" className={styles.contact} aria-labelledby="contact-title">
      <div className="siteContainer">
        <div className={styles.inner}>
          <div>
            <h2 id="contact-title">Let&apos;s talk.</h2>
            <p className={styles.invitation}>
              Have a question, an idea, or just want to say hello? I&apos;d love to hear from you.
            </p>
            <a className={styles.email} href="mailto:pdimarco97@gmail.com">
              Send me an email <span aria-hidden="true">↗</span>
            </a>
            <p className={styles.emailAddress}>pdimarco97@gmail.com</p>
          </div>
          <nav className={styles.socialLinks} aria-label="Social links">
            <a href="https://www.linkedin.com/in/pedro-di-marco/" target="_blank" rel="noopener noreferrer">
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a href="https://github.com/pedrodimarco" target="_blank" rel="noopener noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </nav>
        </div>
      </div>
    </section>
  );
}
