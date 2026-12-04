/**
 * Centralized UI Strings & Configuration for Anamika Taxi
 * All website text, labels, button names, route names, car details,
 * and descriptions are stored here for easy maintenance and localization.
 */

export const STRINGS = {
  brand: {
    name: 'Anamika Taxi',
    shortTag: 'Indore • All India',
    tagline: 'Trusted Four-Wheeler Cab & Outstation Taxi Service from Indore',
    logoAlt: 'Anamika Taxi Logo',
  },

  contact: {
    phoneDisplay: '+91 70899 90233',
    phoneRaw: '+917089990233',
    whatsappNumber: '917089990233',
    email: 'bookings@anamikataxi.in',
    addressLine1: 'Surya Dev Nagar, Gopur Square',
    addressLine2: 'Indore, Madhya Pradesh',
    serviceHours: 'Open 24 Hours • 7 Days a Week',
    dispatchNote: 'Instant confirmation via Call & WhatsApp',
  },

  navigation: {
    menuOpenLabel: 'Open navigation menu',
    menuCloseLabel: 'Close navigation menu',
    links: [
      { id: 'home', label: 'Home', href: '#home' },
      { id: 'routes', label: 'Popular Routes', href: '#routes' },
      { id: 'fleet', label: 'Our Cars', href: '#fleet' },
      { id: 'book', label: 'Book Taxi', href: '#book' },
      { id: 'faq', label: 'FAQ', href: '#faq' },
      { id: 'contact', label: 'Contact', href: '#contact' },
    ],
    callButton: 'Call Now',
    whatsappButton: 'WhatsApp',
  },

  hero: {
    eyebrow: 'Indore’s Reliable Intercity & Temple Tour Cabs',
    titleLine1: 'Comfortable Four-Wheeler Taxis',
    titleHighlight: 'From Indore to Everywhere',
    subtitle:
      'Book clean, air-conditioned cabs with experienced local chauffeurs for Ujjain, Omkareshwar, Baglamukhi, Maheshwar, Mandu, Trimbakeshwar, Khatushyam, Bhopal, and outstation journeys across India.',
    primaryCta: 'Book Your Taxi Now',
    secondaryCta: 'Chat on WhatsApp',
    exploreRoutesCta: 'View Popular Routes',
    imageAlt: 'Modern white touring SUV cab on a scenic highway at sunset',
    floatingBadgeTitle: '24/7 Indore Pickup',
    floatingBadgeSubtitle: 'Airport, Railway Station & Home Doorstep',
    highlights: [
      { id: 'clean', label: 'Well-Maintained AC Cabs' },
      { id: 'drivers', label: 'Verified Local Chauffeurs' },
      { id: 'pricing', label: 'Transparent No-Hidden-Cost Fares' },
    ],
    stats: [
      { value: '15+', label: 'Popular Pilgrimage & City Routes' },
      { value: '24/7', label: 'Pickup & WhatsApp Support' },
      { value: 'Pan-India', label: 'Outstation Cab Coverage' },
    ],
  },

  routesSection: {
    eyebrow: 'Popular Destinations',
    title: 'Signature Taxi Routes from Indore',
    subtitle:
      'Choose from our spiritual darshan circuits, nearby nature & waterfall escapes, intercity drops, and all-India highway tours with doorstep pickup.',
    distanceLabel: 'Distance',
    durationLabel: 'Travel Time',
    tripTypeLabel: 'Trip Type',
    bookRouteButton: 'Book This Route',
    selectedRouteBadge: 'Selected',
    allIndiaRouteName: 'Indore to All Over India',
    routes: [
      {
        id: 'indore-ujjain',
        name: 'Indore to Ujjain',
        shortName: 'Ujjain (Mahakaleshwar)',
        distance: '55 km',
        duration: '1.5 hrs',
        tripType: 'One-Way / Same-Day Return',
        badge: 'Most Popular',
        description:
          'Smooth door-to-door cab service for Shri Mahakaleshwar Jyotirlinga, Mahakal Lok Corridor, Kal Bhairav, and Shipra Ram Ghat darshan.',
        imageKey: 'ujjain',
        imageAlt: 'Mahakaleshwar temple spires and Ram Ghat along Shipra River in Ujjain',
      },
      {
        id: 'indore-omkareshwar',
        name: 'Indore to Omkareshwar',
        shortName: 'Omkareshwar Jyotirlinga',
        distance: '80 km',
        duration: '2.5 hrs',
        tripType: 'Darshan Day Package',
        badge: 'Sacred Jyotirlinga',
        description:
          'Scenic Narmada valley drive to the sacred island shrine of Shri Omkareshwar and Mamleshwar with flexible temple waiting hours.',
        imageKey: 'omkareshwar',
        imageAlt: 'Omkareshwar temple island and bridge over the Narmada River',
      },
      {
        id: 'indore-baglamukhi',
        name: 'Indore to Baglamukhi',
        shortName: 'Maa Baglamukhi (Nalkheda)',
        distance: '105 km',
        duration: '2.5 hrs',
        tripType: 'Puja & Darshan Return',
        badge: 'Devotional Trip',
        description:
          'Dedicated comfortable cabs to Maa Baglamukhi Temple at Nalkheda on the Lakhundar riverbanks, tailored for peaceful family puja visits.',
        imageKey: 'baglamukhi',
        imageAlt: 'Maa Baglamukhi Temple complex in Nalkheda, Madhya Pradesh',
      },
      {
        id: 'indore-maheshwar',
        name: 'Indore to Maheshwar',
        shortName: 'Maheshwar (Ahilya Fort)',
        distance: '95 km',
        duration: '2.5 hrs',
        tripType: 'Heritage Day Tour',
        badge: 'Narmada Ghats',
        description:
          'Explore Queen Ahilyabai Holkar’s majestic riverside fort, peaceful Narmada ghats, Sahastradhara, and iconic Maheshwari handloom weavers.',
        imageKey: 'maheshwar',
        imageAlt: 'Maheshwar Fort and Ahilya Ghat overlooking the Narmada River',
      },
      {
        id: 'indore-mandu',
        name: 'Indore to Mandu',
        shortName: 'Mandu (City of Joy)',
        distance: '98 km',
        duration: '2.5 hrs',
        tripType: 'Full-Day Sightseeing',
        badge: 'Heritage Escape',
        description:
          'Discover Jahaz Mahal, Hindola Mahal, Baz Bahadur’s Palace, and Rani Roopmati Pavilion perched across the lush Malwa plateau.',
        imageKey: 'mandu',
        imageAlt: 'Jahaz Mahal heritage palace at Mandu',
      },
      {
        id: 'indore-trimbakeshwar',
        name: 'Indore to Trimbakeshwar, Maharashtra',
        shortName: 'Trimbakeshwar Jyotirlinga',
        distance: '420 km',
        duration: '8 hrs',
        tripType: 'Outstation / Multi-Day',
        badge: 'Jyotirlinga Yatra',
        description:
          'Comfortable highway cab service from Indore to Trimbakeshwar Jyotirlinga near Nashik, with optional Shirdi or Panchavati stops.',
        imageKey: 'trimbakeshwar',
        imageAlt: 'Shri Trimbakeshwar Shiva Temple in Nashik, Maharashtra',
      },
      {
        id: 'indore-khatushyam',
        name: 'Indore to Khatushyam',
        shortName: 'Khatu Shyam Ji, Rajasthan',
        distance: '630 km',
        duration: '11 hrs',
        tripType: 'Pilgrimage Round Trip',
        badge: 'Rajasthan Darshan',
        description:
          'Safe long-distance AC four-wheeler taxis for Khatu Shyam Ji Temple darshan in Sikar, Rajasthan, with Salasar Balaji circuit options.',
        imageKey: 'khatushyam',
        imageAlt: 'Khatu Shyam Ji Temple in Rajasthan',
      },
      {
        id: 'indore-savriyaseth',
        name: 'Indore to Savriyaseth (Sanwariya Seth)',
        shortName: 'Sanwariya Seth, Chittorgarh',
        distance: '300 km',
        duration: '5.5 hrs',
        tripType: 'Round Trip / Overnight',
        badge: 'Shrine Special',
        description:
          'Smooth Neemuch–Chittorgarh highway rides from Indore to Shri Sanwariya Seth Ji Temple (Mandaphia) for family and group darshan.',
        imageKey: 'savriyaseth',
        imageAlt: 'Shri Sanwariya Seth Ji Temple in Chittorgarh',
      },
      {
        id: 'indore-lotus-valley',
        name: 'Indore to Lotus Valley',
        shortName: 'Gulawat Lotus Valley',
        distance: '26 km',
        duration: '45 mins',
        tripType: 'Half-Day / Morning Escape',
        badge: 'Nature Spot',
        description:
          'Quick morning or sunset cab trip to Gulawat Lotus Valley near Hatod — bamboo groves, wooden bridge, and scenic lakeside views.',
        imageKey: 'lotusvalley',
        imageAlt: 'Blooming lotus pond representing Lotus Valley near Indore',
      },
      {
        id: 'indore-jam-gate',
        name: 'Indore to Jam Gate',
        shortName: 'Jam Gate (Vindhya Hills)',
        distance: '52 km',
        duration: '1.5 hrs',
        tripType: 'Sunrise / Weekend Drive',
        badge: 'Scenic Hill Pass',
        description:
          'Relaxing hillside getaway to historic Jam Gate built by Rani Ahilyabai Holkar, famous for misty Vindhya valley sunrises and views.',
        imageKey: 'jamgate',
        imageAlt: 'Historic Jam Gate overlook in the Vindhya hills near Indore',
      },
      {
        id: 'indore-patalpani',
        name: 'Indore to Patalpani',
        shortName: 'Patalpani Waterfall',
        distance: '36 km',
        duration: '1 hr',
        tripType: 'Half-Day Sightseeing',
        badge: 'Waterfall Trip',
        description:
          'Convenient cab hire to Patalpani Waterfall near Mhow for refreshing family outings, viewpoint walks, and Kalakund valley scenery.',
        imageKey: 'patalpani',
        imageAlt: 'Patalpani Waterfall cascading near Indore',
      },
      {
        id: 'indore-bhopal',
        name: 'Indore to Bhopal',
        shortName: 'Bhopal (City of Lakes)',
        distance: '195 km',
        duration: '3.5 hrs',
        tripType: 'One-Way / Same-Day Return',
        badge: 'Expressway Drop',
        description:
          'Fast, punctual intercity cabs via Indore–Bhopal expressway for airport drops, corporate visits, Upper Lake, and Bhojpur trips.',
        imageKey: 'bhopal',
        imageAlt: 'Upper Lake Bhojtal in Bhopal, Madhya Pradesh',
      },
      {
        id: 'indore-burhanpur',
        name: 'Indore to Burhanpur',
        shortName: 'Burhanpur Heritage City',
        distance: '185 km',
        duration: '4.5 hrs',
        tripType: 'One-Way / Heritage Tour',
        badge: 'Historic City',
        description:
          'Reliable four-wheeler cabs from Indore to Burhanpur covering Shahi Qila, Asirgarh Fort, Dargah-e-Hakimi, and Tapti riverfront.',
        imageKey: 'burhanpur',
        imageAlt: 'Historic Shahi Qila palace in Burhanpur, Madhya Pradesh',
      },
      {
        id: 'indore-nepanagar',
        name: 'Indore to Nepanagar',
        shortName: 'Nepanagar (Nimar)',
        distance: '205 km',
        duration: '5 hrs',
        tripType: 'One-Way / Business & Family',
        badge: 'Direct Cab',
        description:
          'Direct comfortable taxi service from Indore to Nepanagar via Khandwa–Asirgarh route for family visits and industrial travel.',
        imageKey: 'nepanagar',
        imageAlt: 'Asirgarh hill fortress along the Burhanpur–Nepanagar corridor',
      },
      {
        id: 'indore-all-india',
        name: 'Indore to All Over India',
        shortName: 'All Over India Outstation',
        distance: 'Custom Route',
        duration: 'Flexible Days',
        tripType: 'One-Way / Multi-City Tour',
        badge: 'Pan-India Service',
        description:
          'Travel anywhere across India from Indore — Jaipur, Udaipur, Shirdi, Pune, Mumbai, Delhi, Agra, Pachmarhi, or custom family tour itineraries.',
        imageKey: 'india',
        imageAlt: 'Iconic Indian heritage landmark representing nationwide outstation taxi travel',
      },
    ],
  },

  fleetSection: {
    eyebrow: 'Our Four-Wheeler Fleet',
    title: 'Choose Your Ideal Ride',
    subtitle:
      'Every Anamika Taxi vehicle is GPS-enabled, thoroughly cleaned before every trip, and driven by courteous highway-experienced chauffeurs.',
    seatsLabel: 'Seats',
    luggageLabel: 'Luggage',
    acLabel: 'Climate',
    rateLabel: 'Starting Fare',
    selectCarButton: 'Select This Car',
    selectedCarButton: 'Selected for Booking',
    cars: [
      {
        id: 'compact-sedan',
        name: 'Swift Dzire / Compact Sedan',
        category: 'Economy 4-Seater',
        seats: '4 Passengers',
        luggage: '2 Medium Bags',
        climate: 'Full AC',
        rateHint: '₹12 / km',
        bestFor: 'Solo travelers, couples & quick Indore–Ujjain airport transfers',
        features: ['Clean Fabric Seats', 'Music System', 'Highway Ready'],
        imageKey: 'sedan',
        imageAlt: 'White compact sedan four-wheeler taxi',
      },
      {
        id: 'executive-sedan',
        name: 'Honda City / Executive Sedan',
        category: 'Comfort 4-Seater',
        seats: '4 Passengers',
        luggage: '3 Large Bags',
        climate: 'Auto Climate AC',
        rateHint: '₹15 / km',
        bestFor: 'Corporate travel, VIP guests & relaxed outstation highway trips',
        features: ['Plush Rear Legroom', 'Smooth Suspension', 'Charging Ports'],
        imageKey: 'executive',
        imageAlt: 'Metallic pearl-white executive sedan four-wheeler taxi',
      },
      {
        id: 'family-ertiga',
        name: 'Maruti Ertiga / Family MPV',
        category: 'Spacious 6–7 Seater',
        seats: '6–7 Passengers',
        luggage: '4 Bags',
        climate: 'Dual-Row AC',
        rateHint: '₹16 / km',
        bestFor: 'Family temple circuits (Ujjain + Omkareshwar + Baglamukhi)',
        features: ['Roof Carrier Option', 'Foldable Rear Row', 'Family Favorite'],
        imageKey: 'ertiga',
        imageAlt: 'White Maruti Suzuki Ertiga 7-seater family MPV taxi',
      },
      {
        id: 'innova-crysta',
        name: 'Toyota Innova Crysta',
        category: 'Premium 7-Seater SUV',
        seats: '7 Passengers',
        luggage: '5 Large Bags',
        climate: 'Tri-Zone AC',
        rateHint: '₹20 / km',
        bestFor: 'Long multi-day All-India tours & extra-comfort group travel',
        features: ['Captain Seats', 'Maximum Boot Space', 'Top Highway Comfort'],
        imageKey: 'innova',
        imageAlt: 'Pearl-white Toyota Innova Crysta luxury MPV taxi',
      },
    ],
  },

  bookingSection: {
    eyebrow: 'Quick Reservation',
    title: 'Book Your Four-Wheeler Taxi',
    subtitle:
      'Enter your trip details below. Submit for an instant trip summary or send your booking request directly to our dispatch team on WhatsApp.',
    panelBadge: 'Fast Dispatch • Indore',
    panelTitle: 'Trip & Passenger Details',
    panelSubtitle: 'No advance payment required to request a quote or reserve your cab.',
    otherRouteOption: 'Other (Enter Custom Destination)',
    fields: {
      pickupLocation: {
        label: 'Pickup Location',
        placeholder: 'e.g., Surya Dev Nagar / Gopur Square / Indore Airport',
      },
      destination: {
        label: 'Destination / Route',
        placeholder: 'Select a route or choose Other',
        customFromLabel: 'From (Starting City / Place)',
        customFromPlaceholder: 'e.g., Indore, Dewas, Ujjain...',
        customToLabel: 'To (Destination City / Place)',
        customToPlaceholder: 'e.g., Ujjain, Shirdi, Jaipur, Mumbai...',
      },
      travelDate: {
        label: 'Travel Date',
      },
      travelTime: {
        label: 'Pickup Time',
      },
      passengers: {
        label: 'Number of Passengers',
        options: [
          '1 Passenger',
          '2 Passengers',
          '3 Passengers',
          '4 Passengers',
          '5 Passengers',
          '6 Passengers',
          '7 Passengers',
        ],
      },
      carType: {
        label: 'Preferred Four-Wheeler',
        anyOption: 'Any Available Car (Suggest Best Option)',
      },
      customerName: {
        label: 'Full Name',
        placeholder: 'Enter your name',
      },
      phoneNumber: {
        label: 'Mobile / WhatsApp Number',
        placeholder: 'e.g., 70899 90233',
      },
      notes: {
        label: 'Special Requests (Optional)',
        placeholder: 'e.g., Round trip, child seat, early morning Bhasma Aarti pickup',
      },
    },
    buttons: {
      submitBooking: 'Confirm Booking Request',
      bookViaWhatsApp: 'Book Directly on WhatsApp',
      resetForm: 'Clear Form',
    },
    validation: {
      pickupRequired: 'Please enter your pickup address or landmark in Indore.',
      destinationRequired: 'Please select a destination route.',
      customFromRequired: 'Please enter starting city or place (From).',
      customToRequired: 'Please enter destination city or place (To).',
      dateRequired: 'Please select your travel date.',
      timeRequired: 'Please select your pickup time.',
      nameRequired: 'Please enter your full name.',
      phoneRequired: 'Please enter a valid 10-digit mobile number.',
    },
    quickRoutePillsLabel: 'Quick Select Route:',
    bookingModal: {
      badge: 'Booking Summary Ready',
      title: 'Thank You! Your Trip Details Are Prepared',
      subtitle:
        'Review your taxi request below and send it on WhatsApp for instant driver assignment and fare confirmation.',
      labels: {
        passengerName: 'Passenger Name',
        phone: 'Contact Number',
        pickup: 'Pickup Location',
        destination: 'Route / Destination',
        schedule: 'Date & Time',
        passengers: 'Passengers',
        vehicle: 'Selected Car',
        notes: 'Notes',
      },
      sendWhatsAppButton: 'Send Details on WhatsApp Now',
      callDispatchButton: 'Call Dispatch Directly',
      closeButton: 'Edit / Close',
      copiedNotice: 'Trip summary ready — click WhatsApp to send immediately.',
    },
    whatsappTemplate: {
      greeting: 'Hello Anamika Taxi! I would like to book a four-wheeler taxi.',
      pickupPrefix: 'Pickup Location',
      destinationPrefix: 'Destination',
      fromPrefix: 'From',
      toPrefix: 'To',
      datePrefix: 'Travel Date',
      timePrefix: 'Pickup Time',
      passengersPrefix: 'Passengers',
      carPrefix: 'Preferred Car',
      namePrefix: 'Customer Name',
      phonePrefix: 'Contact Number',
      notesPrefix: 'Notes',
      closing: 'Please share the fare details and cab availability. Thank you!',
    },
  },

  whyChooseUs: {
    eyebrow: 'Why Anamika Taxi',
    title: 'Built Around Safe, Peaceful Journeys',
    subtitle:
      'Whether it is a 3:00 AM temple darshan pickup or a week-long family tour across India, we keep every ride punctual and comfortable.',
    items: [
      {
        id: 'punctual',
        title: 'On-Time Doorstep Pickup',
        description:
          'Prompt pickups from Indore Airport, Indore Junction railway station, hotels, and residential areas across the city.',
      },
      {
        id: 'chauffeurs',
        title: 'Courteous Route Experts',
        description:
          'Polite, verified drivers familiar with temple darshan timings, Narmada ghat parking, and national highways.',
      },
      {
        id: 'fleet',
        title: 'Clean, Sanitized Four-Wheelers',
        description:
          'Regularly serviced AC sedans and spacious 7-seater MPVs checked for comfort, safety, and luggage space.',
      },
      {
        id: 'support',
        title: 'Instant WhatsApp Assistance',
        description:
          'Direct communication with zero middlemen — quick quotes, flexible itinerary changes, and 24/7 trip support.',
      },
    ],
  },

  faqSection: {
    eyebrow: 'Frequently Asked Questions',
    title: 'Common Taxi Booking Questions',
    subtitle:
      'Quick answers about fares, pickups, temple darshan packages, and outstation cab rentals from Indore.',
    helpNote: 'Still have a question about your route or custom trip?',
    helpCta: 'Ask Us on WhatsApp',
    items: [
      {
        id: 'how-to-book',
        question: 'How can I book a four-wheeler taxi with Anamika Taxi?',
        answer:
          'Fill out the booking form above with your pickup location, route, date, time, and contact details, then click Confirm Booking Request or Book Directly on WhatsApp. You can also call or WhatsApp us directly on +91 70899 90233.',
      },
      {
        id: 'pickup-locations',
        question: 'Do you provide 24/7 pickup from Indore Airport, Railway Station, and home?',
        answer:
          'Yes, our cabs operate 24 hours a day, 7 days a week across Indore — including early-morning pickups for Ujjain Bhasma Aarti, late-night Devi Ahilya Bai Holkar Airport arrivals, and Indore Junction railway station transfers.',
      },
      {
        id: 'custom-routes',
        question: 'Can I book a custom route or combine multiple temples in one trip?',
        answer:
          'Absolutely. You can select "Other (Enter Custom Destination)" or "Indore to All Over India" in the booking form and enter your exact From and To locations, or request a combined circuit like Ujjain + Omkareshwar + Maheshwar + Mandu.',
      },
      {
        id: 'car-options',
        question: 'Which four-wheeler cars are available for rent?',
        answer:
          'We offer clean, air-conditioned Swift Dzire / Compact Sedans (4 passengers), Honda City / Executive Sedans (4 passengers), Maruti Ertiga Family MPVs (6–7 passengers), and Toyota Innova Crysta (7 passengers) for long-distance comfort.',
      },
      {
        id: 'fare-tolls',
        question: 'Are toll taxes, parking, and state taxes included in the fare?',
        answer:
          'We share transparent pricing upfront before confirming your cab. Depending on whether you choose a fixed darshan package or per-kilometer outstation billing, toll, parking, and interstate border taxes are clearly itemized with no hidden fees.',
      },
      {
        id: 'advance-payment',
        question: 'Do I need to pay online in advance to request a taxi?',
        answer:
          'No advance payment is required to submit a booking request or get a fare quote. Once cab availability and fare are confirmed on WhatsApp or call, our team shares simple booking confirmation details.',
      },
      {
        id: 'cancel-reschedule',
        question: 'Can I reschedule or modify my trip timing after booking?',
        answer:
          'Yes. If your train, flight, or darshan schedule changes, simply call or message us on +91 70899 90233 ahead of pickup time and we will adjust your cab timing accordingly.',
      },
    ],
  },

  contactSection: {
    eyebrow: '24/7 Booking Desk',
    title: 'Ready to Plan Your Next Trip?',
    subtitle:
      'Reach Anamika Taxi anytime by phone or WhatsApp for instant cab quotes, multi-temple tour packages, or custom All-India trips.',
    cards: [
      {
        id: 'phone',
        title: 'Call Booking Desk',
        value: '+91 70899 90233',
        subtext: 'Speak directly with our Indore dispatch coordinator',
        actionLabel: 'Call Now',
      },
      {
        id: 'whatsapp',
        title: 'WhatsApp Instant Booking',
        value: '+91 70899 90233',
        subtext: 'Get quick fare quotes & cab photos in minutes',
        actionLabel: 'Chat on WhatsApp',
      },
      {
        id: 'office',
        title: 'Indore Dispatch Office',
        value: 'Surya Dev Nagar, Gopur Square',
        subtext: 'Indore, Madhya Pradesh',
        actionLabel: 'Book Online Above',
      },
      {
        id: 'hours',
        title: 'Operating Hours',
        value: '24 Hours • 365 Days',
        subtext: 'Early-morning Bhasma Aarti & late-night airport pickups',
        actionLabel: 'Check Routes',
      },
    ],
    bannerTitle: 'Need a Custom Multi-Temple Package?',
    bannerSubtitle:
      'Combine Ujjain + Omkareshwar + Maheshwar + Mandu in one seamless 2-day or 3-day four-wheeler tour.',
    bannerCta: 'Ask on WhatsApp',
  },

  footer: {
    description:
      'Anamika Taxi offers dependable four-wheeler cab rentals from Indore to Ujjain, Omkareshwar, Baglamukhi, Maheshwar, Mandu, Trimbakeshwar, Khatushyam, Bhopal, Burhanpur, and destinations all over India.',
    quickLinksHeading: 'Quick Links',
    routesHeading: 'Top Routes',
    contactHeading: 'Contact Indore Desk',
    copyright: '© 2026 Anamika Taxi. All rights reserved.',
    bottomNote: 'Clean Cabs • Experienced Drivers • Indore to All Over India',
  },

  whatsappFloat: {
    ariaLabel: 'Chat with Anamika Taxi on WhatsApp',
    label: 'WhatsApp Booking',
    defaultMessage:
      'Hello Anamika Taxi! I want to enquire about booking a four-wheeler cab from Indore.',
  },
};
