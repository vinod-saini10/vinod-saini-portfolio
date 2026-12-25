import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import SocialIcons from "../components/common/SocialIcons";
import { contactInfo, socialLinks, EMAILJS_CONFIG } from "../utils/constants";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";

/**
 * Contact — Contact info on left, EmailJS form on right
 */
const Contact = () => {
  const formRef = useRef(null);
  const [ref, isVisible] = useIntersectionObserver();

  const [formData, setFormData] = useState({
    from_name: "",
    from_email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorText, setErrorText] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");

    emailjs
      .send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        {
          from_name: formData.from_name,
          from_email: formData.from_email,
          reply_to: formData.from_email,
          subject: formData.subject,
          message: formData.message,
          to_name: "Vinod Saini",
        },
        { publicKey: EMAILJS_CONFIG.publicKey }
      )
      .then(() => {
        setStatus("success");
        setErrorText("");
        setFormData({ from_name: "", from_email: "", subject: "", message: "" });
        setTimeout(() => setStatus("idle"), 4000);
      })
      .catch((error) => {
        console.error("EmailJS error:", error);
        setStatus("error");
        setErrorText(error?.text || error?.message || "Unknown error");
      });
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-white to-pink-50 dark:from-slate-900 dark:to-slate-800 transition-colors duration-500">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold gradient-text mb-4 text-3d dark:text-shadow-none">
            Get In Touch
          </h2>
          <p className="text-gray-600 dark:text-slate-400 max-w-2xl mx-auto">
            Let's connect and discuss how we can work together
          </p>
        </div>

        <div
          ref={ref}
          className={`flex flex-col lg:flex-row gap-12 transition-all duration-700 ${
            isVisible ? "section-visible" : "section-hidden"
          }`}
        >
          {/* Left — Contact Info */}
          <div className="lg:w-1/2">
            <div className="bg-white dark:bg-slate-800/80 rounded-2xl shadow-xl p-8 border border-transparent dark:border-slate-700">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
                Contact Information
              </h3>

              <div className="space-y-6">
                {contactInfo.map((item) => (
                  <div key={item.id} className="flex items-start gap-4 group">
                    <div className="w-12 h-12 flex items-center justify-center bg-primary/10 dark:bg-blue-500/10 rounded-xl mt-1 flex-shrink-0 group-hover:scale-110 transition-transform">
                      <i className={`${item.icon} text-primary dark:text-blue-400 ri-lg`}></i>
                    </div>
                    <div>
                      <h4 className="text-lg font-medium text-gray-800 dark:text-slate-200">{item.label}</h4>
                      {item.href ? (
                        <a href={item.href} className="text-gray-600 dark:text-slate-400 hover:text-primary dark:hover:text-blue-400 transition-colors">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-gray-600 dark:text-slate-400">{item.value}</p>
                      )}
                      {item.sub && (
                        <p className="text-sm text-gray-500 dark:text-slate-500 mt-1">{item.sub}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div className="mt-10">
                <h4 className="text-lg font-medium text-gray-800 dark:text-slate-200 mb-4">
                  Connect with me
                </h4>
                  <SocialIcons />
                </div>
              </div>
            </div>

          {/* Right — EmailJS Form */}
          <div className="lg:w-1/2">
            <div className="bg-white dark:bg-slate-800/80 rounded-2xl shadow-xl p-8 border border-transparent dark:border-slate-700">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
                Send Me a Message
              </h3>

              <form
                id="contact-form"
                ref={formRef}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div>
                  <label htmlFor="from_name" className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="from_name"
                    name="from_name"
                    required
                    value={formData.from_name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-700 dark:bg-slate-900 dark:text-white focus:outline-none focus:border-primary dark:focus:border-blue-400 transition-colors"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label htmlFor="from_email" className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="from_email"
                    name="from_email"
                    required
                    value={formData.from_email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-700 dark:bg-slate-900 dark:text-white focus:outline-none focus:border-primary dark:focus:border-blue-400 transition-colors"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-700 dark:bg-slate-900 dark:text-white focus:outline-none focus:border-primary dark:focus:border-blue-400 transition-colors"
                    placeholder="Enter subject"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-slate-700 dark:bg-slate-900 dark:text-white focus:outline-none focus:border-primary dark:focus:border-blue-400 resize-none transition-colors"
                    placeholder="Enter your message"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full bg-primary text-white px-6 py-3 rounded-button font-medium shadow-lg hover:shadow-xl transition-all whitespace-nowrap button-3d group relative overflow-hidden disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <span className="relative z-10">
                    {status === "sending" ? "Sending..." : "Send Message"}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-primary -z-0 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </button>

                {/* Status Messages */}
                {status === "success" && (
                  <p className="text-green-600 dark:text-green-400 text-sm font-medium text-center bg-green-50 dark:bg-green-500/10 py-2 rounded-lg">
                    ✅ Message sent successfully! I'll get back to you soon.
                  </p>
                )}
                {status === "error" && (
                  <p className="text-red-500 dark:text-red-400 text-sm font-medium text-center bg-red-50 dark:bg-red-500/10 py-2 rounded-lg">
                    ❌ Failed to send{errorText ? `: ${errorText}` : ""}. Please try again or email me directly.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
