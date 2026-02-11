"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import FeatureBento from '@/components/sections/feature/FeatureBento';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import ContactText from '@/components/sections/contact/ContactText';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import { Briefcase, Shirt, Smile, Sparkles } from "lucide-react";

export default function KitPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="sharp"
      contentWidth="mediumLarge"
      sizing="largeSizeMediumTitles"
      background="circleGradient"
      cardStyle="glass-elevated"
      primaryButtonStyle="inset-glow"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          brandName="Kit"
          navItems={[
            { name: "Shop", id: "products" },
            { name: "About", id: "about" },
            { name: "Collections", id: "collections" },
            { name: "Testimonials", id: "testimonials" },
            { name: "Contact", id: "contact" }
          ]}
          button={{ text: "Shop Now", href: "products" }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroLogo
          logoText="Kit"
          description="Discover timeless fashion pieces that define your style. Premium quality clothing for every occasion."
          buttons={[
            { text: "Shop Collection", href: "products" },
            { text: "Learn More", href: "about" }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/interior-clothing-store-with-stylish-merchandise-racks-fashionable-brand-design-casual-wear-modern-boutique-empty-fashion-showroom-shopping-centre-with-elegant-merchandise_482257-65537.jpg"
          imageAlt="Kit Clothing Store Hero"
          showDimOverlay={true}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardTwo
          title="Featured Products"
          description="Explore our latest collection of premium clothing items, handpicked for style and quality."
          products={[
            {
              id: "1",              brand: "Kit Essential",              name: "Classic Cotton T-Shirt",              price: "$49.99",              rating: 5,
              reviewCount: "2.4k",              imageSrc: "https://img.b2bpic.net/free-photo/young-african-american-woman-with-dark-curly-hair-sunglasses-tshirt-pretty-woman-with-blond-hair-shirt-dreamily-looking-camera-while-spending-time-together_574295-5031.jpg",              imageAlt: "Classic Cotton T-Shirt"
            },
            {
              id: "2",              brand: "Kit Premium",              name: "Wool Blend Jacket",              price: "$189.99",              rating: 5,
              reviewCount: "1.8k",              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-girls-posing_23-2148499518.jpg",              imageAlt: "Wool Blend Jacket"
            },
            {
              id: "3",              brand: "Kit Denim",              name: "Heritage Denim Jeans",              price: "$129.99",              rating: 5,
              reviewCount: "3.2k",              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-black-woman-with-afro-curls-hairstylesmiling-hipster-model-white-tshirt-sexy-carefree-female-posing-street-near-brown-wall-cheerful-happy-sunglasses_158538-21447.jpg",              imageAlt: "Heritage Denim Jeans"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="about" data-section="about">
        <MetricSplitMediaAbout
          tag="Our Story"
          tagIcon={Sparkles}
          title="Crafted for Quality, Designed for You"
          description="Kit is dedicated to bringing you premium clothing that combines timeless design with modern comfort. Since 2015, we've been sourcing the finest materials and working with skilled artisans to create pieces that last. Every item in our collection is carefully curated to ensure you look and feel your best."
          metrics={[
            { value: "50K+", title: "Happy Customers" },
            { value: "98%", title: "Satisfaction Rate" }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/friends-shopping-second-hand-market_23-2149353689.jpg"
          imageAlt="Kit Clothing Store About"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="collections" data-section="collections">
        <FeatureBento
          title="Shop by Collection"
          description="Browse our curated collections designed for every lifestyle and occasion."
          features={[
            {
              title: "Casual Essentials",              description: "Everyday comfort meets style with our casual collection.",              bentoComponent: "reveal-icon",              icon: Shirt
            },
            {
              title: "Professional Wear",              description: "Elevate your workplace wardrobe with sophisticated pieces.",              bentoComponent: "reveal-icon",              icon: Briefcase
            },
            {
              title: "Weekend Vibes",              description: "Relaxed, comfortable pieces perfect for your downtime.",              bentoComponent: "reveal-icon",              icon: Smile
            },
            {
              title: "Seasonal Trends",              description: "Stay ahead of fashion with our latest seasonal collections.",              bentoComponent: "reveal-icon",              icon: Sparkles
            }
          ]}
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <TestimonialCardOne
          title="Trusted by Fashion Lovers"
          description="See what our customers say about Kit"
          testimonials={[
            {
              id: "1",              name: "Sarah Mitchell",              role: "Fashion Influencer",              company: "StyleHub",              rating: 5,
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-cute-girl-looking-away_23-2148436134.jpg",              imageAlt: "Sarah Mitchell"
            },
            {
              id: "2",              name: "James Chen",              role: "Entrepreneur",              company: "Tech Startup",              rating: 5,
              imageSrc: "https://img.b2bpic.net/free-photo/teen-age-youth-style-self-expression-concept-portrait-positive-happy-teenage-girl-with-bob-pinkish-hairstyle-facial-piercing-relaxing-indoors_343059-3781.jpg",              imageAlt: "James Chen"
            },
            {
              id: "3",              name: "Emma Rodriguez",              role: "Creative Director",              company: "Design Studio",              rating: 5,
              imageSrc: "https://img.b2bpic.net/free-photo/happy-beautiful-young-woman-standing-posing-co-working-coffee-shop-interior-looking-camera-smiling_74855-9955.jpg",              imageAlt: "Emma Rodriguez"
            },
            {
              id: "4",              name: "Michael Park",              role: "Marketing Manager",              company: "Digital Agency",              rating: 5,
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-beautiful-woman-with-shopping-bags_329181-18722.jpg",              imageAlt: "Michael Park"
            },
            {
              id: "5",              name: "Lisa Anderson",              role: "Brand Consultant",              company: "Consulting Firm",              rating: 5,
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-woman-happy-after-shopping_23-2148660676.jpg",              imageAlt: "Lisa Anderson"
            },
            {
              id: "6",              name: "David Thompson",              role: "Photographer",              company: "Creative Studio",              rating: 5,
              imageSrc: "https://img.b2bpic.net/free-photo/woman-with-big-smile-her-face-after-big-shopping_329181-18748.jpg",              imageAlt: "David Thompson"
            }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="What Customers Love"
          description="Real stories from Kit community members"
          testimonials={[
            {
              id: "1",              name: "Jessica White",              role: "Customer",              company: "New York, NY",              rating: 5,
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-cute-girl-looking-away_23-2148436134.jpg",              imageAlt: "Jessica White"
            },
            {
              id: "2",              name: "Alexander Davis",              role: "Customer",              company: "Los Angeles, CA",              rating: 5,
              imageSrc: "https://img.b2bpic.net/free-photo/teen-age-youth-style-self-expression-concept-portrait-positive-happy-teenage-girl-with-bob-pinkish-hairstyle-facial-piercing-relaxing-indoors_343059-3781.jpg",              imageAlt: "Alexander Davis"
            },
            {
              id: "3",              name: "Victoria Lee",              role: "Customer",              company: "San Francisco, CA",              rating: 5,
              imageSrc: "https://img.b2bpic.net/free-photo/happy-beautiful-young-woman-standing-posing-co-working-coffee-shop-interior-looking-camera-smiling_74855-9955.jpg",              imageAlt: "Victoria Lee"
            },
            {
              id: "4",              name: "Christopher Moore",              role: "Customer",              company: "Chicago, IL",              rating: 5,
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-beautiful-woman-with-shopping-bags_329181-18722.jpg",              imageAlt: "Christopher Moore"
            }
          ]}
          gridVariant="four-items-2x2-equal-grid"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Join our community and stay updated with new collections, exclusive offers, and style tips delivered to your inbox."
          animationType="entrance-slide"
          buttons={[
            { text: "Subscribe to Newsletter", href: "https://example.com/newsletter" },
            { text: "Get in Touch", href: "mailto:hello@kitclothing.com" }
          ]}
          background={{ variant: "plain" }}
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseCard
          logoText="Kit"
          columns={[
            {
              title: "Shop",              items: [
                { label: "New Arrivals", href: "#products" },
                { label: "Collections", href: "#collections" },
                { label: "Sale", href: "#products" },
                { label: "All Products", href: "#products" }
              ]
            },
            {
              title: "Company",              items: [
                { label: "About Us", href: "#about" },
                { label: "Contact", href: "#contact" },
                { label: "Careers", href: "#" },
                { label: "Press", href: "#" }
              ]
            },
            {
              title: "Support",              items: [
                { label: "Help Center", href: "#" },
                { label: "Shipping Info", href: "#" },
                { label: "Returns", href: "#" },
                { label: "Size Guide", href: "#" }
              ]
            },
            {
              title: "Follow",              items: [
                { label: "Instagram", href: "https://instagram.com" },
                { label: "Twitter", href: "https://twitter.com" },
                { label: "Facebook", href: "https://facebook.com" },
                { label: "Pinterest", href: "https://pinterest.com" }
              ]
            }
          ]}
          copyrightText="© 2025 Kit Clothing Store. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}