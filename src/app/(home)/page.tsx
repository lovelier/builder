"use client";

import { Switch } from "@/components/ui/switch";
import Image from "next/image";
import React from "react";
import Container from "./components/container";
import { Button } from "@/components/ui/button";
import styled, { css, keyframes } from "styled-components";
import { Urbanist } from "next/font/google";

const SectionIntro: React.FC = () => {
  return (
    <section className="bg-black text-white">
      <Container>section 1</Container>
    </section>
  );
};

const SectionSlogan: React.FC = () => {
  return (
    <section className="py-15">
      <Container>
        <div className="pb-15 text-center flex flex-col gap-8">
          <h1 className="text-8xl">Build better. Run faster.</h1>
          <span>
            SparkCloud helps you build high quality, customized apps quickly
          </span>
          <div>
            <Button className="cursor-pointer" size="lg">
              Get started for free
            </Button>
          </div>
        </div>
        <div className="flex justify-center">
          <video
            poster="https://cdn.prod.website-files.com/66b33f0fd430d8b41d25ad4c/66e9c0a7b78634d3f469bb9b_hero-poster.avif"
            preload="auto"
            // class="hero-video"
            autoPlay={true}
            loop={true}
            // playsinline=""
            playsInline={true}
            muted={true}
            data-wf-ignore="true"
            className="rounded-xl"
          >
            <source
              src="https://storage.googleapis.com/flutterflowdev.appspot.com/landing_page/hero_assets/hero_video.mp4"
              type="video/mp4"
              data-wf-ignore="true"
            />
          </video>
        </div>
      </Container>
    </section>
  );
};

var scroll = keyframes`
      0% { transform: translateX(0); }
      100% { transform: translateX(-100%); }
  `;
const Wrapper = styled.div`
  animation: ${scroll} 90s linear infinite;
`;
const Customers: React.FC = () => {
  // var scroll = keyframes`
  //     0% { transform: translateX(0); }
  //     100% { transform: translateX(-100%); }
  // `;

  return (
    <Wrapper className="flex flex-row gap-8 shrink-0">
      <Image
        aria-hidden="true"
        width="71"
        height="22"
        alt="AirBnb"
        src="https://cdn.sanity.io/images/599r6htc/regionalized/1622439415c22e4475400432eae4619d1592a8bc-71x22.svg?q=75&fit=max&auto=format"
      />
      <Image
        aria-hidden="true"
        width="91"
        height="18"
        alt="Asana"
        src="https://cdn.sanity.io/images/599r6htc/regionalized/60b2475fef8f3b7937bf0f87d2963942bade992d-91x18.svg?q=75&fit=max&auto=format"
      />
      <Image
        aria-hidden="true"
        width="146"
        height="18"
        alt="Atlassian"
        src="https://cdn.sanity.io/images/599r6htc/regionalized/01d4ea19e824b3596f8f6c701d3b8319e49631b0-146x18.svg?q=75&fit=max&auto=format"
      />
      <Image
        aria-hidden="true"
        width="137"
        height="18"
        alt="Basic/Dept"
        src="https://cdn.sanity.io/images/599r6htc/regionalized/f57de7a60072186315b1f73e8bcdde7dbec4751d-137x18.svg?q=75&fit=max&auto=format"
      />
      <Image
        aria-hidden="true"
        width="133"
        height="18"
        alt="Braintree"
        src="https://cdn.sanity.io/images/599r6htc/regionalized/2ff6045d0ab55331e071ce8d8eb1b7599e990075-133x18.svg?q=75&fit=max&auto=format"
      />
      <Image
        aria-hidden="true"
        width="102"
        height="18"
        alt="Coinbase"
        src="https://cdn.sanity.io/images/599r6htc/regionalized/5346e3225c390cfbc1fb528a0b0d8443c50af995-102x18.svg?q=75&fit=max&auto=format"
      />
      <Image
        aria-hidden="true"
        width="75"
        height="18"
        alt="Dribbble"
        src="https://cdn.sanity.io/images/599r6htc/regionalized/c58b8c7de2db91357b690f215db6992f3538e67b-75x18.svg?q=75&fit=max&auto=format"
      />
      <Image
        aria-hidden="true"
        width="92"
        height="18"
        alt="Dropbox"
        src="https://cdn.sanity.io/images/599r6htc/regionalized/c641bb5bbe69c6b42344fd2333924a206ef43736-92x18.svg?q=75&fit=max&auto=format"
      />
      <Image
        aria-hidden="true"
        width="67"
        height="18"
        alt="GitHub"
        src="https://cdn.sanity.io/images/599r6htc/regionalized/a9bfb23cca986ee16b0547274bcd7461ffd373aa-67x18.svg?q=75&fit=max&auto=format"
      />
      <Image
        aria-hidden="true"
        width="90"
        height="22"
        alt="Herman Miller"
        src="https://cdn.sanity.io/images/599r6htc/regionalized/1bd42f01581af00431a984e96081d8af05c40051-90x22.svg?q=75&fit=max&auto=format"
      />
      <Image
        aria-hidden="true"
        width="86"
        height="18"
        alt="Microsoft"
        src="https://cdn.sanity.io/images/599r6htc/regionalized/cc8b81fd47ded1e82d83258e2f674e0951e20fcc-86x18.svg?q=75&fit=max&auto=format"
      />
      <Image
        aria-hidden="true"
        width="153"
        height="20"
        alt="The New York Times"
        src="https://cdn.sanity.io/images/599r6htc/regionalized/5e789db505180ee41e0612d7d53e2ec48c9c5837-153x20.svg?q=75&fit=max&auto=format"
      />
      <Image
        aria-hidden="true"
        width="146"
        height="18"
        alt="One Medical"
        src="https://cdn.sanity.io/images/599r6htc/regionalized/a2544152178b2e3388b0eff5cdb37ceb8bb5f148-146x18.svg?q=75&fit=max&auto=format"
      />
      <Image
        aria-hidden="true"
        width="68"
        height="20"
        alt="Rakuten"
        src="https://cdn.sanity.io/images/599r6htc/regionalized/365a922fac7ab7bd921329b8652a60d35a605e85-68x20.svg?q=75&fit=max&auto=format"
      />
      <Image
        aria-hidden="true"
        width="79"
        height="20"
        alt="Slack"
        src="https://cdn.sanity.io/images/599r6htc/regionalized/fb78b2f382a2d2d93b155601fbc9032379d2515d-79x20.svg?q=75&fit=max&auto=format"
      />
      <Image
        aria-hidden="true"
        width="90"
        height="22"
        alt="Vodafone"
        src="https://cdn.sanity.io/images/599r6htc/regionalized/1f96ed55745ae6e4bb23f98967e75b9bdff083d5-90x22.svg?q=75&fit=max&auto=format"
      />
      <Image
        aria-hidden="true"
        width="107"
        height="22"
        alt="Walgreens"
        src="https://cdn.sanity.io/images/599r6htc/regionalized/13a0eef20388c9c9d42d48c82ea5211360d31ce6-107x22.svg?q=75&fit=max&auto=format"
      />
      <Image
        aria-hidden="true"
        width="81"
        height="18"
        alt="Zoom"
        src="https://cdn.sanity.io/images/599r6htc/regionalized/3081387dc4c82dc9a24d653c3c86fa96b8c450a8-81x18.svg?q=75&fit=max&auto=format"
      />
    </Wrapper>
    /* </> */
  );
};

const urbanist = Urbanist({ subsets: ["latin"] });

const SectionTitle: React.FC<{ title: string }> = ({ title }) => {
  // const urbanist =
  return (
    <div
      className={`${urbanist.className} uppercase text-center text-xl tracking-[0.5rem]`}
    >
      {title}
    </div>
  );
};

const SectionCustomers: React.FC = () => {
  return (
    <section className="py-10 flex flex-col gap-10 justify-center items-center">
      <SectionTitle title="Trusted by developers at" />
      <div
        className="flex flex-row items-start gap-8"
        style={{
          maskImage:
            "linear-gradient(90deg,transparent,#000 20%,#000 80%,transparent)",
        }}
      >
        <div className="flex flex-row flex-nowrap gap-8 justify-start items-center">
          <Customers />
          <Customers />
        </div>
      </div>
    </section>
  );
};

const SectionStatistics: React.FC = () => {
  return (
    <section className="bg-black text-white py-20">
      <Container>
        <div className="flex flex-col gap-9">
          <div className="flex flex-col text-5xl gap-2">
            <h1>Connecting the world with AI agents.</h1>
            <h1>6 billion users and counting.</h1>
          </div>
          <div className="grid grid-cols-4 grid-rows-2 gap-5">
            <div className="col-span-2 row-span-2 bg-[#2c2c2c] rounded-3xl">
              <div className="flex">
                <Image
                  src="https://sendbird.imgix.net/cms/planetbg12_2025-02-13-104950_unru.webp?auto=format&amp;fit=crop&amp;w=744"
                  alt="Planetbg12"
                  loading="lazy"
                  fetchPriority="low"
                  width="900"
                  height="900"
                  data-origin-width="2521"
                  data-origin-height="2520"
                  style={{ objectFit: "cover", objectPosition: "50% 50%" }}
                />
              </div>
            </div>
            <div className="col-span-2 bg-[#2c2c2c] rounded-3xl">
              <Image
                src="https://sendbird.imgix.net/cms/6-billion-users_2025-02-13-105020_mhlk.webp?auto=format&amp;fit=crop&amp;w=744"
                alt="6 billion users"
                loading="lazy"
                fetchPriority="low"
                width="900"
                height="435"
                data-origin-width="1261"
                data-origin-height="610"
                style={{ objectFit: "cover", objectPosition: "50% 50%" }}
              />
            </div>
            <div className="col-span-1 bg-[#2c2c2c] rounded-3xl">
              <Image
                src="https://sendbird.imgix.net/cms/300M_2025-02-13-105030_pgyu.webp?auto=format&amp;fit=crop&amp;w=744"
                alt="300 M"
                loading="lazy"
                fetchPriority="low"
                width="899"
                height="900"
                data-origin-width="1219"
                data-origin-height="1220"
                // class="vv-asset vv-image"
                style={{ objectFit: "cover", objectPosition: "50% 50%" }}
              />
            </div>
            <div className="col-span-1 bg-[#2c2c2c] rounded-3xl">
              <Image
                src="https://sendbird.imgix.net/cms/99.9_2025-02-13-105042_yxqw.webp?auto=format&amp;fit=crop&amp;w=744"
                alt="99 9"
                loading="lazy"
                fetchPriority="low"
                width="899"
                height="900"
                data-origin-width="1219"
                data-origin-height="1220"
                // class="vv-asset vv-image"
                style={{ objectFit: "cover", objectPosition: "50% 50%" }}
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default function Home() {
  return (
    <main className="flex flex-col mx-auto">
      <SectionSlogan />
      <SectionCustomers />
      <SectionStatistics />
      {/* <SectionIntro />
      <SectionIntro />
      <SectionIntro />
      <SectionIntro />
      <SectionIntro /> */}
    </main>
  );
}
