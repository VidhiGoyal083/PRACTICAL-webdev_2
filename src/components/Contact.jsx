//Form Handing
import React, { useState } from "react";

const Contact = () => {
  const [name, setName] = useState("");

  return (
    <div>
      <h2>CONTACT FORM</h2>
      <input
        type="text" placeholder="Enter your name" value={name}  onChange={(e) => setName(e.target.value)}
      />
      <p>{name}</p>
    </div>
  );
};

export default Contact;


