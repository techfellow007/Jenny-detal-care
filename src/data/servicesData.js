export const SERVICES_CATEGORIES = [
  { id: 'all', label: 'All Services' },
  { id: 'preventive', label: 'Preventive & Hygiene' },
  { id: 'cosmetic', label: 'Cosmetic Dentistry' },
  { id: 'restorative', label: 'Restorative & Implants' },
  { id: 'orthodontics', label: 'Orthodontics & Aligners' },
  { id: 'emergency', label: 'Emergency Care' },
];

export const SERVICES_DATA = [
  {
    id: 'teeth-cleaning',
    title: 'Professional Teeth Cleaning & Scaling',
    category: 'preventive',
    icon: 'Sparkles',
    shortDesc: 'Deep ultrasonic cleaning and polishing to eliminate plaque, tartar, and surface stains.',
    fullDesc: 'Our comprehensive dental prophylaxis removes stubborn calculus and bacterial biofilm that regular brushing misses. Includes scaling, airflow stain removal, fluoride treatment, and oral hygiene instruction.',
    duration: '45 mins',
    priceEstimate: 'Consultation-based pricing',
    popular: true,
    highlights: ['Ultrasonic tartar removal', 'Airflow polish treatment', 'Fluoride enamel protection', 'Painless gentle technology'],
    steps: [
      'Visual oral cavity inspection & digital imaging',
      'Ultrasonic plaque and calculus scaling',
      'High-gloss polishing and enamel fluoridation',
      'Personalized oral care guidance'
    ]
  },
  {
    id: 'teeth-whitening',
    title: 'Laser Teeth Whitening',
    category: 'cosmetic',
    icon: 'Sun',
    shortDesc: 'In-office professional whitening delivering up to 8 shades brighter in a single 60-minute session.',
    fullDesc: 'Get an instantly brighter smile with our medical-grade Philips Zoom laser whitening system. Safe on enamel with built-in desensitizing formulas for zero post-treatment discomfort.',
    duration: '60 mins',
    priceEstimate: 'Call for pricing',
    popular: true,
    highlights: ['Up to 8 shades lighter', 'Single appointment results', 'Enamel-safe desensitizer', 'Includes take-home touchup kit'],
    steps: [
      'Initial shade guide comparison',
      'Gingival barrier gum protection application',
      'Activation of whitening gel with LED light (3-4 cycles)',
      'Desensitizing varnish & post-shade evaluation'
    ]
  },
  {
    id: 'porcelain-veneers',
    title: 'Custom Porcelain Veneers',
    category: 'cosmetic',
    icon: 'Smile',
    shortDesc: 'Ultra-thin custom porcelain shells designed to transform shape, symmetry, and tooth shade.',
    fullDesc: 'Permanent cosmetic transformation crafted by master dental ceramists. Fixes gaps, chips, discoloration, and minor misalignments with natural translucency and stain resistance.',
    duration: '2 Sessions (60 mins each)',
    priceEstimate: 'Customized treatment plan',
    popular: false,
    highlights: ['Stain-resistant ceramics', 'Custom color matching', 'Digital smile design preview', 'Long-lasting 15+ years'],
    steps: [
      '3D Digital smile design consultation',
      'Micro-thin enamel preparation & impressions',
      'Temporary veneer placement',
      'Permanent bonding & margin polishing'
    ]
  },
  {
    id: 'dental-implants',
    title: '3D Guided Dental Implants',
    category: 'restorative',
    icon: 'ShieldCheck',
    shortDesc: 'Permanent, natural-feeling tooth replacements featuring biocompatible titanium posts and custom crowns.',
    fullDesc: 'The gold standard solution for missing teeth. Restores 100% chewing functionality and facial structure support using precision 3D CBCT guided implant placement.',
    duration: '3 - 6 Months (Multi-stage)',
    priceEstimate: 'Personalized quote',
    popular: true,
    highlights: ['98.5% success rate', 'Prevents jaw bone loss', 'Natural look & feel', 'Lifetime durability'],
    steps: [
      '3D CBCT bone density scanning & placement plan',
      'Surgical titanium post placement under local anesthesia',
      'Osseointegration healing period (3-4 months)',
      'Custom porcelain crown attachment'
    ]
  },
  {
    id: 'invisalign',
    title: 'Invisalign® Clear Aligners',
    category: 'orthodontics',
    icon: 'Layers',
    shortDesc: 'Virtually invisible removable aligners that straighten teeth without metal brackets or wires.',
    fullDesc: 'Discreet orthodontic treatment tailored with iTero 3D digital scans. See a 3D preview of your final smile before starting treatment, with removable trays for easy eating and brushing.',
    duration: '6 - 18 Months',
    priceEstimate: 'Treatment plan available',
    popular: true,
    highlights: ['Near-invisible appearance', 'Removable for meals', 'Itero 3D digital scan', 'Fewer clinic check-ups'],
    steps: [
      'iTero 3D digital scanner mapping',
      'Custom aligner series fabrication',
      'Bi-weekly tray progression checkups',
      'Retainer phase for permanent stability'
    ]
  },
  {
    id: 'root-canal',
    title: 'Painless Root Canal Therapy',
    category: 'restorative',
    icon: 'HeartPulse',
    shortDesc: 'Advanced rotary endodontic treatment to save infected teeth and relieve severe pain instantly.',
    fullDesc: 'Modern root canal therapy is completely painless with our micro-endodontic rotary tools and local numbing. We clean infected root pulp, disinfect canals, and seal the tooth permanently.',
    duration: '60 - 90 mins',
    priceEstimate: 'Consultation-based',
    popular: false,
    highlights: ['Immediate pain relief', 'Saves natural tooth structure', 'Microscopic precision', 'Same-day emergency availability'],
    steps: [
      'Digital X-ray diagnosis & precise numbing',
      'Isolation & microscopic pulp access',
      'Rotary canal disinfection & bio-sealing',
      'Structural crown restoration recommendation'
    ]
  },
  {
    id: 'pediatric-dentistry',
    title: 'Gentle Kids & Pediatric Dental Care',
    category: 'preventive',
    icon: 'Heart',
    shortDesc: 'Fun, anxiety-free dental visits for children featuring cavity prevention, sealants, and gentle care.',
    fullDesc: 'Creating positive dental experiences for young patients. Our pediatric approach includes dental sealants, fluoride shields, early space maintainers, and gentle habits coaching.',
    duration: '30 - 45 mins',
    priceEstimate: 'Affordable family care',
    popular: false,
    highlights: ['Child-friendly environment', 'Protective dental sealants', 'Habit & thumb-sucking guidance', 'Reward gifts for every child'],
    steps: [
      'Playful interactive chair introduction',
      'Gentle pediatric cleaning & fluoride application',
      'Pits & fissures sealant protection',
      'Parental oral health guidance'
    ]
  },
  {
    id: 'emergency-dentistry',
    title: 'Same-Day 24/7 Emergency Care',
    category: 'emergency',
    icon: 'Zap',
    shortDesc: 'Immediate relief for broken teeth, severe toothaches, lost crowns, or mouth trauma.',
    fullDesc: 'Dental emergencies shouldn’t wait. We offer priority same-day emergency slots with rapid pain relief, temporary fixes, and urgent surgical interventions.',
    duration: 'Immediate Priority',
    priceEstimate: 'Fast urgent evaluation',
    popular: true,
    highlights: ['Priority same-day slots', 'Instant pain relief medication', 'Emergency extractions & re-bonding', 'Direct phone triage'],
    steps: [
      'Immediate phone priority booking',
      'Diagnostic digital X-ray & pain management',
      'Urgent stabilizing treatment',
      'Comprehensive follow-up plan'
    ]
  }
];
