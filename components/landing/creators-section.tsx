import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export function CreatorsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative h-[400px] lg:h-[450px] rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="https://res.cloudinary.com/dh9eruuou/image/upload/v1762861786/kenny-wagenknecht-IOQsUe6wios-unsplash_yvdg6q.jpg"
              alt="Chidera Humphrey - Creator"
              fill
              className="object-cover"
            />
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Built by a Creator, for Creators
            </h2>
            <p className="text-lg text-text-gray leading-relaxed">
              I know the grind of writing a long-form article and then dreading
              the promotion. As a technical content writer active on LinkedIn
              and X, I built RepurposeAI to solve my own problem: turning my
              deep work into consistent, high-quality social posts without the
              manual hassle. Now, I'm building it in public to help you do the
              same.
            </p>
            <Button
              size="lg"
              className="bg-primary-blue hover:bg-primary-blue/90"
              // className="bg-primary-blue hover:bg-primary-blue/90 text-white px-16 w-full md:w-full justify-center"
              asChild
            >
              <Link href="/samples">Get 5 Free Posts</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
