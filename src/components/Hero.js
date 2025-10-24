import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  const [email, setEmail] = useState('');

  return (
    <section className="hero-bg min-h-screen flex items-center justify-center px-4 py-20">
      <div className="text-center max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
          Unlimited films,<br />
          series and more
        </h1>
        
        <p className="text-lg md:text-xl mb-4 font-medium">
          Starts at 109 kr. Cancel at any time.
        </p>
        
        <p className="text-base md:text-lg mb-8 text-gray-300">
          Ready to watch? Enter your email to create or restart your membership.
        </p>
        
        <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 netflix-input text-lg py-4 px-6"
          />
          <button className="netflix-button text-lg py-4 px-8 flex items-center justify-center gap-2 whitespace-nowrap">
            Get Started
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;