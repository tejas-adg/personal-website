import { Head } from "fresh/runtime";
import { define } from "../utils.ts";

export default define.page(function Home(ctx) {
  console.log("Shared value " + ctx.state.shared);

  return (
    <>
      <Head>
        <title>Tejas's Website 😊</title>
      </Head>
      <div class="max-w-screen-md mx-auto flex flex-col items-center justify-center">
        <img
          class="my-6 h-32 w-32 object-cover object-bottom"
          src="/profile_photo.png"
          width="128"
          height="128"
          alt="Tejas wearing sunglasses at a scenic overlook"
        />
        <h1 class="text-4xl font-bold">Welcome to my website</h1>
        <p class="mt-8 max-w-2xl text-sm leading-7 text-on-surface-variant sm:text-base sm:leading-8 md:text-lg">
          The construction is almost done!{" "}
          {/*This is the landing page for my personal website built with Deno Fresh. The shared navbar should have a real destination to point at now, and the counter below is a simple test of interactivity with Preact Signals. Feel free to explore the other pages and check back later for more content as I continue to build out the site!*/}
        </p>
        <div class="relative mt-10 w-[min(80vw,25rem)]">
          <img
            class="block h-auto w-full"
            src="/chops-shop-banner.svg"
            width="320"
            height="116"
            alt="Chop’s Shop: Chop sits in his plum armchair"
          />
          <a
            class="absolute inset-[-10%] rounded-xl outline-offset-2 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-primary"
            href="https://github.com/tejas-adg/chops-shop/wiki"
            aria-label="Read the Chop’s Shop engineering wiki on GitHub"
          />
        </div>
        <div class="relative my-10 w-[min(80vw,25rem)]">
          <img
            class="block h-auto w-full"
            src="/wiki-sunny-and-moon.svg"
            width="320"
            height="116"
            alt="Tejas’s Diary After Dark: Sunny in sunglasses with a little crescent moon"
          />
          <a
            class="absolute inset-[-10%] rounded-xl outline-offset-2 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-primary"
            href="https://github.com/tejas-adg/tejas-adg/wiki"
            aria-label="Read Tejas’s Diary After Dark on GitHub"
          />
        </div>
      </div>
    </>
  );
});
