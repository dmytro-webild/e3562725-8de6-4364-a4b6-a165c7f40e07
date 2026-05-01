"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardNineteen from '@/components/sections/feature/FeatureCardNineteen';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="mediumSmall"
        sizing="mediumLargeSizeLargeTitles"
        background="floatingGradient"
        cardStyle="gradient-mesh"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "Pricing",
          id: "#pricing",
        },
        {
          name: "Support",
          id: "#faq",
        },
      ]}
      button={{
        text: "Sign Up",
        href: "#contact",
      }}
      brandName="AuthFlow"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "rotated-rays-animated",
      }}
      title="Seamless Access for Every User"
      description="Unlock a secure, scalable authentication platform built for modern SaaS products. Get started in minutes with our robust developer-friendly tools."
      buttons={[
        {
          text: "Start Building",
          href: "#contact",
        },
      ]}
      carouselItems={[
        {
          id: "1",
          imageSrc: "http://img.b2bpic.net/free-photo/representation-user-experience-interface-design_23-2150169842.jpg",
          imageAlt: "Authentication Interface",
        },
        {
          id: "2",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-with-phone-security-lock-symbol_23-2152004068.jpg",
          imageAlt: "User Access",
        },
        {
          id: "3",
          imageSrc: "http://img.b2bpic.net/free-photo/cybersecurity-shield-protecting-digital-data-from-threats_23-2152029092.jpg",
          imageAlt: "Secure Cloud Network",
        },
        {
          id: "4",
          imageSrc: "http://img.b2bpic.net/free-photo/male-entrepreneur-conducting-financial-planning-goal-setting_482257-122658.jpg",
          imageAlt: "Management Dashboard",
        },
        {
          id: "5",
          imageSrc: "http://img.b2bpic.net/free-photo/team-cybercriminals-fixing-computer-system-cyberattack_482257-90449.jpg",
          imageAlt: "Identity Management",
        },
        {
          id: "6",
          imageSrc: "http://img.b2bpic.net/free-photo/phone-with-ai-chat_1268-21801.jpg",
          imageAlt: "Mobile App UI",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Secure by Design"
      description="We believe authentication shouldn't be the bottleneck of your innovation. Our infrastructure provides enterprise-grade security protocols while keeping your user experience frictionless."
      metrics={[
        {
          value: "99.99%",
          title: "Uptime Guarantee",
        },
        {
          value: "200ms",
          title: "Login Latency",
        },
        {
          value: "50M+",
          title: "Verified Identities",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/portrait-business-man-working-with-computer-growth-strategy-creating-financial-analysis-with-charts-graphs-male-employee-planning-executive-data-presentation-desk_482257-41035.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardNineteen
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          tag: "Security",
          title: "Multi-Factor Authentication",
          subtitle: "MFA Built-in",
          description: "Layer your security with SMS, email, or authenticator app integration out of the box.",
          imageSrc: "http://img.b2bpic.net/free-photo/hacker-programming-malicious-code-designed-exploit-it-security-flaws_482257-126519.jpg",
        },
        {
          tag: "Speed",
          title: "High-Performance Auth",
          subtitle: "Low Latency",
          description: "Ensure zero friction for your users with sub-200ms authentication responses globally.",
          imageSrc: "http://img.b2bpic.net/free-photo/financial-program-user-interface-pc-screen-home-office-desk_482257-118861.jpg",
        },
        {
          tag: "Scale",
          title: "Seamless Integration",
          subtitle: "Easy Setup",
          description: "Our plug-and-play SDKs get you up and running within a single development sprint.",
          imageSrc: "http://img.b2bpic.net/free-photo/focused-friends-using-cell-phones-outdoor_1262-20910.jpg",
        },
      ]}
      title="Robust Authentication Features"
      description="Everything you need to secure your platform."
    />
  </div>

  <div id="product" data-section="product">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          brand: "Standard",
          name: "Basic Login",
          price: "Free",
          rating: 5,
          reviewCount: "1.2k",
          imageSrc: "http://img.b2bpic.net/free-vector/elegant-dark-login-template_1017-7969.jpg",
        },
        {
          id: "p2",
          brand: "Pro",
          name: "Social Login",
          price: "$49/mo",
          rating: 5,
          reviewCount: "850",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-scanning-fingerprint-with-futuristic-interface-smart-technology_53876-102333.jpg",
        },
        {
          id: "p3",
          brand: "Enterprise",
          name: "SSO & SAML",
          price: "Custom",
          rating: 5,
          reviewCount: "400",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-render-low-poly-network-communications-background-design_1048-12972.jpg",
        },
        {
          id: "p4",
          brand: "Developer",
          name: "API Access",
          price: "$99/mo",
          rating: 5,
          reviewCount: "2.1k",
          imageSrc: "http://img.b2bpic.net/free-photo/executive-assistant-looking-wristwatch-office-checking-time-working-after-hours-business-development-young-adult-analyzing-financial-statistics-computer-startup-growth_482257-63092.jpg",
        },
        {
          id: "p5",
          brand: "Security",
          name: "Advanced MFA",
          price: "$79/mo",
          rating: 5,
          reviewCount: "900",
          imageSrc: "http://img.b2bpic.net/free-vector/blue-infographic-about-social-networks_23-2147573371.jpg",
        },
        {
          id: "p6",
          brand: "Growth",
          name: "Analytics Pack",
          price: "$149/mo",
          rating: 5,
          reviewCount: "650",
          imageSrc: "http://img.b2bpic.net/free-vector/flat-design-coworking-app-template_23-2150249527.jpg",
        },
      ]}
      title="Core Auth Products"
      description="Tailored solutions for every development stage."
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Microsoft",
        "Google",
        "Amazon",
        "Tesla",
        "Netflix",
        "Shopify",
        "GitHub",
      ]}
      title="Trusted by Industry Leaders"
      description="Join 500+ innovative companies using our platform to secure their users."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Johnson",
          imageSrc: "http://img.b2bpic.net/free-photo/man-solar-panel-manufacturing-facility-presents-green-energy-production_482257-118152.jpg",
        },
        {
          id: "2",
          name: "Michael Chen",
          imageSrc: "http://img.b2bpic.net/free-photo/general-manager-leverages-analytics-report-writing-corporate-development-forecast_482257-136465.jpg",
        },
        {
          id: "3",
          name: "Emily Rodriguez",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-woman-posing-camera_23-2148415936.jpg",
        },
        {
          id: "4",
          name: "David Kim",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-labor-union-member_23-2150969905.jpg",
        },
        {
          id: "5",
          name: "Lisa Wang",
          imageSrc: "http://img.b2bpic.net/free-photo/process-creating-stand-up-comedy_23-2151058857.jpg",
        },
      ]}
      cardTitle="Loved by Developers"
      cardTag="Testimonials"
      cardAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Is it free to start?",
          content: "Yes, our starter tier allows up to 10,000 active users completely free.",
        },
        {
          id: "f2",
          title: "Can I integrate with custom apps?",
          content: "Absolutely. Our flexible APIs support all major frameworks and languages.",
        },
        {
          id: "f3",
          title: "Do you offer enterprise SSO?",
          content: "Yes, our enterprise plan includes full SAML and OIDC support for enterprise clients.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Everything you need to know about our auth platform."
      faqsAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-vector/blue-login-form-template_23-2147722374.jpg?_wi=1"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Get Started"
      title="Sign Up for AuthFlow"
      description="Build your first secure login flow today."
      imageSrc="http://img.b2bpic.net/free-vector/blue-login-form-template_23-2147722374.jpg?_wi=2"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="AuthFlow"
      columns={[
        {
          title: "Product",
          items: [
            {
              label: "Features",
              href: "#features",
            },
            {
              label: "Security",
              href: "#features",
            },
            {
              label: "Pricing",
              href: "#pricing",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Careers",
              href: "#",
            },
            {
              label: "Blog",
              href: "#",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy",
              href: "#",
            },
            {
              label: "Terms",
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
