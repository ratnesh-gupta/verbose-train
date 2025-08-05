
import { 
  Hero, 
  Features, 
  UserPersonas, 
  SuccessMetrics, 
  Testimonials, 
  FAQ, 
  About, 
  Blog, 
  Contact 
} from "@/components/landing";
import { Navigation, Footer } from "@/components/common";

const Index = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <Features />
      <UserPersonas />
      <SuccessMetrics />
      <Testimonials />
      <FAQ />
      <About />
      <Blog />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
