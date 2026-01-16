"use client";

import { useState } from "react";
import Image from "next/image";
import FAQItem from "@/components/ui/FaqItems";

export default function Faq() {

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "What products do you offer?",
      answer:
        "We offer a wide range of forklifts and material handling equipment tailored to various industries.",
    },
    {
      question: "Do you provide after-sales service?",
      answer:
        "Yes, we provide comprehensive after-sales support including maintenance and spare parts.",
    },
    {
      question: "Can I request a product demo?",
      answer:
        "Absolutely! You can contact us to schedule a demo at your facility.",
    },
  ];

  return (
    <section className="relative py-12">
        <Image src="/images/v-dots.svg" alt="Image not found" width={100} height={500} className="absolute top-0 right-0"/>
        <Image src="/images/h-dots.svg" alt="Image not found" width={300} height={100} className="absolute top-0 left-50"/>
        <Image src="/images/h-dots.svg" alt="Image not found" width={300} height={100} className="absolute bottom-0 right-1/2"/>
      <div className="faq-section">
        <div className="grid grid-cols-12 gap-10">

          {/* Image */}
          <div className="col-span-6 relative overflow-hidden rounded-2xl">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <Image
              src="/images/faq.jpg"
              alt="FAQ"
              width={1000}
              height={800}
              className="object-cover"
            />
          </div>

          {/* FAQ */}
          <div className="col-span-6 flex items-start flex-col justify-center">
            <div className="faq-right-top mb-5">
                <h2 className="header-font font-bold leading-[1.1]">Forklifts <br/>Frequently Asked Questions</h2>
            </div>
            <div className="w-3/4">
              {faqs.map((item, index) => (
                <FAQItem
                  key={index}
                  question={item.question}
                  answer={item.answer}
                  isOpen={openIndex === index}
                  onToggle={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
