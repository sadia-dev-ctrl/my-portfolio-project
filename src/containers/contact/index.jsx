import React, { useState } from "react";
import axios from "axios";
import { BsInfoCircleFill } from "react-icons/bs";
import PageHeaderContent from "../../components/pageHeaderContent";
import { Animate } from "react-simple-animate";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import './styles.scss';

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", description: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:5678/webhook/903afc24-fe07-4a01-8d4f-c986a4790569",
        formData
      );
      console.log(response.data);
      toast.success("✅ Message sent successfully!");
      setFormData({ name: "", email: "", description: "" }); // clear form
    } catch (error) {
      console.error("❌ Submit failed:", error);
      toast.error("❌ Failed to send message. Try again.");
    }
  };

  return (
    <section id="contact" className="contact" style={{ paddingTop: "80px", marginTop: "-80px" }}>
      <PageHeaderContent headerText="My Contact" icon={<BsInfoCircleFill size={40} />} />
      <div className="contact__content">
        <Animate
          play
          duration={1}
          delay={0}
          start={{ transform: "translateX(-200px)" }}
          end={{ transform: "translateX(0px)" }}
        >
          <div style={{ display: "flex", justifyContent: "center" }}>
            <h3 className="portfolio__content__text" style={{ color: "var(--yellow-theme-main-color)" }}>
              Let's Talk
            </h3>
          </div>
        </Animate>

        <Animate
          play
          duration={1}
          delay={0}
          start={{ transform: "translateX(200px)" }}
          end={{ transform: "translateX(0px)" }}
        >
          <form onSubmit={handleSubmit} className="contact__content__form">
            <div className="contact__content__form__controlswrapper">
              <div>
                <input
                  required
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="inputName"
                />
                <label htmlFor="name" className="nameLabel">
                  Name
                </label>
              </div>
              <div>
                <input
                  required
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="inputEmail"
                />
                <label htmlFor="email" className="emailLabel">
                  Email
                </label>
              </div>
              <div>
                <textarea
                  required
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  className="inputDescription"
                  rows={5}
                />
                <label htmlFor="description" className="descriptionLabel">
                  Description
                </label>
              </div>
            </div>
            <button type="submit">Submit</button>
          </form>
        </Animate>
      </div>

      {/* Toast Container (for alerts) */}
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </section>
  );
}
