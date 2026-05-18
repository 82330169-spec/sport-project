function Contact() {
  return (
    <div>

      <h1>Contact Us</h1>

      <form>

        <input type="text" placeholder="Enter your name" />

        <br />
        <br />

        <input type="email" placeholder="Enter your email" />

        <br />
        <br />

        <textarea placeholder="Enter your message"></textarea>

        <br />
        <br />

        <button type="submit">Send</button>

      </form>

    </div>
  );
}

export default Contact;