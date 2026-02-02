import Image from "next/image";
import Link from "next/link";

export default function Part2_3() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-amber-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-serif text-amber-900">
              Dr. Maya Reynolds
            </div>
            <div className="hidden md:flex space-x-8 text-sm">
              <a
                href="#home"
                className="text-gray-700 hover:text-amber-700 transition"
              >
                Home
              </a>
              <a
                href="#about"
                className="text-gray-700 hover:text-amber-700 transition"
              >
                About
              </a>
              <a
                href="#services"
                className="text-gray-700 hover:text-amber-700 transition"
              >
                Services
              </a>
              <a
                href="#office"
                className="text-gray-700 hover:text-amber-700 transition"
              >
                Office
              </a>
              <a
                href="#faq"
                className="text-gray-700 hover:text-amber-700 transition"
              >
                FAQ
              </a>
              <a
                href="#contact"
                className="text-gray-700 hover:text-amber-700 transition"
              >
                Contact
              </a>
            </div>
            <Link
              href="/"
              className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2 rounded-full text-sm transition"
            >
              View Original
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section - Part 2: SEO Optimized for Santa Monica Anxiety & Trauma Therapy */}
      <section
        id="home"
        className="pt-32 pb-20 px-6 lg:px-8 bg-gradient-to-b from-amber-50 to-white"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-6xl font-serif text-gray-900 leading-tight">
                Anxiety & Trauma Therapy in Santa Monica
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Compassionate, evidence-based therapy for adults feeling
                overwhelmed by anxiety, stress, or the lingering effects of past
                experiences. Find healing and reconnect with yourself in a calm,
                supportive environment.
              </p>
              <div className="flex gap-4">
                <a
                  href="#contact"
                  className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-full text-base transition shadow-md"
                >
                  Schedule Consultation
                </a>
                <a
                  href="#about"
                  className="border-2 border-amber-600 text-amber-600 hover:bg-amber-50 px-8 py-3 rounded-full text-base transition"
                >
                  Learn More
                </a>
              </div>
            </div>
            <div className="relative h-96 md:h-[500px] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80"
                alt="Peaceful therapy room in Santa Monica"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section - Part 2: Based on Dr. Maya Reynolds Profile */}
      <section id="about" className="py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative h-[500px] rounded-2xl overflow-hidden order-2 md:order-1 shadow-lg">
              <Image
                src="/Dr.%20Maya%20Reynolds.png"
                alt="Dr. Maya Reynolds - Licensed Therapist in Santa Monica"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-6 order-1 md:order-2">
              <h2 className="text-4xl font-serif text-gray-900">
                Meet Dr. Maya Reynolds, PsyD
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                I'm a licensed clinical psychologist based in Santa Monica,
                California, offering therapy for adults who feel overwhelmed by
                anxiety, stress, or the lingering effects of past experiences.
                Many of the people I work with are high-achieving, thoughtful,
                and self-aware—but internally feel exhausted, stuck in
                overthinking, or emotionally on edge.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                My work often focuses on anxiety, panic, trauma, and burnout.
                Clients frequently come to me feeling "functional" on the
                outside while quietly struggling with constant worry, tension in
                their body, difficulty sleeping, or a sense that they're always
                bracing for something to go wrong.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                I take a warm, collaborative, and grounded approach to therapy.
                I integrate evidence-based methods such as cognitive-behavioral
                therapy (CBT), EMDR, mindfulness-based practices, and
                body-oriented techniques to help clients understand both the
                emotional and physiological sides of what they're experiencing.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                I believe therapy works best when clients feel respected,
                understood, and actively involved in the process. My goal is not
                just symptom relief, but helping clients develop insight,
                resilience, and a stronger relationship with themselves over
                time.
              </p>
              <div className="flex gap-6 pt-4">
                <div>
                  <div className="text-3xl font-bold text-amber-600">PsyD</div>
                  <div className="text-sm text-gray-600">
                    Clinical Psychology
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-amber-600">CA</div>
                  <div className="text-sm text-gray-600">Licensed</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-amber-600">EMDR</div>
                  <div className="text-sm text-gray-600">Certified</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section - Part 2: Based on Dr. Maya's Specialties */}
      <section id="services" className="py-20 px-6 lg:px-8 bg-amber-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-gray-900 mb-4">
              Specialized Therapy Services
            </h2>
            <p className="text-xl text-gray-600">
              Evidence-based treatment for anxiety, panic, trauma, and burnout
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Anxiety & Panic Treatment",
                description:
                  "Specialized treatment for anxiety and panic disorders. I work with clients experiencing constant worry, tension, difficulty sleeping, and the feeling of always bracing for something to go wrong. Using CBT and mindfulness-based practices to help you feel more grounded.",
                image:
                  "https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=600&q=80",
              },
              {
                title: "Trauma Therapy (EMDR)",
                description:
                  "Trauma work with EMDR for single-incident trauma and complex, long-standing patterns from childhood, relationships, or chronic stress. Emphasis on safety, stabilization, and helping clients feel more regulated in daily life.",
                image:
                  "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=600&q=80",
              },
              {
                title: "Burnout & Perfectionism",
                description:
                  "Support for professionals, entrepreneurs, and creatives dealing with burnout, perfectionism, and high internal pressure. A space to slow down, reconnect, and develop more sustainable ways of living and working.",
                image:
                  "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=600&q=80",
              },
            ].map((service, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition"
              >
                <div className="relative h-48">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-serif text-gray-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <a
                    href="#contact"
                    className="text-amber-600 hover:text-amber-700 font-medium"
                  >
                    Learn More →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Part 3: NEW Custom "Our Office" Section */}
      <section id="office" className="py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-gray-900 mb-4">
              A Calm Space for Healing
            </h2>
            <p className="text-xl text-gray-600">
              Located in Santa Monica, California, my office is a quiet, private
              space designed to feel calm and grounding for your therapeutic
              journey
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="relative h-80 rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/office1.jpeg"
                alt="Comfortable therapy office interior with natural lighting"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative h-80 rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/office2.jpeg"
                alt="Welcoming therapy waiting room"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h3 className="text-3xl font-serif text-gray-900">
                  Your Comfort is Our Priority
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  My office is a quiet, private space designed to feel calm and
                  grounding, with natural light and a comfortable, uncluttered
                  environment. Clients often share that the space itself helps
                  them feel more at ease when they arrive.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-amber-600 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0 mt-1">
                      ✓
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">
                        Private & Confidential
                      </div>
                      <div className="text-gray-600">
                        Soundproof rooms ensure complete privacy
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-amber-600 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0 mt-1">
                      ✓
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">
                        Easily Accessible
                      </div>
                      <div className="text-gray-600">
                        Near BART and public transportation
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-amber-600 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0 mt-1">
                      ✓
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">
                        Flexible Options
                      </div>
                      <div className="text-gray-600">
                        In-person therapy in Santa Monica and secure telehealth
                        for California residents
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative h-96 rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src="/office1.jpeg"
                  alt="Therapy office with comfortable seating"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-12 text-center space-y-4">
            <p className="text-lg text-gray-600">
              <span className="font-semibold text-gray-900">Location:</span>{" "}
              123th Street 45 W, Santa Monica, CA 90401
            </p>
            <p className="text-gray-600">
              Convenient parking available nearby | Easy access from West Los
              Angeles and surrounding areas
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section - Part 2: Therapy-specific FAQs */}
      <section id="faq" className="py-20 px-6 lg:px-8 bg-amber-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Common questions about therapy with Dr. Maya Reynolds
            </p>
          </div>
          <div className="space-y-6">
            {[
              {
                q: "What can I expect in my first session?",
                a: "Your first session is a consultation where we'll discuss what brings you to therapy, your goals, and your history. This is also an opportunity for you to ask questions and ensure we're a good fit. I'll explain my approach and we'll begin creating a personalized treatment plan together.",
              },
              {
                q: "Do you offer virtual therapy sessions?",
                a: "Yes, I offer secure telehealth sessions for clients located in California. Virtual sessions provide flexibility for busy schedules and can be just as effective as in-person therapy for many clients.",
              },
              {
                q: "What insurance do you accept?",
                a: "I accept Blue Cross Blue Shield, Aetna, Cigna, and United Healthcare. I also offer superbills for out-of-network insurance reimbursement. For those paying out-of-pocket, I have a limited number of sliding scale spots available.",
              },
              {
                q: "How long does therapy take?",
                a: "The duration varies based on your needs and goals. Some clients benefit from short-term therapy (12-16 sessions) for specific issues like anxiety management, while others engage in longer-term work for complex trauma or relationship patterns. We'll regularly assess your progress together.",
              },
              {
                q: "Do you work with high-achieving professionals?",
                a: "Yes, many of my clients are entrepreneurs, creatives, and professionals who feel disconnected from themselves after years of pushing through stress. I understand the realities of living and working in a fast-paced environment and provide both practical tools and depth-oriented work.",
              },
            ].map((faq, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {faq.q}
                </h3>
                <p className="text-gray-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section - Part 2: SEO optimized for San Francisco */}
      <section id="contact" className="py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h2 className="text-4xl font-serif text-gray-900">
                Begin Your Healing Journey Today
              </h2>
              <p className="text-lg text-gray-600">
                If you're looking for a therapist who combines practical tools
                with depth-oriented work—and who understands the realities of
                living in a fast-paced environment—I may be a good fit. Reach
                out to schedule a consultation.
              </p>
              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center text-white text-xl">
                    📧
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Email</div>
                    <div className="text-gray-900 font-medium">
                      dr.maya@reynoldstherapy.com
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center text-white text-xl">
                    📞
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Phone</div>
                    <div className="text-gray-900 font-medium">
                      (415) 555-7890
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center text-white text-xl">
                    📍
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Office Location</div>
                    <div className="text-gray-900 font-medium">
                      123th Street 45 W
                    </div>
                    <div className="text-gray-900 font-medium">
                      Santa Monica, CA 90401
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center text-white text-xl">
                    ⏰
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Office Hours</div>
                    <div className="text-gray-900 font-medium">
                      Monday - Friday: 9am - 7pm
                    </div>
                    <div className="text-gray-900 font-medium">
                      Saturday: 10am - 4pm
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-2xl shadow-md">
              <h3 className="text-2xl font-serif text-gray-900 mb-6">
                Request Appointment
              </h3>
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent bg-white"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent bg-white"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent bg-white"
                    placeholder="(415) 555-0000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Session Type
                  </label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent bg-white">
                    <option>In-Person</option>
                    <option>Virtual (Telehealth)</option>
                    <option>Not Sure Yet</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Brief Message (Optional)
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent bg-white"
                    placeholder="Tell me a bit about what brings you to therapy..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-lg transition font-medium shadow-md"
                >
                  Request Consultation
                </button>
                <p className="text-xs text-gray-500 text-center">
                  All communications are confidential. I typically respond
                  within 24 hours.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="text-2xl font-serif mb-4">Dr. Maya Reynolds</div>
              <p className="text-gray-400 text-sm">
                Licensed Clinical Psychologist, PsyD
                <br />
                California Licensed
                <br />
                Santa Monica, CA
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <div>
                  <a href="#services" className="hover:text-white transition">
                    Anxiety & Panic
                  </a>
                </div>
                <div>
                  <a href="#services" className="hover:text-white transition">
                    Trauma Therapy (EMDR)
                  </a>
                </div>
                <div>
                  <a href="#services" className="hover:text-white transition">
                    Burnout & Perfectionism
                  </a>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <div>
                  <a href="#about" className="hover:text-white transition">
                    About Dr. Reynolds
                  </a>
                </div>
                <div>
                  <a href="#office" className="hover:text-white transition">
                    Our Office
                  </a>
                </div>
                <div>
                  <a href="#faq" className="hover:text-white transition">
                    FAQ
                  </a>
                </div>
                <div>
                  <a href="#contact" className="hover:text-white transition">
                    Contact
                  </a>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <div className="flex gap-4 mb-4">
                <a
                  href="#"
                  className="w-10 h-10 bg-amber-600 rounded-full flex items-center justify-center hover:bg-amber-700 transition text-sm"
                >
                  Li
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-amber-600 rounded-full flex items-center justify-center hover:bg-amber-700 transition text-sm"
                >
                  Ps
                </a>
              </div>
              <p className="text-gray-400 text-xs">
                © 2026 Dr. Maya Reynolds
                <br />
                All rights reserved
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-xs text-gray-400">
            <p className="mb-2">
              <a href="#" className="hover:text-white transition">
                Privacy Policy
              </a>{" "}
              |
              <a href="#" className="hover:text-white transition ml-2">
                Terms of Service
              </a>{" "}
              |
              <a href="#" className="hover:text-white transition ml-2">
                HIPAA Notice
              </a>
            </p>
            <p>
              This website is for informational purposes only and does not
              constitute medical advice. If you are in crisis, please call 988
              (Suicide & Crisis Lifeline) or visit your nearest emergency room.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
