import React from 'react';

const TrendingNow = () => {
  const trendingItems = [
    {
      id: 1,
      title: 'Monster',
      image: '/images/monster.jpg',
      number: '1'
    },
    {
      id: 2,
      title: 'Dahmer',
      image: '/images/dahmer.jpg',
      number: '2'
    },
    {
      id: 3,
      title: 'The Diplomat',
      image: '/images/diplomat.jpg',
      number: '3'
    },
    {
      id: 4,
      title: 'The Diplomat',
      image: '/images/diplomat2.jpg',
      number: '4'
    },
    {
      id: 5,
      title: 'Katt Williams',
      image: '/images/katt.jpg',
      number: '5'
    }
  ];

  return (
    <section className="py-16 px-4 md:px-8 bg-black">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-8">Trending now</h2>
        
        <div className="flex gap-4 overflow-x-auto pb-4">
          {trendingItems.map((item) => (
            <div key={item.id} className="trending-card flex-shrink-0 w-48 md:w-56">
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-72 md:h-80 object-cover rounded-lg"
                />
                <div className="trending-number">
                  {item.number}
                </div>
                <div className="absolute top-2 left-2">
                  <div className="w-6 h-8 bg-netflix-red flex items-center justify-center text-white font-bold text-xs">
                    N
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingNow;