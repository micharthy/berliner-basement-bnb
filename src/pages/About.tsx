import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Building2, Users, Shield, Heart, Target, Zap } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-5xl font-bold text-foreground mb-6">
            About BerlinBasements
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Transforming Berlin's underground spaces into opportunities for creators, entrepreneurs, and dreamers.
          </p>
        </div>

        {/* Why Section */}
        <section className="mb-20">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <Target className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold text-foreground">Why We Exist</h2>
            </div>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p className="text-lg">
                Berlin is a city built on creativity, innovation, and resourcefulness. Yet finding affordable space to work, create, or store your belongings has become increasingly challenging. Meanwhile, thousands of basement spaces across the city sit empty and underutilized.
              </p>
              <p className="text-lg">
                We saw an opportunity to connect these two realities. BerlinBasements was born from a simple idea: what if we could unlock the potential of Berlin's underground spaces and make them accessible to those who need them most?
              </p>
              <p className="text-lg">
                Whether you're an artist looking for a studio, a startup needing affordable office space, a fitness enthusiast wanting a private gym, or someone simply needing secure storage, Berlin's basements offer untapped potential waiting to be discovered.
              </p>
            </div>
          </div>
        </section>

        {/* What Section */}
        <section className="mb-20">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <Building2 className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold text-foreground">What We Do</h2>
            </div>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p className="text-lg">
                BerlinBasements is a peer-to-peer marketplace that connects property owners with people seeking basement spaces. We make it easy to list, discover, and book underground spaces across Berlin.
              </p>
              <p className="text-lg">
                Our platform serves as a trusted intermediary, providing tools for secure transactions, transparent reviews, and community support. We handle the complexity so you can focus on what matters – creating, working, or storing with peace of mind.
              </p>
            </div>
          </div>
        </section>

        {/* Values Grid */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-card border border-border rounded-lg p-8 text-center">
              <div className="flex justify-center mb-4">
                <Users className="h-12 w-12 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Community First</h3>
              <p className="text-muted-foreground">
                We believe in building a supportive community where renters and hosts trust and respect each other.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-8 text-center">
              <div className="flex justify-center mb-4">
                <Shield className="h-12 w-12 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Safety & Trust</h3>
              <p className="text-muted-foreground">
                Every listing is verified, and our review system ensures transparency and accountability.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-8 text-center">
              <div className="flex justify-center mb-4">
                <Zap className="h-12 w-12 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Accessibility</h3>
              <p className="text-muted-foreground">
                We're making quality space accessible to everyone, regardless of budget or background.
              </p>
            </div>
          </div>
        </section>

        {/* Mission Statement */}
        <section className="bg-card border border-border rounded-xl p-12 max-w-4xl mx-auto text-center">
          <Heart className="h-12 w-12 text-primary mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-foreground mb-6">Our Mission</h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            To unlock Berlin's underground potential by creating a trusted marketplace where space owners and seekers come together, fostering creativity, entrepreneurship, and community in every basement across the city.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
