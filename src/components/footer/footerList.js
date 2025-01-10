import Link from "next/link";
import React from "react";

export default function FooterList({ items }) {
  const { name, menu } = items || {};
  return (
    <>
      <div className="w-full px-4 sm:w-1/2 lg:w-2/12">
        <div className="mb-10 w-full">
          <h4 className="mb-6 text-lg font-semibold text-dark">{name}</h4>
          <ul>
            {menu.map((menu, idx) => {
              const { name, link } = menu || {};
              return (
                <li key={idx}>
                  <Link
                    href={link}
                    className="mb-2 inline-block text-base leading-loose text-gray-400 hover:text-white"
                  >
                    {name}
                  </Link>
                </li>
              );
            })}

            {/* <li>
              <a
                href="javascript:void(0)"
                className="mb-2 inline-block text-base leading-loose text-body-color hover:text-primary"
              >
                Our Products
              </a>
            </li>
            <li>
              <a
                href="javascript:void(0)"
                className="mb-2 inline-block text-base leading-loose text-body-color hover:text-primary"
              >
                User Flow
              </a>
            </li>
            <li>
              <a
                href="javascript:void(0)"
                className="mb-2 inline-block text-base leading-loose text-body-color hover:text-primary"
              >
                User Strategy
              </a>
            </li> */}
          </ul>
        </div>
      </div>
    </>
  );
}
