"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { Shield, Smartphone, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="medium"
        sizing="mediumSizeLargeTitles"
        background="aurora"
        cardStyle="solid"
        primaryButtonStyle="flat"
        secondaryButtonStyle="solid"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Pricing",
          id: "pricing",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Lithium Digital"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardScroll
      background={{
        variant: "plain",
      }}
      title="Websites That Grow Your Florida Business"
      description="Lithium Digital builds custom websites designed for local businesses to attract customers, build credibility, and drive sales. No templates. No surprises."
      tag="Your Local Partner"
      buttons={[
        {
          text: "Start Your Free Consultation",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/black-laptop-screen-dark-room-night_169016-58009.jpg"
      imageAlt="Lithium Digital Web Design"
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={true}
      title="Local Expertise, Global Standards"
      description="We don't just build websites; we craft digital experiences that resonate with Florida customers. By combining regional market insights with modern development techniques, we ensure your business doesn't just compete—it leads."
      metrics={[
        {
          value: "100+",
          title: "Projects Launched",
        },
        {
          value: "15+",
          title: "Years Experience",
        },
        {
          value: "98%",
          title: "Client Satisfaction",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/high-angle-shot-skyscrapers-streets-new-york-city_181624-6571.jpg?_wi=1"
      imageAlt="Florida Business Strategy"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          icon: Zap,
          title: "Speed-First Design",
          description: "High-performance websites that keep customers engaged.",
        },
        {
          icon: Shield,
          title: "Local Market SEO",
          description: "Ranking high in Florida search results.",
        },
        {
          icon: Smartphone,
          title: "Mobile-Optimized",
          description: "Perfect experiences on any device.",
        },
      ]}
      title="Why Choose Lithium Digital?"
      description="We offer a suite of services specifically curated for the unique needs of Florida businesses."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "45%",
          title: "Avg Traffic Growth",
          items: [
            "Local reach",
            "Mobile visitors",
          ],
        },
        {
          id: "m2",
          value: "3x",
          title: "Lead Quality",
          items: [
            "Qualified clicks",
            "Conversion rates",
          ],
        },
        {
          id: "m3",
          value: "20min",
          title: "Faster Load Times",
          items: [
            "Performance",
            "SEO scores",
          ],
        },
      ]}
      title="Proven Growth Metrics"
      description="We track what matters—your actual business outcomes."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardTwo
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      plans={[
        {
          id: "p1",
          badge: "Starter",
          price: "$1,500",
          subtitle: "Perfect for new ventures",
          features: [
            "Custom Design",
            "SEO Setup",
            "Mobile Responsive",
          ],
          buttons: [
            {
              text: "Get Started",
              href: "#contact",
            },
          ],
        },
        {
          id: "p2",
          badge: "Pro",
          price: "$3,000",
          subtitle: "For growing businesses",
          features: [
            "Full Custom Design",
            "Lead Gen Tools",
            "3 Months Support",
          ],
          buttons: [
            {
              text: "Get Started",
              href: "#contact",
            },
          ],
        },
        {
          id: "p3",
          badge: "Growth",
          price: "$5,000+",
          subtitle: "Enterprise solutions",
          features: [
            "Advanced E-commerce",
            "Monthly Marketing",
            "Priority Support",
          ],
          buttons: [
            {
              text: "Get Started",
              href: "#contact",
            },
          ],
        },
      ]}
      title="Simplified Pricing"
      description="Transparent investments for your digital growth."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Sarah Miller",
          role: "Restaurant Owner",
          testimonial: "Lithium Digital completely transformed our online ordering. We saw a 30% increase in local bookings within the first month.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-beautiful-african-woman-student-resting-relaxing-sitting-cafe-smiling-drinking-coffee_176420-12331.jpg",
        },
        {
          id: "t2",
          name: "Michael Reed",
          role: "Retail Manager",
          testimonial: "Finally, a local team that actually gets the Florida market. Our SEO has never been stronger.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-man-white_1368-6366.jpg",
        },
        {
          id: "t3",
          name: "Elena Gomez",
          role: "Cafe Owner",
          testimonial: "Professional, fast, and local. The website looks incredible and has truly elevated our brand.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-asian-woman-shows-thumbs-up-approves-likes-smth-good-stands-near-cafe-entrance-give-her_1258-199002.jpg",
        },
        {
          id: "t4",
          name: "David Thompson",
          role: "Service Professional",
          testimonial: "The lead quality we get from our new site is night and day. Incredible ROI.",
          imageSrc: "http://img.b2bpic.net/free-photo/american-african-black-beautiful-business_1303-1344.jpg",
        },
        {
          id: "t5",
          name: "Anita Patel",
          role: "Studio Owner",
          testimonial: "Lithium Digital made the entire process so easy. A true local partner.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-beautiful-asian-girl-barista-working-cafe-holding-cup-tea-giving-client-their-order_1258-199284.jpg",
        },
      ]}
      title="Trusted by Local Leaders"
      description="See why businesses across Florida trust Lithium Digital with their digital growth."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "How long does a website take?",
          content: "Typically 4-6 weeks depending on project scope.",
        },
        {
          id: "f2",
          title: "Do you provide ongoing support?",
          content: "Yes, we offer ongoing maintenance and growth packages.",
        },
        {
          id: "f3",
          title: "Are you based in Florida?",
          content: "Yes, our team is local and understands the Florida market.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Have questions about our process? We have answers."
      faqsAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/high-angle-shot-skyscrapers-streets-new-york-city_181624-6571.jpg?_wi=2"
      imageAlt="FAQ Background"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Get In Touch"
      title="Start Your Free Consultation"
      description="Ready to elevate your business in Florida? Let's discuss your project today."
      imageSrc="http://img.b2bpic.net/free-photo/flight-booking-website-information-banner_53876-121017.jpg"
      imageAlt="Contact Lithium Digital"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="Lithium Digital"
      columns={[
        {
          title: "Services",
          items: [
            {
              label: "Web Design",
              href: "#",
            },
            {
              label: "SEO Services",
              href: "#",
            },
            {
              label: "Consulting",
              href: "#",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#",
            },
            {
              label: "Portfolio",
              href: "#",
            },
            {
              label: "Contact",
              href: "#",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
