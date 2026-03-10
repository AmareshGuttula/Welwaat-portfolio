import { HeroSection, LogosSection } from "@/components/ui/hero-1";
import { Header } from "@/components/ui/header-1";
import { ServicesSection } from "@/components/ui/services";
import { AboutSection } from "@/components/ui/about";
import { CaseStudiesSection } from "@/components/ui/case-studies";
import { PortfolioSection } from "@/components/ui/portfolio";
import { TestimonialsSection } from "@/components/ui/testimonials-with-marquee";
import { BookingCTA } from "@/components/ui/booking-cta";
import { LetsWorkTogether } from "@/components/ui/lets-work-section";
import { Footer } from "@/components/ui/footer";

const testimonials = [
  {
    author: {
      name: "Rahul Sharma",
      avatar: "/Testimonials/21.jpg"
    },
    text: "Welwaat completely transformed our outdated website. We've seen a huge increase in leads since the new site launched. Their communication was top-notch too!"
  },
  {
    author: {
      name: "Ankit Patel",
      avatar: "/Testimonials/22.jpg"
    },
    text: "We needed a high-converting landing page for our new coaching program, and they delivered perfectly. The layout is beautiful and we are already getting signups."
  },
  {
    author: {
      name: "Mark Davies",
      avatar: "/Testimonials/23.jpg"
    },
    text: "I hired them for a full redesign of my e-commerce store. It's now so much faster and looks premium. Couldn't be happier with the results."
  },
  {
    author: {
      name: "Dr. Sameer Gupta",
      avatar: "/Testimonials/26.jpg"
    },
    text: "Our clinic's new site looks incredibly professional and works great on mobile. Patients love the new online contact forms. Great work from the team."
  },
  {
    author: {
      name: "Sarah Jenkins",
      avatar: "/Testimonials/download (8).jpeg"
    },
    text: "Professional, fast, and they really understand SEO. Our organic search traffic has been steadily climbing since they optimized our business pages."
  },
  {
    author: {
      name: "David Wilson",
      avatar: "/Testimonials/download (10).jpeg"
    },
    text: "The website maintenance service is a lifesaver. Whenever we have a bug or need a plugin updated, it's handled in hours. Highly recommend giving them a try."
  }
]

export default function Home() {
  return (
    <div className="flex w-full flex-col min-h-screen">
      <Header />
      <main className="grow">
        <div id="home">
          <HeroSection />
          <LogosSection />
        </div>
        <ServicesSection />
        <CaseStudiesSection />
        <PortfolioSection />
        <AboutSection />
        <TestimonialsSection
          title="What our clients say"
          description="Hear from business owners and founders who transformed their online presence with us."
          testimonials={testimonials}
        />
        <BookingCTA />
        <LetsWorkTogether />
      </main>
      <Footer />
    </div>
  );
}
