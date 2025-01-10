'use client'
import {
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Tooltip,
  Typography,
} from "@material-tailwind/react";
import Image from "next/image";
import React from "react";
import { Slide } from "react-awesome-reveal";

export default function TeamCard({member}) {
  const {name, position, image} = member || {};
  const Img = ({src}) => {
    return src
  }
  
  return (
    <>
      <Slide direction="up" cascade triggerOnce damping="0.9">
        <Card className="w-full">
          <CardHeader floated={false} className="h-60 mx-2 my-2">
            <Image
              loader={Img}
              src= {image === "" ? "https://i.ibb.co/phyw7q8/picture-profile-icon-male-icon-human-or-people-sign-and-symbol-free-vector.jpg" : image}
              alt="profile-picture"
              className="h-full object-cover w-full"
              width={0}
              height={0}
            />
          </CardHeader>
          <CardBody className="text-center p-4">
            <Typography variant="h4" color="blue-gray" className="mb-2">
              {name}
            </Typography>
            <Typography
              color="blue"
              className="text-sm font-medium text-mainColor"
              textGradient
            >
              {position}
            </Typography>
          </CardBody>
          {/* <CardFooter className="flex justify-center gap-7 pt-1">
            <Tooltip content="Like">
              <Typography
                as="a"
                href="#facebook"
                variant="lead"
                color="blue"
                textGradient
              >
                <i className="fab fa-facebook" />
              </Typography>
            </Tooltip>
            <Tooltip content="Follow">
              <Typography
                as="a"
                href="#twitter"
                variant="lead"
                color="light-blue"
                textGradient
              >
                <i className="fab fa-twitter" />
              </Typography>
            </Tooltip>
            <Tooltip content="Follow">
              <Typography
                as="a"
                href="#instagram"
                variant="lead"
                color="purple"
                textGradient
              >
                <i className="fab fa-instagram" />
              </Typography>
            </Tooltip>
          </CardFooter> */}
        </Card>
      </Slide>
    </>
  );
}
