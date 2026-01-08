import React, { useState, useEffect } from 'react';
import { Coffee, Sun, Moon, Cookie } from 'lucide-react';

export default function MenuSite() {
  type MenuItem = { name: string; desc: string; };
  type SectionKey = 'breakfast' | 'lunch' | 'dinner' | 'snacksAndTreats';

  useEffect(() => {
    const css = `
/* Root */
.menu-site-root {
  min-height: 100vh;
  background: #f5f5f4;
  color: #1f2937;
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
}

/* Header */
.menu-site-root header {
  position: relative;
  z-index: 10;
  text-align: center;
  padding-top: 5rem;
  padding-bottom: 4rem;
  transition: all 0.6s ease;
}
.menu-site-root header.opacity-0 { opacity: 0; transform: translateY(-2.5rem); }
.menu-site-root header.opacity-100 { opacity: 1; transform: translateY(0); }
.menu-site-root header h1 {
  font-family: Georgia, serif;
  font-weight: 700;
  color: #9a3412;
  font-size: 4rem;
  margin: 0 0 1rem 0;
}
@media (min-width: 768px) {
  .menu-site-root header h1 { font-size: 6rem; }
}
.menu-site-root header p {
  color: #5a4f47;
  font-size: 1.125rem;
  font-weight: 300;
}
.menu-site-root header .divider {
  width: 8rem; height: 0.25rem;
  background: #92400e;
  margin: 0.75rem auto 1rem;
}

/* Navigation */
.menu-site-root nav {
  z-index: 10;
  display: flex;
  justify-content: center;
  gap: 1rem;
  padding: 0 1rem;
  margin-bottom: 4rem;
  flex-wrap: wrap;
}
.menu-site-root nav button {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 2rem;
  border: 2px solid #92400e;
  background: #fff;
  color: #92400e;
  cursor: pointer;
  transition: all 0.2s ease;
  border-radius: 0.25rem;
}
.menu-site-root nav button:hover { background: #fff7ed; }
.menu-site-root nav button .icon { display:inline-flex; align-items:center; }

/* Active / utility class overrides used in JSX */
.bg-amber-800 { background:#92400e !important; color:#fff !important; border-color:#92400e !important; }
.bg-white { background:#fff !important; color:#92400e !important; }
.text-white { color:#fff !important; }
.text-amber-900, .text-amber-800 { color: #92400e !important; }

/* Main / Menu list */
.menu-site-root main {
  max-width: 72rem;
  margin: 0 auto;
  padding: 0 1rem 6rem;
  z-index: 10;
}
.menu-site-root main .menu-list > .menu-card,
.menu-site-root main .menu-list > div {
  background: #fff;
  border: 2px solid #d1d5db;
  padding: 2rem;
  transition: all 0.5s ease;
  border-radius: 0.25rem;
}
.menu-site-root main .menu-list > .menu-card:hover,
.menu-site-root main .menu-list > div:hover { box-shadow: 0 12px 30px rgba(0,0,0,0.08); }
.menu-site-root main .menu-list > div.opacity-0 { opacity: 0; transform: translateX(-2.5rem); }
.menu-site-root main .menu-list > div.opacity-100 { opacity: 1; transform: translateX(0); }

.menu-site-root .menu-row {
  display:flex;
  flex-direction:column;
  gap:1.5rem;
}
@media (min-width: 768px) {
  .menu-site-root .menu-row { flex-direction: row; align-items: flex-start; }
}

/* Image placeholder */
.menu-site-root .menu-image {
  width: 100%;
  height: 12rem;
  background: #e7e5e4;
  display:flex;
  align-items:center;
  justify-content:center;
  flex-shrink:0;
  border-radius: 0.25rem;
}
@media (min-width: 768px) {
  .menu-site-root .menu-image { width: 12rem; height: 12rem; }
}

/* Content */
.menu-site-root .menu-title {
  font-family: Georgia, serif;
  font-size: 1.75rem;
  color: #9a3412;
  font-weight: 700;
  margin: 0 0 0.5rem 0;
}
.menu-site-root .menu-price {
  font-family: Georgia, serif;
  font-size: 1.75rem;
  color: #92400e;
  font-weight: 700;
}
.menu-site-root .menu-divider { width: 4rem; height: 0.25rem; background:#92400e; margin:0.75rem 0; }
.menu-site-root .menu-desc {
  color: #6b7280;
  font-size: 1.125rem;
  font-weight: 300;
  margin: 0;
}

/* Footer */
.menu-site-root footer {
  z-index: 10;
  text-align: center;
  padding: 3rem 1rem;
  border-top: 2px solid #d1d5db;
  background: #fff;
  color: #6b7280;
}

/* small helpers */
.hidden { display: none !important; }
  `;

    const styleEl = document.createElement('style');
    styleEl.setAttribute('data-menu-site-styles', 'true');
    styleEl.textContent = css;
    document.head.appendChild(styleEl);

    // mark the component root so our CSS can be scoped
    const root = document.querySelector('div[class*="min-h-screen"]');
    if (root) root.classList.add('menu-site-root');

    // add a menu-list class to the container that holds the items
    const listEl = root?.querySelector('main .space-y-8');
    if (listEl) listEl.classList.add('menu-list');

    // mark image placeholders
    root?.querySelectorAll('.bg-stone-200').forEach((el) => el.classList.add('menu-image'));

    // structure rows for easier styling
    root?.querySelectorAll('[class*="flex-col"]').forEach((el) => {
      if (el.parentElement && el.parentElement.matches('main .menu-list > div')) {
        el.classList.add('menu-row');
      }
    });

    return () => {
      styleEl.remove();
      if (root) root.classList.remove('menu-site-root');
      if (listEl) listEl.classList.remove('menu-list');
      root?.querySelectorAll('.bg-stone-200').forEach((el) => el.classList.remove('menu-image'));
      root?.querySelectorAll('[class*="flex-col"]').forEach((el) => el.classList.remove('menu-row'));
    };
  }, []);

  const [activeSection, setActiveSection] = useState<SectionKey>('breakfast');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const menuData: Record<SectionKey, MenuItem[]> = {
    breakfast: [
      { name: 'Vanilla Chocolate Protein Pancakes', desc: 'Made with your chocolate protein powder, adding my love to it, with vanilla extract and almond flour' },
      { name: 'Chicken Sausages', desc: 'Chicken sausages that you love, it is high in protein and tasty' },
      {name: 'Fresh Matcha or Coffee of your chosing from Undercurrent or Giddy Goat', desc: 'Self Explanatory'},
      // { name: 'Power Bowl', desc: 'Açaí, granola, banana, honey, coconut flakes' },
      // { name: 'Classic Breakfast', desc: 'Two eggs your way, bacon, hash browns, toast' },
    ],
    lunch: [
      { name: 'Turkey Rice Bowl With Sauteed Vegetables', desc: 'Self Explanatory' },
      { name: 'Chicken Pasta with Tomato-Garlic Sauce', desc: 'Self Explanatory' },
      { name: 'Turkey Lettuce Wraps', desc: 'Yes, I know I know.. I can not make it the way you like it but letme try okay?' },
    ],
    dinner: [
      { name: 'Chicken and Veggies Over Rice', desc: 'Sounds Yummy!' },
      { name: 'Ground Beef Taco Bowl', desc: 'Gound beef made with taco seasoning, duh!' },
      { name: 'Trader Joes Meatballs with Gluten-Free Pasta and Broccoli', desc: 'Delicioso!' },
    ],
    snacksAndTreats: [
      { name: 'Dark Chocolate Dipped Strawberries', desc: 'The ones Ive made in NYE that you wanted so much!' },
      { name: 'Sweet Lorenz Cookies', desc: 'No description needed for this one' },
      { name: 'Frozen Dark Chocolates Shaped as Chips with Strawberries In The Shape Of Salsa Dip', desc: 'its descriptive enuf'},
      { name: 'Me', desc: 'Clothes are optional, maybe comes with a side of melted chocolates and or massage' },
    ],
  };

  const sections: { id: SectionKey; label: string; icon: any; time: string }[] = [
    { id: 'breakfast', label: 'Breakfast', icon: Coffee, time: '6AM - 11AM' },
    { id: 'lunch', label: 'Lunch', icon: Sun, time: '11AM - 4PM' },
    { id: 'dinner', label: 'Dinner', icon: Moon, time: '4PM - 10PM' },
    { id: 'snacksAndTreats', label: 'Snacks & Treats', icon: Cookie, time: 'All Day' },
  ];

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="fixed inset-0 opacity-5 pointer-events-none" style={{
        backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23000000" fill-opacity="1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'
      }}></div>

      <header className={`relative z-10 text-center pt-20 pb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-7xl md:text-9xl font-serif font-bold mb-4 text-amber-900" style={{ fontFamily: 'Georgia, serif' }}>
            Menu
          </h1>
          <div className="w-32 h-1 bg-amber-800 mx-auto mb-6"></div>
          <p className="text-xl md:text-2xl text-stone-700 tracking-wide font-light">Chef Eren's Place</p>
        </div>
      </header>

      <nav className="relative z-10 flex justify-center gap-4 px-4 mb-16 flex-wrap">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`flex items-center gap-3 px-8 py-4 transition-all duration-300 border-2 ${
                activeSection === section.id
                  ? 'bg-amber-800 text-white border-amber-800'
                  : 'bg-white text-amber-900 border-amber-800 hover:bg-amber-50'
              }`}
            >
              <Icon size={22} />
              <div className="text-left">
                <div className="font-semibold text-base">{section.label}</div>
                <div className="text-xs opacity-75">{section.time}</div>
              </div>
            </button>
          );
        })}
      </nav>

      <main className="relative z-10 max-w-5xl mx-auto px-4 pb-24">
        <div className="space-y-8">
          {menuData[activeSection].map((item, idx) => (
            <div
              key={idx}
              className={`bg-white border-2 border-stone-300 p-8 transition-all duration-500 hover:shadow-xl ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
              }`}
              style={{ 
                animationDelay: `${idx * 100}ms`,
                transition: 'all 0.5s ease-out'
              }}
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6">

                {/* Content */}
                <div className="flex-grow">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3">
                    <h3 className="text-3xl font-serif font-bold text-amber-900 mb-2 md:mb-0" style={{ fontFamily: 'Georgia, serif' }}>
                      {item.name}
                    </h3>
                  </div>
                  <div className="w-16 h-0.5 bg-amber-800 mb-4"></div>
                  <p className="text-stone-600 text-lg leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center py-12 border-t-2 border-stone-300 bg-white">
        <p className="text-stone-600">© 2026 Chef Eren's Place. All rights reserved.</p>
      </footer>
    </div>
  );
}