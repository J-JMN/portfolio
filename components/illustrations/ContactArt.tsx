const messages = [
  {
    speaker: "Client",
    text: "Hi Joseph, can you build a website for our training centre? We’d like people to find courses and apply online.",
  },
  { speaker: "Joseph", text: "Do you have a site already, or are you starting from scratch?" },
  {
    speaker: "Client",
    text: "From scratch. Applications come in by email now, and our next intake opens in six weeks.",
  },
  {
    speaker: "Joseph",
    text: "Could you send me your course list and application form? I’ll suggest what to build first.",
  },
];

export default function ContactArt() {
  return (
    <figure className="contact-conversation" data-illustration-loop="half-visible">
      <figcaption className="sr-only">Example project enquiry</figcaption>
      <ol className="contact-thread" role="list">
        {messages.map(({ speaker, text }) => (
          <li
            className={
              speaker === "Joseph"
                ? "contact-message contact-message-reply"
                : "contact-message"
            }
            key={text}
          >
            {speaker === "Joseph" && (
              <span className="contact-typing" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            )}
            <p className="contact-message-body">
              <span className="sr-only">{speaker}. </span>
              {text}
            </p>
          </li>
        ))}
      </ol>
    </figure>
  );
}
