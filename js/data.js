/**
 * Rare Earth Elements — Catalog, Collections, Cosmic Rituals & Standard Pages Data
 * Brand Palette:
 *   Mahogany #3B1B14 | Antique Gold #B79555 | Lotus Ivory #F4E8D1
 *   Sage #829477     | Olive #65734A        | Blush #E8C9C1
 */

window.REE_DATA = {
  collections: [
    {
      id: 'chakra-oils',
      title: 'Chakra & Wellness Oils',
      shortTitle: 'Chakra Oils',
      skuCount: 7,
      motif: 'lotus',
      image: 'assets/images/line-chakra-oils.jpg',
      objectPosition: 'center center',
      tagline: 'Slow-infused botanical elixirs aligned to subtle energy centres.',
    },
    {
      id: 'body-washes',
      title: 'Planetary Body Washes',
      shortTitle: 'Body Washes',
      skuCount: 5,
      motif: 'saturn',
      image: 'assets/images/line-body-washes.jpg',
      objectPosition: 'center center',
      tagline: 'Cold-processed botanical cleansers inspired by Vedic celestial rhythms.',
    },
    {
      id: 'temple-fragrances',
      title: 'Temple Fragrances',
      shortTitle: 'Fragrances',
      skuCount: 6,
      motif: 'sun',
      image: 'assets/images/line-temple-fragrances.jpg',
      objectPosition: 'center center',
      tagline: 'Alcohol-free attars and sacred resin blends steeped in sandalwood.',
    },
    {
      id: 'diffusers',
      title: 'Diffusers',
      shortTitle: 'Diffusers',
      skuCount: 5,
      motif: 'moon',
      image: 'assets/images/hero-botanical.jpg',
      objectPosition: '76% center',
      tagline: 'Atmospheric botanical blends crafted for quiet mornings and dusk rituals.',
    },
    {
      id: 'detox-kits',
      title: 'Detox Kits',
      shortTitle: 'Detox Kits',
      skuCount: 5,
      motif: 'orbit',
      image: 'assets/images/line-detox-kits.jpg',
      objectPosition: 'center center',
      tagline: 'Curated multi-step apothecary sets for weekend grounding rituals.',
    },
  ],

  cosmicRituals: {
    surya: {
      planet: 'Surya · The Sun',
      title: 'Morning Radiance & Prana Ritual',
      time: '06:30 AM — Dawn Awakening',
      description: 'Inspired by early morning sunlight, Surya blends pair crisp neroli blossom, tulsi distillate, and golden moringa to awaken skin luminosity and set a clear morning intention.',
      image: 'assets/images/line-chakra-oils.jpg',
      steps: [
        '01 · Dry brush gently with raw silk garshana gloves',
        '02 · Warm 5 drops of Manipura Golden Amber Oil before bathing',
        '03 · Cleanse with Surya Citrus & Neroli Body Wash',
      ],
      featuredProductId: 'ree-chk-03',
    },
    chandra: {
      planet: 'Chandra · The Moon',
      title: 'Twilight Stillness & Lunar Unwind',
      time: '08:30 PM — Dusk Sanctuary',
      description: 'Crafted around cooling night-blooming jasmine, pink lotus macerate, and Kannauj rose hydrosols to soften the senses and quiet the evening atmosphere.',
      image: 'assets/images/line-body-washes.jpg',
      steps: [
        '01 · Light or set Vedic Dusk Reed Diffuser twenty minutes prior',
        '02 · Bathe slowly with cooling Soma Lunar Milk Wash',
        '03 · Press Anahata Rose & Lotus Elixir onto damp pulse points',
      ],
      featuredProductId: 'ree-chk-02',
    },
    shani: {
      planet: 'Shani · Saturn',
      title: 'Deep Earth Grounding & Renewal',
      time: 'Sunday — Slow Apothecary Reset',
      description: 'Rooted in wild vetiver (khus), aged Mysore sandalwood, and black sesame, Shani rituals anchor restless travel-weary routines back into earthy calm.',
      image: 'assets/images/line-detox-kits.jpg',
      steps: [
        '01 · Wash away surface build-up with Shani Vetiver & Charcoal Wash',
        '02 · Massage soles and shoulders with Muladhara Earth Root Oil',
        '03 · Dab Kashi Sanctum Sandal Attar before quiet meditation',
      ],
      featuredProductId: 'ree-kit-01',
    },
  },

  products: [
    // 1. Chakra & Wellness Oils
    {
      id: 'ree-chk-01',
      sku: 'REE-OIL-01',
      line: 'chakra-oils',
      lineLabel: 'Chakra & Wellness Oils',
      name: 'Muladhara Earth Root Oil',
      chakraOrPlanet: 'Root Chakra · Earth',
      accentColor: '#8C3B2B',
      price: 1850,
      volume: '100 ml',
      image: 'assets/images/line-chakra-oils.jpg',
      objectPosition: 'center center',
      tags: ['grounding', 'dry'],
      sensoryProfile: 'Warm damp vetiver, roasted cedar bark, and velvety black sesame.',
      keyOils: 'Wild Vetiver Root (Khus), Cold-Pressed Black Sesame, Indian Cedarwood, Ashwagandha Root Extract.',
      ritualUsage: 'Warm 5–6 drops between your palms before a slow evening bath. Massage along the soles of the feet and lower spine with unhurried circular strokes.',
    },
    {
      id: 'ree-chk-02',
      sku: 'REE-OIL-02',
      line: 'chakra-oils',
      lineLabel: 'Chakra & Wellness Oils',
      name: 'Anahata Rose & Lotus Elixir',
      chakraOrPlanet: 'Heart Chakra · Venus',
      accentColor: '#5A7D62',
      price: 2250,
      volume: '50 ml',
      image: 'assets/images/hero-botanical.jpg',
      objectPosition: '28% center',
      tags: ['calm', 'sensitive'],
      sensoryProfile: 'Dewy Kannauj rose petals layered over delicate pink lotus and sweet almond.',
      keyOils: 'Kannauj Damask Rose, Sacred Pink Lotus Macerate, Kashmiri Saffron, Sweet Almond Oil.',
      ritualUsage: 'Press 3 drops gently onto damp skin after misting, breathing in the floral heart notes slowly for three calm cycles.',
    },
    {
      id: 'ree-chk-03',
      sku: 'REE-OIL-03',
      line: 'chakra-oils',
      lineLabel: 'Chakra & Wellness Oils',
      name: 'Manipura Golden Amber Oil',
      chakraOrPlanet: 'Solar Plexus · Sun',
      accentColor: '#C88A2B',
      price: 1950,
      volume: '100 ml',
      image: 'assets/images/line-chakra-oils.jpg',
      objectPosition: 'center 30%',
      tags: ['radiance', 'balanced'],
      sensoryProfile: 'Sunlit sweet orange rind, warm turmeric leaf, and golden cardamom spice.',
      keyOils: 'Cold-Pressed Moringa, Wild Turmeric Leaf, Green Cardamom, Mandarin Peel Oil.',
      ritualUsage: 'Ideal for morning abhyanga rituals prior to warm bathing to awaken skin luminosity and sensory warmth.',
    },

    // 2. Planetary Body Washes
    {
      id: 'ree-bdy-01',
      sku: 'REE-WSH-01',
      line: 'body-washes',
      lineLabel: 'Planetary Body Washes',
      name: 'Soma Lunar Milk Wash',
      chakraOrPlanet: 'Chandra · Moon',
      accentColor: '#7E8E9F',
      price: 1450,
      volume: '250 ml',
      image: 'assets/images/line-body-washes.jpg',
      objectPosition: 'center center',
      tags: ['calm', 'sensitive', 'dry'],
      sensoryProfile: 'Cool night-blooming jasmine, creamy oat, and gentle white sandalwood.',
      keyOils: 'Chamomile Hydrosol, Night Jasmine (Raat Rani), Kokum Butter Extract, Colloidal Oat.',
      ritualUsage: 'Lather onto wet skin during evening showers; let the cool lunar aroma settle before rinsing with lukewarm water.',
    },
    {
      id: 'ree-bdy-02',
      sku: 'REE-WSH-02',
      line: 'body-washes',
      lineLabel: 'Planetary Body Washes',
      name: 'Surya Citrus & Neroli Wash',
      chakraOrPlanet: 'Surya · Sun',
      accentColor: '#D4902A',
      price: 1490,
      volume: '250 ml',
      image: 'assets/images/line-body-washes.jpg',
      objectPosition: 'center 25%',
      tags: ['radiance', 'balanced'],
      sensoryProfile: 'Crisp bitter orange blossom, crushed curry leaf, and sun-warmed bergamot.',
      keyOils: 'Neroli Blossom Water, Soapnut (Reetha) Infusion, Sweet Orange, Tulsi Distillate.',
      ritualUsage: 'Use in morning bathing rituals to leave skin softly cleansed, refreshed, and lightly scented with sunlit botanicals.',
    },
    {
      id: 'ree-bdy-03',
      sku: 'REE-WSH-03',
      line: 'body-washes',
      lineLabel: 'Planetary Body Washes',
      name: 'Shani Vetiver & Charcoal Wash',
      chakraOrPlanet: 'Shani · Saturn',
      accentColor: '#484B6A',
      price: 1550,
      volume: '250 ml',
      image: 'assets/images/line-body-washes.jpg',
      objectPosition: 'center 70%',
      tags: ['grounding', 'balanced'],
      sensoryProfile: 'Smoky frankincense resin, earthy patchouli leaf, and mineral rain.',
      keyOils: 'Activated Bamboo Charcoal, Aged Patchouli, Vetiver Hydrosol, Shikakai Extract.',
      ritualUsage: 'Massage briskly over shoulders and back after travel or long days to wash away surface build-up and feel grounded.',
    },

    // 3. Temple Fragrances
    {
      id: 'ree-frg-01',
      sku: 'REE-ATT-01',
      line: 'temple-fragrances',
      lineLabel: 'Temple Fragrances',
      name: 'Kashi Sanctum Sandal Attar',
      chakraOrPlanet: 'Jupiter · Brihaspati',
      accentColor: '#B8893A',
      price: 2850,
      volume: '12 ml',
      image: 'assets/images/line-temple-fragrances.jpg',
      objectPosition: 'center center',
      tags: ['grounding', 'space'],
      sensoryProfile: 'Creamy aged Mysore sandalwood, temple marigold, and sacred camphor mist.',
      keyOils: 'Mysore Sandalwood Base, Tagetes (Marigold) Absolute, Frankincense Tears, Saffron.',
      ritualUsage: 'Dab one drop onto inner wrists and behind the ears using the glass dip-wand before meditation or evening gatherings.',
    },
    {
      id: 'ree-frg-02',
      sku: 'REE-ATT-02',
      line: 'temple-fragrances',
      lineLabel: 'Temple Fragrances',
      name: 'Mitti & Monsoon Rain Attar',
      chakraOrPlanet: 'Saturn · Earth',
      accentColor: '#6E7C64',
      price: 2450,
      volume: '12 ml',
      image: 'assets/images/line-temple-fragrances.jpg',
      objectPosition: 'center 28%',
      tags: ['calm', 'space'],
      sensoryProfile: 'First monsoon rain on sun-baked terracotta, white lotus, and soft musk mallow.',
      keyOils: 'Traditional Kannauj Mitti Distillate, White Lotus, Ambrette Seed, Aged Sandalwood.',
      ritualUsage: 'Apply sparingly to pulse points; the warm earthiness evolves delicately over 6–8 hours.',
    },
    {
      id: 'ree-frg-03',
      sku: 'REE-ATT-03',
      line: 'temple-fragrances',
      lineLabel: 'Temple Fragrances',
      name: 'Champaka Dawn Roll-On',
      chakraOrPlanet: 'Venus · Shukra',
      accentColor: '#C98A82',
      price: 2150,
      volume: '15 ml',
      image: 'assets/images/line-temple-fragrances.jpg',
      objectPosition: 'center 68%',
      tags: ['radiance', 'sensitive'],
      sensoryProfile: 'Golden champa blossoms, honeyed jasmine sambac, and warm vanilla bean.',
      keyOils: 'Golden Champa Absolute, Jasmine Sambac, Fractionated Jojoba Carrier, Benzoin Resin.',
      ritualUsage: 'Glide across collarbones and wrists for a soft botanical veil throughout the day.',
    },

    // 4. Diffusers
    {
      id: 'ree-dif-01',
      sku: 'REE-DIF-01',
      line: 'diffusers',
      lineLabel: 'Diffusers',
      name: 'Vedic Dusk Reed Diffuser',
      chakraOrPlanet: 'Moon · Twilight',
      accentColor: '#6E5278',
      price: 2650,
      volume: '180 ml',
      image: 'assets/images/hero-botanical.jpg',
      objectPosition: '76% center',
      tags: ['calm', 'space'],
      sensoryProfile: 'Sacred loban resin, wild lavender spike, and warm cedarwood smoke.',
      keyOils: 'Boswellia Serrata (Loban), Himalayan Cedar, Wild Lavender, Botanical Diffuser Base.',
      ritualUsage: 'Place 5 rattan reeds into the ceramic vessel in your living space or study; flip reeds weekly to refresh the quiet aroma.',
    },
    {
      id: 'ree-dif-02',
      sku: 'REE-DIF-02',
      line: 'diffusers',
      lineLabel: 'Diffusers',
      name: 'Prana Morning Temple Blend',
      chakraOrPlanet: 'Sun · Prana',
      accentColor: '#C88A2B',
      price: 1650,
      volume: '30 ml',
      image: 'assets/images/hero-botanical.jpg',
      objectPosition: '46% center',
      tags: ['radiance', 'space'],
      sensoryProfile: 'Fresh crushed tulsi leaves, lemongrass dew, and crisp camphorwood.',
      keyOils: 'Rama Tulsi Essential Oil, Cochin Lemongrass, Eucalyptus Radiata, Sweet Basil.',
      ritualUsage: 'Add 6–8 drops to a brass water-bowl diffuser or ceramic tealight burner at sunrise.',
    },
    {
      id: 'ree-dif-03',
      sku: 'REE-DIF-03',
      line: 'diffusers',
      lineLabel: 'Diffusers',
      name: 'Sacred Cedar & Rose Mist Diffuser',
      chakraOrPlanet: 'Heart · Space',
      accentColor: '#7A917B',
      price: 2790,
      volume: '180 ml',
      image: 'assets/images/hero-botanical.jpg',
      objectPosition: '68% center',
      tags: ['grounding', 'space'],
      sensoryProfile: 'Velvet rosewood, pale geranium, and mossy Himalayan oak.',
      keyOils: 'Deodar Cedar, Rose Geranium, Oakmoss Accord, Cold-Pressed Botanical Solvent.',
      ritualUsage: 'Position near an entryway or reading corner to anchor the room with calm botanical warmth.',
    },

    // 5. Detox Kits
    {
      id: 'ree-kit-01',
      sku: 'REE-KIT-01',
      line: 'detox-kits',
      lineLabel: 'Detox Kits',
      name: 'Sattvic Weekend Ritual Box',
      chakraOrPlanet: 'Full Alignment Set',
      accentColor: '#65734A',
      price: 4200,
      volume: '4-Piece Set',
      image: 'assets/images/line-detox-kits.jpg',
      objectPosition: 'center center',
      tags: ['grounding', 'calm', 'dry'],
      sensoryProfile: 'A complete progression from earthy vetiver warmth to cool lotus serenity.',
      keyOils: 'Includes Muladhara Oil (50 ml), Soma Wash (100 ml), Kansa Wand, and Brass Oil Spoon.',
      ritualUsage: 'Set aside 30 unhurried minutes on Sunday evening: dry brush, warm oil massage, and a soothing lunar rinse.',
    },
    {
      id: 'ree-kit-02',
      sku: 'REE-KIT-02',
      line: 'detox-kits',
      lineLabel: 'Detox Kits',
      name: 'Solar Renewal Apothecary Kit',
      chakraOrPlanet: 'Sun & Mercury Set',
      accentColor: '#B79555',
      price: 3850,
      volume: '3-Piece Set',
      image: 'assets/images/line-detox-kits.jpg',
      objectPosition: 'center 30%',
      tags: ['radiance', 'balanced'],
      sensoryProfile: 'Zesty botanical citrus paired with turmeric glow and uplifting temple herbs.',
      keyOils: 'Includes Manipura Golden Oil (50 ml), Surya Body Wash (100 ml), and Raw Silk Garshana Gloves.',
      ritualUsage: 'Follow the morning 3-step sequence: gentle silk exfoliation, sunlit oil infusion, and warm botanical cleanse.',
    },
    {
      id: 'ree-kit-03',
      sku: 'REE-KIT-03',
      line: 'detox-kits',
      lineLabel: 'Detox Kits',
      name: 'Celestial Sleep Sanctuary Kit',
      chakraOrPlanet: 'Moon & Saturn Set',
      accentColor: '#5B5F82',
      price: 3950,
      volume: '3-Piece Set',
      image: 'assets/images/line-detox-kits.jpg',
      objectPosition: 'center 70%',
      tags: ['calm', 'space', 'sensitive'],
      sensoryProfile: 'Soft jasmine dusk, cedarwood stillness, and comforting rose hydrosol.',
      keyOils: 'Includes Vedic Dusk Mini Diffuser (80 ml), Anahata Elixir (30 ml), and Cotton Eye Pillow.',
      ritualUsage: 'Diffuse in the bedroom 20 minutes before rest and press two drops of floral elixir into pulse points.',
    },
  ],

  standardPages: {
    about: {
      title: 'About Rare Earth Elements',
      subtitle: 'Rooted in Vedic Wisdom. Born of the Earth.',
      html: `
        <p><strong>Rare Earth Elements</strong> is a homegrown Indian Ayurvedic skincare and botanical fragrance house crafted for unhurried daily rituals. Every formulation begins with whole-plant macerations, cold-pressed oils, and traditional Kannauj-inspired distillations.</p>
        <p>Rather than chasing fast trends, our apothecary honours the quiet rhythm of nature—pairing time-tested Vedic botanicals with subtle celestial symbolism (Sun, Moon, and Saturn motifs) to turn everyday self-care into a grounded, sensory pause.</p>
        <ul>
          <li><strong>Pure Botanicals:</strong> Small-batch cold-pressed oils, hydrosols, and alcohol-free attars.</li>
          <li><strong>Honest Guardrails:</strong> We celebrate traditional sensory care and skin nourishment without unverified medical or clinical claims.</li>
          <li><strong>Crafted in India:</strong> Sourced thoughtfully from Indian growers, ceramicists, and brass artisans.</li>
        </ul>
      `,
    },
    contact: {
      title: 'Contact & Personal Consultations',
      subtitle: 'We love helping you find your ritual.',
      html: `
        <p>Whether you are exploring chakra oils for the first time or looking for thoughtful gifting sets, our founder and apothecary desk are happy to guide you.</p>
        <ul>
          <li><strong>Concierge Email:</strong> care@rareearthelements.in</li>
          <li><strong>WhatsApp Ritual Desk:</strong> +91 80824 74043 (Mon–Sat, 10:00 AM – 6:30 PM IST)</li>
          <li><strong>Studio Address:</strong> Rare Earth Elements Botanical Studio, India</li>
        </ul>
        <p>Prefer personal guidance? Use our <em>"Not Sure Where to Start?"</em> Guided Discovery form on the homepage to receive tailored ritual notes directly on WhatsApp or email.</p>
      `,
    },
    shipping: {
      title: 'Shipping & Returns',
      subtitle: 'Carefully packed in recyclable amber glass and cushioned linen boxes.',
      html: `
        <ul>
          <li><strong>Dispatch Time:</strong> Orders are dispatched within 24–48 business hours from our studio.</li>
          <li><strong>Delivery Across India:</strong> Standard delivery takes 3–6 business days depending on your pin code.</li>
          <li><strong>Complimentary Shipping:</strong> Available on ritual orders above ₹2,500.</li>
          <li><strong>Damaged or Incorrect Items:</strong> Because our botanicals are small-batch apothecary blends, we accept returns or immediate replacements within 7 days of delivery if a bottle arrives damaged or sealed items are incorrect. Simply share an unboxing photo via WhatsApp or email.</li>
        </ul>
      `,
    },
    privacy: {
      title: 'Privacy Policy',
      subtitle: 'Respecting your quiet trust.',
      html: `
        <p>Rare Earth Elements collects only the information needed to respond to your ritual consultations, prepare orders, and share updates you explicitly opt into.</p>
        <ul>
          <li>Your skin/ritual preferences submitted via the Guided Discovery form are used solely to recommend botanical blends and respond via your chosen channel (WhatsApp or email).</li>
          <li>We never sell or rent customer contact details to third parties.</li>
          <li>For Option B online checkouts, payments are processed securely through PCI-compliant Razorpay/UPI gateways—card or UPI credentials are never stored on our servers.</li>
        </ul>
      `,
    },
    terms: {
      title: 'Terms of Service',
      subtitle: 'Guidelines for using rareearthelements.in.',
      html: `
        <p>Welcome to <strong>Rare Earth Elements</strong>. By browsing this website or placing an enquiry/order, you agree to the following terms:</p>
        <ul>
          <li><strong>Botanical Care Notice:</strong> Our oils, body washes, fragrances, and diffusers are cosmetic and aromatic self-care formulations designed for external/ritual use only. They are not intended to diagnose, treat, cure, or prevent any medical condition. Always perform a patch test before first use.</li>
          <li><strong>Pricing & GST:</strong> All listed prices are in Indian Rupees (INR) and inclusive of applicable taxes where specified.</li>
          <li><strong>Intellectual Property:</strong> All brand motifs, photography, and copy remain the sole property of Rare Earth Elements.</li>
        </ul>
      `,
    },
  },
};
