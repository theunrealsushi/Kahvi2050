export type Tag = "Bestseller" | "New" | "Limited" | "Certified" | "Featured" | "Exclusive" | "Seasonal" | "Community Pick";

export interface Offering {
  id: string;
  name: string;
  shortDescription: string;
  description: [string, string, string];
  price: string;
  priceUnit?: string;
  priceLabel?: string;
  tag?: Tag;
  image?: string;
  creatorCredit?: [string, string];
  creatorCreditPlacement?: "full" | "details" | "details-end" | "after-dpp";
  purchaseNote?: string;
  priceNote?: string;
  productOptions?: string[];
  hideAvailability?: boolean;
  ctaLabel: string;
  ingredients?: string[];
}

export interface Category {
  id: string;
  name: string;
  description: string;
  offerings: Offering[];
}

export interface Narrative {
  id: string;
  name: string;
  tagline: string;
  description: string;
  heroSubtext: string;
  accent: string;
  secondary: string;
  feel: string;
  categories: Category[];
} 

const regulated: Narrative = {
  id: "regulated",
  name: "Regulated Future",
  tagline: "",
  description: "A regulated marketplace governed by the Finnish Consumer Authority and the Finnish Roasters Association. Every product, service and event is approved, tracked and accountable. This marketplace imagines a future where coffee has shifted from a habit that Finland's residents take for granted, into a scarce and regulated commodity. Coffee is  treated as something that carries environmental, cultural and economic value, in a world now dealing with the consequences of unchecked and linear economic growth. The narrative highlights inequality, with the wealthy people able to continue enjoying café culture, while others have limited access to coffee. The underground coffee networks reveal resistance to government control and a desire to preserve the rich, third wave coffee culture that looked so promising a few decades ago. Overall, the fiction suggests that in the future, climate pressures may transform everyday pleasures into controlled luxuries, forcing society to rethink consumption.",
  heroSubtext: "Procurement Portal v14.2 ",
  accent: "#c04a2a",
  secondary: "#d4b84a",
  feel: "institutional",
  categories: [
    {
      id: "products",
      name: "Products",
     
      offerings: [
        {
          id: "delicious-alternatives",
          name: "Cafeebo™ Delicious Alternatives",
          image: "../images/cafeebo-delicious-alternatives.png",
          priceUnit: "500G",
          creatorCredit: [
            "Co-created with anonymous contributors.",
            "Some contributors felt that coffee alternatives were not a negative thing. Transitioning to alternatives could serve post-extractive aims such as reducing pressure on the environment or helping people overcome coffee addiction.",
          ],
          shortDescription: "A coffee alternative so delicious you forget what the original thing tasted like.",
          description: [
            "The blend replicates the mouthfeel, aroma signature, and stimulant profile of pre-collapse arabica at a fraction of the ecological cost.",
            "Available in three approved roast variants: Light, Balanced and Dark",
        
          ],
          price: "€18.50",
          ctaLabel: "Add to Procurement Cart",
          ingredients: [
            "Fermented mycoprotein base (Fusarium venenatum, EU-approved strain MYC-2047)",
            "Chicory root extract (Cichorium intybus, certified organic)",
            "Roasted barley malt (Hordeum vulgare)",
            "Natural arabica aroma compounds (synthetic-identical, ref. AROMA-FI-2049-391)",
            "Stabiliser: sunflower lecithin (E322)",
          ],
        },
        {
          id: "blends",
          name: "Heritage Blends",
          image: "../images/heritage-blends.png",
          creatorCredit: [
            "Co-created with Jari Kujala.",
            "When coffee becomes scarce and expensive, Finns take a page from their resilient past and blend their coffee with chicory root and barley, helping it go a long way while adding a signature toasty flavour.",
          ],
          shortDescription: "Take page from the past and give chicory and barley blends a try, curated for that vintage feel.",
          description: [
            "Formulated by a group of experts from the International Coffee Organization, and homegrown in Finland. Delicious flavour profile with reduced caffeine dependency. Shelf-stable for up to 18 months.",
           
          ],
          price: "€24.00",
          ctaLabel: "Check Availability",
        },
      ],
    },
    {
      id: "services",
      name: "Services",
      
      offerings: [
        {
          id: "bean-dispensary",
          name: "The Bean Dispensary",
          image: "../images/bean-dispensary.png",
          creatorCredit: [
            "Co-created with Sasha Tråp.",
            "The Finnish Coffee Roasters Association ensures that all coffee brought into the country is produced according to European Union Deforestation Regulation 4.0. The coffee is tested for purity. Package-free dispensers prevent waste. Youth under 18 are given limited ration to prevent addiction.",
          ],
          shortDescription: "Beans are sold unpackaged in dispensaries run by the Finnish Coffee Roasters Association.",
          description: [
            "The Finnish Coffee Bean Dispensary is a network of 214 certified stores across Finland.",
            "Users authenticate before dispensing. Customers bring their own containers or purchase single-use bio-compostable jars at an additional charge.",
            "Store locations are displayed on the Kahvi 2050 approved vendor map."
          ],
          price: "€33.30 / serving",

          ctaLabel: "Find Nearest Terminal",
        },
        {
          id: "kahvi-museo",
          name: "Kahvi Museo",
          image: "./images/kahvi-museo.png",
          priceLabel: "Adult ticket // VAT included",
          creatorCredit: [
            "Co-created with Frans Piuva and Jari Kujala",
            "Frans envisioned a small museum that teaches the history of coffee, how its cultivation affects the environment and what the future of coffee might look like. Jari imagined a lot of interactivity aimed at youth, including games to discover the origin of different beans. Additionally, the dangers of coffee addiction are demonstrated through an escape room puzzle.",
          ],
          shortDescription: "A state-registered heritage experience documenting the pre-Collapse history of coffee cultivation and trade in Finland.",
          description: [
            "Tampere-based Kahvi Museo documents the full lifecycle of coffee culture, from colonial trade routes through the Scandinavian third-wave movement to the present-day regulatory transition period and post-extractivism.",
            "Interactive activities include discovering the origin of beans and learning about coffee addiction through an in-house escape room. Kahvi Museo is a certified cultural heritage service."
          ],
          price: "€15.00 / adult",
          ctaLabel: "Verify Citizen ID & Buy Ticket",
        },
        {
          id: "very-berry",
          name: "Very Berry",
          image: "./images/very-berry.png",
          creatorCredit: [
            "Co-created with Ha Nguyen and Alejandro Arce.",
            "For Ha, a local signature drink blending cascara with Finnish berries becomes the starting point for a wildly popular café chain serving food and drinks made of unutilised coffee plant parts. Alejandro imagines specific recipes that use cascara and other underutilised coffee plant parts to create unique garnishings.",
          ],
          creatorCreditPlacement: "details-end",
          shortDescription: "Very-berry is Finland’s signature circular economy café with 6 locations in the capital region.",
          description: [
            "Drinks and snacks utilise all parts from the coffee process, from cascara syrups to coffee leaf chips.",
            "Get immersed in the tropical décor and feel like you have been transported to real coffee farm.",
          ],
          price: "Menu pricing",
          ctaLabel: "Verify Citizen ID to Book a Table",
        },
        {
          id: "finnish-environmental-data-lab",
          name: "Finnish Environmental Data Lab",
          image: "./images/finnish-environmental-data-lab.png",
          shortDescription: "Finnish Environmental Data Lab (FEDL) designs circular benchmarks for industries and discovers best practices through analysis of big data.",
          description: [
            "While the effects of climate change, raw material availability and pollution are continuously monitored FEDL aims to transition to closed-loop systems through evidence-based research. ",
            "Services include batch origin ledger, carbon offset calculation and certification, waste stream reporting, and automated compliance submissions.",
            "Ledgers are powered by Blobchain 4.0. Visit FEDL’s Website to see all available services. "
          ],
          ctaLabel: "Visit Official Website",
        },
        {
          id: "post-consumer-nutrients",
          name: "Renutrient Centre",
          image: "./images/renutrient-centre.png",
          creatorCredit: [
            "Co-created with Sasha Tråp.",
            "Sasha felt that it was not enough to collect coffee grounds at scale, but there was a need to analyse their properties more carefully, such as oils, nutrients and pigments that could be useful for other industries. This led to the need for an exclusive research and processing unit.",
          ],
          creatorCreditPlacement: "details-end",
          shortDescription: "Certified processing service converting spent beverage grounds into approved secondary nutrient products.",
          description: [
            "Post Consumer Nutrients operates Finland's largest licensed grounds-to-nutrients processing facility, converting an estimated 4.2 tonnes of spent beverage material per week into certified horticultural inputs and approved food-grade protein supplements.",
            "The service is available to commercial preparation sites, institutional kitchens, and residential subscribers.",
            "Processing certificates carry the Finnish Environmental Data Lab Mark and are accepted by the national carbon offset registry."
          ],
          price: "",

          ctaLabel: "Request a Tour",
        },
      ],
    },
    {
      id: "events",
      name: "Events",
      offerings: [
        {
          id: "ive-bean-underground",
          name: "Bean Underground",
          image: "./images/bean-underground.png",
          creatorCredit: [
            "Co-created with Catalina Biemans.",
            "When coffee becomes regulated and hard to source, a young, underground movement erupts, hosting parties with smuggled beans and exploring coffee rituals from different parts of the world.",
          ],
          creatorCreditPlacement: "details",
          shortDescription: "A cultural party with rare and special drinks",
          description: [
            "Come experience an cultural party with different rituals from global citizens and special botanical drinks. Meet like-minded people, dance all night to the beats from surprise DJ's. Location will be communicated before the event."
          ],
          price: "€25.00",
          priceLabel: "Suggested donation per person",
          ctaLabel: "Sign up to guest list",
        },
      ],
    },
  ],
};

const techno: Narrative = {
  id: "techno",
  name: "Technosolutionist Future",
  tagline: "",
  description: "The smart marketplace for next-generation beverage innovation. Discover AI-formulated products, precision automation services, and the community powering the fourth-wave coffee revolution.This narrative imagines a future where coffee continues to be central to life, but becomes more intentionally consumed, or rather, “dosed”. Scientific developments move at a rapid pace, inspired by a new era of space exploration, making sophisticated technology accessible to anyone on earth who can afford it. AI is peripheral to these developments, being utilized only for narrow, functional tasks. The presented values of energy conservation, circularity and optimisation, all have fingerprints of a world that is trying to leverage technology to live a comfortable life within planetary boundaries. Technology also acts as a connector in old or new ways, as humans still value social relationships with other humans. In addition to this, technology is also widely used to connect with animals and plants. This technologically managed future comes with trade-offs – unprecedented personal data collection and inevitable adoption by humans who cannot afford to be left behind.",
  heroSubtext: "Powered by Kahvi Intelligence Engine™ — Real-time personalisation active",
  accent: "#37c2e2",
  secondary: "#5f7a6e",
  feel: "sleek",
  categories: [
    {
      id: "products",
      name: "Products",
      offerings: [
        {
          id: "post-consumer-nutrients-2",
          name: "Post Consumer Nutrients",
          image: "./images/post-consumer-nutrients-techno.png",
          creatorCredit: [
            "Co-created with Sasha Tråp.",
            "Sasha felt that it was not enough to collect coffee grounds at scale, but there was a need to analyse their properties more carefully, such as oils, nutrients and pigments that could be useful for other industries. This led to the need for an exclusive research and processing unit.",
          ],
          creatorCreditPlacement: "after-dpp",
          productOptions: ["Oil", "Binder", "Glitter", "Pigment", "Caffeine"],
          priceLabel: "Price range per kg",
          shortDescription: "Refined nutrients recovered from post-consumer coffee grounds and prepared as industrial product inputs.",
          description: [
            "Choose between oil, binder, glitter, pigment and caffeine. Each nutrient stream is analysed, isolated and packaged by application, ready for use in food, material and creative industries."
          ],
          price: "€25.00–€85.00 / kg",
          ctaLabel: "Order Now",
        },
        {
          id: "zero-gravity-coffee",
          name: "Zero Gravity Brew-mug",
          image: "./images/zero-gravity-coffee.png",
          shortDescription: "A self-brewing coffee mug with vaccuum technology. Invented for space. Now available for everyone.",
          description: [
            "",
            "",
            "",
          ],
          price: "€268.00",
          ctaLabel: "Add to Cart",
        },
        {
          id: "dr-device",
          name: "BioZip",
          image: "./images/biozip.png",
          creatorCredit: [
            "Co-created with Mantė Žygelytė.",
            "The BioZip Codes connect to various food-related devices, including coffee machines to tailor your drink to your health needs. This can help overcome coffee addiction, or reduce the need for awkward conversations about cholestrol and acid reflux.",
          ],
          creatorCreditPlacement: "details",
          shortDescription: "Your smart watch or health ring has a code that can be scanned to read your health profiles.",
          description: [
            "",
            "",
            "",
          ],
          price: "€2.99 / month",
          ctaLabel: "Purchase Unique BioZip",
        },
        {
          id: "coffee-machine-sleep-tracker",
          name: "Coffee Machine Sleep Tracker",
          image: "./images/coffee-machine-sleep-tracker.png",
          creatorCredit: [
            "Co-created with Mantė Žygelytė.",
            "In a world where devices keep talking to each other, one's smart watch can tell one's coffee machine how well they slept and it will adjust the caffeine dose accordingly. This can help avoid unnecessary coffee consumption and optimise caffeine intake, saving money and reducing addiction.",
          ],
          creatorCreditPlacement: "after-dpp",
          shortDescription: "",
          description: [
            "The Sleep Tracker module bridges your existing brewer and your sleep data, learning the relationship between your consumption timing and your recovery quality. It attaches magnetically to the base of any 2050 compatible machine. Scan your smart watch or ring to calibrate the module and begin adjusting your brew. The module has a 3-year battery life and is fully field-serviceable. It comes with 6 months of refillable CafeeboTM coffee alternative. Additional Cafeebo can be purchased through the Kahvi 2050 website.",
            "",
            "",
          ],
          price: "€89.00",
          ctaLabel: "Add to Cart",
        },
      ],
    },
    {
      id: "services",
      name: "Services",
      description: "Technology-forward preparation and experience services. Staffed by algorithms, supervised by humans, and optimised for outcomes.",
      offerings: [
        {
          id: "paradigm-shift-infusions-bar",
          name: "Paradigm Shift Infusions Bar",
          image: "./images/paradigm-shift-infusions.png",
          creatorCredit: [
            "Co-Created with N, a Helsinki-based chef.",
            "Paradigm Shift Bar creates nutritious drinks from the post-consumer nutrients, imparting both flavour and caffeine.",
          ],
          creatorCreditPlacement: "details",
          shortDescription: "A smoothie and mocktails bar that offers post-consumer nutrient infusions, including coffee.",
          description: [
            "Walk-ins are welcome during off-peak hours (10:00–12:00, 14:30–16:30). Peak-hour slots require a 15-minute advance reservation through the app.",
            "",
            "",
            ],
          price: "€9.50–€18.00",
          ctaLabel: "Book a Seat",
        },
        {
          id: "hologram-farmer",
          name: "Hologram Farmer",
          image: "./images/hologram-farmer.png",
          creatorCredit: [
            "Co-created with Alejandro Arce.",
            "The Hologram Farmer was introduced as a way to bring technology to cafes in an experiential way without the isolation of personal devices. This was a way to connect the producer with the coffee consumer, helping them understand the true value of coffee and the journey from bean-to-cup.",
          ],
          creatorCreditPlacement: "details",
          shortDescription: "A hologram coffee farmer from sits across the table from you at a café and tells you about the process.",
          description: [
            "Our cafe in Vallila offers a unique experience - drink coffee with your coffee farmer. The hologram of the farmer sits across the table from you, tells you about the process of growing coffee. they also tell you about their life, their family and aspirations.",
            "",
            "",
          ],
          price: "€55.00 / session",
          ctaLabel: "Book a Table",
        },
        {
          id: "robot-barista",
          name: "Robot Barista",
          image: "./images/robot-barista.png",
          creatorCredit: [
            "Co-created with Alejandro Arce and Frans Piuva.",
            "Data enabled coffee machines built on algorithms and automation could improve efficiency and reduce the administrative burden in offices and grocery stores. The robots could also be trained with smartwatch data of regular customers to brew coffees that suit individual health and taste preferences, while reducing waste.",
          ],
          shortDescription: "This AI enabled system at cafés takes orders, makes recommendations, brews espresso shots and orders new coffee when its out. It can tailor the caffeine, acidity and fat content to suit your health profile.",
          description: [
            "The BioZip module learns and tailors  caffeine, acidity and fat content to suit your customers' health profiles.",
            "The Renutrient module processes spent grounds into pellets ready for post-consumer processing",
            "",
          ],
          price: "From €480.00",
          priceLabel: "Rental price per month",
          ctaLabel: "Get a Quote",
        },
      ],
    },
    {
      id: "community",
      name: "Community",
      description: "A fourth-wave coffee community builds, shares, and solves. Membership unlocks early access, co-creation tools, and collective intelligence.",
      offerings: [
        {
          id: "internood-community",
          name: "Internood Community",
          image: "./images/internood-community.png",
          creatorCredit: [
            "Co-Created with Lari Salomaa.",
            "The global tribe was imagined as a digital platform that promotes radical transparency and producer equality. The members of the tribe are global coffee lovers, enthusiasts, producers and industry professionals who are concerned about the future of agriculture.",
          ],
          creatorCreditPlacement: "full",
          shortDescription: "A global fourth-wave community of farmers, business owners, technologists and innovators working at the intersection of agriculture, drink innovation and beverage culture.",
          description: [
            "Membership includes: access to the Internood private forum, a monthly digest of pre-imagesation research, priority tickets to Kahvi 2050 events, and a profile in the community directory. Members regularly collaborate on open-source tooling, share job opportunities, and peer-review each other's technical work.",
            "Applications are reviewed monthly. Applicants are asked to provide a brief professional biography and a short statement of interest. 80% of applications are accepted. Student memberships are available at a reduced rate for registered higher education students.",
            ""
          ],
          price: "€42.00 / year",
          priceLabel: "Annual membership",
          ctaLabel: "Apply Now",
        },
        {
          id: "tech-forests",
          name: "Tech Forests",
          image: "./images/tech-forests-circuit.png",
          creatorCredit: [
            "Co-Created with an anonymous civil engineer at Helsinki Coffee Week 2026.",
            "The tech forests were inspired by the trend of carbon credit investing, to preserve forests while providing food and having a space for nature-connected-technology development. Bacteria, fungi and livestock could co-exist to create self-sustaining ecosystems. A diverse human community too co-exists with other natural stakeholders.",
          ],
          shortDescription: "A forest ecosystem planted by human technologists and managed by mushrooms.",
          description: [
            "Tired of the crowded city life but find the villages too boring? Introducing Tech Forest Settlements! The self-sustaining ecosystem has been curated with animals, fungi and pollinators.",
            "Water-cleaning systems using bacteria and mycelial lighting solutions are being developed live here! ",
            "The brand new Nordic Coffee Forest now has both hot-seats and dorms. Come explore options in this inclusive and diverse techie community.",
          ],
          price: "€79.99–€17,999",
          priceLabel: "Price per month",
          ctaLabel: "Apply for a space",
        },
      ],
    },
  ],
};

const crafted: Narrative = {
  id: "crafted",
  name: "Crafted Future",
  tagline: "",
  description: "A cooperative marketplace rooted in Finnish craft. Coffee is highly valued, not just for its functional properties or scarcity, but for its inherent social properties. The moments in which coffee is consumed are elevated, and time feels stretched. While there is no explicit mention of coffee scarcity, the high prices, the dispensary model, and gratefulness to the producers and pollinators alike, points to a world that is slowly recovering from the harshest effects of climate change. There is no way forward but to create post-extractive systems with space built-in for reflection.",
  heroSubtext: "Collectively owned and collectively elevated",
  accent: "#D4B84A",
  secondary: "#5f7a6e",
  feel: "warm",
  categories: [
    {
      id: "services",
      name: "Services",
      description: "",
      offerings: [
        {
          id: "bean-dispensary-2",
          name: "The Bean Dispensary",
          image: "./images/crafted-bean-dispensary.png",
          creatorCredit: [
            "Co-created with Sasha Tråp.",
            "The Finnish Coffee Roasters Association ensures that all coffee brought into the country is produced according to European Union Deforestation Regulation 4.0. The coffee is tested for purity. Package-free dispensers prevent waste. Youth under 18 are given limited ration to prevent addiction.",
          ],
          shortDescription: "Beans are sold unpackaged in dispensaries run by the Finnish Roasters Association.",
          description: [
            "Customers bring their own containers or purchase single-use bio-compostable jars at an additional charge.",
            "Store locations are displayed on the Kahvi 2050 approved vendor map",
            "Members of the cooperative receive a 15% discount on all purchases. Community events are held in the space on the first Thursday of each month."
          ],
          price: "€4.00–€30.00 / 500g",
          ctaLabel: "Visit Us",
        },
        {
          id: "kahvitauko-services",
          name: "Kahvitauko Services",
          image: "./images/kahvitauko-services.png",
          creatorCredit: [
            "Co-created with Sophie Lauren.",
            "The 2050 coffee break service would be provided by a pop-up café and a professional barista. The service was envisioned to create an intentional cognitive break for employees through a terrace atmosphere and a facilitator who encouraged people from different departments to mingle. The kahvitauko would play a role in employee wellbeing rather than be reduced to a transactional perk.",
          ],
          shortDescription: "A mobile preparation service bringing skilled baristas to workplaces, care homes, and community spaces across the Helsinki region.",
          description: [
            "People come to work once a week to enjoy a wholesome coffee and make low threshold social interactions thanks to the expert facilitators.",
            "Bookings are typically for two-hour slots, during which the barista prepares and serves for the group and is available for conversation about the material, the craft, and the cooperative's work.",
            "A minimum booking of 4 guests applies. All equipment is transported in a cargo bicycle with zero-emission delivery as standard."
          ],
          price: "€140.00 / 2-hour slot",
          ctaLabel: "Book a Barista",
        },
        {
          id: "group-therapy",
          name: "Group Therapy",
          image: "./images/group-therapy.png",
          creatorCredit: [
            "Co-created with an anonymous Food Scientist.",
            "This service was born as an antidote to over-optimisation of human function through substances. Here, participants would learn to balance emotional regulation using holistic nutrition and intentional activities, moving away from a purely substance-driven dosing mindset. The group plays an important role  in peer learning and providing exposure to the spectrum of life experiences.",
          ],
          shortDescription: "A facilitated sensory exploration session combining guided tasting, somatic awareness practice, and open conversation.",
          description: [
            "Self-regulation sessions developed by nutritionists, psychologists and social workers to help people build healthier relationships with coffee",
            "Booking is available for individuals and private groups. A sliding-scale fee structure is available — contact us.",
            "",
          ],
          price: "€42.00 / person",
          ctaLabel: "Reserve a Place",
        },
        {
          id: "community-cafe",
          name: "Community Cafe",
          image: "./images/community-cafe.png",
          creatorCredit: [
            "Co-created with Mantė Žygelytė.",
            "When the acquisition and gentrification of iconic local cafés becomes rampant, a community movement uses boycotts and legal measures to strategically bankrupt, and then buy back these cafes. The community owned model tries to keep the prices affordable by offering various payment methods including a sliding scale and time-banking barter.",
          ],
          shortDescription: "A community-owned café space open to all, with hyperlocal characteristics.",
          description: [
            "Community Cafe is a community-owned space in the Suvilahti district operating on a pay-what-you-can model.",
            "The space is open daily from 07:00 to 20:00 and doubles as a venue for cooperative meetings, skill-sharing sessions, language exchanges, repair cafés, and community dinners.",
            "The kitchen is entirely plant-based. Dogs and children are welcome. Wi-Fi is available. There is a suggested contribution of €4 per preparation. The space was bought back by residents after it was abandoned by an American coffee chain that became unprofitable in 2041."
          ],
          price: "Pay what you can",
          ctaLabel: "Let us know you'll be dropping in",
        },
        {
          id: "baristas-choice",
          name: "Barista's Selection",
          image: "./images/baristas-selection-2052.png",
          creatorCredit: [
            "Co-created with Mirka Nieminen.",
            "Coffee enthusiasts line up for the release of limited edition coffee blends by their favourite barista, the way people used to wait in line for the new iPhone back in the 020's. These coffees are legit, because if you can’t trust your local barista, who can you even trust? Since this is reminiscent of the Finnish tradition of lining up for buckets,the coffee beans are sold in a bucket.",
          ],
          shortDescription: "A subscription service curated entirely by cooperative baristas",
          description: [
            "Barista's Selection is a monthly drop built around a simple premise: baristas prepare a small roasted sample with a  personal note about the it.",
            "The note that accompanies each selection is typically candid and reflects the personality of the barista as much as the sample itself.",
            "Coffee enthusiasts line up for the release of  limited edition coffee blends by their favourite barista, the way people used to wait in line for the new iphone back in the 020's."
          ],
          price: "€18.99",
          priceLabel: "Price per 250g",
          ctaLabel: "Subscribe",
        },
      ],
    },
    {
      id: "events",
      name: "Events",
      description: "",
      offerings: [
        {
          id: "coffee-ritual-workshops",
          name: "Coffee Ritual Workshops",
          image: "./images/coffee-ritual-workshops.png",
          creatorCredit: [
            "Co-created with an anonymous barista.",
            "In a world where preserving and developing the craft is prioritised, workshops seek to educate consumers to raise the bar and understand the spectrum of coffees that are possible.",
          ],
          shortDescription: "Small-group hands-on sessions exploring historical and contemporary preparation rituals from Finnish and global traditions.",
          description: [
            "Coffee Ritual Workshops are hosted by cooperative members with specialist knowledge of preparation traditions such as Ethiopian ceremony, Nordic filter culture, Turkish preparation, and others. Each workshop focuses on one tradition and runs for approximately three hours.",
            "",
            "Workshops are held at the Roasters Association's Bean Dispensaries. A full schedule is published at the start of each season."
          ],
          price: "€35.55",
          priceLabel: "Price per person for one workshop",
          ctaLabel: "Browse the Schedule",
        },
        {
          id: "rite-of-passage",
          name: "Coming of Age",
          image: "./images/wilderness-ritual.png",
          purchaseNote: "Prices Include venue booking, tarot reading, chef’s menu, bean curation and packaging, and ceremony.",
          creatorCredit: [
            "Co-created with Jari Kujala, Mirka Nieminen and Anja Presnukhina",
            "The Coming of Age ceremony celebrates responsible consumption, thanking the producers and pollinators in presence of community. With the right to drink cofee comes various other responsibilites.",
          ],
          creatorCreditPlacement: "details",
          shortDescription: "Children brew their first cup of coffee in the wilderness when they turn 16, in a ceremony with loved ones who bless them and impart words of wisdom.",
          description: [
            "",
            "",
            ""
          ],
          price: "€85.00 / 3 days",
          ctaLabel: "Book a Date",
        },
        {
          id: "cynical-trials",
          name: "Cynical Trials",
          image: "./images/cynical-trials.png",
          creatorCredit: [
            "Co-created with Sasha Tråp.",
            "If we need to develop new flavour notes for new coffee species, customers can play an active role in co-creating these flavour notes through sampling and feedback. For this reason, Sasha imagines participating in a cynical trial (a play on clinical trial).",
          ],
          shortDescription: "The sampling programme gives people the opportunity to try roasts and blends of liberica to develop its flavour.",
          description: [
            "",
            "",
            ""
          ],
          price: "€5.50",
          priceLabel: "Price for membership",
          hideAvailability: true,
          ctaLabel: "Apply to be a Taste Curator",
        },
      ],
    },
    {
      id: "community",
      name: "Community",
      description: "",
      offerings: [
        {
          id: "barista-exchange",
          name: "Crop-to-Cup Fellowship",
          image: "./images/crop-to-cup.png",
           creatorCredit: [
            "Co-created with Frans Piuva and Anja Presnukhina",
            "The exchange programme was envisioned as both cultural and developmental. Finnish professionals would learn from production environments while farmers would learn about where their crop ends up in a consumption environment in Finland. The exchange could lead to R & D and recognise farmers as 'professionals'.",
          ],
          shortDescription: "A cultural exchange programme for baristas and farmers, facilitated by Erasmus. Looks great on any resumé.",
          description: [
            "Baristas and roasters travel to a producer country. In exchange, farmers and other professionals from producer companies spend a few months in Finland. During these fellowships, the professionals engage deeply with their host café or farm and learn new things together.",
            "",
            ""
          ],
          price: "€6000.00",
          priceNote: "Full and partial scholarships available through the Finnish Roasters Association and the EU New Horizons Fund.",
          ctaLabel: "Apply for the Fellowship",
        },
      ],
    },
  ],
};

export const narratives: Narrative[] = [regulated, techno, crafted];

export const narrativeMap: Record<string, Narrative> = {
  regulated,
  techno,
  crafted,
};

export function getNarrativeCategory(narrativeId: string, categoryId: string): Category | undefined {
  const narrative = narrativeMap[narrativeId];
  return narrative?.categories.find((c) => c.id === categoryId);
}

export function getOffering(narrativeId: string, categoryId: string, offeringId: string): Offering | undefined {
  const category = getNarrativeCategory(narrativeId, categoryId);
  return category?.offerings.find((o) => o.id === offeringId);
}
