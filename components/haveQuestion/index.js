import { Button } from "@material-tailwind/react";
import React from "react";

export default function HaveQuestion(props) {
  return (
    <>
      <div className="gap max-w-[45rem] border mx-auto my-7 p-5 bg-white rounded-md shadow-md">
        <div className="flex items-center w-full">
          <div className="flex-grow">
            <div className="text-xl font-medium">
              Have any questions about us?
            </div>
            <div className="text-gray-600">Don&apos;t hesitate to contact us.</div>
          </div>
          <div>
            <Button>Contact Us</Button>
          </div>
        </div>
      </div>
    </>
  );
}
