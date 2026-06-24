import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const categories = [
  {
    id: 'appetizers',
    name: 'APPETIZERS',
    items: [
      { name: 'Edamame', price: '$6.50', description: 'Lightly salted steamed soybeans', tags: ['vegetarian'] },
      { name: 'Pork Dumpling', price: '$6.50', description: 'Classic Japanese gyoza with dipping sauce', tags: [] },
      { name: 'Kamiya Crispy Calamari', price: '$8.50', description: 'Served with a chili dipping sauce', tags: [] },
      { name: 'Coconut Shrimp', price: '$10.50', description: 'Tiger shrimp with shredded coconut and peanut sauce', tags: [] },
      { name: 'Agedashi Tofu', price: '$7.50', description: 'Fried soft tofu with tempura sauce', tags: ['vegetarian'] },
      { name: 'Summer Roll', price: 'From $7.50', description: 'Fresh lettuce, cilantro, carrot wrapped in rice paper', tags: [] },
    ],
  },
  {
    id: 'sushi_bar',
    name: 'SUSHI BAR',
    items: [
      { name: 'Tuna Tataki', price: '$14.50', description: 'Slightly seared tuna with ponzu sauce', tags: ['raw'] },
      { name: 'Tuna Dumpling', price: '$14.75', description: 'Spicy krabmeat wrapped with fresh tuna', tags: ['raw'] },
      { name: 'Rainbow Naruto', price: '$13.75', description: 'Tuna, salmon, yellowtail wrapped with cucumber', tags: ['raw'] },
      { name: 'Yellowtail Jalapeño', price: '$13.00', description: '8 pcs yellowtail sashimi with ponzu sauce', tags: ['raw', 'spicy'] },
    ],
  },
  {
    id: 'classic_rolls',
    name: 'CLASSIC ROLLS',
    items: [
      { name: 'California Roll', price: '$6.25', description: 'Krab, cucumber, avocado, topped with masago', tags: [] },
      { name: 'Spicy Tuna Roll', price: '$9.25', description: 'Fresh spicy tuna roll', tags: ['raw', 'spicy', 'popular'] },
      { name: 'Salmon Avocado Roll', price: '$6.25', description: 'Fresh salmon with creamy avocado', tags: ['raw'] },
      { name: 'Shrimp Tempura Roll', price: '$10.00', description: 'Tempura shrimp with eel sauce', tags: [] },
      { name: 'Spider Roll', price: '$12.00', description: 'Tempura soft shell crab with eel sauce', tags: [] },
      { name: 'Philadelphia Roll', price: '$6.25', description: 'Smoked salmon, cream cheese, cucumber', tags: [] },
    ],
  },
  {
    id: 'signature_rolls',
    name: 'SIGNATURE ROLLS',
    items: [
      { name: 'Lobster General Roll', price: '$19.50', description: 'Tempura lobster, spicy salmon, white tuna, eel sauce', tags: ['raw', 'popular'] },
      { name: 'Alex 1986 Roll', price: '$17.50', description: 'Spicy tuna, tempura, asparagus, wrapped with tuna & salmon', tags: ['raw', "chef's choice"] },
      { name: 'Kamiya Roll', price: '$17.50', description: 'Spicy tuna, lobster tempura, cream cheese, soybean paper', tags: ['raw', 'signature'] },
      { name: 'Yummy Roll', price: '$14.50', description: 'Tempura shrimp, avocado, spicy tuna, eel sauce', tags: ['raw', 'popular'] },
      { name: 'Sakura Roll', price: '$16.50', description: 'Tempura shrimp, spicy tuna, wrapped in soybean paper', tags: ['raw', 'spicy'] },
      { name: 'Lava Roll', price: '$15.50', description: 'Spicy tuna, avocado, wrapped with tuna, wasabi mayo', tags: ['raw', 'spicy'] },
    ],
  },
  {
    id: 'cooked_rolls',
    name: 'COOKED ROLLS',
    items: [
      { name: 'Crazy Dynamite Roll', price: '$13.50', description: 'Deep fried salmon, krabmeat, cream cheese, spicy mayo', tags: [] },
      { name: 'Volcano Roll', price: '$16.50', description: 'Tempura shrimp, krabmeat, scallop, masago, eel sauce', tags: [] },
      { name: 'Amazing Crispy Roll', price: '$19.50', description: 'Tempura salmon, yellowtail, mango, black tobiko', tags: [] },
      { name: 'Angel Dream Roll', price: '$14.59', description: 'Deep fried escolar, grilled krabmeat, miso yuzu', tags: [] },
    ],
  },
  {
    id: 'entrees',
    name: 'ENTREES',
    items: [
      { name: 'Sushi Regular', price: '$25.50', description: '7 pcs sushi with salmon roll', tags: ['raw'] },
      { name: 'Sashimi Regular', price: '$31.75', description: 'Assorted 15 pieces of raw fish', tags: ['raw'] },
      { name: 'Love Boat for 2', price: '$66.00', description: '15 pcs sashimi, 8 pcs sushi, lava & yummy rolls', tags: ['raw'] },
      { name: 'Thai Garlic Chicken', price: '$17.50', description: 'Stir-fried with mixed vegetables and fried garlic', tags: [] },
      { name: 'Honey Sesame Shrimp', price: '$18.50', description: 'Fried jumbo shrimp in honey sauce', tags: [] },
      { name: 'Sizzling Mongolian Beef', price: '$18.50', description: 'Tender beef with scallions on a traditional hot plate', tags: [] },
    ],
  },
  {
    id: 'hibachi',
    name: 'HIBACHI',
    items: [
      { name: 'Hibachi Chicken', price: '$17.00', description: 'Served with soup or salad, vegetables, fried or steamed rice', tags: [] },
      { name: 'Hibachi Steak', price: '$23.00', description: 'Served with soup or salad, vegetables, fried or steamed rice', tags: [] },
      { name: 'Hibachi Shrimp', price: '$24.00', description: 'Served with soup or salad, vegetables, fried or steamed rice', tags: [] },
      { name: 'Hibachi Salmon', price: '$26.00', description: 'Served with soup or salad, vegetables, fried or steamed rice', tags: [] },
      { name: 'Hibachi Chicken & Steak', price: '$28.00', description: 'Served with soup or salad, vegetables, fried or steamed rice', tags: [] },
      { name: 'Hibachi Shrimp, Scallop & Lobster', price: '$54.00', description: 'Served with soup or salad, vegetables, fried or steamed rice', tags: [] },
    ],
  },
  {
    id: 'noodles_rice',
    name: 'NOODLES & RICE',
    items: [
      { name: 'Pad Thai', price: '$13–$21', description: 'Stir-fried thin rice noodles with egg, bean sprouts, peanuts', tags: [] },
      { name: 'Thai Fried Rice', price: '$13–$21', description: 'Jasmine rice with onion, tomato, butter, egg, scallions', tags: [] },
      { name: 'Stir-fry Udon Noodle', price: '$13–$21', description: 'Japanese udon with seasoned vegetables and egg', tags: [] },
      { name: 'Stir-fry Ramen Noodle', price: '$13–$21', description: 'Japanese ramen with seasoned vegetables and egg', tags: [] },
    ],
  },
]

const tagDot = (tag: string) => {
  const colors: Record<string, string> = {
    raw: '#E06B50',
    spicy: '#F4A460',
    vegetarian: '#4ade80',
    popular: '#F4A460',
    "chef's choice": '#D4A574',
    signature: '#D4A574',
  }
  return colors[tag] || '#666'
}

export default function MenuCategories() {
  const [activeTab, setActiveTab] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    gsap.set(el.querySelector('.menu-content'), { opacity: 0, y: 40 })
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: 'top 75%',
        toggleActions: 'play none none none',
      },
    })
    tl.to(el.querySelector('.menu-content'), { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })

    return () => { tl.kill() }
  }, [])

  const handleTabSwitch = (index: number) => {
    if (index === activeTab) return
    const content = contentRef.current
    if (!content) return
    gsap.to(content, {
      opacity: 0,
      duration: 0.15,
      onComplete: () => {
        setActiveTab(index)
        gsap.to(content, { opacity: 1, duration: 0.25, delay: 0.05 })
      },
    })
  }

  const currentItems = categories[activeTab].items

  return (
    <section
      ref={sectionRef}
      id="menu"
      className="relative bg-charcoal"
      style={{ zIndex: 1, padding: '120px 0', borderTop: '1px solid rgba(245, 240, 232, 0.06)', borderBottom: '1px solid rgba(245, 240, 232, 0.06)' }}
    >
      <div className="mx-auto px-6 lg:px-12 menu-content" style={{ maxWidth: '1200px' }}>
        {/* Section label */}
        <div className="text-center mb-4">
          <span className="font-mono-label text-muted-parchment uppercase" style={{ fontSize: '11px', letterSpacing: '0.16em' }}>
            OUR MENU
          </span>
        </div>
        <h2
          className="font-heading text-parchment text-center mb-4"
          style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 400, letterSpacing: '0.01em' }}
        >
          From Traditional to Inventive
        </h2>
        <p className="text-center text-muted-parchment font-body mb-12" style={{ fontSize: '15px', lineHeight: 1.75 }}>
          Every dish tells a story of craftsmanship and passion.
        </p>

        {/* Tab bar */}
        <div className="flex overflow-x-auto scrollbar-hide gap-1 mb-12 border-b border-subtle">
          {categories.map((cat, i) => (
            <button
              key={cat.id}
              onClick={() => handleTabSwitch(i)}
              className="flex-shrink-0 px-5 py-3 font-mono-label transition-all duration-300 whitespace-nowrap"
              style={{
                fontSize: '11px',
                letterSpacing: '0.12em',
                color: i === activeTab ? '#F5F0E8' : 'rgba(245, 240, 232, 0.35)',
                borderBottom: i === activeTab ? '2px solid #F4A460' : '2px solid transparent',
              }}
              onMouseEnter={(e) => {
                if (i !== activeTab) e.currentTarget.style.color = 'rgba(245, 240, 232, 0.6)'
              }}
              onMouseLeave={(e) => {
                if (i !== activeTab) e.currentTarget.style.color = 'rgba(245, 240, 232, 0.35)'
              }}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Menu items grid */}
        <div ref={contentRef} className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0">
          {currentItems.map((item, i) => (
            <div
              key={`${activeTab}-${i}`}
              className="py-5"
              style={{ borderBottom: '1px solid rgba(245, 240, 232, 0.06)' }}
            >
              <div className="flex justify-between items-start mb-1">
                <span className="text-parchment font-body" style={{ fontSize: '15px', fontWeight: 500 }}>
                  {item.name}
                </span>
                <span className="font-mono-label text-amber flex-shrink-0 ml-4" style={{ fontSize: '11px', letterSpacing: '0.12em' }}>
                  {item.price}
                </span>
              </div>
              {item.description && (
                <p className="text-muted-parchment font-body mb-2" style={{ fontSize: '13px', lineHeight: 1.6 }}>
                  {item.description}
                </p>
              )}
              {item.tags.length > 0 && (
                <div className="flex gap-3 items-center">
                  {item.tags.map((tag) => (
                    <div key={tag} className="flex items-center gap-1.5">
                      <span
                        className="inline-block rounded-full"
                        style={{
                          width: '6px',
                          height: '6px',
                          backgroundColor: tagDot(tag),
                        }}
                      />
                      <span className="font-mono-label uppercase" style={{ fontSize: '9px', letterSpacing: '0.1em', color: tagDot(tag) }}>
                        {tag}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
