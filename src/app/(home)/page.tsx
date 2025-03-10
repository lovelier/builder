import { Switch } from "@/components/ui/switch";
import Image from "next/image";
import React from "react";
import Container from "./components/container";
import { Button } from "@/components/ui/button";

const SectionIntro: React.FC = () => {
  return (
    <section className="bg-black text-white">
      <Container>section 1</Container>
    </section>
  );
};

const SectionSlogan: React.FC = () => {
  return (
    <section className="pb-15">
      <Container>
        <div className="py-15 text-center flex flex-col gap-8">
          <h1 className="text-8xl">Build better. Run faster.</h1>
          <span>
            SparkCloud helps you build high quality, customized apps quickly
          </span>
          <div>
            <Button className="cursor-pointer">Get started for free</Button>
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

const SectionCustomers: React.FC = () => {
  return (
    <section className="py-10 flex flex-col gap-10">
      <div className="uppercase text-center text-xl">
        Trusted by developers at
      </div>
      <div className="flex flex-row items-start relative gap-8">
        <div className="flex flex-row gap-8 animate-bounce">
          <img
            aria-hidden="true"
            width="71"
            height="22"
            alt="AirBnb"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/1622439415c22e4475400432eae4619d1592a8bc-71x22.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="91"
            height="18"
            alt="Asana"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/60b2475fef8f3b7937bf0f87d2963942bade992d-91x18.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="146"
            height="18"
            alt="Atlassian"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/01d4ea19e824b3596f8f6c701d3b8319e49631b0-146x18.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="137"
            height="18"
            alt="Basic/Dept"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/f57de7a60072186315b1f73e8bcdde7dbec4751d-137x18.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="133"
            height="18"
            alt="Braintree"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/2ff6045d0ab55331e071ce8d8eb1b7599e990075-133x18.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="102"
            height="18"
            alt="Coinbase"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/5346e3225c390cfbc1fb528a0b0d8443c50af995-102x18.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="75"
            height="18"
            alt="Dribbble"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/c58b8c7de2db91357b690f215db6992f3538e67b-75x18.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="92"
            height="18"
            alt="Dropbox"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/c641bb5bbe69c6b42344fd2333924a206ef43736-92x18.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="67"
            height="18"
            alt="GitHub"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/a9bfb23cca986ee16b0547274bcd7461ffd373aa-67x18.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="90"
            height="22"
            alt="Herman Miller"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/1bd42f01581af00431a984e96081d8af05c40051-90x22.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="86"
            height="18"
            alt="Microsoft"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/cc8b81fd47ded1e82d83258e2f674e0951e20fcc-86x18.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="153"
            height="20"
            alt="The New York Times"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/5e789db505180ee41e0612d7d53e2ec48c9c5837-153x20.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="146"
            height="18"
            alt="One Medical"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/a2544152178b2e3388b0eff5cdb37ceb8bb5f148-146x18.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="68"
            height="20"
            alt="Rakuten"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/365a922fac7ab7bd921329b8652a60d35a605e85-68x20.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="79"
            height="20"
            alt="Slack"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/fb78b2f382a2d2d93b155601fbc9032379d2515d-79x20.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="90"
            height="22"
            alt="Vodafone"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/1f96ed55745ae6e4bb23f98967e75b9bdff083d5-90x22.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="107"
            height="22"
            alt="Walgreens"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/13a0eef20388c9c9d42d48c82ea5211360d31ce6-107x22.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="81"
            height="18"
            alt="Zoom"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/3081387dc4c82dc9a24d653c3c86fa96b8c450a8-81x18.svg?q=75&amp;fit=max&amp;auto=format"
          />
        </div>
        <div className="flex flex-row gap-8 animate-bounce">
          <img
            aria-hidden="true"
            width="71"
            height="22"
            alt="AirBnb"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/1622439415c22e4475400432eae4619d1592a8bc-71x22.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="91"
            height="18"
            alt="Asana"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/60b2475fef8f3b7937bf0f87d2963942bade992d-91x18.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="146"
            height="18"
            alt="Atlassian"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/01d4ea19e824b3596f8f6c701d3b8319e49631b0-146x18.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="137"
            height="18"
            alt="Basic/Dept"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/f57de7a60072186315b1f73e8bcdde7dbec4751d-137x18.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="133"
            height="18"
            alt="Braintree"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/2ff6045d0ab55331e071ce8d8eb1b7599e990075-133x18.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="102"
            height="18"
            alt="Coinbase"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/5346e3225c390cfbc1fb528a0b0d8443c50af995-102x18.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="75"
            height="18"
            alt="Dribbble"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/c58b8c7de2db91357b690f215db6992f3538e67b-75x18.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="92"
            height="18"
            alt="Dropbox"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/c641bb5bbe69c6b42344fd2333924a206ef43736-92x18.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="67"
            height="18"
            alt="GitHub"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/a9bfb23cca986ee16b0547274bcd7461ffd373aa-67x18.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="90"
            height="22"
            alt="Herman Miller"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/1bd42f01581af00431a984e96081d8af05c40051-90x22.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="86"
            height="18"
            alt="Microsoft"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/cc8b81fd47ded1e82d83258e2f674e0951e20fcc-86x18.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="153"
            height="20"
            alt="The New York Times"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/5e789db505180ee41e0612d7d53e2ec48c9c5837-153x20.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="146"
            height="18"
            alt="One Medical"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/a2544152178b2e3388b0eff5cdb37ceb8bb5f148-146x18.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="68"
            height="20"
            alt="Rakuten"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/365a922fac7ab7bd921329b8652a60d35a605e85-68x20.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="79"
            height="20"
            alt="Slack"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/fb78b2f382a2d2d93b155601fbc9032379d2515d-79x20.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="90"
            height="22"
            alt="Vodafone"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/1f96ed55745ae6e4bb23f98967e75b9bdff083d5-90x22.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="107"
            height="22"
            alt="Walgreens"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/13a0eef20388c9c9d42d48c82ea5211360d31ce6-107x22.svg?q=75&amp;fit=max&amp;auto=format"
          />
          <img
            aria-hidden="true"
            width="81"
            height="18"
            alt="Zoom"
            src="https://cdn.sanity.io/images/599r6htc/regionalized/3081387dc4c82dc9a24d653c3c86fa96b8c450a8-81x18.svg?q=75&amp;fit=max&amp;auto=format"
          />
        </div>
      </div>
    </section>
  );
};

export default function Home() {
  return (
    // <main className="flex min-h-screen flex-col items-center justify-between">
    //   <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
    //     <p className="fixed left-0 top-0 flex w-full justify-center border-b border-gray-300 bg-linear-to-b from-zinc-200 pb-6 pt-8 backdrop-blur-2xl dark:border-neutral-800 dark:bg-zinc-800/30 dark:from-inherit lg:static lg:w-auto  lg:rounded-xl lg:border lg:bg-gray-200 lg:p-4 lg:dark:bg-zinc-800/30">
    //       Get started by editing&nbsp;
    //       <code className="font-mono font-bold">src/app/page.tsx</code>
    //     </p>
    //     <div className="fixed bottom-0 left-0 flex h-48 w-full items-end justify-center bg-linear-to-t from-white via-white dark:from-black dark:via-black lg:static lg:h-auto lg:w-auto lg:bg-none">
    //       <a
    //         className="pointer-events-none flex place-items-center gap-2 p-8 lg:pointer-events-auto lg:p-0"
    //         href="https://vercel.com?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
    //         target="_blank"
    //         rel="noopener noreferrer"
    //       >
    //         By{" "}
    //         <Image
    //           src="/vercel.svg"
    //           alt="Vercel Logo"
    //           className="dark:invert"
    //           width={100}
    //           height={24}
    //           priority
    //         />
    //       </a>
    //     </div>
    //   </div>

    //   <div className="relative flex place-items-center before:absolute before:h-[300px] before:w-full sm:before:w-[480px] before:-translate-x-1/2 before:rounded-full before:bg-gradient-radial before:from-white before:to-transparent before:blur-2xl before:content-[''] after:absolute after:-z-20 after:h-[180px] after:w-full sm:after:w-[240px] after:translate-x-1/3 after:bg-gradient-conic after:from-sky-200 after:via-blue-200 after:blur-2xl after:content-[''] dark:before:bg-linear-to-br dark:before:from-transparent dark:before:to-blue-700 dark:before:opacity-10 dark:after:from-sky-900 dark:after:via-[#0141ff] dark:after:opacity-40 lg:before:h-[360px] z-[-1]">
    //     <Image
    //       className="relative dark:drop-shadow-[0_0_0.3rem_#ffffff70] dark:invert"
    //       src="/next.svg"
    //       alt="Next.js Logo"
    //       width={180}
    //       height={37}
    //       priority
    //     />
    //   </div>
    //   <div className="flex items-center space-x-2">
    //     <Switch id="airplane-mode" />
    //     <div>switch adfaldfkajdflaksdjfla</div>
    //     {/* <Label htmlFor="airplane-mode">Airplane Mode</Label> */}
    //   </div>
    //   <div className="mb-32 grid text-center lg:max-w-5xl lg:w-full lg:mb-0 lg:grid-cols-4 lg:text-left">
    //     <a
    //       href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
    //       className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 dark:hover:border-neutral-700 dark:hover:bg-neutral-800/30"
    //       target="_blank"
    //       rel="noopener noreferrer"
    //     >
    //       <h2 className={`mb-3 text-2xl font-semibold`}>
    //         Docs{" "}
    //         <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
    //           -&gt;
    //         </span>
    //       </h2>
    //       <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
    //         Find in-depth information about Next.js features and API.
    //       </p>
    //     </a>

    //     <a
    //       href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
    //       className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 dark:hover:border-neutral-700 dark:hover:bg-neutral-800/30"
    //       target="_blank"
    //       rel="noopener noreferrer"
    //     >
    //       <h2 className={`mb-3 text-2xl font-semibold`}>
    //         Learn{" "}
    //         <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
    //           -&gt;
    //         </span>
    //       </h2>
    //       <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
    //         Learn about Next.js in an interactive course with&nbsp;quizzes!
    //       </p>
    //     </a>

    //     <a
    //       href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
    //       className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 dark:hover:border-neutral-700 dark:hover:bg-neutral-800/30"
    //       target="_blank"
    //       rel="noopener noreferrer"
    //     >
    //       <h2 className={`mb-3 text-2xl font-semibold`}>
    //         Templates{" "}
    //         <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
    //           -&gt;
    //         </span>
    //       </h2>
    //       <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
    //         Explore starter templates for Next.js.
    //       </p>
    //     </a>

    //     <a
    //       href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
    //       className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 dark:hover:border-neutral-700 dark:hover:bg-neutral-800/30"
    //       target="_blank"
    //       rel="noopener noreferrer"
    //     >
    //       <h2 className={`mb-3 text-2xl font-semibold`}>
    //         Deploy{" "}
    //         <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
    //           -&gt;
    //         </span>
    //       </h2>
    //       <p className={`m-0 max-w-[30ch] text-sm opacity-50 text-balance`}>
    //         Instantly deploy your Next.js site to a shareable URL with Vercel.
    //       </p>
    //     </a>
    //   </div>
    // </main>
    <main className="flex flex-col mx-auto *:border-b ">
      <SectionSlogan />
      <SectionCustomers />
      <SectionIntro />
      {/* <SectionIntro />
      <SectionIntro />
      <SectionIntro />
      <SectionIntro />
      <SectionIntro /> */}
      {/* <section>section 2</section>
      <section>section 3</section>
      <section>section 4</section>
      <section>section 5</section> */}
    </main>
  );
}
