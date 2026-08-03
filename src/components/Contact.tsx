import React, { useState, useEffect, useRef } from "react";
import Button from "./Button";
import emailjs from '@emailjs/browser';
import { Highlight, themes } from "prism-react-renderer";
import { contactData, toastMessages } from "../assets/lib/data.tsx";
import { useSectionInView } from "../assets/lib/hooks";
import { useLanguage } from "../context/language-context";
import { ToastContainer, toast } from "react-toastify";
import { useTheme } from "../context/theme-context";
import { motion, useScroll, useTransform } from "framer-motion";
import "react-toastify/dist/ReactToastify.css";

// Confetti burst — pure CSS/JS, no deps
function spawnConfetti(x: number, y: number) {
  const colors = ["var(--accent)", "var(--primary)", "#fff", "#ffd700"];
  for (let i = 0; i < 28; i++) {
    const el = document.createElement("div");
    const angle = Math.random() * Math.PI * 2;
    const dist = 60 + Math.random() * 120;
    const size = 6 + Math.random() * 8;
    el.style.cssText = `
      position:fixed;left:${x}px;top:${y}px;width:${size}px;height:${size}px;
      background:${colors[Math.floor(Math.random() * colors.length)]};
      border-radius:${Math.random() > 0.5 ? "50%" : "2px"};
      pointer-events:none;z-index:99999;
      transform:translate(-50%,-50%);
      transition:transform 0.8s ease-out,opacity 0.8s ease-out;
    `;
    document.body.appendChild(el);
    requestAnimationFrame(() => {
      el.style.transform = `translate(${Math.cos(angle) * dist - size / 2}px, ${Math.sin(angle) * dist - size / 2}px) rotate(${Math.random() * 720}deg)`;
      el.style.opacity = "0";
    });
    setTimeout(() => el.remove(), 900);
  }
}

// Initialize EmailJS with environment variable
(function() {
  // Get public key from environment variables
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "";
  
  if (!publicKey) {
    console.error("EmailJS initialization failed: Public key is missing from environment variables");
    return;
  }
  
  emailjs.init(publicKey);
  console.log("EmailJS initialized with environment variable");
})();

/**
 * Contact component for handling user contact form submissions
 * Uses EmailJS to send emails without a backend
 */
const Contact: React.FC = () => {

  // Refs
  const formRef = useRef<HTMLFormElement>(null);
  const animationReference = useRef<HTMLDivElement>(null);
  
  // Environment variables
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || "";
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "";
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "";
  const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || "";
  const autoReplyTemplateId = import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID || "";
  
  // Log environment variables availability (without exposing actual values)
  useEffect(() => {
    console.log("Environment variables loaded:", {
      serviceId: !!serviceId,
      templateId: !!templateId,
      publicKey: !!publicKey,
      contactEmail: !!contactEmail,
      autoReplyTemplateId: !!autoReplyTemplateId
    });
  }, []);
  

  // Form state
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [subject, setSubject] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  
  // UI state
  const [cursor, setCursor] = useState<string>("");
  const [lastUpdatedField, setLastUpdatedField] = useState<string | null>(null);
  const [cursorBlink, setCursorBlink] = useState<boolean>(true);
  
  // Hooks
  const { ref } = useSectionInView("Contact");
  const { t } = useLanguage();
  const { theme } = useTheme();
  
  // Animation
  const { scrollYProgress } = useScroll({
    target: animationReference,
    offset: ["0 1", "1.33 1"],
  });
  const scaleProgress = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgress = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  /**
   * Cursor blinking effect
   */
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setCursorBlink((prev) => !prev);
    }, 400);

    return () => {
      clearInterval(blinkInterval);
    };
  }, []);

  /**
   * Handle form submission
   */
  const handleSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();

    setIsSubmitting(true);

    // Validate form data
    if (!name || !email || !subject || !message) {

      setIsSubmitting(false);
      toast.error("Please fill in all required fields.");
      return;
    }
    
    // Validate required environment variables
    if (!serviceId || !templateId || !publicKey) {

      setIsSubmitting(false);
      toast.error("Email service configuration is incomplete.");
      console.error("Missing required environment variables:", { serviceId, templateId, publicKey });
      return;
    }

    // Try a completely different approach - direct API call
    const url = 'https://api.emailjs.com/api/v1.0/email/send';
    const data = {
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey, // Using environment variable
      template_params: {
        // Standard EmailJS parameters
        from_name: name,
        from_email: email,
        to_email: contactEmail,
        subject: subject,
        message: message,
        
        // Additional parameters for your HTML template
        name: name,
        email: email,
        
        // Include original parameter names as well for backward compatibility
        user_name: name,
        user_email: email
      }
    };
    
    fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    })
      .then(response => {
        console.log("Email response status:", response.status);
        
        if (response.ok) {
          console.log('Email sent successfully!');
          
          // Reset form fields
          resetForm();
          
          // Show success message
          showSuccessMessage();
          
          // Send auto-reply if template ID is available and email is valid
          if (autoReplyTemplateId && email && email.trim() !== "") {
            console.log("Will send auto-reply to:", email);
            // Wait a moment before sending auto-reply
            setTimeout(() => {
              sendAutoReply();
            }, 1000);
          } else {
            console.warn("Not sending auto-reply due to missing template ID or invalid email:", { 
              autoReplyTemplateId, 
              email 
            });
          }
          
          return response.text();
        } else {
          return response.text().then(text => {
            throw new Error(`Failed to send email: ${text}`);
          });
        }
      })
      .then(responseText => {
        console.log("Email complete response:", responseText);
      })
      .catch(error => {
        console.error('Failed to send email:', error);
        logErrorDetails(error);
        showErrorMessage();
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  /**
   * Reset form fields
   */
  const resetForm = () => {
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  /**
   * Show success message based on language
   */
  const showSuccessMessage = () => {
    const successMessage = t({ de: toastMessages.successEmailSent.de, en: toastMessages.successEmailSent.en, ja: toastMessages.successEmailSent.ja });
    toast.success(successMessage);
    // Confetti from submit button area (bottom-center of viewport)
    spawnConfetti(window.innerWidth / 2, window.innerHeight * 0.8);
  };

  /**
   * Show error message based on language
   */
  const showErrorMessage = () => {
    const errorMessage = t({ de: toastMessages.failedEmailSent.de, en: toastMessages.failedEmailSent.en, ja: toastMessages.failedEmailSent.ja });
    toast.error(errorMessage);

  };

  /**
   * Log detailed error information
   */
  const logErrorDetails = (error: any) => {
    console.error('Error details:', {
      message: error.message,
      text: error.text,
      status: error.status
    });
  };

  /**
   * Send auto-reply email
   */
  const sendAutoReply = () => {
    
    // Check if we have the necessary data
    if (!autoReplyTemplateId) {
      console.error("Auto-reply template ID is missing");
      return;
    }
    
    // Extra validation for recipient email
    if (!email || email.trim() === "") {
      console.error("Recipient email is missing or empty for auto-reply");
      return;
    }
    
    // Validate required environment variables
    if (!serviceId || !publicKey) {
      console.error("Email service configuration is incomplete for auto-reply:", { serviceId, publicKey });
      return;
    }
    
    console.log("Sending auto-reply to:", email);
    
    // Create a simplified set of parameters for the auto-reply
    const url = 'https://api.emailjs.com/api/v1.0/email/send';
    const data = {
      service_id: serviceId,
      template_id: autoReplyTemplateId,
      user_id: publicKey, // Using environment variable
      template_params: {
        // Standard EmailJS parameters
        from_email: contactEmail,
        from_name: name,
        to_email: email,
        reply_to: contactEmail,
        subject: subject,
        message: `Thank you for reaching out about "${subject}". I will get back to you as soon as possible.`,
        
        // Additional parameters that might be needed by the template
        email: email,  // Some templates might use this instead of to_email
        user_email: email  // Some templates might use this instead of to_email
      }
    };
    

    // Send the auto-reply
    fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    })
      .then(response => {
        console.log("Auto-reply response status:", response.status);
        
        if (response.ok) {
          console.log('Auto-reply sent successfully!');
          return response.text();
        } else {
          return response.text().then(text => {
            console.error("Auto-reply error response:", text);
            throw new Error(`Failed to send auto-reply: ${text}`);
          });
        }
      })
      .then(responseText => {
        console.log("Auto-reply complete response:", responseText);
      })
      .catch(error => {
        console.error('Failed to send auto-reply:', error);
        // Log more details about the error
        if (error.response) {
          console.error('Error response:', error.response);
        }
      });
  };


  /**
   * Handle input focus
   */
  const handleInputFocus = (fieldName: string) => {
    setCursor(`${fieldName}${cursor}`);
    setLastUpdatedField(fieldName);
  };

  /**
   * Handle input change
   */
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    // Handle both standard and custom field names
    if (name === "user_name" || name === "from_name") {
      setName(value);
      setLastUpdatedField("user_name"); // Keep consistent for UI
    } else if (name === "user_email" || name === "from_email") {
      setEmail(value);
      setLastUpdatedField("user_email"); // Keep consistent for UI
    } else if (name === "subject") {
      setSubject(value);
      setLastUpdatedField("subject");
    } else if (name === "message") {
      setMessage(value);
      setLastUpdatedField("message");
    } else {
      setLastUpdatedField(name);
    }
  };

  /**
   * Word wrap function for the code snippet display
   */
  const wordWrap = (
    text: string,
    maxLineLength: number,
    indentation: string
  ): string => {
    if (!text || text.trim() === "") {
      return "";
    }
    
    const processWord = (word: string): string[] => {
      if (word.length <= maxLineLength) {
        return [word];
      }
      
      const chunks: string[] = [];
      for (let i = 0; i < word.length; i += maxLineLength - indentation.length) {
        chunks.push(word.slice(i, i + maxLineLength - indentation.length));
      }
      return chunks;
    };
    
    const words = text.split(" ");
    let lines: string[] = [];
    let currentLine = "";

    words.forEach((word) => {
      if (word.length > maxLineLength - indentation.length) {
        if (currentLine.trim()) {
          lines.push(currentLine.trim());
          currentLine = indentation;
        }
        
        const chunks = processWord(word);
        chunks.forEach((chunk, index) => {
          if (index === chunks.length - 1) {
            currentLine = `${indentation}${chunk} `;
          } else {
            lines.push(`${indentation}${chunk}`);
          }
        });
      } 
      else if (currentLine.length + word.length <= maxLineLength) {
        currentLine += word + " ";
      } else {
        lines.push(currentLine.trim());
        currentLine = `${indentation}${word} `;
      }
    });

    if (currentLine.trim()) {
      lines.push(currentLine.trim());
    }

    return lines.join("\n");
  };

  /**
   * Code snippet for the display
   */
  const codeSnippet = `
import { useState } from "react";

// 🌈 Spreading Stardust: 
// Crafting Cosmic Email 🌌

const [sender, setSender] = "${name ? name : ""}${
    lastUpdatedField === "user_name" ? (cursorBlink ? "|" : " ") : ""
  }🚀";
const [recipient, setRecipient] = "${email ? email : ""}${
    lastUpdatedField === "user_email" ? (cursorBlink ? "|" : " ") : ""
  }📧";
const [subject, setSubject] = \n"${subject ? subject : ""}${
    lastUpdatedField === "subject" ? (cursorBlink ? "|" : " ") : ""
  }✨";
const [message, setMessage] = 
\`Hello, intrepid traveler! 👋\n
Across the cosmos, a message for you:\n
"${wordWrap(message, 30, " ")}${
    lastUpdatedField === "message" ? (cursorBlink ? "|" : " ") : ""
  }"\n
Wishing you stardust dreams,\n
${name ? name : ""}${lastUpdatedField === "user_name" ? (cursorBlink ? "|" : " ") : ""}
\``;

  return (
    <React.Fragment>
      <section
        className="contact-container w-full min-[1921px]:px-[55rem] mt-16"
        id="contact"
      >
        {/* Section Title */}
        <div
          className="title-container flex flex-col gap-6 justify-center items-center py-16 max-lg:p-16 max-sm:px-6 max-sm:py-8"
          ref={ref}
        >
          <motion.div
            ref={animationReference}
            style={{
              scale: scaleProgress,
              opacity: opacityProgress,
              textAlign: "center",
            }}
          >
            <p className="text-[--black] dark:text-white mb-6 font-black">
              <span className="text-[--orange]">&lt;</span>
              {t({ de: contactData.title.de, en: contactData.title.en, ja: contactData.title.ja })}
              <span className="text-[--orange]">/&gt;</span>
            </p>

            <h2 className="text-[--black] dark:text-white text-center">
              {t({ de: contactData.description.de, en: contactData.description.en, ja: contactData.description.ja })}
            </h2>
          </motion.div>
        </div>

        {/* Contact Form and Code Display */}
        <div className="flex flex-row justify-center items-start px-32 pt-32 mb-16 max-lg:flex-col max-lg:p-10 max-sm:px-4 max-sm:pt-4 max-sm:pb-2">
          {/* Code Display */}
          <div className="w-1/2 bg-[--darkblue] text-[--white] flex flex-col justify-center items-start gap-24 rounded-2xl p-10 border-solid border-[0.4rem] border-[--lightblue] hover:border-orange duration-500 transition-all quote-outer-container text-left max-lg:hidden cursor-progress overflow-hidden">
            <div className="w-full overflow-x-auto">
              <Highlight
                code={codeSnippet}
                language="tsx"
                theme={themes.nightOwl}
              >
                {({ className, style, tokens, getLineProps, getTokenProps }) => (
                  <pre className={`${className} text-2xl lg:text-3xl whitespace-pre-wrap break-words`} style={{...style, maxWidth: '100%'}}>
                    {tokens.map((line, i) => (
                      <div {...getLineProps({ line, key: i })} className="break-words">
                        {line.map((token, key) => (
                          <span {...getTokenProps({ token, key })} />
                        ))}
                      </div>
                    ))}
                  </pre>
                )}
              </Highlight>
            </div>
          </div>

          {/* Contact Form */}
          <form
            ref={formRef}
            className="flex flex-col gap-6 justify-center items-center px-32 w-1/2 max-lg:w-full max-lg:p-10 max-sm:px-0 max-sm:gap-3"
            onSubmit={handleSubmit}
            autoComplete="off"
          >
            {/* Hidden fields for EmailJS */}
            <input type="hidden" name="to_email" value={contactEmail} />
            <input type="hidden" name="service_id" value={serviceId} />
            <input type="hidden" name="template_id" value={templateId} />
            <input type="hidden" name="public_key" value={publicKey} />

            {/* Input Fields - Using standard names */}
            <input
              type="text"
              placeholder={t({ de: "Dein Name", en: "Your Name", ja: "お名前" })}
              name="from_name"
              value={name}
              required
              onFocus={() => handleInputFocus("user_name")}
              onMouseEnter={() => handleInputFocus("user_name")}
              onChange={handleInputChange}
              className={`${
                theme === "dark"
                  ? "bg-[--blackblue] dark-mode-shadow "
                  : "bg-[--icewhite] dark-shadow "
              }`}
            />
            
            <input
              type="email"
              placeholder={t({ de: "Deine E-Mail Adresse", en: "Your E-Mail", ja: "メールアドレス" })}
              name="from_email"
              value={email}
              required
              onFocus={() => handleInputFocus("user_email")}
              onMouseEnter={() => handleInputFocus("user_email")}
              onChange={handleInputChange}
              className={`${
                theme === "dark"
                  ? "bg-[--blackblue] dark-mode-shadow "
                  : "bg-[--icewhite] dark-shadow "
              }`}
            />
            
            <input
              type="text"
              placeholder={t({ de: "Deine Betreff", en: "Your Subject", ja: "件名" })}
              name="subject"
              value={subject}
              required
              onFocus={() => handleInputFocus("subject")}
              onMouseEnter={() => handleInputFocus("subject")}
              onChange={handleInputChange}
              className={`${
                theme === "dark"
                  ? "bg-[--blackblue] dark-mode-shadow "
                  : "bg-[--icewhite] dark-shadow "
              }`}
            />

            {/* Message Textarea */}
            <textarea
              rows={contactData.textarea.rows}
              placeholder={
                t({ de: contactData.textarea.placeholder.de, en: contactData.textarea.placeholder.en, ja: contactData.textarea.placeholder.ja })
              }
              name="message"
              value={message}
              required
              onFocus={() => handleInputFocus("message")}
              onMouseEnter={() => handleInputFocus("message")}
              onChange={handleInputChange}
              className={`${
                theme === "dark"
                  ? "bg-[--blackblue] dark-mode-shadow"
                  : "bg-[--icewhite] dark-shadow"
              }`}
            />

            <div className="privacy-checkbox flex gap-16 max-sm:gap-6">
              <label className="block w-2 h-2 cursor-pointer" htmlFor="checkbox-label">
                <input type="checkbox" required name="checkbox-label" id="checkbox-label" />
                <span className="checkbox"></span>
              </label>
              <p className="max-sm:text-lg">
                {t({ de: contactData.privacyOptIn.checkbox.de, en: contactData.privacyOptIn.checkbox.en, ja: contactData.privacyOptIn.checkbox.ja })}
              </p>
            </div>
            <p className="max-sm:text-lg max-sm:leading-snug">
              {t({ de: contactData.privacyOptIn.description.de, en: contactData.privacyOptIn.description.en, ja: contactData.privacyOptIn.description.ja })}
            </p>

            {/* Submit Button */}
            <Button
              value={
                t({ de: isSubmitting ? "Wird gesendet..." : contactData.button.value.de, en: isSubmitting ? "Sending..." : contactData.button.value.en, ja: isSubmitting ? "送信中..." : contactData.button.value.ja })
              }
              iconSVG={contactData.icon}
              buttoncolor={contactData.colors.main}
              iconcolor={contactData.colors.icon}
              type="submit"
              elementType="input"
              disabled={isSubmitting}
            />

            {/* Toast Notifications */}
            <ToastContainer
              className="w-max text-3xl block p-3 max-lg:w-full max-sm:text-base"
              position="bottom-center"
              autoClose={5000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme={theme}
            />
          </form>
        </div>
      </section>
    </React.Fragment>
  );
};

export default Contact;
