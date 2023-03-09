import { Button } from "@material-tailwind/react";
import React from "react";

export default function HaveQuestion(props) {
  return (
    <>
      <div className="gap max-w-[55rem] border mx-auto py-7 px-10 bg-white rounded-md shadow-sm">
        <div className="flex items-center w-full flex-col md:flex-row gap-4">
          <div className="flex-grow text-center md:text-start">
            <div className="text-xl font-medium">
              Have any questions about us?
            </div>
            <div className="text-gray-600">
              Don&apos;t hesitate to contact us.
            </div>
          </div>
          <div>
            <Button className="bg-mainColor">Contact Us</Button>
          </div>
        </div>
      </div>
    </>
  );
}
