import { NicheConfig, CROAnnotation } from './types';

export const NICHES: Record<string, NicheConfig> = {
  hvac: {
    id: 'hvac',
    businessName: 'Apex Air & Heating',
    tagline: 'Reliable HVAC Repair & Smart Climate Systems',
    valueProp: 'Unbeatable home temperature within 2 hours. Over 2,400+ local families trust our same-day expert repairs with a 100% money-back guarantee.',
    primaryColor: 'sky-600',
    accentColor: 'orange-500',
    heroBgClass: 'from-blue-900/10 via-slate-900/5 to-transparent',
    phoneNumber: '(800) 555-7945',
    guaranteeText: 'If we are late, your diagnostic visit is absolutely FREE.',
    ratingScore: '4.9',
    reviewCount: 2419,
    featuredServices: [
      {
        id: 'hvac-ac-repair',
        title: 'Emergency AC Restoration',
        description: 'Blowing warm air or making strange noises? Our certified specialists resolve compressor, thermostat, and coolant leakages immediately.',
        priceStart: 89,
        benefits: ['Complete diagnostic report', 'Licensed, background-checked tech', 'All replacement parts carry a 2-year warranty'],
        iconName: 'Wind'
      },
      {
        id: 'hvac-furnace',
        title: 'Precision Furnace Tune-Up',
        description: 'Ensure safe operation, prevent costly midnight failures, and optimize thermal efficiency for the cold months ahead.',
        priceStart: 95,
        benefits: ['Carbon monoxide safety check', 'Multi-point combustion analysis', 'Extended system lifespan guaranteed'],
        iconName: 'Flame'
      },
      {
        id: 'hvac-indoor-air',
        title: 'Whole-Home Air Purification',
        description: 'Eradicate 99.7% of bacteria, pet dander, and respiratory allergens using whole-house HEPA and UV sanitizing solutions.',
        priceStart: 299,
        benefits: ['Reduces seasonal asthma/allergies', 'Direct filtration system hookup', 'Active odor elimination'],
        iconName: 'Sparkles'
      }
    ],
    trustPoints: [
      'NATE-Certified Elite Technicians',
      'No Hidden Fees - Upfront Flat-Rate Pricing',
      'Fully Bonded, Insured & Local Family Owned'
    ],
    faqs: [
      {
        question: 'How quickly can your technicians arrive?',
        answer: 'We guarantee a 2-hour arrival window for all confirmed emergency calls. If we fail to show up in that window, your diagnostic call out is completely free.'
      },
      {
        question: 'Is there a warranty on your repairs?',
        answer: 'Every single repair is backed by a 2-year, no-questions-asked warranty on both parts and craftsmanship.'
      },
      {
        question: 'What does your diagnosis fee include?',
        answer: 'Our transparent flat fee includes travel to your property, a full inspection of the issue by a licensed tech, and a guaranteed written quote detailing repair options before work starts.'
      }
    ]
  },
  plumbing: {
    id: 'plumbing',
    businessName: 'Precision Plumbing Professionals',
    tagline: 'Rapid Sink, Drain & Emergency Water Line Repair',
    valueProp: 'We stop any leak in under 90 minutes. Transparent, certified plumbers offering flat-rate pricing to rescue your home from catastrophic water damage.',
    primaryColor: 'emerald-650',
    accentColor: 'blue-500',
    heroBgClass: 'from-emerald-900/10 via-slate-900/5 to-transparent',
    phoneNumber: '(800) 555-4122',
    guaranteeText: 'Clean Property Promise: If our plumbers leave a trace of dirt, we clean your entire home.',
    ratingScore: '4.8',
    reviewCount: 1845,
    featuredServices: [
      {
        id: 'plumbing-drain-clearing',
        title: 'High-Power Drain Clearing',
        description: 'Stubborn clogs in your kitchen or bathroom? We use specialized hydro-jetters and camera inspection to clear lines completely.',
        priceStart: 79,
        benefits: ['Free camera line inspection included', 'Biodegradable system treatment', 'Prevents recurring main-line blockages'],
        iconName: 'Droplet'
      },
      {
        id: 'plumbing-water-heater',
        title: 'Water Heater Installation & Repair',
        description: 'Restoring instant comfort. From traditional tanks to energy-efficient tankless options with long-term guarantees.',
        priceStart: 189,
        benefits: ['Expert pressure check', 'Anti-sediment flush included', 'Eco-friendly disposal of old heater'],
        iconName: 'Thermometer'
      },
      {
        id: 'plumbing-leak-detection',
        title: 'No-Destruct Leak Detection',
        description: 'Sensing hidden water leaks behind drywall or concrete without unnecessary destruction to your beautiful home.',
        priceStart: 120,
        benefits: ['Acoustic ultrasonic tracing', 'Thermal imaging tech on site', 'Avoids expensive drywall replacement'],
        iconName: 'ScanEye'
      }
    ],
    trustPoints: [
      'Master Plumber Board Certified',
      'Clean Boots, Clean Floors Guarantee',
      'Fixed Pricing Before Any Tool is Touched'
    ],
    faqs: [
      {
        question: 'Does your plumber charge by the hour?',
        answer: 'Never. We charge a flat, pre-approved rate based on the job type. You will know exactly what the job costs down to the last penny before any work begins, eliminating surprise surcharges.'
      },
      {
        question: 'What is a "Clean Property Promise"?',
        answer: 'Our techs wear medical-grade protective shoe covers and lay customized dust sheets across every path. If we leave any mud or dust on your floors, we pay for a professional home cleaning service.'
      },
      {
        question: 'Are your emergency services extra?',
        answer: 'We maintain dedicated emergency standby trucks 24/7. Pricing variables are always discussed on the phone beforehand with no predatory upcharging.'
      }
    ]
  },
  electrical: {
    id: 'electrical',
    businessName: 'SparkyElite Electrical',
    tagline: 'Expert Home Electrical Panel Upgrades & EV Chargers',
    valueProp: 'Safe, code-compliant home electrical system upgrades. Prevent fire hazards and equip your home with next-gen EV charging capability today.',
    primaryColor: 'amber-500',
    accentColor: 'indigo-500',
    heroBgClass: 'from-amber-900/10 via-slate-900/5 to-transparent',
    phoneNumber: '(800) 555-8833',
    guaranteeText: 'Double-Checked Safety Guarantee: Zero-fault lifetime warranty on all panels.',
    ratingScore: '4.95',
    reviewCount: 3108,
    featuredServices: [
      {
        id: 'electrical-panel',
        title: '200-Amp Smart Panel Upgrade',
        description: 'Replace dangerous, outdated breakers with smart, robust panels. Essential for modern high-power heating systems and solar expansion.',
        priceStart: 1450,
        benefits: ['Whole-house surge protections', 'Smart energy output monitoring', 'Full local municipal permitting handled'],
        iconName: 'Zap'
      },
      {
        id: 'electrical-ev-charger',
        title: 'Rapid Level-2 EV Charger Outlet',
        description: 'Say goodbye to slow 110V charging. Power your Tesla, Rivian, or any electric car up to 8x faster in the safety of your garage.',
        priceStart: 499,
        benefits: ['Universal adapter installation', 'Industrial load balancing check', 'Overcurrent protection integration'],
        iconName: 'BatteryCharging'
      },
      {
        id: 'electrical-safety-inspection',
        title: 'Whole-Home Thermal Safety Audit',
        description: 'Checking wire degradation and overloaded routes using advanced infrared cameras to prevent fire or outage risks.',
        priceStart: 150,
        benefits: ['Detailed physical load breakdown', 'Loose connection tightening on-spot', 'Insurance-approved safety certificate'],
        iconName: 'ShieldAlert'
      }
    ],
    trustPoints: [
      'Licensed Master Electricians Only',
      'All Installs Exceed Local Building Codes',
      'Detailed Digital Safety Inspection Reports'
    ],
    faqs: [
      {
        question: 'Is my existing service panel safe for EV charging?',
        answer: 'Most homes with 100-amp panels require a load calculation. Our high-resolution thermal audit identifies if your panel is safe for high-demand Level 2 car charging.'
      },
      {
        question: 'Are smart panels worth the initial investment?',
        answer: 'Absolutely. Smart panels allow you to monitor power usage down to the individual circuit level, lower your electric utilities, and seamlessly manage battery power and solar arrays.'
      },
      {
        question: 'How long does a typical panel upgrade take?',
        answer: 'A standard upgrade takes 4 to 8 hours. We handle all pre-coordination with your utility provider and file all city permits so your power downtime is kept beneath 4 hours.'
      }
    ]
  }
};

export const ANNOTATIONS: Record<string, CROAnnotation[]> = {
  home: [
    {
      id: 'ann-phone',
      selectorId: 'header-cta',
      title: 'Action-Heavy Header CTA',
      description: 'Placed at the top-right — the highest-frequency scanning path. Displaying phone numbers clearly satisfies the highest urgency users who need instantaneous emergency bookings with zero navigation hassle.',
      type: 'urgency',
      impactScore: '+15%'
    },
    {
      id: 'ann-primary-cta',
      selectorId: 'hero-ctr-form',
      title: 'Immediate Above-The-Fold Micro-Form',
      description: 'Instead of forcing visitors into a deep menu, a simple high-contrast ZIP code input and service select allows immediate interactive start. It triggers action momentum, dropping bounce rates significantly.',
      type: 'friction',
      impactScore: '+25%'
    },
    {
      id: 'ann-trust-signals',
      selectorId: 'trust-hero-bar',
      title: 'In-Context Social Proof',
      description: 'Positioning real rating scores (Google, Yelp) right next to or below the primary headline defuses risk and fosters immediate credibility with customers with zero cognitive load.',
      type: 'social-proof',
      impactScore: '+20%'
    }
  ],
  service: [
    {
      id: 'ann-price-transparency',
      selectorId: 'price-card',
      title: 'Explicit Price Decentering & Guarantees',
      description: 'Local services have notorious hidden pricing anxiety. Providing clear starting prices paired with comprehensive warranties shifts the user focus from cost to safe, predictable outcomes.',
      type: 'trust',
      impactScore: '+25%'
    },
    {
      id: 'ann-interactive-before-after',
      selectorId: 'slider-interactive',
      title: 'Visual Proof (Before & After Slider)',
      description: 'Seeing is believing. An interactive layout allowing users to physically scrub before-and-after imagery acts as an experiential proof-point that cements quality expectation.',
      type: 'clarity',
      impactScore: '+15%'
    }
  ],
  contact: [
    {
      id: 'ann-form-wizard',
      selectorId: 'multistep-form',
      title: 'Psychological Progress Progressive Disclosure',
      description: 'Long forms create high friction. By introducing a multi-step wizard showing clear progress steps, users experience the endowed-progress effect, massively increasing lead completion rates.',
      type: 'friction',
      impactScore: '+20%'
    },
    {
      id: 'ann-privacy-seal',
      selectorId: 'privacy-seal-id',
      title: 'Data Safety Affirmation',
      description: 'Placing a plain-language guarantee right below the submit button (\'We respect your inbox — zero spam, ever\') eases privacy concerns and boosts button submission rates.',
      type: 'trust',
      impactScore: '+10%'
    }
  ]
};
