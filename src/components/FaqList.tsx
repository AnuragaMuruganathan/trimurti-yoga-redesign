"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  { question: "Do I need teaching experience?", answer: "No. The 200 Hour training welcomes dedicated practitioners at different stages. You will build the skills, confidence and methodology to teach safely." },
  { question: "Is the certification recognised?", answer: "Yes. Trimurti’s teacher trainings are Yoga Alliance certified, supporting your path to teach yoga internationally." },
  { question: "What does all-inclusive cover?", answer: "Your training, accommodation and three vegetarian meals on study days are included. Ask for current course pricing and room supplements before applying." },
  { question: "Can you support my dietary needs?", answer: "Yes. Meals can be adapted for vegan, lactose-free and gluten-free diets. Tell the team your requirements before arrival." },
  { question: "Where will I stay and practise?", answer: "At Kelapa Cottage in Amed, northeast Bali. The resort has a bamboo yoga shala, pool and spa, and is about 800 metres from the ocean." },
  { question: "How do I plan arrival and transfers?", answer: "Contact the Bali team before booking travel. They will confirm current arrival guidance and available transfer options." },
  { question: "What should I bring?", answer: "Bring comfortable yoga clothing, a notebook, a refillable water bottle and personal essentials. Ask the team for a current packing list." },
  { question: "What are the payment and cancellation terms?", answer: "Ask for the current deposit, payment, cancellation and refund terms before paying. The team will provide them with your course and room quote." },
];

export default function FaqList() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="reveal faq-list">
      {faqs.map((faq, index) => {
        const isOpen = openFaq === index;
        return (
          <div className={isOpen ? "faq-item open" : "faq-item"} key={faq.question}>
            <h3>
              <button type="button" aria-expanded={isOpen} aria-controls={`faq-answer-${index}`} onClick={() => setOpenFaq(isOpen ? null : index)}>
                <span>{faq.question}</span><ChevronDown size={20} aria-hidden="true" />
              </button>
            </h3>
            <div id={`faq-answer-${index}`} className="faq-answer" data-open={isOpen} aria-hidden={!isOpen} inert={!isOpen}>
              <div className="faq-answer-inner"><p>{faq.answer}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
