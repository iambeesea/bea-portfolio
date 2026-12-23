-- Euro Link Shopify Store: add the two product listings with their pictures.
update public.projects set
  features = array['Product-led homepage: the LVTOPSUN G4 front and centre with two clear paths, shop the G4 or make a trade enquiry, and its headline specs (16.07 kWh, 8,000 cycles at 90% depth of discharge and a 10-year warranty) right below.',
    'The product, explained simply: why the G4 (with or without solar, cheaper electricity later, UK support) and how it works in three steps: charge, store and use.',
    'Shop by category: battery storage, solar equipment and EV chargers, each with its own collection.',
    'Home battery listing: photos of the LVTOPSUN G4 from three angles beside a full specifications table, from battery energy and cycle life to size and weight.',
    'Hybrid inverter listing: the same layout for the 6 kW inverter, with its power, solar input and battery details in one easy-to-scan table.',
    'Built for phones: the specs, product story and categories stack in a single, easy scroll on a phone.',
    'A trade path for installers, retailers and businesses: a trade enquiry page, a freephone number in the announcement bar, and About and Contact pages on the UK distribution.'],
  feature_images = array['/images/projects/shop-hero.webp', '/images/projects/shop-how.webp', '/images/projects/shop-category.webp', '/images/projects/shop-listing-g4.webp', '/images/projects/shop-listing-inverter.webp'],
  overview = 'A Shopify store for Euro Link Industrial, a Leeds-based business that supplies and supports LVTOPSUN battery storage across the UK. The storefront is built and password-protected until launch: the homepage, collections, navigation and the About, Contact and Trade Enquiries pages are in place, and the first two product listings are drafted, ahead of the product catalogue going live.',
  role_detail = 'Built the Shopify store: theme customisation, homepage sections, collections, product listings, navigation and pages, and the trade enquiry path.'
where slug = 'euro-link-shopify';
