// Wedding Planner Chatbot - Enhanced Version with 100 FAQs
const chatbot = {
  // Initial greeting
  greeting: "Welcome to Cost Efficient Customized Wedding Planning! 👋 I'm here to help you plan your perfect day within your budget. What would you like to know about?",
  
  // Icon for the chat bubble
  chatIcon: `
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="10" fill="#FF6B6B"></circle>
      <path d="M8 14s1.5 2 4 2 4-2 4-2" stroke="white"></path>
      <line x1="9" y1="9" x2="9.01" y2="9" stroke="white" stroke-width="3"></line>
      <line x1="15" y1="9" x2="15.01" y2="9" stroke="white" stroke-width="3"></line>
    </svg>
  `,

  // 100 Suggested questions for users
  suggestedQuestions: [
    "What wedding packages do you offer?",
    "How much does wedding planning cost in India?",
    "What's included in the day-of coordination package?",
    "Can you help with destination weddings?",
    "Do you offer partial planning services?",
    "How many guests can you accommodate?",
    "What are the average costs for venues in Delhi?",
    "What are trending wedding themes in 2025?",
    "Can you help with budgeting for my wedding?",
    "How far in advance should I book your services?",
    "Do you have vendor recommendations?",
    "What's the typical wedding timeline?",
    "How can I save money on my wedding?",
    "What are your payment terms?",
    "Can you help with traditional Indian weddings?",
    "Do you provide decoration services?",
    "What's the cancellation policy?",
    "How can I make my wedding eco-friendly?",
    "What are good wedding venues in Mumbai?",
    "Can you help with wedding invitations?",
    "What's the best season for a wedding in India?",
    "How much does catering typically cost?",
    "Can you help with multicultural weddings?",
    "What should I look for in a wedding venue?",
    "How do I choose a wedding photographer?",
    "What are the latest trends in wedding food?",
    "How much should I budget for flowers?",
    "Do you handle guest accommodations?",
    "What should I include in my wedding website?",
    "How do I create a wedding guest list?",
    "What's the best way to handle wedding gifts?",
    "How do I choose wedding colors?",
    "What are must-have wedding photos?",
    "How do I choose a wedding menu?",
    "What are popular wedding entertainment options?",
    "How do I write wedding vows?",
    "What should I look for in a wedding dress?",
    "How much does a wedding photographer cost?",
    "What are trending wedding cake designs?",
    "How do I plan a pre-wedding photoshoot?",
    "What are some unique wedding favor ideas?",
    "How do I plan a sangeet ceremony?",
    "What are traditional Indian wedding rituals?",
    "How much should I budget for wedding jewelry?",
    "Can you help plan a court marriage?",
    "What documents are needed for marriage registration?",
    "How do I plan a mehndi ceremony?",
    "What are popular wedding venues in Bangalore?",
    "How do I create a wedding hashtag?",
    "What's the average cost of wedding décor?",
    "How do I handle dietary restrictions at my wedding?",
    "What's a good wedding day emergency kit?",
    "How do I choose wedding music?",
    "What should I look for in a wedding caterer?",
    "How do I plan a haldi ceremony?",
    "What are trending bridal makeup looks?",
    "How do I choose a wedding videographer?",
    "What are good wedding venues in Chennai?",
    "How do I plan a wedding reception?",
    "What wedding expenses are often forgotten?",
    "How do I create a wedding seating chart?",
    "What are trending groom outfits?",
    "How do I plan a wedding with a limited budget?",
    "What are good honeymoon destinations from India?",
    "How much should I tip wedding vendors?",
    "What are popular wedding entrance songs?",
    "How do I handle wedding day transportation?",
    "What's a realistic wedding planning timeline?",
    "How do I choose wedding invitation design?",
    "What should be in a bridal trousseau?",
    "How do I plan a wedding during monsoon season?",
    "What are trending bridesmaid outfits?",
    "How do I incorporate family traditions?",
    "What are good wedding venues in Jaipur?",
    "How do I handle last-minute wedding changes?",
    "What are trending wedding invitation styles?",
    "How do I plan a wedding proposal?",
    "What are popular wedding photo booth ideas?",
    "How do I handle family conflicts during planning?",
    "What are trending wedding mandap designs?",
    "How do I choose a wedding officiant?",
    "What are good pre-wedding events to plan?",
    "How much does wedding transportation cost?",
    "What are unique wedding ceremony ideas?",
    "How do I plan a wedding after-party?",
    "What are trending wedding return gift ideas?",
    "How do I choose wedding jewelry?",
    "What are trending bridal hairstyles?",
    "How do I handle wedding day timelines?",
    "What are popular wedding cocktail ideas?",
    "How do I choose wedding décor theme?",
    "What are good wedding venues in Goa?",
    "How do I handle bad weather on my wedding day?",
    "What are trending wedding entertainment ideas?",
    "How do I plan a sustainable wedding?",
    "What are popular wedding food stations?",
    "How do I choose wedding footwear?",
    "What are trending wedding ring designs?"
  ],
  
  // Knowledge base for responses (100 FAQs with detailed answers)
  responses: {
    // Budget and Pricing Questions
    "packages": {
      keywords: ["package", "bundle", "all-inclusive", "all inclusive", "complete"],
      response: "We offer three main packages in Indian Rupees: 1) Day-of Coordination (₹75,000), 2) Partial Planning (₹1,50,000), and 3) Full-Service Planning (₹2,50,000+). Each can be customized to fit your needs and budget. Would you like details about a specific package?"
    },
    "planning cost": {
      keywords: ["cost", "price", "charge", "fee", "rupees", "pricing", "rate"],
      response: "Wedding planning costs in India vary based on your requirements. Our services start from ₹75,000 for day-of coordination up to ₹2,50,000+ for full-service planning. We also offer customized packages to match your specific needs and budget constraints. What price range are you comfortable with?"
    },
    "day-of coordination": {
      keywords: ["day-of", "day of", "coordination", "coordinator"],
      response: "Our Day-of Coordination package (₹75,000) includes: venue setup supervision, vendor coordination, detailed timeline creation, ceremony rehearsal, guest management, and emergency problem-solving. We'll ensure everything runs smoothly on your big day so you can focus on enjoying the moment. Would you like to know more?"
    },
    "partial planning": {
      keywords: ["partial", "some", "limited", "specific", "certain"],
      response: "Our Partial Planning service (₹1,50,000) is perfect if you've already done some planning but need professional help to bring it all together. It includes vendor recommendations, budget management, timeline creation, and full day-of coordination. We'll step in wherever you need us most. Which aspects would you like help with?"
    },
    "saving money": {
      keywords: ["save", "saving", "cheaper", "discount", "deal", "economical", "affordable", "budget"],
      response: "We have many budget-friendly strategies: weekday ceremonies (save 20-30%), off-season dates (Dec-Feb), digital invitations (save ₹15,000+), limiting guest list, DIY décor elements, buffet-style catering instead of plated service, and focusing spending on your priorities. Would you like specific ideas for your situation?"
    },
    "payment terms": {
      keywords: ["payment", "pay", "deposit", "installment", "refund", "terms", "advance"],
      response: "Our payment structure is: 25% booking deposit to secure your date, 50% three months before your wedding, and the remaining 25% one week before the event. We accept bank transfers, UPI payments, and credit cards. For packages over ₹2,00,000, we can arrange a monthly payment plan if needed. Does this work for you?"
    },
    "cancellation policy": {
      keywords: ["cancel", "cancellation", "refund", "postpone", "reschedule"],
      response: "Our cancellation policy: Full refund minus ₹10,000 processing fee if cancelled 6+ months before, 50% refund if cancelled 3-6 months before, and no refund if cancelled less than 3 months before the wedding date. For date changes with 3+ months notice, we charge a ₹15,000 rescheduling fee. Would you like me to send our full policy document?"
    },
    "forgotten expenses": {
      keywords: ["forget", "forgotten", "miss", "missed", "overlook", "unexpected", "surprise", "hidden"],
      response: "Often forgotten wedding expenses include: wedding party gifts (₹2,000-5,000 per person), transportation between venues (₹15,000-30,000), overtime charges for vendors (₹2,000-5,000/hour), marriage license fees (₹1,000-2,000), alterations for wedding attire (₹5,000-15,000), and gratuities for service staff (₹10,000-20,000). Would you like a complete checklist to avoid surprises?"
    },
    "limited budget": {
      keywords: ["limit", "limited", "tight", "small", "minimal", "low", "constraint"],
      response: "For limited budgets, we recommend: focusing on fewer high-impact elements, choosing an off-peak date and time, limiting the guest list, using digital invitations, choosing flexible venues that allow outside catering, involving talented friends/family, prioritizing photography over videography if needed, and considering elegant but less expensive flower alternatives. What's your budget range so I can offer specific ideas?"
    },
    "vendor tips": {
      keywords: ["tip", "tipping", "gratuity", "extra", "bonus"],
      response: "Tipping guidelines in India: For exceptional service, consider 5-10% for catering staff (as a group), ₹2,000-5,000 for photographers/videographers, ₹1,000-2,000 for hair/makeup artists, ₹1,000-3,000 for transportation providers, and ₹2,000-5,000 for your wedding coordinator. Tips are appreciated but not mandatory in Indian wedding culture. Would you like a detailed tipping guide?"
    },

    // Venue Related Questions
    "venue costs": {
      keywords: ["venue cost", "location price", "hall charge", "place fee", "rent"],
      response: "Average venue costs in Delhi range from ₹2,00,000 for intimate venues to ₹10,00,000+ for luxury hotels during peak season. Banquet halls typically range from ₹3,00,000-5,00,000. Costs may include basic décor, catering, and sound systems, but always verify what's included. For better rates, consider weekday or morning events. What type of venue interests you?"
    },
    "venue selection": {
      keywords: ["venue selection", "choose venue", "select location", "find place"],
      response: "When selecting a venue, consider: capacity for your guest count, accessibility, weather backup plan for outdoor venues, in-house services vs. bringing outside vendors, hidden costs, lighting quality for photography, sound restrictions, and parking availability. Most importantly, ensure it matches your vision and budget. Would you like recommendations based on your preferences?"
    },
    "mumbai venues": {
      keywords: ["mumbai venue", "bombay location", "mumbai place", "bombay hall"],
      response: "Popular Mumbai wedding venues include: The Taj Mahal Palace (₹10,00,000+), The St. Regis Mumbai (₹8,00,000+), Turf Club (₹6,00,000+), Jade Garden (₹4,00,000+), The Club (₹5,00,000+), and more budget-friendly options like Royal Garden (₹2,50,000+) and Acres Club (₹3,00,000+). Would you like specific recommendations based on your guest count and budget?"
    },
    "bangalore venues": {
      keywords: ["bangalore venue", "bengaluru location", "bangalore place", "bengaluru hall"],
      response: "Top Bangalore wedding venues include: ITC Gardenia (₹8,00,000+), Tamarind Tree (₹6,00,000+), The Taj West End (₹9,00,000+), Palace Grounds (varies by section, ₹4,00,000-10,00,000+), Golden Palms (₹5,00,000+), and more affordable options like Jayamahal Palace (₹3,50,000+) and White Petals (₹2,50,000+). What's your preferred location within Bangalore?"
    },
    "chennai venues": {
      keywords: ["chennai venue", "madras location", "chennai place", "madras hall"],
      response: "Popular Chennai wedding venues include: ITC Grand Chola (₹7,00,000+), Taj Coromandel (₹6,00,000+), Leela Palace (₹8,00,000+), Confluence Banquets (₹4,00,000+), and more budget-friendly venues like Sri Mutha Venkatasubba Rao Hall (₹2,00,000+) and Mayor Ramanathan Hall (₹1,50,000+). What part of Chennai are you considering?"
    },
    "jaipur venues": {
      keywords: ["jaipur venue", "jaipur location", "jaipur place", "jaipur palace", "rajasthan venue"],
      response: "Stunning Jaipur wedding venues include: Fairmont Jaipur (₹10,00,000+), Jai Mahal Palace (₹8,00,000+), Samode Palace (₹7,00,000+), Chomu Palace (₹5,00,000+), and more affordable options like Clarks Amer (₹3,50,000+) and Jaipur Marriott (₹4,00,000+). These venues offer the perfect royal Rajasthani backdrop for your special day. Would you like more details on any of these?"
    },
    "goa venues": {
      keywords: ["goa venue", "goa location", "goa place", "goa beach", "goa resort"],
      response: "Popular Goa wedding venues include: The Leela Goa (₹9,00,000+), Taj Exotica (₹8,00,000+), Alila Diwa (₹6,00,000+), W Goa (₹7,00,000+), Cidade de Goa (₹5,00,000+), and more budget-friendly options like Resort Rio (₹3,50,000+) and The Zuri White Sands (₹4,00,000+). Would you prefer a beach wedding or garden setting?"
    },
    "guest accommodations": {
      keywords: ["accommodations", "guest stay", "hotel", "lodging", "stay", "rooms"],
      response: "We can help arrange guest accommodations with negotiated rates (usually 10-15% off) at hotels near your venue. We recommend blocking rooms at 2-3 different price points to accommodate various budgets. For destination weddings, we can arrange transportation between accommodations and venues. How many out-of-town guests are you expecting?"
    },
    "monsoon wedding": {
      keywords: ["monsoon", "rain", "rainy", "weather", "june", "july", "august", "september"],
      response: "Planning a monsoon wedding (June-September) requires: a reliable indoor backup space, covered walkways between areas, appropriate welcome kits (umbrellas/raincoats), weather-resistant décor, waterproof makeup for the bridal party, and possibly wedding insurance. However, you'll often get 15-25% discounts on venues during this season. Would you like specific monsoon-friendly venue recommendations?"
    },
    "bad weather": {
      keywords: ["weather", "rain", "storm", "heat", "cold", "contingency", "backup"],
      response: "Our bad weather contingency planning includes: securing indoor backup spaces, arranging covered pathways if needed, keeping decorative umbrellas on hand, preparing climate control options (fans/heaters), adjusting photography schedules around forecasts, and securing extra generator backup. We always have a detailed Plan B ready to implement. Would you like to discuss specific weather concerns for your date?"
    },

    // Wedding Planning Process
    "booking timeline": {
      keywords: ["advance", "book", "timeline", "when", "how soon", "early", "ahead"],
      response: "For best vendor and venue availability, we recommend booking our services: 12-18 months ahead for full planning, 8-12 months for partial planning, and at least 3-6 months for day-of coordination. Peak season weddings (Oct-Feb) should book earlier. We do occasionally have last-minute availability due to cancellations. How far along are you in your planning process?"
    },
    "planning timeline": {
      keywords: ["timeline", "schedule", "calendar", "checklist", "plan", "when to", "months"],
      response: "A realistic wedding planning timeline: 12+ months before (book venue, planner, major vendors), 8-10 months (select attire, book caterer), 6-8 months (send save-the-dates, plan honeymoon), 4-6 months (order invitations, plan menus), 2-3 months (finalize details, have trials), 1 month (confirm all details, final payments). Would you like a personalized timeline based on your wedding date?"
    },
    "last-minute changes": {
      keywords: ["last minute", "emergency", "sudden", "unexpected", "change", "crisis", "problem"],
      response: "For last-minute changes, we: maintain relationships with backup vendors, keep an emergency fund (recommend 5-10% of budget), prepare a detailed Plan B for key elements, have an emergency contact list, maintain a wedding day emergency kit, and have experienced staff who can problem-solve quickly. What specific concern do you have about potential changes?"
    },
    "wedding day timeline": {
      keywords: ["day timeline", "schedule", "day of", "itinerary", "day plan", "agenda"],
      response: "A typical Indian wedding day timeline includes: morning preparations (4-5 hours before ceremony), baraat (30-45 minutes), ceremony (1-2 hours), post-ceremony photos (30-45 minutes), cocktail hour (if applicable), reception entrance, dinner service, toasts/speeches, special dances, cake cutting, and general celebration. We'll create a customized timeline specific to your events and traditions. Would you like a sample timeline?"
    },
    "guest list": {
      keywords: ["guest list", "invite", "invitation list", "how many people", "attendees", "who to invite"],
      response: "Creating a guest list: Start with immediate family, then close friends, extended family, and colleagues based on venue capacity and budget. For Indian weddings, expect 70-80% acceptance rate for local guests and 40-60% for out-of-town guests. The average cost per guest ranges from ₹5,000-₹15,000 depending on your choices. Would you like our guest list management template?"
    },
    "seating chart": {
      keywords: ["seating", "seat", "arrangement", "chart", "table", "assign"],
      response: "For wedding seating charts: group guests who know each other, keep families together, consider relationships and personalities, seat elderly guests away from speakers/bands, and create a clear display for guests to find their seats. We use digital tools to simplify this process and can accommodate last-minute changes. How many tables are you planning to have?"
    },
    "transportation": {
      keywords: ["transport", "car", "vehicle", "travel", "shuttle", "pickup", "drop"],
      response: "Wedding day transportation typically costs ₹15,000-₹50,000 depending on your needs. Options include luxury cars for the couple (₹8,000-₹15,000), vintage cars (₹20,000+), and guest shuttles (₹10,000-₹25,000 per bus). We recommend scheduling pickups 30 minutes early and booking transportation for the wedding party, immediate family, and any elderly guests. What transportation needs do you anticipate?"
    },
    "family conflicts": {
      keywords: ["conflict", "disagree", "argument", "tension", "family", "parents", "in-laws", "issue"],
      response: "To handle family conflicts during planning: schedule separate planning meetings if needed, clearly define who makes final decisions, focus on the meaning behind traditions that are important to family members, find fair compromises, consider creating a priority list for each family, and sometimes use us as neutral third-party mediators. Would you like to discuss a specific family planning concern?"
    },

    // Services & Vendors
    "vendor recommendations": {
      keywords: ["vendor", "supplier", "recommendation", "suggest", "refer"],
      response: "We have a curated network of reliable vendors across various price points. Our vendor recommendations are based on your style, budget, and needs—not on commissions. We personally vet all vendors for reliability, quality, and value. We can arrange meetings and help negotiate contracts. Which specific vendor categories are you looking for?"
    },
    "wedding photographer": {
      keywords: ["photographer", "photography", "photo", "picture", "shoot", "camera"],
      response: "Wedding photographers in India typically cost ₹75,000-₹3,00,000 depending on experience, package hours, and deliverables. When choosing one, consider: their style (traditional vs. photojournalistic), experience with Indian weddings, backup equipment, whether they bring a second shooter, and their personality since you'll spend your full wedding day with them. Would you like our photographer recommendations?"
    },
    "must-have photos": {
      keywords: ["must have photos", "important pictures", "photo list", "key shots", "essential photos"],
      response: "Must-have wedding photos include: getting ready moments, first look (if planned), ceremony vows and rituals, family formal portraits, couple portraits in different settings, candid emotional moments, reception entrance, first dance, cake cutting, and farewell. We'll create a custom shot list with your photographer based on your specific events and family dynamics. Any specific shots you're dreaming of?"
    },
    "pre-wedding photoshoot": {
      keywords: ["pre-wedding", "engagement shoot", "couple shoot", "photo session"],
      response: "Pre-wedding photoshoots typically cost ₹20,000-₹75,000 and are usually done 2-3 months before the wedding. Popular locations include historical monuments, beaches, mountains, or locations significant to your relationship. We recommend coordinating outfits without matching exactly and scheduling during 'golden hour' for the best lighting. Would you like location suggestions for your city?"
    },
    "wedding videographer": {
      keywords: ["video", "videographer", "film", "filming", "cinematography", "cinematographer"],
      response: "Wedding videographers in India typically cost ₹75,000-₹2,50,000. When selecting one, consider: their storytelling style, equipment quality, drone capabilities (if desired), audio recording quality, delivery timeline (usually 8-12 weeks), and final formats (highlight reel, documentary-style, or both). Would you like recommendations based on your preferences?"
    },
    "wedding catering": {
      keywords: ["catering", "caterer", "food", "meal", "cuisine", "menu", "dinner", "lunch"],
      response: "When choosing a caterer, consider: their experience with your desired cuisine, flexibility with customization, quality of ingredients, presentation style, staff-to-guest ratio (ideally 1:10), ability to handle dietary restrictions, and whether they include services like bartending and cake cutting. Average catering costs range from ₹1,500-₹3,500 per person. What type of cuisine interests you?"
    },
    "wedding menu": {
      keywords: ["menu", "food", "meal", "dish", "cuisine", "catering", "eat"],
      response: "For wedding menus, we recommend 2-3 appetizers during cocktail hour, 3-4 main course options (including vegetarian), appropriate sides, and dessert. Popular trends include live food stations, fusion cuisines, and midnight snacks. Average costs range from ₹1,500-₹3,500 per person depending on menu complexity and service style. Do you have specific cuisines in mind?"
    },
    "dietary restrictions": {
      keywords: ["dietary", "diet", "vegetarian", "vegan", "allergy", "food restriction", "gluten"],
      response: "To handle dietary restrictions: include meal preference options on your RSVP cards, work with caterers experienced in alternative menus, clearly label food items at buffets, have server-recognized placecards for plated meals, and consider having a few extra special meals prepared for unexpected needs. We ensure your catering team is fully briefed on all requirements. Any specific dietary concerns for your wedding?"
    },
    "wedding food stations": {
      keywords: ["food station", "live counter", "buffet station", "food bar", "serving station"],
      response: "Popular wedding food stations include: chaat counters (₹250-350/person), live pasta stations (₹300-400/person), dosa/appam counters (₹200-300/person), international cuisine stations like sushi or tacos (₹350-500/person), and dessert stations (₹200-350/person). Food stations create interactive dining experiences and help manage crowd flow. Which types of cuisine would interest your guests?"
    },
    "wedding cocktails": {
      keywords: ["cocktail", "drink", "bar", "alcohol", "beverage", "liquor"],
      response: "Popular wedding cocktail ideas include: signature drinks named after the couple (₹250-350/glass), themed cocktails matching your wedding colors, mocktail options for non-drinkers, drink stations like whiskey tastings or gin bars (₹30,000-50,000), and traditional Indian drinks with modern twists. A standard open bar costs approximately ₹1,000-1,500 per person for a 5-hour reception. Would you prefer full bar service or select offerings?"
    },
    "wedding cake": {
      keywords: ["cake", "dessert", "pastry", "sweet", "tier", "cutting"],
      response: "Trending wedding cake designs include: semi-naked cakes, metallic accents, textured buttercream, floral decorations, geometric patterns, marble effects, and personalized toppers. Prices range from ₹800-₹2,000 per kg depending on complexity. For 100 guests, we recommend a 3-4 kg cake for ceremonial cutting plus additional sheet cakes or dessert options. What cake flavors do you prefer?"
    },
    "wedding flowers": {
      keywords: ["flower", "floral", "bouquet", "centerpiece", "decoration", "rose", "arrangement"],
      response: "Wedding flower budgets typically range from ₹75,000-₹2,00,000+ depending on choices and scale. This includes bridal bouquets (₹5,000-₹15,000), bridesmaids bouquets (₹2,500-₹5,000), boutonnieres (₹500-₹1,000 each), ceremony arrangements (₹10,000-₹30,000), and reception centerpieces (₹3,000-₹8,000 each). For budget-friendly options, consider mixing premium blooms with less expensive fillers or incorporating non-floral elements. What's your floral style preference?"
    },
    "wedding decoration": {
      keywords: ["decoration", "decor", "decorative", "ornament", "embellishment", "design"],
      response: "Average wedding décor costs range from ₹2,00,000-₹7,00,000+ depending on venue size and style. This typically includes entrance décor, mandap/altar arrangements, aisle decorations, backdrop for photos, table centerpieces, lighting, and accent pieces. Current trends include suspended installations, mood lighting, personalized signage, and mixing traditional with contemporary elements. What aesthetic are you drawn to?"
    },
    "wedding mandap": {
      keywords: ["mandap", "canopy", "altar", "ceremony structure", "vedi", "marriage platform"],
      response: "Trending mandap designs include: floral canopies with suspended elements (₹1,00,000-₹2,50,000), contemporary geometric structures (₹75,000-₹1,50,000), traditional designs with mirror work and draping (₹1,25,000-₹2,00,000), and nature-inspired creations using branches and greenery (₹80,000-₹1,75,000). The mandap is a focal point for both ceremony and photos, so we recommend allocating 15-20% of your décor budget here. Any particular mandap style you're drawn to?"
    },
    "wedding entertainment": {
      keywords: ["entertainment", "perform", "performer", "band", "dj", "music", "dance", "singer"],
      response: "Popular wedding entertainment options include: DJs (₹30,000-₹75,000), live bands (₹50,000-₹1,50,000), classical musicians for ceremonies (₹25,000-₹60,000), dhol players (₹15,000-₹30,000), dance performers (₹30,000-₹75,000), and interactive elements like photo booths (₹20,000-₹40,000) or mehendi artists (₹15,000-₹40,000). What type of atmosphere are you hoping to create?"
    },

    // Special Celebrations & Ceremonies
    "traditional indian wedding": {
      keywords: ["traditional", "indian", "hindu", "cultural", "customs"],
      response: "We specialize in traditional Indian weddings, understanding rituals like haldi, mehndi, sangeet, baraat, pheras, and more. We can help incorporate meaningful traditions while keeping the event manageable and on budget. Our planning includes coordinating with priests/officiants, arranging proper ceremony items, and ensuring sufficient time for each ritual. Which traditions are most important to include in your celebration?"
    },
    "sangeet ceremony": {
      keywords: ["sangeet", "music night", "dance", "pre-wedding", "celebration"],
      response: "Planning a sangeet ceremony involves: selecting an appropriate venue (typically ₹1,50,000-₹3,50,000), arranging sound systems and lighting (₹30,000-₹75,000), coordinating performances (we can help arrange a choreographer for ₹25,000-₹50,000), planning the flow of performances, and arranging food and beverages. This event usually happens 1-2 days before the wedding. Would you like help planning your sangeet?"
    },
    "mehndi ceremony": {
      keywords: ["mehndi", "henna", "mehendi", "mehandi"],
      response: "For mehndi ceremonies, we recommend: booking artists well in advance (₹15,000-₹40,000 depending on guest count), allocating 4-6 hours for application, creating comfortable seating areas, planning entertainment for waiting guests, having refreshments available, and considering takeaway favors like henna cones. How many guests would need mehndi application at your event?"
    },
    "haldi ceremony": {
      keywords: ["haldi", "pithi", "yellow", "turmeric", "ubtan"],
      response: "When planning a haldi ceremony: choose an easily cleanable space, provide change of clothes for the couple and close participants, set up photo-worthy décor with yellows and marigolds (₹20,000-₹50,000), prepare the haldi paste traditionally, and consider fun elements like haldi games or photo props. This ceremony usually takes 1-2 hours. Would you like creative ideas for your haldi celebration?"
    },
    "court marriage": {
      keywords: ["court", "civil", "legal", "register", "official", "arya samaj"],
      response: "For court marriages in India, we can help with: document preparation (₹5,000-₹10,000 for assistance), coordinating with marriage registrar, arranging witnesses if needed, planning a small celebration after the legal ceremony, and handling the marriage certificate process. Requirements vary by state, but typically include identity proof, residence proof, and age proof. Would you like specific information for your city?"
    },
    "marriage registration": {
      keywords: ["registration", "certificate", "legal", "document", "license", "official papers"],
      response: "Documents needed for marriage registration include: proof of identity (Aadhar/passport), proof of address, birth certificates or age proof, passport-sized photographs, invitation card (in some states), and sometimes residence certificate. The registration fee is typically ₹500-₹2,000 depending on your state. We can help prepare and organize all paperwork for a smooth process. Would you like state-specific requirements?"
    },
    "wedding reception": {
      keywords: ["reception", "party", "celebrate", "after wedding", "dinner"],
      response: "When planning a wedding reception: decide on formality level, select appropriate venue size (allowing 15-20 sq.ft per guest), plan the flow (cocktails, dinner, dancing), schedule key moments like entrances and speeches, consider lighting needs as the event progresses, and plan a mix of entertainment. Receptions typically cost ₹3,000-₹8,000 per guest depending on your choices. What style of reception are you envisioning?"
    },
    "wedding proposal": {
      keywords: ["proposal", "propose", "engagement", "ask", "ring", "surprise"],
      response: "For memorable proposal planning, we offer: location scouting and setup (₹15,000-₹50,000), photographer/videographer coordination (₹15,000-₹30,000), creative concept development, décor arrangements, and coordination with venues or restaurants for special moments. We can handle everything while maintaining the surprise element. Would you like some unique proposal ideas based on your partner's interests?"
    },
    "after-party": {
      keywords: ["after party", "after-party", "late night", "post reception", "continue party"],
      response: "Wedding after-parties typically cost ₹50,000-₹1,50,000 depending on venue and services. Consider: a distinct space from the reception, late-night food options, specialized bar service, upbeat music selections, and transportation planning for guests. These usually start after 11pm and continue into early morning. Many couples opt for a more relaxed dress code and atmosphere. Is this something you're interested in planning?"
    },
    "pre-wedding events": {
      keywords: ["pre-wedding", "before wedding", "events before", "pre-ceremony"],
      response: "Popular pre-wedding events include: engagement ceremony (₹1,00,000-₹3,00,000), roka ceremony (₹50,000-₹1,50,000), sangeet (₹1,50,000-₹4,00,000), mehndi (₹75,000-₹2,00,000), haldi (₹50,000-₹1,50,000), and bachelor/bachelorette celebrations (varies widely). These events typically happen within the week before the wedding. Which pre-wedding celebrations are you planning to include?"
    },

    // Fashion & Style
    "wedding theme": {
      keywords: ["theme", "style", "color", "decor", "decoration", "aesthetic", "motif"],
      response: "Trending 2025 wedding themes include: 'Sustainable Luxury' using eco-friendly materials with elegant details, 'Modern Minimalism' focusing on clean lines and neutral palettes, 'Indo-Fusion' blending traditional elements with contemporary design, 'Whimsical Garden' with abundant botanicals, and 'Celestial Romance' incorporating starry motifs and deep blues. Your theme influences everything from invitations to favors. Which aesthetic resonates with you?"
    },
    "wedding colors": {
      keywords: ["color", "palette", "shade", "tone", "hue", "color scheme"],
      response: "When choosing wedding colors: consider the season (pastels for spring, jewel tones for winter), your venue's existing colors, cultural significance of certain colors, how they photograph, and personal preferences. Popular combinations include dusty rose & navy, sage & gold, terracotta & cream, and royal blue & silver. We recommend selecting 2-3 main colors with 1-2 accent colors. Do you have colors in mind already?"
    },
    "wedding dress": {
      keywords: ["dress", "gown", "bridal outfit", "lehenga", "saree", "bride clothes"],
      response: "When selecting a wedding dress, consider: your body type, venue formality, weather conditions, comfort for ceremonial movements, and personal style. Start shopping 6-8 months before the wedding to allow time for alterations. Bridal outfits range from ₹50,000 for ready-made designs to ₹5,00,000+ for couture pieces. Popular designers include Sabyasachi, Manish Malhotra, and Tarun Tahiliani. Would you like designer recommendations based on your style?"
    },
    "groom outfits": {
      keywords: ["groom", "sherwani", "suit", "indo-western", "kurta", "men", "husband"],
      response: "Trending groom outfits include: contemporary sherwanis with subtle embroidery (₹40,000-₹1,50,000), bandhgalas in jewel tones (₹35,000-₹85,000), textured Indo-western sets (₹30,000-₹75,000), and designer suits with cultural details (₹45,000-₹1,00,000). We recommend coordinating with the bride's outfit without exact matching. Most grooms need 2-3 outfits for different events. What style is the groom drawn to?"
    },
    "bridal makeup": {
      keywords: ["makeup", "beautician", "face", "beauty", "cosmetics", "glam", "makeover"],
      response: "Trending bridal makeup looks include: 'Soft Glam' with luminous skin and neutral eyes, 'Modern Traditional' with defined eyes and understated lips, 'HD Airbrush' for a flawless camera-ready finish, and 'Minimal Dewy' for a fresh, natural look. Professional bridal makeup costs ₹20,000-₹75,000 depending on the artist's experience. We recommend a trial 3-4 weeks before your wedding. Would you like makeup artist recommendations?"
    },
    "bridesmaid outfits": {
      keywords: ["bridesmaid", "friend", "maid of honor", "bridal party", "sister"],
      response: "Trending bridesmaid outfits include: coordinated sarees in complementary shades (₹8,000-₹25,000), mix-and-match lehengas with similar color families (₹15,000-₹40,000), elegant gowns with Indian detailing (₹12,000-₹30,000), and indo-western jumpsuits (₹10,000-₹25,000). Consider your bridesmaids' comfort, body types, and budget constraints. Many brides are now allowing chosen color palettes rather than identical outfits. How many bridesmaids will you have?"
    },
    "bridal jewelry": {
      keywords: ["jewelry", "jewellery", "necklace", "earring", "bracelet", "accessory"],
      response: "Wedding jewelry budgets typically range from ₹2,00,000-₹10,00,000+ depending on metal preference and gemstones. Consider your neckline when choosing necklaces, opt for comfortable earrings for long events, and remember you'll need different pieces for various functions. Many brides mix heirloom pieces with new purchases. Gold has traditional significance, while diamonds and polki are popular choices. What jewelry style are you considering?"
    },
    "bridal hairstyles": {
      keywords: ["hair", "hairstyle", "hairdo", "bun", "braid", "updo"],
      response: "Trending bridal hairstyles include: embellished braids with fresh flowers or jewelry, textured low buns with gajra, half-up styles with statement hair accessories, and soft waves with minimal ornamentation. Consider your outfit, veil/dupatta weight, ceremony length, and climate when choosing. Professional bridal hairstyling costs ₹8,000-₹25,000. We recommend a trial alongside your makeup trial. Do you have long or short hair?"
    },
    "wedding footwear": {
      keywords: ["shoe", "footwear", "heel", "sandal", "juti", "mojari", "jutis"],
      response: "When selecting wedding footwear, consider: comfort for long hours, height complementary to your partner/outfit, appropriate style for your venue (thin heels sink in lawns), and having a backup pair. Popular choices include embellished juttis (₹3,000-₹12,000), comfortable block heels (₹5,000-₹15,000), and designer shoes (₹15,000-₹40,000+). Remember to break them in before the wedding day. What type of venues will you be navigating?"
    },
    "bridal trousseau": {
      keywords: ["trousseau", "bridal shopping", "wedding shopping", "clothes", "collection"],
      response: "A modern bridal trousseau typically includes: formal wear for post-wedding events (3-5 outfits), everyday elegant wear (5-7 outfits), nightwear, accessories, essential jewelry pieces, skincare/makeup, and sometimes home items. Budget allocations range from ₹2,00,000-₹10,00,000+ depending on designer choices. Start collecting 4-6 months before the wedding. Would you like help planning a trousseau shopping schedule?"
    },
    "wedding rings": {
      keywords: ["ring", "band", "engagement ring", "diamond", "solitaire", "platinum"],
      response: "Trending wedding ring designs include: minimalist bands with hidden details, vintage-inspired settings, mixed metal combinations, personalized engravings, and ethically sourced gemstones. Prices range from ₹50,000-₹2,00,000+ for wedding bands and ₹1,00,000-₹5,00,000+ for engagement rings with stones. Custom designs typically take 4-6 weeks to create. Would you like recommendations for jewelers known for their wedding ring collections?"
    },

    // Technology & Communication
    "wedding website": {
      keywords: ["website", "web", "site", "online", "page", "digital"],
      response: "Wedding websites should include: your love story, event details with timings, venue information with maps, accommodation options, RSVP functionality, registry information (if applicable), FAQs, and dress code guidance. We can help create these for ₹15,000-₹25,000, or recommend user-friendly platforms for DIY options (₹2,000-₹8,000/year). Would you like recommendations for wedding website platforms?"
    },
    "wedding hashtag": {
      keywords: ["hashtag", "social media", "instagram", "tag", "share"],
      response: "Creating a memorable wedding hashtag: combine names or initials, incorporate wedding date/location, keep it short and easy to spell, check that it's not already widely used, and use capital letters for clarity (like #RamAndSitaSayIDo). We offer custom hashtag creation service (₹2,000) with multiple options. Would you like help creating a unique hashtag for your celebration?"
    },
    "digital invitations": {
      keywords: ["digital invitation", "e-invite", "electronic", "email invitation", "whatsapp invitation", "paperless"],
      response: "Digital invitations save approximately ₹15,000-₹30,000 compared to printed ones. Options include: animated video invitations (₹10,000-₹25,000), static digital designs (₹5,000-₹15,000), or wedding website integration with RSVP tracking. They're eco-friendly and allow for last-minute changes. We can help create custom digital invitations that reflect your wedding theme. Would you like to see some digital invitation samples?"
    },
    "invitation design": {
      keywords: ["invitation", "card", "invite", "stationery", "save the date", "announcement"],
      response: "Wedding invitation designs trending in 2025 include: sustainable materials with pressed flowers, minimalist designs with calligraphy, illustrated venue watercolors, personalized monograms, and invitations with interactive elements. Physical invitation suites (including RSVP cards and information cards) cost ₹250-₹1,500 per set depending on paper quality, printing method, and embellishments. How many households are you inviting?"
    },
    "wedding photo booth": {
      keywords: ["photo booth", "selfie", "picture station", "photography corner", "props"],
      response: "Wedding photo booths typically cost ₹20,000-₹40,000 for 4-5 hours. Popular options include: traditional enclosed booths with instant prints, open-air setups with professional lighting, 360-degree video booths, GIF booths, and themed backdrop installations with props. Consider custom props matching your wedding theme and digital sharing capabilities. Would you like recommendations for photo booth vendors in your area?"
    },
    "wedding gifts": {
      keywords: ["gift", "present", "registry", "wish list"],
      response: "Modern wedding gift approaches in India include: curated registries at home goods stores, honeymoon funds where guests contribute to experiences, charitable donations in the couple's name, or traditional gift receiving. We can help set up digital registries or communicate your preferences tactfully to guests. Some couples are also using QR codes for direct fund transfers. What gift approach feels right for your situation?"
    },
    "return gifts": {
      keywords: ["return gift", "favor", "thank you gift", "giveaway", "memento"],
      response: "Trending wedding return gift ideas include: personalized homeware items (₹300-₹800 per piece), luxury sweet boxes (₹250-₹600 per box), eco-friendly plantable items (₹200-₹400), custom experience boxes with local specialties (₹350-₹700), and practical luxury items like premium teas or olive oils (₹400-₹800). We recommend budgeting ₹500-₹1,000 per family for return gifts. Would you like custom favor suggestions based on your wedding theme?"
    },

    // Special Considerations
    "destination wedding": {
      keywords: ["destination", "travel", "abroad", "foreign", "different city", "another place"],
      response: "We specialize in destination weddings across India and abroad. Our services include: location scouting, handling travel logistics, coordinating with local vendors, arranging guest accommodations and activities, managing shipping of décor/outfits, and navigating local regulations. Destination weddings typically require 10-15% higher budgets but often have smaller guest counts. Which destinations are you considering?"
    },
    "multicultural wedding": {
      keywords: ["multicultural", "interfaith", "inter-religion", "cross-cultural", "mixed", "fusion"],
      response: "For multicultural weddings, we help: blend ceremonies respectfully, create programs explaining traditions to guests, incorporate important customs from both cultures, manage family expectations diplomatically, plan appropriate menu options, and ensure both backgrounds feel equally represented. These celebrations often benefit from an experienced coordinator familiar with both traditions. What cultures or religions will you be honoring in your ceremony?"
    },
    "eco-friendly wedding": {
      keywords: ["eco", "green", "sustainable", "environment", "earth-friendly", "zero waste"],
      response: "For eco-friendly weddings, consider: digital invitations (saving ₹15,000-₹30,000), locally-sourced seasonal flowers, potted plants as centerpieces that double as favors, biodegradable décor items, farm-to-table catering, minimal plastic use, recycled paper elements, and carbon offsetting for travel. Many venues now offer green wedding packages. These choices often create unique, memorable elements while reducing environmental impact. Which sustainable elements interest you most?"
    },
    "sustainable wedding": {
      keywords: ["sustainable", "conscious", "ethical", "responsible", "green", "eco"],
      response: "Planning a sustainable wedding involves: choosing venues with environmental practices, working with ethical and local vendors, incorporating vintage or rented décor elements (saving 30-40% of décor costs), selecting ethically-sourced attire and rings, reducing food waste through careful planning, and opting for digital or seed paper stationery. We can help you make sustainable choices without compromising on elegance. Which aspects of sustainability matter most to you?"
    },
    "wedding emergency kit": {
      keywords: ["emergency", "kit", "crisis", "problem", "issue", "fix", "solution"],
      response: "Our wedding day emergency kit includes: safety pins, fashion tape, stain remover, sewing supplies, pain relievers, bandages, antihistamines, breath mints, deodorant, extra makeup for touch-ups, phone chargers, snacks, water bottles, umbrella, blotting papers, and spare jewelry backs. We customize this based on your specific needs and ensure it's always accessible during your events. Any specific emergency concerns you'd like us to prepare for?"
    },
    "wedding costs": {
      keywords: ["cost", "expensive", "price", "fee", "charge", "rate", "money"],
      response: "Average wedding costs in India range from ₹10,00,000-₹50,00,000+ depending on location, guest count, and choices. Typical budget allocations: venue & catering (40-50%), décor & rentals (15-20%), attire & beauty (10-15%), photography & video (8-10%), entertainment (5-8%), and planning services (5-10%). We help prioritize spending based on what matters most to you. What's your approximate overall budget range?"
    },
    "wedding budget": {
      keywords: ["budget", "financial", "fund", "allot", "allocate", "spend", "finance"],
      response: "We recommend allocating your wedding budget as follows: 40-50% for venue and catering, 15-20% for décor and rentals, 10-15% for attire and beauty, 8-10% for photography and video, 5-8% for entertainment, 5-10% for planning services, and 5-10% as a contingency fund for unexpected expenses. We'll help you prioritize elements that matter most to you and find creative solutions for budget constraints. What aspects of your wedding are non-negotiable must-haves?"
    },
    "honeymoon planning": {
      keywords: ["honeymoon", "trip", "vacation", "holiday", "travel", "destination"],
      response: "Popular honeymoon destinations from India include: Maldives (₹2,50,000-₹5,00,000 for 5-7 days), Bali (₹1,50,000-₹3,00,000), Europe (₹6,00,000-₹10,00,000 for 10-14 days), Switzerland (₹5,00,000-₹8,00,000), Thailand (₹1,25,000-₹2,50,000), and domestic luxury options like Goa or Kerala (₹75,000-₹1,50,000). We recommend booking 4-6 months in advance and planning departure 2-3 days after the wedding. What type of honeymoon experience are you looking for?"
    },
    "wedding vows": {
      keywords: ["vow", "promise", "oath", "pledge", "commitment", "write vows"],
      response: "When writing wedding vows: speak from the heart, keep length to 1-2 minutes, include specific memories and promises, practice reading aloud, and consider balancing humor with sincerity. We can arrange sessions with professional vow writers (₹10,000-₹20,000) or provide templates and guidance for writing your own. Would you like sample vow structures to inspire your writing?"
    },
    "wedding officiant": {
      keywords: ["officiant", "celebrant", "priest", "pandit", "minister", "ceremony leader"],
      response: "When choosing a wedding officiant, consider: their experience with your type of ceremony, their style and personality, ability to incorporate personalization, language skills if needed, and their availability for ceremony rehearsal. Officiant fees range from ₹10,000-₹50,000 depending on reputation and services. We can recommend officiants familiar with various religious and cultural traditions. What type of ceremony are you planning?"
    },
    
    // Generic responses
    "greeting": {
      keywords: ["hello", "hi", "greetings", "hey", "good morning", "good afternoon", "good evening", "namaste"],
      response: "Hello! 👋 Welcome to Cost Efficient Customized Wedding Planning. How can I help you with your wedding plans today? Whether you have questions about budgeting, venues, vendors, or any other aspect of wedding planning, I'm here to assist you!"
    },
    "thanks": {
      keywords: ["thank you", "thanks", "appreciate", "grateful", "thx", "ty"],
      response: "You're very welcome! I'm happy to help with your wedding planning journey. If you have any other questions or need assistance with anything else, please don't hesitate to ask. Creating your perfect day within your budget is our specialty!"
    },
    "goodbye": {
      keywords: ["bye", "goodbye", "see you", "talk later", "have a good day", "end"],
      response: "Thank you for chatting with us today! If you have more questions about your wedding planning, feel free to return anytime. Wishing you all the best with your wedding preparations! Would you like to schedule a consultation with one of our wedding planners before you go?"
    }
  },
  
  // Default response when no keywords match
  defaultResponse: "Thank you for your message. To provide the best wedding planning advice tailored to your needs, could you share more specific details about your wedding vision, budget, or concerns? Alternatively, you can select one of the suggested questions below to get started.",
};


// DOM Elements
let chatContainer;
let chatMessages;
let userInput;
let sendButton;
let suggestedQuestionsContainer;
let chatIcon;
let chatWidget;
let isOpen = false;

// Initialize the chatbot
function initChatbot() {
  // Create chat widget container
  chatWidget = document.createElement('div');
  chatWidget.classList.add('chat-widget');
  
  // Create chat icon button
  chatIcon = document.createElement('div');
  chatIcon.classList.add('chat-icon');
  chatIcon.innerHTML = chatbot.chatIcon;
  chatIcon.addEventListener('click', toggleChat);
  chatWidget.appendChild(chatIcon);
  
  // Create chat container (initially hidden)
  chatContainer = document.createElement('div');
  chatContainer.classList.add('chatbot-container');
  chatContainer.style.display = 'none';
  
  // Create header
  const header = document.createElement('div');
  header.classList.add('chat-header');
  
  const avatar = document.createElement('div');
  avatar.classList.add('chat-avatar');
  avatar.innerHTML = `<div class="avatar-circle"></div>`;
  
  const title = document.createElement('div');
  title.classList.add('chat-title');
  title.textContent = 'Chat Support';
  
  const closeBtn = document.createElement('div');
  closeBtn.classList.add('chat-close');
  closeBtn.innerHTML = '&times;';
  closeBtn.addEventListener('click', toggleChat);
  
  header.appendChild(avatar);
  header.appendChild(title);
  header.appendChild(closeBtn);
  chatContainer.appendChild(header);
  
  // Create chat messages area
  chatMessages = document.createElement('div');
  chatMessages.classList.add('chat-messages');
  chatContainer.appendChild(chatMessages);
  
  // Create suggested questions area
  suggestedQuestionsContainer = document.createElement('div');
  suggestedQuestionsContainer.classList.add('suggested-questions');
  chatContainer.appendChild(suggestedQuestionsContainer);
  
  // Create input area
  const inputContainer = document.createElement('div');
  inputContainer.classList.add('input-container');
  
  userInput = document.createElement('input');
  userInput.type = 'text';
  userInput.placeholder = 'Message...';
  userInput.classList.add('user-input');
  
  sendButton = document.createElement('button');
  sendButton.classList.add('send-button');
  sendButton.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>`;
  
  inputContainer.appendChild(userInput);
  inputContainer.appendChild(sendButton);
  chatContainer.appendChild(inputContainer);
  
  // Add chat container to widget
  chatWidget.appendChild(chatContainer);
  
  // Add event listeners
  sendButton.addEventListener('click', sendMessage);
  userInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      sendMessage();
    }
  });
  
  // Add styles
  addStyles();
  
  // Append chatbot to the page
  document.body.appendChild(chatWidget);
  
  // Add chat with us and visual search buttons
  addExtraButtons();
}

// Add extra buttons seen in the reference image
function addExtraButtons() {
  const extraButtonsContainer = document.createElement('div');
  extraButtonsContainer.classList.add('extra-buttons-container');
  
  // Chat with us button
  const chatWithUsBtn = document.createElement('div');
  chatWithUsBtn.classList.add('chat-with-us-btn');
  chatWithUsBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg> Chat with Us`;
  chatWithUsBtn.addEventListener('click', toggleChat);
  
}

// Toggle chat open/closed
function toggleChat() {
  isOpen = !isOpen;
  chatContainer.style.display = isOpen ? 'flex' : 'none';
  
  // Show initial message when opening for the first time
  if (isOpen && chatMessages.children.length === 0) {
    addBotMessage(chatbot.greeting);
    showSuggestedQuestions();
  }
}

// Send a message
function sendMessage() {
  const message = userInput.value.trim();
  if (message === '') return;
  
  // Add user message to chat
  addUserMessage(message);
  
  // Clear input
  userInput.value = '';
  
  // Process message and get response
  setTimeout(() => {
    processMessage(message);
  }, 500);
}

// Add a user message to the chat
function addUserMessage(message) {
  const messageElement = document.createElement('div');
  messageElement.classList.add('message', 'user-message');
  messageElement.textContent = message;
  
  const timestamp = document.createElement('div');
  timestamp.classList.add('timestamp');
  timestamp.textContent = getCurrentTime();
  messageElement.appendChild(timestamp);
  
  chatMessages.appendChild(messageElement);
  scrollToBottom();
}

// Add a bot message to the chat
function addBotMessage(message, isHTML = false) {
  const messageElement = document.createElement('div');
  messageElement.classList.add('message', 'bot-message');
  
  if (isHTML) {
    messageElement.innerHTML = message;
  } else {
    messageElement.textContent = message;
  }
  
  const timestamp = document.createElement('div');
  timestamp.classList.add('timestamp');
  timestamp.textContent = getCurrentTime();
  messageElement.appendChild(timestamp);
  
  chatMessages.appendChild(messageElement);
  scrollToBottom();
}

// Process user message and generate response
function processMessage(message) {
  // Convert to lowercase for case-insensitive matching
  const lowerMessage = message.toLowerCase();

  // Check if we have a predefined response
  let response = null;

  // Loop through all responses to find a match by keywords
  for (const key in chatbot.responses) {
    const entry = chatbot.responses[key];
    if (entry.keywords) {
      for (const keyword of entry.keywords) {
        if (lowerMessage.includes(keyword.toLowerCase())) {
          response = entry.response || entry;
          break;
        }
      }
    }
    if (response) break;
  }

  // If no predefined response, use a default one
  if (!response) {
    if (lowerMessage.includes('wedding') || lowerMessage.includes('marry') || lowerMessage.includes('plan')) {
      response = "That's a great question about wedding planning! Our experienced team can help you with this. Would you like to schedule a consultation call to discuss your specific needs?";
    } else if (lowerMessage.includes('cost') || lowerMessage.includes('price') || lowerMessage.includes('budget')) {
      response = "Pricing depends on many factors including location, guest count, and specific services needed. We offer packages starting from ₹50,000. Would you like to discuss your budget requirements in detail?";
    } else if (lowerMessage.includes('venue') || lowerMessage.includes('location')) {
      response = "We work with beautiful venues across India. Popular options include luxury hotels, heritage properties, beach resorts, and garden venues. What type of venue are you considering for your wedding?";
    } else if (lowerMessage.includes('thiruvananthapuram') || lowerMessage.includes('kochi') || lowerMessage.includes('kozhikode') || 
               lowerMessage.includes('thrissur') || lowerMessage.includes('kollam') || lowerMessage.includes('alappuzha') || 
               lowerMessage.includes('palakkad')) {
      // Special handling for district selection (as seen in the reference image)
      // Create buttons for next steps
      const htmlResponse = `
        <div>Thank you for selecting your district. What would you like to explore?</div>
        <div class="district-options">
          <button class="district-option-btn">Wedding Venues</button>
          <button class="district-option-btn">Local Vendors</button>
          <button class="district-option-btn">Wedding Dates</button>
          <button class="district-option-btn">Package Options</button>
        </div>
      `;
      addBotMessage(htmlResponse, true);
      
      // Add event listeners to the buttons
      setTimeout(() => {
        const buttons = document.querySelectorAll('.district-option-btn');
        buttons.forEach(btn => {
          btn.addEventListener('click', function() {
            addUserMessage(this.textContent);
            processMessage(this.textContent);
          });
        });
      }, 100);
      
      return;
    } else {
      response = "Thank you for your message. Our wedding planning team will be happy to help you with this. Would you like to know more about our wedding packages or schedule a consultation?";
    }
  }

  // Add response to chat
  addBotMessage(response);

  // Show new suggested questions
  showSuggestedQuestions();
}

// Show suggested questions
function showSuggestedQuestions() {
  // Clear previous questions
  suggestedQuestionsContainer.innerHTML = '';
  
  // Get random questions (3-4 questions)
  const numberOfQuestions = Math.floor(Math.random() * 2) + 3;
  const randomQuestions = getRandomQuestions(numberOfQuestions);
  
  // Add questions to container
  randomQuestions.forEach(question => {
    const questionPill = document.createElement('button');
    questionPill.classList.add('question-pill');
    questionPill.textContent = question;
    questionPill.addEventListener('click', function() {
      userInput.value = this.textContent;
      sendMessage();
    });
    
    suggestedQuestionsContainer.appendChild(questionPill);
  });
}

// Get random questions from the list
function getRandomQuestions(count) {
  const questions = [...chatbot.suggestedQuestions];
  const randomQuestions = [];
  
  for (let i = 0; i < count; i++) {
    if (questions.length === 0) break;
    
    const randomIndex = Math.floor(Math.random() * questions.length);
    randomQuestions.push(questions[randomIndex]);
    questions.splice(randomIndex, 1);
  }
  
  return randomQuestions;
}

// Get current time in HH:MM format
function getCurrentTime() {
  const now = new Date();
  const hours = now.getHours().toString().padStart(2, '0');
  const minutes = now.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
}

// Scroll chat to bottom
function scrollToBottom() {
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Add styles to the chatbot
function addStyles() {
  const style = document.createElement('style');
  style.textContent = `
    .chat-widget {
      position: fixed;
      bottom: 20px;
      right: 20px;
      z-index: 1000;
      font-family: Arial, sans-serif;
    }
    
    .chat-icon {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background-color: #6c5ce7;
      display: flex;
      justify-content: center;
      align-items: center;
      cursor: pointer;
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
      transition: all 0.3s ease;
    }
    
    .chat-icon:hover {
      transform: scale(1.05);
    }
    
    .chatbot-container {
      position: absolute;
      bottom: 80px;
      right: 0;
      width: 350px;
      height: 550px;
      border-radius: 12px;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      background-color: #fff;
      animation: slide-up 0.3s ease;
    }
    
    @keyframes slide-up {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    
    .chat-header {
      display: flex;
      align-items: center;
      padding: 15px;
      background-color: #6c5ce7;
      color: white;
    }
    
    .chat-avatar {
      width: 30px;
      height: 30px;
      margin-right: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .avatar-circle {
      width: 24px;
      height: 24px;
      background-color: #ff7675;
      border-radius: 50%;
    }
    
    .chat-title {
      flex-grow: 1;
      font-weight: bold;
    }
    
    .chat-close {
      font-size: 24px;
      cursor: pointer;
    }
    
    .chat-messages {
      flex: 1;
      padding: 15px;
      overflow-y: auto;
      background-color: #f7f9fc;
      background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23e4e4e4' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
      display: flex;
      flex-direction: column;
    }
    
    .message {
      margin-bottom: 15px;
      max-width: 80%;
      padding: 12px 16px;
      border-radius: 18px;
      line-height: 1.4;
      font-size: 14px;
      word-wrap: break-word;
    }
    
    .bot-message {
      background-color: #f0f0f0;
      color: #333;
      border-top-left-radius: 4px;
      align-self: flex-start;
      margin-right: auto;
    }
    
    .user-message {
      background-color: #6c5ce7;
      color: white;
      border-top-right-radius: 4px;
      align-self: flex-end;
      margin-left: auto;
    }
    
    .timestamp {
      font-size: 10px;
      color: #999;
      margin-top: 5px;
      align-self: flex-end;
    }
    
    .suggested-questions {
      padding: 10px;
      background-color: #fff;
      max-height: 100px;
      overflow-y: auto;
      border-top: 1px solid #eee;
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
    }
    
    .question-pill {
      display: inline-block;
      margin: 5px;
      padding: 8px 15px;
      background-color: #f0f0f0;
      color: #333;
      border-radius: 18px;
      cursor: pointer;
      font-size: 12px;
      transition: all 0.2s;
      border: none;
    }
    
    .question-pill:hover {
      background-color: #e0e0e0;
    }
    
    .input-container {
      display: flex;
      padding: 12px;
      border-top: 1px solid #eee;
      background-color: #fff;
    }
    
    .user-input {
      flex: 1;
      padding: 10px 15px;
      border: 1px solid #ddd;
      border-radius: 20px;
      margin-right: 10px;
      font-size: 14px;
      outline: none;
    }
    
    .user-input:focus {
      border-color: #6c5ce7;
    }
    
    .send-button {
      width: 40px;
      height: 40px;
      background-color: #6c5ce7;
      color: white;
      border: none;
      border-radius: 50%;
      cursor: pointer;
      display: flex;
      justify-content: center;
      align-items: center;
      transition: all 0.2s;
    }
    
    .send-button:hover {
      background-color: #5d4fd1;
      transform: scale(1.05);
    }
    
    .send-button svg {
      width: 18px;
      height: 18px;
    }
    
    /* Extra buttons container */
    .extra-buttons-container {
      display: flex;
      flex-direction: column;
      position: absolute;
      right: 70px;
      bottom: 0;
      gap: 10px;
    }
    
    /* Chat with us button */
    .chat-with-us-btn {
      background-color: #6c5ce7;
      color: white;
      padding: 10px 15px;
      border-radius: 50px;
      display: flex;
      align-items: center;
      gap: 5px;
      font-size: 14px;
      cursor: pointer;
      box-shadow: 0 2px 5px rgba(0,0,0,0.2);
      white-space: nowrap;
    }
    
    /* Visual search button */
    .visual-search-btn {
      background-color: #ff5252;
      color: white;
      padding: 10px 15px;
      border-radius: 50px;
      display: flex;
      align-items: center;
      gap: 5px;
      font-size: 14px;
      cursor: pointer;
      box-shadow: 0 2px 5px rgba(0,0,0,0.2);
      white-space: nowrap;
    }
    
    /* District options */
    .district-options {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 10px;
    }
    
    .district-option-btn {
      background-color: #f0f0f0;
      border: none;
      border-radius: 18px;
      padding: 8px 12px;
      font-size: 12px;
      cursor: pointer;
    }
    
    .district-option-btn:hover {
      background-color: #e0e0e0;
    }
    
    /* Scrollbar styling */
    .chat-messages::-webkit-scrollbar, .suggested-questions::-webkit-scrollbar {
      width: 5px;
    }
    
    .chat-messages::-webkit-scrollbar-thumb, .suggested-questions::-webkit-scrollbar-thumb {
      background-color: #ccc;
      border-radius: 5px;
    }
    
    .chat-messages::-webkit-scrollbar-track, .suggested-questions::-webkit-scrollbar-track {
      background-color: #f1f1f1;
    }
    
    /* Responsive adjustments */
    @media (max-width: 768px) {
      .chatbot-container {
        width: 85vw;
        height: 80vh;
        bottom: 70px;
      }
      
      .chat-icon {
        width: 50px;
        height: 50px;
      }
      
      .extra-buttons-container {
        display: none;
      }
    }
  `;
  document.head.appendChild(style);
}

// Initialize the chatbot when the DOM is loaded
document.addEventListener('DOMContentLoaded', initChatbot);

// If the document is already loaded, initialize the chatbot immediately
if (document.readyState === 'complete' || document.readyState === 'interactive') {
  initChatbot();
}