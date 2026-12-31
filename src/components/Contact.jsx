import React, { useRef, useState } from 'react'
import emailjs from "@emailjs/browser";
import { Mail, Phone, MapPin,Send } from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import {cn} from '@/lib/utils'

const Contact = () => {
  const formRef = useRef();
  const [isSending, setIsSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);
    setStatusMessage("");

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      )
      .then(
        () => {
          setIsSending(false);
          setStatusMessage("Message sent successfully! I will get back to you soon.");
          formRef.current.reset();
        },
        (error) => {
          setIsSending(false);
          setStatusMessage("Failed to send message. Please try again.");
          console.error("EmailJS Error:", error.text);
        }
      );
  };

  return (
    <section
    id="contact"className="py-24 px-4 relative bg-secondary/30">
        <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            Get In <span className="text-primary">Touch</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
        Have a project in mind or what to collaborate ? Feel free to reach out.
        I'm always open to discussing new opportunities.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-8">
                <h3 className="text-2xl font-semibold mb-6">
                Contact Information
                </h3>
                <div className="space-y-6 justify-center">
                 <div className=" flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/10">
                <Mail  className="h-6 w-6 text-primary"/> {" "}

            </div>
            <div>
                <h4 className="font-medium" > Email </h4>
                    <a href="mailto:aayushi1754@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                         aayushi1754@gmail.com
                    </a>
               
            </div>

        </div>
         <div className=" flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/10">
                <Phone  className="h-6 w-6 text-primary"/> {" "}

            </div>
            <div>
                <h4 className="font-medium" > Phone </h4>
                    <a href="tel:+91 9027328564" className="text-muted-foreground hover:text-primary transition-colors">
                        +91 9027328564
                    </a>
               
            </div>

        </div>
         <div className=" flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/10">
                <MapPin  className="h-6 w-6 text-primary"/> {" "}

            </div>
            <div>
                <h4 className="font-medium" > Location </h4>
                    <a className="text-muted-foreground hover:text-primary transition-colors">
                         Dehradun,Uttarakhand,India
                    </a>
               
            </div>

        </div>
                </div>
                <div className="pt-8">
                        <h4 className="font-medium mb-4">
                            Connect With Me
                        </h4>
                        <div className="flex space-x-4 justify-center">
                            <a href="https://www.linkedin.com/in/aayushi54/" target="_blank">
                                <FaLinkedin />
                            </a>
                            <a href="https://github.com/Aayushi1754/" target="_blank">
                                <FaGithub />
                            </a>
                            <a href="https://leetcode.com/u/aayushi054/" target="_blank">
                                <SiLeetcode />
                            </a>

                        </div>
                </div>
            </div>

                <div className="bg-card p-8 rounded-lg shadow-xs">
                    <h3 className="text-2xl font-semibold mb-4">
                        Send a message
                    </h3>
                    <form  ref={formRef} onSubmit={sendEmail}className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium mb-2">
                                Your Name
                            </label>
                            <input type="text" id="name" name="name" required className="w-full px-4 py-3 rounded-md border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary" 
                            placeholder="Pedro Machad0..." />
                        </div>

                    <div>
                            <label htmlFor="email" className="block text-sm font-medium mb-2">
                                Your Email
                            </label>
                            <input type="email" id="email" name="email" required className="w-full px-4 py-3 rounded-md border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary" 
                            placeholder="john@gmail.com" />
                        </div>

                    <div>
                            <label htmlFor="message" className="block text-sm font-medium mb-2">
                                Your Message
                            </label>
                            <textarea 
                            id="message" 
                            name="message"
                            required 
                            className="w-full px-4 py-3 rounded-md border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary resize-none" 
                            placeholder="Hello , I like to talk about ...." />
                        </div>
                        <button type="submit" className={cn("cosmic-button w-full flex items-center justify-center gap-2",

                        )}> Send Message
                            <Send  size={16}/>

                        </button>
{statusMessage && (
  <p className="text-sm text-center text-primary pt-2">
    {statusMessage}
  </p>
)}
                    </form>
                </div>
        </div>
        </div>
    </section>
  )
}

export default Contact