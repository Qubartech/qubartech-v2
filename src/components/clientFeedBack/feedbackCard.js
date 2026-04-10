import { StarIcon } from "@heroicons/react/24/solid";
import { Avatar, Card, CardBody, CardHeader, Typography } from "@material-tailwind/react";

export default function FeedBackCard() {
  return (
    <div className="mx-3">
      <Card
        color="transparent"
        shadow={false}
        className="w-full max-w-[45rem] mx-auto bg-white px-9 shadow-md my-2"
      >
        <CardHeader
          color="transparent"
          floated={false}
          shadow={false}
          className="mx-0 flex items-center gap-4 pt-0 pb-8"
        >
          <Avatar
            size="lg"
            variant="circular"
            src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1480&q=80"
            alt="candice wu"
          />
          <div className="flex w-full gap-0.5 justify-start md:justify-between flex-col md:flex-row">
            <div className="flex flex-col">
              <Typography variant="h5" color="blue-gray">
                Candice Wu
              </Typography>
              <Typography color="blue-gray">Frontend Lead @ Google</Typography>
            </div>
            <div className="5 flex items-center gap-0">
              <StarIcon className="h-5 w-5 text-yellow-700" />
              <StarIcon className="h-5 w-5 text-yellow-700" />
              <StarIcon className="h-5 w-5 text-yellow-700" />
              <StarIcon className="h-5 w-5 text-yellow-700" />
              <StarIcon className="h-5 w-5 text-yellow-700" />
            </div>
          </div>
        </CardHeader>
        <CardBody className="mb-6 p-0">
          <Typography>
            &quot;I found solution to all my design needs from Creative Tim. I use them as a
            freelancer in my hobby projects for fun! And its really affordable, very humble guys
            !!!&quot;
          </Typography>
        </CardBody>
      </Card>
    </div>
  );
}
