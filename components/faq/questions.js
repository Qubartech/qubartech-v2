import {
  Accordion,
  AccordionBody,
  AccordionHeader,
} from "@material-tailwind/react";
import Image from "next/image";
import { Fragment, useState } from "react";
import { Slide } from "react-awesome-reveal";
import FaqImg from "../../assets/images/png/faq.png";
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
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-center">
        <div>
          {faqList.map((faq, idx) => (
            <Slide direction="up" cascade key={idx} triggerOnce>
              <Accordion
                open={open === idx + 1}
                animate={customAnimation}
                key={idx}
                className="bg-white px-7 my-3 rounded-xl shadow-md"
              >
                <AccordionHeader
                  onClick={() => handleOpen(idx + 1)}
                  className="border-none"
                >
                  {faq.question}
                </AccordionHeader>
                <AccordionBody>{faq.answer}</AccordionBody>
              </Accordion>
            </Slide>
          ))}
        </div>
        <div>
          <Image
            src={FaqImg}
            alt="Qubartech Faq image"
            height="0"
            width="0"
            className="w-full"
          />
        </div>
      </div>
    </Fragment>
  );
}
