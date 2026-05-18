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
          name: "Home",          id: "hero"},
        {
          name: "About",          id: "about"},
        {
          name: "Pricing",          id: "pricing"},
        {
          name: "Contact",          id: "contact"},
      ]}
      brandName="Lithium Digital"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardScroll
      background={{
        variant: "plain"}}
      title="Websites That Grow Your Florida Business"
      description="Lithium Digital builds custom websites designed for local businesses to attract customers, build credibility, and drive sales. No templates. No surprises."
      tag="Your Local Partner"
      buttons={[
        {
          text: "Start Your Free Consultation",          href: "#contact"},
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
          value: "20+",          title: "Projects Launched"},
        {
          value: "2+",          title: "Years Experience"},
        {
          value: "98%",          title: "Client Satisfaction"},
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
          title: "Speed-First Design",          description: "High-performance websites that keep customers engaged."},
        {
          icon: Shield,
          title: "Local Market SEO",          description: "Ranking high in Florida search results."},
        {
          icon: Smartphone,
          title: "Mobile-Optimized",          description: "Perfect experiences on any device."},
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
          id: "m1",          value: "45%",          title: "Avg Traffic Growth",          items: [
            "Local reach",            "Mobile visitors"],
        },
        {
          id: "m2",          value: "3x",          title: "Lead Quality",          items: [
            "Qualified clicks",            "Conversion rates"],
        },
        {
          id: "m3",          value: "2x ",          title: "Faster Load Times",          items: [
            "Performance",            "SEO scores"],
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
          id: "p1",          badge: "Custom Solution",          price: "Inquire",          subtitle: "Tailored to your specific needs",          features: [
            "Custom Design",            "SEO Setup",            "Full Maintenance Support"],
          buttons: [
            {
              text: "Get Custom Quote",              href: "#contact"},
          ],
        },
      ]}
      title="Customized Pricing"
      description="Every business is unique. Contact us for a personalized investment plan that matches your goals."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      testimonials={[]}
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
          id: "f1",          title: "How long does a website take?",          content: "Typically 4-6 weeks depending on project scope."},
        {
          id: "f2",          title: "Do you provide ongoing support?",          content: "Yes, we offer ongoing maintenance and growth packages."},
        {
          id: "f3",          title: "Are you based in Florida?",          content: "Yes, our team is local and understands the Florida market."},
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
        variant: "plain"}}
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
          title: "Services",          items: [
            {
              label: "Web Design",              href: "#"},
            {
              label: "SEO Services",              href: "#"},
            {
              label: "Consulting",              href: "#"},
          ],
        },
        {
          title: "Company",          items: [
            {
              label: "About Us",              href: "#"},
            {
              label: "Portfolio",              href: "#"},
            {
              label: "Contact",              href: "#"},
          ],
        },
        {
          title: "Legal",          items: [
            {
              label: "Privacy Policy",              href: "#"},
            {
              label: "Terms of Service",              href: "#"},
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}