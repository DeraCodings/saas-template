import { Play } from "lucide-react";
import Image from "next/image";

export function VideoDemoSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            See how it works In less than 60 seconds
          </h2>
          <p className="text-lg text-text-gray max-w-2xl mx-auto">
            Watch our short tutorial to see how easy it is to turn your blog post
            into a LinkedIn post.
          </p>
        </div>

        <div
          style={{
            position: "relative",
            boxSizing: "content-box",
            maxHeight: "80vh",
            width: "100%",
            aspectRatio: "2.280534351145038",
            padding: "40px 0",
          }}
        >
          <iframe
            src="https://app.supademo.com/embed/cmhufooqf351m11r6n1pd8uc8?embed_v=2&utm_source=embed"
            loading="lazy"
            title='Click "View Full" to expand content details'
            allow="clipboard-write"
            frameBorder="0"
            allowFullScreen
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
            }}
          />
        </div>
      </div>
    </section>
  );
}
