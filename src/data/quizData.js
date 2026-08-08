export const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "What is your main dental goal today?",
    options: [
      { label: "Brighter, whiter smile for an event", value: "whitening", icon: "Sparkles" },
      { label: "Straighten crooked or gapped teeth", value: "aligners", icon: "Layers" },
      { label: "Replace missing tooth / permanent fix", value: "implants", icon: "ShieldCheck" },
      { label: "Pain relief / urgent cavity care", value: "pain", icon: "HeartPulse" },
      { label: "Routine check-up & professional cleaning", value: "routine", icon: "Smile" }
    ]
  },
  {
    id: 2,
    question: "How long has it been since your last dental visit?",
    options: [
      { label: "Less than 6 months", value: "recent" },
      { label: "6 - 12 months ago", value: "year" },
      { label: "1 - 3 years ago", value: "few_years" },
      { label: "Over 3 years ago / I'm anxious", value: "long_time" }
    ]
  },
  {
    id: 3,
    question: "Do you experience any tooth sensitivity or discomfort?",
    options: [
      { label: "No sensitivity, feeling great!", value: "none" },
      { label: "Mild sensitivity to cold/hot drinks", value: "mild" },
      { label: "Frequent aching or sharp pain", value: "severe" },
      { label: "Gums bleed during brushing", value: "gums" }
    ]
  }
];

export const RECOMMENDATIONS = {
  whitening: {
    title: "Laser Teeth Whitening & Cosmetic Touch-up",
    badge: "Cosmetic Match",
    description: "Based on your goal for a radiant smile, our 60-minute Laser Whitening can lighten your shade up to 8 levels safely.",
    serviceId: "teeth-whitening",
    doctorId: "dr-preeti-kaushal"
  },
  aligners: {
    title: "Invisalign® Clear Aligners Consultation",
    badge: "Orthodontic Match",
    description: "Invisalign clear aligners offer a comfortable, removable solution to straighten gapped or crooked teeth discreetly.",
    serviceId: "invisalign",
    doctorId: "dr-preeti-kaushal"
  },
  implants: {
    title: "3D Guided Dental Implant Assessment",
    badge: "Restorative Match",
    description: "Our 3D CBCT guided implants restore full function, root stability, and natural aesthetic for missing teeth.",
    serviceId: "dental-implants",
    doctorId: "dr-preeti-kaushal"
  },
  pain: {
    title: "Priority Urgent Care & Pain Relief",
    badge: "Priority Emergency Match",
    description: "We offer immediate same-day priority appointments to diagnose the root cause and provide instant pain relief.",
    serviceId: "emergency-dentistry",
    doctorId: "dr-preeti-kaushal"
  },
  routine: {
    title: "Comprehensive Prophylaxis & Enamel Polish",
    badge: "Preventive Care Match",
    description: "Keep your enamel strong and gums healthy with ultrasonic scaling, airflow stain removal, and digital X-ray screening.",
    serviceId: "teeth-cleaning",
    doctorId: "dr-preeti-kaushal"
  }
};
