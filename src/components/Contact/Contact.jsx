import ContactCard from "../ContactCard/ContactCard";
import { contacts } from "../Contact/contact";
import "./Contact.css";

const Contact = () => {
  return (
    <>
      <div className="section-title-container">
        <h2 className="section-title">Contact</h2>
        <div className="section-title-line-container">
          <div className="section-title-line"></div>
        </div>
      </div>
      <div className="contact-container">
        {contacts.map((contact) => (
          <ContactCard key={contact.id} contact={contact} />
        ))}
      </div>
    </>
  );
};

export default Contact;
