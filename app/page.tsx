import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50">
        <div className="max-w-7xl mx-auto px-8 lg:px-16 py-8">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-light text-gray-900">
              Lilac Template
            </div>
            <div className="hidden md:flex space-x-12 text-base">
              <Link
                href="/part2_3"
                className="text-gray-700 hover:text-gray-900 transition font-light"
              >
                Blog
              </Link>
              <a
                href="#contact"
                className="text-gray-700 hover:text-gray-900 transition font-light"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Image 1 */}
      <section className="pt-32 pb-0 px-8 lg:px-16 bg-[#f5f3f0]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-0 items-center min-h-[90vh]">
            <div className="relative h-[700px] lg:h-[800px] -ml-8 lg:-ml-16">
              <div className="absolute inset-0 bg-white rounded-t-full overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&q=80"
                  alt="Lilac flowers"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
            <div className="space-y-8 lg:pl-20">
              <h1 className="text-5xl lg:text-6xl xl:text-7xl font-light text-[#2d3e2d] leading-tight">
                Live your life
                <br />
                in full bloom
              </h1>
              <p className="text-xl lg:text-2xl text-gray-700 font-light">
                Therapy for Adults in Minneapolis, MN.
              </p>
              <div>
                <a
                  href="#contact"
                  className="inline-block border-2 border-[#2d3e2d] text-[#2d3e2d] px-10 py-4 text-base font-light hover:bg-[#2d3e2d] hover:text-white transition-colors"
                >
                  CONNECT WITH ME →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 - Live a fulfilling life */}
      <section className="py-32 px-8 lg:px-16 bg-[#f5f3f0]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl lg:text-5xl font-light text-[#2d3e2d] leading-tight">
                Live a fulfilling life.
              </h2>
              <p className="text-lg text-gray-700 font-light leading-relaxed">
                Life can be challenging—especially when you're trying to balance
                your personal and professional life.
              </p>
              <p className="text-lg text-gray-700 font-light leading-relaxed">
                It's easy to feel like you're alone in facing these challenges,
                but I want you to know that I'm here to help.
              </p>
            </div>
            <div className="relative h-[500px]">
              <Image
                src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&q=80"
                alt="Coffee and journal"
                fill
                className="object-cover"
              />
            </div>
          </div>
          <div className="mt-16">
            <a
              href="#contact"
              className="text-[#2d3e2d] text-base font-light border-b-2 border-[#2d3e2d] hover:opacity-70 transition-opacity"
            >
              GET IN TOUCH →
            </a>
          </div>
        </div>
      </section>

      {/* Section 3 - My Specialties */}
      <section className="py-32 px-8 lg:px-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-light text-[#2d3e2d]">
              My Specialties
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: "Self-Esteem",
                description:
                  "Building a strong sense of self-worth is key to living a fulfilled life. Let's work together to bolster your self-esteem.",
                image:
                  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80",
              },
              {
                title: "Relationships",
                description:
                  "Navigating relationships can be complex. I'm here to guide you through these complexities to help you form healthier connections.",
                image:
                  "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&q=80",
              },
              {
                title: "Burnout",
                description:
                  "Feeling overwhelmed by your career is more common than you think. Together, we'll identify strategies to manage and prevent burnout.",
                image:
                  "https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=600&q=80",
              },
            ].map((service, idx) => (
              <div key={idx} className="bg-[#f5f3f0] p-10 text-center">
                <h3 className="text-2xl font-light text-[#2d3e2d] mb-6">
                  {service.title}
                </h3>
                <p className="text-gray-700 font-light leading-relaxed mb-8">
                  {service.description}
                </p>
                <div className="relative w-80 h-80 mx-auto rounded-full overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4 - You don't have to do this all alone */}
      <section className="py-32 px-8 lg:px-16 bg-[#d5d0d0]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[600px]">
              <Image
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&q=80"
                alt="Person looking peaceful"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-8">
              <h2 className="text-4xl lg:text-5xl font-light text-[#2d3e2d] leading-tight">
                You don't have to do this all <em className="italic">alone</em>.
              </h2>
              <p className="text-xl text-[#2d3e2d] font-light">
                If you are facing any of these, there's hope:
              </p>
              <ul className="space-y-4 text-lg text-gray-800 font-light">
                <li className="flex items-start gap-3">
                  <span className="text-[#2d3e2d] mt-1">•</span>
                  <span>Persistent feelings of sadness or hopelessness</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#2d3e2d] mt-1">•</span>
                  <span>Trouble focusing or making decisions</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#2d3e2d] mt-1">•</span>
                  <span>Difficulty maintaining relationships</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#2d3e2d] mt-1">•</span>
                  <span>Feeling constantly exhausted or unmotivated</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#2d3e2d] mt-1">•</span>
                  <span>A pervasive sense of being overwhelmed</span>
                </li>
              </ul>
              <p className="text-lg text-gray-800 font-light leading-relaxed pt-4">
                With empathy and guidance, we'll work together to navigate the
                challenges life throws your way.
              </p>
              <div className="pt-4">
                <a
                  href="#contact"
                  className="text-[#2d3e2d] text-base font-light border-b-2 border-[#2d3e2d] hover:opacity-70 transition-opacity"
                >
                  WORK WITH ME →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5 - Hi, I'm Lilac */}
      <section id="about" className="py-32 px-8 lg:px-16 bg-[#f5f3f0]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-5xl lg:text-6xl font-light text-[#2d3e2d]">
                Hi, I'm Lilac.
              </h2>
              <p className="text-lg text-gray-700 font-light leading-relaxed">
                I'm committed to providing a safe and supportive environment
                where we can explore your thoughts, feelings, and behaviors.
                With empathy and guidance, we'll work together to navigate the
                challenges life throws your way.
              </p>
              <div className="pt-6">
                <a
                  href="#contact"
                  className="inline-block border-2 border-[#2d3e2d] text-[#2d3e2d] px-8 py-3 text-base font-light hover:bg-[#2d3e2d] hover:text-white transition-colors"
                >
                  LET'S CHAT →
                </a>
              </div>
            </div>
            <div className="relative h-[600px] bg-white rounded-t-full overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&q=80"
                alt="Lilac flowers in vase"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 6 - FAQs */}
      <section id="faq" className="py-32 px-8 lg:px-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20">
            <div className="relative h-[600px] bg-white rounded-t-full overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&q=80"
                alt="Dried flowers in vase"
                fill
                className="object-cover object-bottom"
              />
            </div>
            <div className="space-y-8">
              <h2 className="text-4xl lg:text-5xl font-light text-[#2d3e2d] mb-12">
                FAQs
              </h2>
              <div className="space-y-1">
                {[
                  {
                    q: "Do you take insurance?",
                    a: "Yes, I accept most major insurance plans. Contact me to verify your coverage and discuss payment options.",
                  },
                  {
                    q: "What are your rates?",
                    a: "Individual therapy sessions are $150 per 50-minute session. I also offer a sliding scale for those who qualify.",
                  },
                  {
                    q: "Do you have any openings?",
                    a: "I currently have limited availability. Please reach out to discuss scheduling options and get on my waitlist.",
                  },
                ].map((faq, idx) => (
                  <div key={idx} className="border-t border-[#2d3e2d] py-6">
                    <h3 className="text-xl lg:text-2xl font-light text-[#2d3e2d] mb-4">
                      {faq.q}
                    </h3>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7 - My Professional Background */}
      <section className="py-32 px-8 lg:px-16 bg-[#f5f3f0]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-light text-[#2d3e2d] text-center mb-16">
            My Professional Background
          </h2>
          <div className="space-y-1">
            {[
              {
                title: "Education",
                content:
                  "Ph.D. in Clinical Psychology from University of Minnesota",
              },
              {
                title: "Licensure",
                content:
                  "Licensed Psychologist in the State of Minnesota (LP #12345)",
              },
              {
                title: "Certifications",
                content:
                  "Certified in EMDR, CBT, and Mindfulness-Based Therapy",
              },
            ].map((item, idx) => (
              <div key={idx} className="border-t border-[#2d3e2d] py-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl lg:text-2xl font-light text-[#2d3e2d]">
                    {item.title}
                  </h3>
                  <span className="text-2xl text-[#2d3e2d]">+</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8 - Get started today (CTA) */}
      <section className="py-32 px-8 lg:px-16 bg-[#8a9278] text-white text-center">
        <div className="max-w-4xl mx-auto space-y-12">
          <h2 className="text-4xl lg:text-5xl font-light">
            Get started today.
          </h2>
          <p className="text-lg lg:text-xl font-light leading-relaxed max-w-3xl mx-auto">
            Ready to take the first step towards a happier, healthier you?
            Contact me to book your first session. I look forward to starting
            this therapeutic journey with you.
          </p>
          <div>
            <a
              href="#contact"
              className="inline-block border-2 border-white text-white px-10 py-4 text-base font-light hover:bg-white hover:text-[#8a9278] transition-colors"
            >
              GET IN TOUCH →
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#f5f3f0] text-[#2d3e2d] py-24 px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-16 mb-20">
            <div>
              <h3 className="text-3xl font-light mb-8">Lilac Template</h3>
              <div className="space-y-3 text-base font-light leading-relaxed">
                <p>123 Example Road</p>
                <p>Minneapolis, MN</p>
                <p className="pt-4">email@example.com</p>
                <p>(555) 555-5555</p>
              </div>
            </div>
            <div>
              <h4 className="text-xl font-light mb-8">Hours</h4>
              <div className="space-y-3 text-base font-light">
                <p>Monday - Friday</p>
                <p>10am - 6pm</p>
              </div>
            </div>
            <div>
              <h4 className="text-xl font-light mb-8">Find</h4>
              <div className="space-y-3 text-base font-light">
                <p>
                  <a href="/" className="hover:opacity-70 transition">
                    Home
                  </a>
                </p>
                <p>
                  <a href="#contact" className="hover:opacity-70 transition">
                    Contact
                  </a>
                </p>
                <p>
                  <a href="/blog" className="hover:opacity-70 transition">
                    Blog
                  </a>
                </p>
              </div>
            </div>
          </div>
          <div className="border-t border-[#2d3e2d]/20 pt-12 flex flex-col md:flex-row justify-between items-center text-sm font-light">
            <div className="flex flex-wrap gap-6 mb-6 md:mb-0">
              <a href="/privacy" className="hover:opacity-70 transition">
                Privacy Policy
              </a>
              <a
                href="/good-faith-estimate"
                className="hover:opacity-70 transition"
              >
                Good Faith Estimate
              </a>
              <a href="/terms" className="hover:opacity-70 transition">
                Terms of Service
              </a>
              <a href="/disclaimer" className="hover:opacity-70 transition">
                Disclaimer
              </a>
            </div>
            <p className="opacity-70">Website by User</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
