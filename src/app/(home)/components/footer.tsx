import {
  IconSocialFacebook,
  IconSocialInstagram,
  IconSocialTwitter,
  IconSocialYoutube,
} from "@/components/icons/social";
import Link from "next/link";
import React from "react";
import Container from "./container";

interface Item {
  text: string;
  href: string;
}

const ProductItems: Item[] = [
  { text: "Spark App Builder", href: "/" },
  { text: "Spark Agent Builder", href: "/" },
];
const SolutionItems: Item[] = [
  { text: "AI Agent Builder", href: "/" },
  { text: "AI Agent Platform", href: "/" },
];
const ResourceItems: Item[] = [
  { text: "Blog", href: "/" },
  { text: "Best practices", href: "/" },
  { text: "Support", href: "/" },
];
const CompanyItems: Item[] = [
  { text: "About us", href: "/" },
  { text: "Events", href: "/" },
  { text: "Customers", href: "/" },
  { text: "Careers", href: "/" },
  { text: "Contact us", href: "/" },
];

const FooterItem: React.FC<{ title: string; items: Item[] }> = ({
  title,
  items,
}) => {
  return (
    <div className="flex flex-col gap-1.5">
      <h2 className="uppercase text-muted-foreground text-xs">{title}</h2>
      <ul className="flex flex-col gap-1">
        {items.map((item, index) => {
          return (
            <li key={index}>
              <a href={item.href}>
                <span>{item.text}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default function Footer() {
  return (
    <footer className="flex justify-center items-center pt-10 pb-8">
      <Container>
        <div className="grid gap-x-5 grid-cols-4 xl:grid-cols-6">
          <div className="flex flex-col mb-5 col-span-full xl:col-span-2">
            <div>SparkCloud</div>
            <ul className="flex flex-row gap-1 my-2">
              {[
                IconSocialTwitter,
                IconSocialYoutube,
                IconSocialInstagram,
                IconSocialFacebook,
              ].map((item, index) => {
                return (
                  <li key={index} className="">
                    <Link
                      href={"/"}
                      target="_blank"
                      className="rounded-full bg-muted-foreground size-9 flex justify-center items-center text-white"
                    >
                      {item}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="flex flex-col gap-6">
            <FooterItem title="Products" items={ProductItems} />
          </div>
          <div className="flex flex-col gap-6">
            <FooterItem title="Solutions" items={SolutionItems} />
          </div>
          <div className="flex flex-col gap-6">
            <FooterItem title="Resources" items={ResourceItems} />
          </div>
          <div className="flex flex-col gap-6">
            <FooterItem title="Company" items={CompanyItems} />
          </div>
          <div className="flex col-span-full my-10 items-center justify-center">
            {/* <div>1123</div> */}
            <div className="border-t w-full text-center pt-5">
              © 2025 SparkCloud, Inc.
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
