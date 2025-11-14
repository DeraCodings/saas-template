import { Sparkles, Target, Mic } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const features = [
  {
    icon: Sparkles,
    title: "Adapt Your Content for Any Platform",
    description: "Instantly convert a single article into a variety of post formats and professional tones, all optimized for networks like LinkedIn and Twitter.",
  },
  {
    icon: Target,
    title: "Platform Optimization",
    description: "Automatically tailor your repurposed content for Twitter, LinkedIn, blogs, and more with platform-specific best practices.",
  },
  {
    icon: Mic,
    title: "Brand Voice Consistency",
    description: "Maintain a consistent tone and style across all your content with our advanced brand voice analysis.",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-20 bg-light-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Repurpose your long-form content without hiring a team
          </h2>
          <p className="text-lg text-text-gray max-w-2xl mx-auto">
            Systematically transform your blogs, articles, and PDFs into a ready-made calendar of professional LinkedIn posts and tweets.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <Card key={feature.title} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-primary-blue/10 rounded-lg flex items-center justify-center mb-6">
                  <feature.icon className="w-6 h-6 text-primary-blue" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-text-gray leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}