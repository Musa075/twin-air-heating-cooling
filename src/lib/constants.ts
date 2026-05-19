export const BUSINESS_INFO = {
  name: "Twin Air Heating and Cooling",
  phone: "(877) 894-6247",
  phoneRaw: "+18778946247",
  address: "3812 Judge Lott Rd, Lenox, GA 31637",
  email: "service@twinairheatingcooling.com",
  rating: 4.2,
  reviewsCount: 48,
  hours: "24/7 Emergency Service Available",
  officeHours: "Mon-Sun: 8:00 AM - 8:00 PM",
  googleMapsUrl: "https://www.google.com/maps/place/Twin+Air+Heating+and+Cooling/@31.2632909,-83.4014331,17z",
  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3410.4628181246712!2d-83.40143309999999!3d31.263290899999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88ee119ab556481d%3A0xd238b2f3eb675c87!2sTwin%20Air%20Heating%20and%20Cooling!5e0!3m2!1sen!2s!4v1779202446824!5m2!1sen!2s",
};

export const HERO_IMAGES = {
  home: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1920&q=80", // HVAC technician working
  about: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=80", // Team / engineer
  services: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1920&q=80", // Mechanical / HVAC equipment
  financing: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1920&q=80", // Modern bright home / keys
  reviews: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1920&q=80", // Happy home living room
  contact: "https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&w=1920&q=80", // Helpdesk / phone support
};

export const SERVICES = [
  {
    id: "ac-repair",
    title: "AC Repair",
    description: "Fast diagnostics and premium repairs for all air conditioner makes and models.",
    longDescription: "When your air conditioner breaks down in the sweltering Georgia heat, you need reliable help fast. Twin Air Heating and Cooling offers 24/7 emergency AC repair services. Our experienced, licensed technicians quickly diagnose issues, provide upfront pricing, and perform durable repairs using high-quality parts to restore your cooling immediately.",
    icon: "Wind",
    image: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&w=1200&q=80",
    features: ["Thermostat Calibration", "Refrigerant Leak Detection", "Compressor Repairs", "Blower Motor Replacements"],
  },
  {
    id: "ac-installation",
    title: "AC Installation",
    description: "Energy-efficient cooling systems customized for your home and budget.",
    longDescription: "Upgrading to a modern, energy-efficient air conditioning system can save you hundreds on utility bills. We offer custom AC installations, assessing your home's layout to recommend the ideal size and system. We feature premium brands, sound-dampening technology, and professional installation that guarantees optimal performance from day one.",
    icon: "Cooling",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80",
    features: ["Energy Star Certified Units", "Custom Duct Design", "Zoned Cooling Systems", "Complete System Upgrades"],
  },
  {
    id: "heating-repair",
    title: "Heating Repair",
    description: "Professional heating diagnostics to keep your home warm and cozy during cold snaps.",
    longDescription: "Don't get left in the cold. When your heater is blowing cool air or making strange noises, our experienced technicians will resolve it. We repair heat pumps, gas furnaces, electric heaters, and thermostats. With fully stocked service vans, we complete most heating repairs on the same day.",
    icon: "Flame",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    features: ["Ignition System Repairs", "Heat Exchanger Inspection", "Thermostat Replacements", "Safety Switch Audits"],
  },
  {
    id: "furnace-services",
    title: "Furnace Services",
    description: "Expert furnace installation and maintenance for dependable winter warmth.",
    longDescription: "Whether installing a high-efficiency gas furnace or performing a critical seasonal tune-up, Twin Air is the name Lenox trusts. Regular furnace maintenance prevents unexpected shutdowns, lowers utility bills, and ensures your combustion exhaust is venting safely. We install modern furnaces built to last.",
    icon: "Cpu",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80",
    features: ["Gas Leak Audits", "Carbon Monoxide Testing", "Filter Replacements", "Burner Assembly Tuning"],
  },
  {
    id: "heat-pump-services",
    title: "Heat Pump Services",
    description: "Eco-friendly, all-in-one heating and cooling solutions for year-round efficiency.",
    longDescription: "Heat pumps offer a highly efficient alternative to traditional furnaces and ACs by moving heat rather than generating it. Twin Air specializes in heat pump installation, repairs, and seasonal maintenance. Keep your home comfortable through hot summers and chilly winters with a single, highly optimized unit.",
    icon: "RefreshCw",
    image: "https://images.unsplash.com/photo-1605647540924-852290f6b0d5?auto=format&fit=crop&w=1200&q=80",
    features: ["Reversing Valve Diagnostics", "Defrost Board Repair", "Compressor Tuning", "Ductless Mini-Split Options"],
  },
  {
    id: "preventive-maintenance",
    title: "Preventive Maintenance",
    description: "Join our Comfort Club for seasonal checkups, priority scheduling, and exclusive discounts.",
    longDescription: "HVAC systems are a major investment. Protect yours with the Twin Air Preventive Maintenance plan. Members receive spring and fall tune-ups, a 15% discount on parts and repairs, priority dispatching, and peace of mind knowing minor issues are caught before they turn into expensive emergency failures.",
    icon: "ShieldCheck",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
    features: ["Bi-Annual Inspections", "15% Parts Discount", "No Emergency Trip Fees", "Priority Service Scheduling"],
  },
  {
    id: "indoor-air-quality",
    title: "Indoor Air Quality",
    description: "Breathe easier with advanced air purifiers, humidifiers, and high-efficiency filtration.",
    longDescription: "The air inside your home can be up to 5 times more polluted than outdoor air. We install state-of-the-art indoor air quality systems, including UV air sanitizers, HEPA filtration, whole-house dehumidifiers, and electronic air cleaners. Reduce allergens, dust, mold spores, and pet dander today.",
    icon: "Sparkles",
    image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1200&q=80",
    features: ["UV Air Sanitizers", "Whole-House Dehumidifiers", "HEPA Filter Upgrades", "Media Filter Installations"],
  },
  {
    id: "emergency-hvac",
    title: "Emergency HVAC Service",
    description: "24/7 emergency response for critical air conditioning and heating issues.",
    longDescription: "HVAC emergencies don't wait for convenient business hours. When temperatures soar or plunge and your system fails, call Twin Air immediately. Our emergency response team is available 24/7, 365 days a year, to handle residential and commercial HVAC failures throughout Lenox and surrounding areas.",
    icon: "AlertTriangle",
    image: "https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&w=1200&q=80",
    features: ["24/7 Dispatching", "No Hidden After-Hours Fees", "Rapid Response Guarantee", "All Major Brands Serviced"],
  },
];

export const SERVICE_AREAS = [
  { name: "Lenox", zip: "31637", desc: "Our home base. Providing premier HVAC repair, tune-ups, and complete system retrofits." },
  { name: "Tifton", zip: "31793", desc: "Fast response dispatch for AC diagnostics, furnace installation, and commercial service." },
  { name: "Adel", zip: "31620", desc: "Professional heating and cooling maintenance and emergency repairs for local families." },
  { name: "Nashville", zip: "31639", desc: "Complete heating, heat pump, and indoor air purification system installation." },
  { name: "Valdosta", zip: "31601", desc: "Expert light commercial and residential HVAC services, cooling rebuilds, and repairs." },
  { name: "Sparks", zip: "31647", desc: "Reliable AC charging, heating system inspections, and regular maintenance checkups." },
];

export const TESTIMONIALS = [
  {
    name: "Robert M.",
    location: "Lenox, GA",
    stars: 5,
    date: "2 days ago",
    comment: "Twin Air came out on a Sunday when my AC stopped blowing cold air. The tech was super polite, explained the issue, and fixed the capacitor in 30 minutes. Extremely reasonable price!",
  },
  {
    name: "Sarah G.",
    location: "Tifton, GA",
    stars: 5,
    date: "1 week ago",
    comment: "We hired them to replace our old furnace. The quote was thousands less than other companies in Valdosta, and the installation team was incredibly professional. Highly recommend!",
  },
  {
    name: "James L.",
    location: "Adel, GA",
    stars: 5,
    date: "3 weeks ago",
    comment: "I signed up for their maintenance plan last year. They just finished the spring AC checkup, and as usual, they did a fantastic job. Peace of mind is worth every penny.",
  },
  {
    name: "Emily K.",
    location: "Nashville, GA",
    stars: 4,
    date: "1 month ago",
    comment: "Very fast response time. Called them for a broken thermostat. They arrived within 2 hours and got our system running. Great customer service!",
  },
];
