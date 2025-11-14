import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Content Strategist",
    avatar: "https://i.pravatar.cc/150?img=1",
    quote: "RepurposeAI has been a game-changer for my content production time. It cut out 80% of the manual effort. It's an essential tool for my serious marketer.",
  },
  {
    name: "Mike Chen",
    role: "Digital Agency Founder",
    avatar: "https://i.pravatar.cc/150?img=3",
    quote: "I was skeptical about AI content tools, but RepurposeAI blew me away. The quality is top-notch, and the platform optimization feature is pure genius.",
  },
  {
    name: "Jessica Williams",
    role: "Social Media Manager",
    avatar: "https://i.pravatar.cc/150?img=5",
    quote: "This tool allows our team to maintain a consistent brand voice across 5 different platforms without the manual effort. It's saved us at least 10 hours a week.",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-light-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Loved by Marketers Worldwide
          </h2>
          <p className="text-lg text-text-gray max-w-2xl mx-auto">
            Don't just take our word for it. Here's what leading content creators and marketers are saying about RepurposeAI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-text-gray">{testimonial.role}</div>
                  </div>
                </div>
                <p className="text-text-gray leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}