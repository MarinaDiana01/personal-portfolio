import "./ContactCard.css";

const ContactCard = ({ contact: { icon: Icon, title, info, link } }) => {
  return (
    <a
      className="contact-card-container flex-center"
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${title} - ${info}`}
    >
      <span aria-hidden="true">
        <Icon />
      </span>
      <h3 className="contact-card-title">{title}</h3>
      <p className="contact-card-info">{info}</p>
    </a>
  );
};

export default ContactCard;
