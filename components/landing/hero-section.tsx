import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { FaXTwitter } from "react-icons/fa6";

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-dark-navy to-darker-navy py-12 sm:py-16 md:py-20">
      <div className="flex flex-col-reverse md:flex-row items-center md:items-start justify-between gap-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Text */}
        <div className="w-full md:w-2/5 max-w-xl pr-0 md:pr-8 text-center md:text-left">
          <h1 className="text-3xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6 leading-tight">
            Turn your 2,000-word blog post into LinkedIn and{" "}
            <span className="inline">
              <FaXTwitter className="inline" />
            </span>{" "}
            content in 60 seconds flat (Zero Writing Required)
          </h1>
          <p className="text-xl sm:text-xl md:text-base text-gray-300 mb-6 md:mb-8 max-w-2xl mx-auto md:mx-0">
            You spent hours creating that blog or report, only for it to get
            lost in the noise. Our AI instantly mines your best-performing
            soundbites and structures them into proven, high-engagement LinkedIn
            and Twitter templates. See how it works and get your first 5 posts
            free in under 60 seconds.
          </p>
          <Button
            size="lg"
            className="bg-primary-blue hover:bg-primary-blue/90 text-white px-16 w-full md:w-full justify-center"
            asChild
          >
            <Link href="/auth/signup" className="whitespace-normal">
              Get 5 FREE Posts
            </Link>
          </Button>
        </div>
        {/* Hero Image */}
        <div className="w-3/5 hidden md:block md:w-2/4 flex-shrink-0">
          <Image
            src="https://res.cloudinary.com/dh9eruuou/image/upload/v1762853416/repurpose_ai_demo_ss_browser_qoz5z6.png"
            alt="RepurposeAI Demo Screenshot"
            layout="responsive"
            width={1200}
            height={1200}
          />
        </div>
      </div>
    </section>
  );
}
