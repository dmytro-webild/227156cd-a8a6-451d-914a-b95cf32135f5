"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import FeatureCardTwentyOne from '@/components/sections/feature/FeatureCardTwentyOne';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import FaqBase from '@/components/sections/faq/FaqBase';
import ContactText from '@/components/sections/contact/ContactText';
import FooterCard from '@/components/sections/footer/FooterCard';
import { Flame, Heart, HelpCircle, Star, Phone, MessageCircle, MapPin } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-shift"
      defaultTextAnimation="reveal-blur"
      borderRadius="soft"
      contentWidth="mediumLarge"
      sizing="mediumSizeLargeTitles"
      background="fluid"
      cardStyle="outline"
      primaryButtonStyle="double-inset"
      secondaryButtonStyle="glass"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="Grill 'N' Thrill"
          navItems={[
            { name: "Home", id: "home" },
            { name: "Menu", id: "menu" },
            { name: "About", id: "about" },
            { name: "Contact", id: "contact" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardGallery
          title="Delicious Grilled Food, Fresh & Fast in Gurugram"
          description="Pizza, Burgers & More — Ready for Dine-in, Takeaway & Delivery. Taste fresh, mouth-watering meals crafted with love and served instantly."
          background={{ variant: "gradient-bars" }}
          tag="⭐ 4.5 Rating • Loved by Local Customers"
          tagIcon={Star}
          tagAnimation="slide-up"
          buttons={[
            { text: "📞 Call Now", href: "tel:+919876543210" },
            { text: "💬 Order on WhatsApp", href: "https://wa.me/919876543210?text=Hi%2C%20I%20want%20to%20order%20from%20Grill%20%27N%27%20Thrill" }
          ]}
          buttonAnimation="slide-up"
          mediaItems={[
            { imageSrc: "http://img.b2bpic.net/free-photo/meat-burger-tomato-onion-beans-walnuts-side-view_141793-2391.jpg?_wi=1", imageAlt: "Delicious flame-grilled burger with fresh ingredients" },
            { imageSrc: "http://img.b2bpic.net/free-photo/chef-puts-olive-pizza-dough-covered-with-tomato-sauce_141793-2009.jpg?_wi=1", imageAlt: "Authentic wood-fired pizza with melted cheese" },
            { imageSrc: "http://img.b2bpic.net/free-photo/udon-noodles-with-chicken-peppers-japanese-cuisine_2829-11280.jpg?_wi=1", imageAlt: "Aromatic stir-fried noodles in a steaming bowl" },
            { imageSrc: "http://img.b2bpic.net/free-photo/traditional-azerbaijani-dish-with-grilled-meat-vegetables-served-with-marinated-olives_114579-4519.jpg?_wi=1", imageAlt: "Complete combo meal with burger, pizza and sides" },
            { imageSrc: "http://img.b2bpic.net/free-photo/side-view-raw-meat-dish-turkish-cuisines-cig-kofte-with-lemon-lettuce_140725-12127.jpg", imageAlt: "Grilled meat skewers and appetizers" },
            { imageSrc: "http://img.b2bpic.net/free-photo/meat-burger-tomato-onion-beans-walnuts-side-view_141793-2391.jpg?_wi=2", imageAlt: "Premium grilled burger with fresh toppings" }
          ]}
          mediaAnimation="opacity"
        />
      </div>

      <div id="menu-highlight" data-section="menu-highlight">
        <ProductCardFour
          title="Our Popular Items"
          description="Fresh & Delicious Menu Options Available for Dine-in, Takeaway & Delivery"
          tag="🔥 Best Sellers"
          tagIcon={Flame}
          tagAnimation="slide-up"
          buttons={[
            { text: "View Full Menu", href: "#menu" }
          ]}
          buttonAnimation="slide-up"
          products={[
            { id: "pizza", name: "Grilled Pizza", price: "₹299", variant: "Vegetarian & Non-Veg", imageSrc: "http://img.b2bpic.net/free-photo/chef-puts-olive-pizza-dough-covered-with-tomato-sauce_141793-2009.jpg?_wi=2", imageAlt: "Authentic wood-fired pizza" },
            { id: "burger", name: "Flame Grilled Burger", price: "₹249", variant: "Single, Double & Triple", imageSrc: "http://img.b2bpic.net/free-photo/meat-burger-tomato-onion-beans-walnuts-side-view_141793-2391.jpg?_wi=3", imageAlt: "Juicy grilled burger" },
            { id: "noodles", name: "Asian Noodles", price: "₹199", variant: "Vegetarian & Non-Veg", imageSrc: "http://img.b2bpic.net/free-photo/udon-noodles-with-chicken-peppers-japanese-cuisine_2829-11280.jpg?_wi=2", imageAlt: "Steaming aromatic noodles" },
            { id: "combo", name: "Family Combo", price: "₹599", variant: "Serves 4 People", imageSrc: "http://img.b2bpic.net/free-photo/traditional-azerbaijani-dish-with-grilled-meat-vegetables-served-with-marinated-olives_114579-4519.jpg?_wi=2", imageAlt: "Complete family meal combo" }
          ]}
          gridVariant="four-items-2x2-equal-grid"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="why-choose" data-section="why-choose">
        <FeatureCardTwentyOne
          title="Why Choose Grill 'N' Thrill?"
          description="We deliver fresh, delicious meals with exceptional service at affordable prices. Quality, speed, and customer satisfaction are our commitment."
          tag="🌟 Your Local Favorite"
          tagIcon={Heart}
          tagAnimation="slide-up"
          buttons={[
            { text: "Order Now", href: "tel:+919876543210" }
          ]}
          buttonAnimation="slide-up"
          accordionItems={[
            { id: "fresh", title: "🥗 Freshly Cooked Meals", content: "All our food is prepared fresh to order using premium quality ingredients. No frozen items, only authentic taste and nutrition." },
            { id: "fast", title: "⚡ Quick Service", content: "Get your order ready in minutes. Our efficient kitchen team ensures fast preparation without compromising on quality." },
            { id: "friendly", title: "😊 Friendly Service", content: "Our staff treats every customer with warmth and respect. We're here to make your dining experience memorable." },
            { id: "affordable", title: "💰 Pocket-Friendly Prices", content: "Enjoy delicious meals at affordable prices. Quality food doesn't have to be expensive. ₹200-400 range for most items." }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/traditional-azerbaijani-dish-with-grilled-meat-vegetables-served-with-marinated-olives_114579-4519.jpg?_wi=3"
          imageAlt="Grill 'N' Thrill special combo meal"
          mediaAnimation="slide-up"
          useInvertedBackground={true}
          mediaPosition="right"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwelve
          testimonials={[
            { id: "1", name: "Amit Kumar", imageSrc: "http://img.b2bpic.net/free-photo/outdoors-portrait-smiley-woman_23-2148486217.jpg", imageAlt: "Amit Kumar - Happy Customer" },
            { id: "2", name: "Priya Sharma", imageSrc: "http://img.b2bpic.net/free-photo/portrait-modern-woman-home_23-2148115589.jpg", imageAlt: "Priya Sharma - Satisfied Customer" },
            { id: "3", name: "Rajesh Patel", imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-ginger-man-stylish-navy-t-shirt-looking-camera-showing-thumb-up-while-posing-blue-studio-background-human-facial-expressions-sincere-emotions_639032-2116.jpg", imageAlt: "Rajesh Patel - Regular Customer" },
            { id: "4", name: "Neha Singh", imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-woman-smiling-holding-her-chin_23-2149374984.jpg", imageAlt: "Neha Singh - Loyal Customer" }
          ]}
          cardTitle="Amazing and delicious food! Pizza and burger were absolutely perfect. Fast and friendly service every time. Highly recommended! 🌟"
          cardTag="Loved by Local Customers"
          cardTagIcon={Star}
          cardAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqBase
          title="Common Questions"
          description="Have questions? We've got quick answers about ordering, delivery, and our services."
          tag="❓ FAQ"
          tagIcon={HelpCircle}
          tagAnimation="slide-up"
          buttons={[
            { text: "Still Have Questions? Call Us", href: "tel:+919876543210" }
          ]}
          buttonAnimation="slide-up"
          faqs={[
            { id: "1", title: "What are your operating hours?", content: "We're open from 11 AM to 11 PM daily. Orders are accepted until 10:30 PM. For late-night cravings, reach out via WhatsApp!" },
            { id: "2", title: "Do you deliver to my area?", content: "We deliver across Hayatpur, Gurugram, and nearby areas within 3 km radius. Call us to confirm delivery to your specific location." },
            { id: "3", title: "How long does delivery take?", content: "Average delivery time is 30-45 minutes depending on location and current orders. We prioritize quality over speed!" },
            { id: "4", title: "Can I customize my order?", content: "Absolutely! We love customizations. Call or WhatsApp us your preferences, and our team will prepare exactly what you want." },
            { id: "5", title: "Do you offer bulk orders or catering?", content: "Yes! For parties, events, or office orders, we offer special packages. Contact us at least 24 hours in advance." },
            { id: "6", title: "How can I place an order?", content: "Three easy ways: 📞 Call us directly, 💬 WhatsApp your order, or 📝 Contact form on our website." }
          ]}
          faqsAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          showCard={true}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Hungry? Get Fresh, Delicious Meals in Minutes! 🍔🍕 Call Now or Order on WhatsApp for Instant Service."
          animationType="entrance-slide"
          buttons={[
            { text: "📞 Call Now: +91-9876-543-210", href: "tel:+919876543210" },
            { text: "💬 WhatsApp Order", href: "https://wa.me/919876543210?text=Hi%2C%20I%20want%20to%20order%20from%20Grill%20%27N%27%20Thrill" }
          ]}
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={true}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterCard
          logoText="Grill 'N' Thrill"
          copyrightText="© 2025 Grill 'N' Thrill | Hayatpur, Gurugram | All Rights Reserved"
          socialLinks={[
            { icon: Phone, href: "tel:+919876543210", ariaLabel: "Call us" },
            { icon: MessageCircle, href: "https://wa.me/919876543210", ariaLabel: "WhatsApp" },
            { icon: MapPin, href: "https://maps.google.com/?q=Hayatpur,Gurugram", ariaLabel: "Location" }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}