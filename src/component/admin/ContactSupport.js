import React from "react";
import { Link } from "react-router-dom";

const ContactSupport = () => {
  return (
    <div>
      <h4>Contact Technical Support</h4>
      <p>
        Email:{" "}
        <a href="mailto:support@schoolbusapp.com">support@schoolbusapp.com</a>
      </p>
      <p>Phone: +1 (800) 123-4567</p>
      <p>
        Live Chat: {/* target="_blank" */}
        <Link to="" rel="noreferrer">
          Start Chat
        </Link>
      </p>
    </div>
  );
};

export default ContactSupport;
