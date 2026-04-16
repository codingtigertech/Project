import { content } from "@/constant/data";
import { useState } from "react";
import toast from "react-hot-toast";

const Contact = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [error, setError] = useState({
    nameError: null,
    emailError: null,
    messageError: null,
  });

  const handleInput = (e) => {
    setUser((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const submitForm = async (e) => {
    e.preventDefault();

    const nameRegex = /^[a-zA-Z\s]{2,30}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const messageRegex = /^.{10,500}$/;

    let isValid = true;

    const newError = {
      nameError: null,
      emailError: null,
      messageError: null,
    };

    if (!nameRegex.test(user.name)) {
      newError.nameError = "Enter a valid name (only letters, 2-30 chars)";
      isValid = false;
    }

    if (!emailRegex.test(user.email)) {
      newError.emailError = "Enter a valid email address.";
      isValid = false;
    }

    if (!messageRegex.test(user.message)) {
      newError.messageError = "Message must be between 10 & 500 characters.";
      isValid = false;
    }

    setError(newError);
    if (!isValid) return;

    const formData = new URLSearchParams();
    formData.append("entry.2005620554", user.name);
    formData.append("entry.1045781291", user.email);
    formData.append("entry.1065046570", user.message);

    await fetch(
      "https://docs.google.com/forms/u/0/d/e/1FAIpQLSfJQHwlvHAIOIjiIi6Q_Ofa5m-6ZzweAjFG1HakAEXTRxk8ww/formResponse",
      {
        method: "POST",
        mode: "no-cors",
        body: formData,
      },
    );

    toast.success("We`ve received your Message!");
  };

  return (
    <section id="contact" className="pt-20 flex flex-col gap-7 items-center">
      <h2 className="text-3xl lg:text-4xl font-medium">
        {content.contact.heading}
      </h2>

      <p className="max-w-lg text-center text-lg">{content.contact.para}</p>

      <form
        className="max-w-5xl w-full grid grid-cols-2 gap-5"
        onSubmit={submitForm}
      >
        <div className="space-y-5 col-span-1 max-lg:col-span-2">
          <label htmlFor="name">
            <span className="font-medium">Name: </span>
            <span className="text-error text-sm">{error.nameError}</span>
          </label>

          <input
            type="text"
            id="name"
            name="name"
            className="input-field"
            placeholder="Enter Your name..."
            autoComplete="name"
            value={user?.name}
            onChange={handleInput}
          />
        </div>

        <div className="space-y-5 col-span-1 max-lg:col-span-2">
          <label htmlFor="email">
            <span className="font-medium">Email: </span>
            <span className="text-error text-sm">{error.emailError}</span>
          </label>

          <input
            type="email"
            name="email"
            id="email"
            className="input-field"
            placeholder="Enter You Email..."
            autoComplete="email"
            value={user?.email}
            onChange={handleInput}
          />
        </div>

        <div className="space-y-5 col-span-2">
          <label htmlFor="message">
            <span className="font-medium">Message: </span>
            <span className="text-error text-sm">{error.messageError}</span>
          </label>

          <textarea
            name="message"
            id="message"
            className="input-field resize-none"
            rows={5}
            placeholder="Write Your Message..."
            value={user?.message}
            onChange={handleInput}
          ></textarea>
        </div>

        <button
          type="submit"
          className="py-3 max-lg:col-span-2 lg:w-80 rounded-full hover:scale-105 transition-all ease-in-out duration-300 cursor-pointer text-text-primary hover:text-bg-primary dark:hover:text-text-primary bg-primary border border-transparent hover:bg-transparent hover:border-primary"
        >
          Submit
        </button>
      </form>
    </section>
  );
};

export default Contact;
