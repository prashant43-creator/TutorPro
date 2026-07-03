import React from "react";
import { Collapse } from "antd";

const { Panel } = Collapse;

const FAQ = () => {
  const faqData = [
    {
      question: "How do I find a tutor?",
      answer:
        "Simply browse our tutor list, view their profiles, and send a booking request for your preferred subject and time slot.",
    },
    {
      question: "Are all tutors verified?",
      answer:
        "Yes. Every tutor goes through profile verification before being listed on TutorPro.",
    },
    {
      question: "Can I choose my preferred time slot?",
      answer:
        "Yes. You can select from the available time slots provided by the tutor before booking.",
    },
    {
      question: "How can I become a tutor?",
      answer:
        "Create an account, complete your teacher profile, and submit it for approval. Once approved, students can book your sessions.",
    },
    {
      question: "Can I cancel my booking?",
      answer:
        "Yes. You can manage your bookings from the 'My Bookings' section according to the platform policy.",
    },
  ];

  return (
    <section className="py-20 bg-slate-50">

      <div className="max-w-5xl mx-auto px-5">

        {/* Heading */}

        <div className="text-center mb-14">

          <span className="px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold">
            FAQ
          </span>

          <h2 className="mt-5 text-3xl md:text-4xl font-bold text-gray-900">
            Frequently Asked Questions
          </h2>

          <p className="mt-3 text-gray-500 max-w-2xl mx-auto">
            Find answers to the most common questions about TutorPro.
          </p>

        </div>

        {/* FAQ */}

        <Collapse
          accordion
          size="large"
          className="rounded-2xl overflow-hidden shadow-sm"
        >
          {faqData.map((item, index) => (
            <Panel
              header={item.question}
              key={index}
            >
              <p className="text-gray-600 leading-7">
                {item.answer}
              </p>
            </Panel>
          ))}
        </Collapse>

      </div>

    </section>
  );
};

export default FAQ;