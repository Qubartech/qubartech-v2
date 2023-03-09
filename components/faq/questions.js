import {
  Accordion,
  AccordionBody,
  AccordionHeader,
} from "@material-tailwind/react";
import { Fragment, useState } from "react";
import { Slide } from "react-awesome-reveal";
import faqList from "./faqlist";

export default function Questions() {
  const [open, setOpen] = useState(0);

  const handleOpen = (value) => {
    setOpen(open === value ? 0 : value);
  };

  const customAnimation = {
    mount: { scale: 1 },
    unmount: { scale: 0.9 },
  };

  return (
    <Fragment>
      <div className="bg-white px-7 pt-4 pb-9 rounded-xl shadow-md">
        {faqList.map((faq, idx) => (
          <Slide direction="up" cascade key={idx}>
            <Accordion
              open={open === idx + 1}
              animate={customAnimation}
              key={idx}
            >
              <AccordionHeader onClick={() => handleOpen(idx + 1)}>
                {faq.question}
              </AccordionHeader>
              <AccordionBody>{faq.answer}</AccordionBody>
            </Accordion>
          </Slide>
        ))}
      </div>
    </Fragment>
  );
}
