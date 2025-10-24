import React from 'react';

const Features = () => {
  const features = [
    {
      title: 'Enjoy on your TV',
      description: 'Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.',
      image: '/images/tv-feature.png',
      icon: '📺'
    },
    {
      title: 'Download your series to watch offline',
      description: 'Save your favourites easily and always have something to watch.',
      image: '/images/download-feature.png',
      icon: '⬇️'
    },
    {
      title: 'Watch everywhere',
      description: 'Stream unlimited films and series on your phone, tablet, laptop and TV.',
      image: '/images/everywhere-feature.png',
      icon: '📱'
    },
    {
      title: 'Create profiles for children',
      description: 'Send children on adventures with their favourite characters in a space made just for them — free with your membership.',
      image: '/images/kids-feature.png',
      icon: '👶'
    }
  ];

  return (
    <section className="py-16 px-4 md:px-8 bg-black">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-12 text-center">More reasons to join</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="bg-gradient-to-br from-purple-900 to-blue-900 p-6 rounded-2xl">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-300 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;