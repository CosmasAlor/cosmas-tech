import type { Metadata } from "next";
import ContactForm from "./contact-form";

export const metadata: Metadata = {
  title: "Contact | COSMAS TECH",
  description: "Contact COSMAS TECH to discuss network services, Mikhmon hosting and project support.",
};

export default function ContactPage() {
  return <ContactForm />;
}
