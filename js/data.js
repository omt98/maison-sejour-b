// Single source of truth for Maison Séjour Variant B (The Bath Edition)
// CONFIG: Add your WhatsApp number in international format without '+' (e.g. "2010XXXXXXXX")
const WHATSAPP_NUMBER = "";

const SKUS = [
  {
    "id": "MS-BTH-001",
    "collection": "vanity",
    "name": "Alba Limestone-Matte 6-Piece Master Suite",
    "tagline": "Complete 6-piece organic stoneware-finish porcelain ensemble: lidded waste vessel, enclosed brush, rounded dispenser, dual tumblers, and soap dish.",
    "material": "Matte Porcelain & Brushed Steel",
    "pieces": "6-Piece Suite",
    "price": 4960,
    "image": "assets/skus/MS-BTH-001.jpg",
    "dims": "Bin 20 × 26 × 20 cm · Dispenser 8 × 15 cm",
    "mounting": "Freestanding · Ships assembled",
    "care": "Wipe matte porcelain with damp soft cloth; avoid abrasives.",
    "unit_label": "Per set"
  },
  {
    "id": "MS-BTH-002",
    "collection": "vanity",
    "name": "Siena Scalloped Sandstone 6-Piece Master Suite",
    "tagline": "Tactile carved-scallop warm travertine porcelain ensemble delivering resort-grade cohesion across sink and toilet zones.",
    "material": "Carved Travertine Porcelain",
    "pieces": "6-Piece Suite",
    "price": 4960,
    "image": "assets/skus/MS-BTH-002.jpg",
    "dims": "Bin 20 × 26 × 20 cm · Dispenser 8 × 15 cm",
    "mounting": "Freestanding · Ships assembled",
    "care": "Mild soap & dry cloth; keep steel brush handle dry.",
    "unit_label": "Per set"
  },
  {
    "id": "MS-BTH-003",
    "collection": "vanity",
    "name": "Verona Blush-Travertine 4-Piece Countertop Set",
    "tagline": "Solid natural veined blush-sand marble dispenser, tumbler, and soap dish unified on a matching carved stone vanity tray.",
    "material": "Natural Honed Marble & Brass Pump",
    "pieces": "4-Piece Set",
    "price": 3520,
    "image": "assets/skus/MS-BTH-003.jpg",
    "dims": "Tray 28 × 2.5 × 14 cm · Dispenser 8 × 17 cm",
    "mounting": "Freestanding · Ready to place",
    "care": "Neutral stone cleaner only; avoid acidic splashes.",
    "unit_label": "Per set"
  },
  {
    "id": "MS-BTH-004",
    "collection": "vanity",
    "name": "Carrara Veined Stone 4-Piece Set on Walnut Plinth",
    "tagline": "Heavyweight sculpted lilac-taupe veined marble vessels resting neatly on a hand-finished walnut wood base tray.",
    "material": "Natural Veined Marble & Solid Walnut",
    "pieces": "4-Piece Set",
    "price": 2320,
    "image": "assets/skus/MS-BTH-004.jpg",
    "dims": "Plinth 29 × 2.5 × 13 cm · Dispenser 8 × 17 cm",
    "mounting": "Freestanding · Ready to place",
    "care": "Wipe marble dry; re-oil walnut base periodically.",
    "unit_label": "Per set"
  },
  {
    "id": "MS-BTH-005",
    "collection": "vanity",
    "name": "Onyx & Natural Bamboo 6-Piece Architectural Suite",
    "tagline": "Finely fluted matte charcoal 6-piece ensemble crowned with warm natural bamboo lids, collars, and tray accents.",
    "material": "Fluted Matte Resin-Stone & Natural Bamboo",
    "pieces": "6-Piece Suite",
    "price": 1040,
    "image": "assets/skus/MS-BTH-005.jpg",
    "dims": "Bin 19 × 25 × 19 cm · Dispenser 7.5 × 16 cm",
    "mounting": "Freestanding · Ships assembled",
    "care": "Wipe bamboo lids dry after heavy steam.",
    "unit_label": "Per set"
  },
  {
    "id": "MS-BTH-006",
    "collection": "vanity",
    "name": "Pebble-Grey & Bamboo 6-Piece Minimalist Suite",
    "tagline": "Horizontally ribbed warm pebble-grey bathroom suite paired with satin natural bamboo lids and collars.",
    "material": "Ribbed Matte Stone-Finish & Bamboo",
    "pieces": "6-Piece Suite",
    "price": 830,
    "image": "assets/skus/MS-BTH-006.jpg",
    "dims": "Bin 19 × 25 × 19 cm · Dispenser 7.5 × 16 cm",
    "mounting": "Freestanding · Ships assembled",
    "care": "Gentle damp cloth; avoid soaking bamboo collars.",
    "unit_label": "Per set"
  },
  {
    "id": "MS-BTH-007",
    "collection": "vanity",
    "name": "Botanica Matte Ivory Porcelain 4-Piece Vanity Set",
    "tagline": "Satin matte cream porcelain pump dispenser, sculpted orb toothbrush holder, and ceramic tray with subtle muted-sage leaf relief.",
    "material": "Matte Glazed Porcelain",
    "pieces": "4-Piece Set",
    "price": 1120,
    "image": "assets/skus/MS-BTH-007.jpg",
    "dims": "Tray 26 × 2 × 13 cm · Dispenser 8 × 16 cm",
    "mounting": "Freestanding · Ready to place",
    "care": "Hand wash porcelain; wipe glazed relief gently.",
    "unit_label": "Per set"
  },
  {
    "id": "MS-BTH-008",
    "collection": "vanity",
    "name": "Kyoto Faceted Ceramic Dispenser Duo on Bamboo Tray",
    "tagline": "Twin geometric-faceted matte ivory and matte charcoal ceramic pump bottles with bamboo collars unified on a carved bamboo tray.",
    "material": "Matte Ceramic & Natural Bamboo",
    "pieces": "3-Piece Duo + Tray",
    "price": 320,
    "image": "assets/skus/MS-BTH-008.jpg",
    "dims": "Tray 22 × 1.5 × 11 cm · Bottles 7 × 18 cm",
    "mounting": "Freestanding · Ready to place",
    "care": "Refillable pump bottles; dry bamboo base weekly.",
    "unit_label": "Per set"
  },
  {
    "id": "MS-BTH-009",
    "collection": "vanity",
    "name": "Atelier Grid Matte Dispenser with Bamboo Collar",
    "tagline": "Minimalist grid-embossed cylindrical pump dispenser in warm taupe, ivory, or charcoal topped with a tactile bamboo collar.",
    "material": "Matte Stone-Finish & Bamboo Collar",
    "pieces": "Single Dispenser",
    "price": 240,
    "image": "assets/skus/MS-BTH-009.jpg",
    "dims": "8 × 17 × 8 cm (3.1 × 6.7 × 3.1 in)",
    "mounting": "Freestanding · Refillable pump",
    "care": "Wipe matte shell clean; rinse pump mechanism periodically.",
    "unit_label": "Per piece",
    "isolated_image": "assets/skus/isolated/MS-BTH-009.jpg"
  },
  {
    "id": "MS-BTH-010",
    "collection": "vessels",
    "name": "Aurelia Walnut-Framed Mirror on Brushed Brass Stand",
    "tagline": "Sculptural tilting oval walnut hardwood vanity mirror poised on a slender brushed-brass countertop easel.",
    "material": "Solid Walnut Wood & Brushed Brass",
    "pieces": "Single Mirror",
    "price": 620,
    "image": "assets/skus/MS-BTH-010.jpg",
    "dims": "21 × 31 × 12 cm (8.3 × 12.2 × 4.7 in)",
    "mounting": "Countertop easel · Arrives assembled",
    "care": "Dust walnut frame dry; clean glass with lint-free cloth.",
    "unit_label": "Per piece",
    "isolated_image": "assets/skus/isolated/MS-BTH-010.jpg"
  },
  {
    "id": "MS-BTH-011",
    "collection": "vessels",
    "name": "Nordic Solid Oiled Oak Tissue Vessel",
    "tagline": "Heirloom-weight solid European oak facial tissue box with softly chamfered edges and satin oiled grain.",
    "material": "Solid Oiled Oak Wood",
    "pieces": "Single Vessel",
    "price": 880,
    "image": "assets/skus/MS-BTH-011.jpg",
    "dims": "24 × 10 × 13 cm (9.4 × 3.9 × 5.1 in)",
    "mounting": "Freestanding · Fits standard boxes",
    "care": "Wipe oiled oak dry; avoid standing water.",
    "unit_label": "Per piece",
    "isolated_image": "assets/skus/isolated/MS-BTH-011.jpg"
  },
  {
    "id": "MS-BTH-012",
    "collection": "vessels",
    "name": "Siena Linen-Leatherette Valet Tissue Organizer",
    "tagline": "Two-tone warm ivory and taupe linen-textured leatherette tissue cover with integrated amenity slots for combs or travel kits.",
    "material": "Textured Linen-Grain Leatherette",
    "pieces": "Single Valet Box",
    "price": 350,
    "image": "assets/skus/MS-BTH-012.jpg",
    "dims": "26 × 10 × 18 cm (10.2 × 3.9 × 7.1 in)",
    "mounting": "Freestanding · Ready to place",
    "care": "Damp microfiber cloth only; mild soap for spills.",
    "unit_label": "Per piece"
  },
  {
    "id": "MS-BTH-013",
    "collection": "vessels",
    "name": "Atelier Fluted Stoneware Lidded Apothecary Vessel",
    "tagline": "Artisanal ribbed cream stoneware canister with domed knob lid and tactile rope-and-wood bead handles for cotton pads or bath salts.",
    "material": "Fluted Matte Stoneware, Rope & Wood",
    "pieces": "Single Lidded Vessel",
    "price": 1200,
    "image": "assets/skus/MS-BTH-013.jpg",
    "dims": "11 × 15 × 11 cm (4.3 × 5.9 × 4.3 in)",
    "mounting": "Freestanding · Removable lid",
    "care": "Dry wipe stoneware; keep rope accents dry.",
    "unit_label": "Per piece"
  },
  {
    "id": "MS-BTH-014",
    "collection": "vessels",
    "name": "Solis Amber Glass & Cork Sphere Apothecary Jar",
    "tagline": "Mouth-blown warm amber borosilicate glass jar sealed with an oversized natural Portuguese cork sphere stopper.",
    "material": "Amber Borosilicate Glass & Natural Cork",
    "pieces": "Single Canister",
    "price": 1920,
    "image": "assets/skus/MS-BTH-014.jpg",
    "dims": "10 × 16 × 10 cm (3.9 × 6.3 × 3.9 in)",
    "mounting": "Freestanding · Cork seal included",
    "care": "Hand wash glass vessel; brush cork stopper dry.",
    "unit_label": "Per piece",
    "isolated_image": "assets/skus/isolated/MS-BTH-014.jpg"
  },
  {
    "id": "MS-BTH-015",
    "collection": "vessels",
    "name": "Côte French Cane & Solid Oak Vanity Tray",
    "tagline": "Woven natural rattan cane webbing framed in solid warm oak with curved carry handles — built for rolled hand towels and bottles.",
    "material": "Woven Natural Cane & Solid Oak",
    "pieces": "Single Tray",
    "price": 1040,
    "image": "assets/skus/MS-BTH-015.jpg",
    "dims": "35 × 5 × 24 cm (13.8 × 2.0 × 9.4 in)",
    "mounting": "Freestanding · Ships assembled",
    "care": "Wipe oak frame damp; keep cane weave dry.",
    "unit_label": "Per piece",
    "isolated_image": "assets/skus/isolated/MS-BTH-015.jpg"
  },
  {
    "id": "MS-BTH-016",
    "collection": "vessels",
    "name": "Marquetry Teakwood Architectural Tray Duo",
    "tagline": "Set of two nesting organic-mosaic natural teakwood trays adding instant warmth to marble vanities or soaking-tub ledges.",
    "material": "Hand-Laid Natural Teakwood",
    "pieces": "Set of 2 Trays",
    "price": 2400,
    "image": "assets/skus/MS-BTH-016.jpg",
    "dims": "L: 38 × 4 × 26 cm · S: 30 × 4 × 20 cm",
    "mounting": "Freestanding · Nested 2-piece set",
    "care": "Soft damp cloth; oil teak lightly for coastal stays.",
    "unit_label": "Per set"
  },
  {
    "id": "MS-BTH-017",
    "collection": "vessels",
    "name": "Onsen Slatted Bamboo Bath Mat & Soap Dish",
    "tagline": "Water-resistant natural bamboo slatted spa mat paired with a matching self-draining carved bamboo bar-soap dish.",
    "material": "Water-Treated Natural Bamboo",
    "pieces": "2-Piece Spa Set",
    "price": 400,
    "image": "assets/skus/MS-BTH-017.jpg",
    "dims": "Mat 60 × 3 × 40 cm · Dish 12 × 2 × 8 cm",
    "mounting": "Floor-laying · Ships flat",
    "care": "Stand mat upright to air dry after showers.",
    "unit_label": "Per set"
  },
  {
    "id": "MS-BTH-018",
    "collection": "scent",
    "name": "Noir & Brass 3-Piece Signature Fragrance Coffret",
    "tagline": "Curated boutique fragrance ritual pairing a matte charcoal reed diffuser, scented candle, and fine linen room mist with brushed-gold caps.",
    "material": "Matte Black Glass & Brushed Brass",
    "pieces": "3-Piece Fragrance Set",
    "price": 1680,
    "image": "assets/skus/MS-BTH-018.jpg",
    "dims": "Diffuser 150 ml · Candle 180 g · Mist 100 ml",
    "mounting": "Freestanding · Gift-ready coffret",
    "care": "Trim candle wick to 5 mm before each lighting.",
    "unit_label": "Per set"
  },
  {
    "id": "MS-BTH-019",
    "collection": "scent",
    "name": "Neroli & Driftwood Glass Reed Diffuser",
    "tagline": "Heavyweight clear apothecary glass reed diffuser crowned with a brushed brass collar and natural rattan reeds.",
    "material": "Heavy Apothecary Glass & Brushed Gold",
    "pieces": "Diffuser + Reeds",
    "price": 1150,
    "image": "assets/skus/MS-BTH-019.jpg",
    "dims": "9 × 24 × 9 cm (3.5 × 9.4 × 3.5 in) · 200 ml",
    "mounting": "Freestanding · 8 reeds included",
    "care": "Flip reeds weekly for refreshed scent throw.",
    "unit_label": "Per piece"
  },
  {
    "id": "MS-BTH-020",
    "collection": "scent",
    "name": "Velvet Taupe Frosted Glass Wood-Wick Candle Trio",
    "tagline": "Three frosted sand-taupe glass candle vessels poured with clean-burning scented wax and crackling natural wood wicks.",
    "material": "Frosted Sand Glass & Natural Wood Wick",
    "pieces": "Set of 3 Candles",
    "price": 1330,
    "image": "assets/skus/MS-BTH-020.jpg",
    "dims": "8 × 9 × 8 cm each (3.1 × 3.5 × 3.1 in)",
    "mounting": "Freestanding · 3-candle set",
    "care": "Allow full melt pool on first burn; keep off drafts.",
    "unit_label": "Per set"
  },
  {
    "id": "MS-BTH-021",
    "collection": "scent",
    "name": "Sanctuary Scent, Candle & Wood Tray Vignette",
    "tagline": "Ready-to-style circular solid wood tray ensemble combining an amber glass diffuser, ribbed votive holder, frosted candle, and rattan accents.",
    "material": "Natural Wood, Ribbed Glass & Wax",
    "pieces": "5-Piece Styled Tray",
    "price": 1200,
    "image": "assets/skus/MS-BTH-021.jpg",
    "dims": "Tray Ø 24 × 2 cm (9.4 × 0.8 in)",
    "mounting": "Freestanding · 5-piece styled set",
    "care": "Wipe wood tray dry; lift candles before wiping.",
    "unit_label": "Per piece"
  },
  {
    "id": "MS-BTH-022",
    "collection": "scent",
    "name": "Travertine Stoneware Pillar Candle Holder",
    "tagline": "Porous sand-toned cylindrical stoneware candle vessel accented with twisted organic cotton rope and raw wooden beads.",
    "material": "Textured Stoneware, Cotton Rope & Wood",
    "pieces": "Single Holder",
    "price": 640,
    "image": "assets/skus/MS-BTH-022.jpg",
    "dims": "10 × 18 × 10 cm (3.9 × 7.1 × 3.9 in)",
    "mounting": "Freestanding · Fits Ø 7.5 cm pillar",
    "care": "Dust stoneware gently; keep rope clear of flame.",
    "unit_label": "Per piece"
  },
  {
    "id": "MS-BTH-023",
    "collection": "scent",
    "name": "Alabaster Sculpted Stoneware Taper Trio",
    "tagline": "Graduated set of rustic off-white sculpted ceramic taper holders adding organic architectural height to bathroom shelves.",
    "material": "Rustic Matte Stoneware & Twine",
    "pieces": "Set of 3 Heights",
    "price": 350,
    "image": "assets/skus/MS-BTH-023.jpg",
    "dims": "H: 14 / 11 / 8 cm · Base Ø 6 cm",
    "mounting": "Freestanding · Fits standard tapers",
    "care": "Warm cloth to lift wax drips cleanly.",
    "unit_label": "Per set"
  },
  {
    "id": "MS-BTH-024",
    "collection": "scent",
    "name": "Terre Two-Tone Earth Ceramic Sculptural Vase",
    "tagline": "Matte sand and rich umber glazed ceramic architectural vase ideal for dried pampas plumes or preserved eucalyptus.",
    "material": "Hand-Glazed Earth Stoneware",
    "pieces": "Single Vase",
    "price": 1040,
    "image": "assets/skus/MS-BTH-024.jpg",
    "dims": "13 × 22 × 13 cm (5.1 × 8.7 × 5.1 in)",
    "mounting": "Freestanding · Watertight interior",
    "care": "Hand wash glaze; ideal for dried stems or fresh branches.",
    "unit_label": "Per piece",
    "isolated_image": "assets/skus/isolated/MS-BTH-024.jpg"
  },
  {
    "id": "MS-BTH-025",
    "collection": "scent",
    "name": "Fluted Ivory Porcelain Botanical Planter",
    "tagline": "Ribbed matte porcelain countertop planter paired with lifelike moisture-resistant eucalyptus foliage for zero-upkeep freshness.",
    "material": "Fluted Matte Porcelain & Faux Botanicals",
    "pieces": "Single Planter",
    "price": 390,
    "image": "assets/skus/MS-BTH-025.jpg",
    "dims": "11 × 19 × 11 cm (4.3 × 7.5 × 4.3 in)",
    "mounting": "Freestanding · Foliage included",
    "care": "No watering needed; mist or dust leaves lightly.",
    "unit_label": "Per piece"
  },
  {
    "id": "MS-BTH-026",
    "collection": "storage",
    "name": "Palazzo Ivory Leatherette Bin & Tissue Duo",
    "tagline": "Five-star hotel classic: structured matte ivory pebbled-leatherette open waste bin paired with a matching tissue cover.",
    "material": "Structured Matte Ivory Leatherette",
    "pieces": "2-Piece Suite Duo",
    "price": 1680,
    "image": "assets/skus/MS-BTH-026.jpg",
    "dims": "Bin 22 × 27 × 22 cm · Tissue 25 × 10 × 13 cm",
    "mounting": "Freestanding · Matched 2-piece set",
    "care": "Wipe pebbled surface with damp soft cloth.",
    "unit_label": "Per set"
  },
  {
    "id": "MS-BTH-027",
    "collection": "storage",
    "name": "Gouna Woven Jute & Cotton Macramé Bin & Tissue Duo",
    "tagline": "Coastal resort essential combining hand-coiled natural jute and cream cotton macramé trim across tissue cover and waste basket.",
    "material": "Natural Jute Rope & Cotton Macramé",
    "pieces": "2-Piece Coastal Duo",
    "price": 400,
    "image": "assets/skus/MS-BTH-027.jpg",
    "dims": "Bin 21 × 26 × 21 cm · Tissue 24 × 10 × 13 cm",
    "mounting": "Freestanding · Hand-coiled duo",
    "care": "Spot clean with dry brush; avoid soaking rope.",
    "unit_label": "Per set"
  },
  {
    "id": "MS-BTH-028",
    "collection": "storage",
    "name": "Sahel Handwoven Seagrass & Linen Laundry Hamper",
    "tagline": "Architectural cylindrical woven seagrass hamper with a tailored removable ivory linen liner and flat woven lid.",
    "material": "Natural Seagrass & Washable Linen",
    "pieces": "Single Lidded Hamper",
    "price": 2560,
    "image": "assets/skus/MS-BTH-028.jpg",
    "dims": "Ø 36 × 52 cm (14.2 × 20.5 in) · Lid included",
    "mounting": "Freestanding · Removable liner",
    "care": "Machine wash linen liner cold; air dry seagrass.",
    "unit_label": "Per piece"
  },
  {
    "id": "MS-BTH-029",
    "collection": "storage",
    "name": "Kyoto Slatted Bamboo & Linen Lidded Storage Trio",
    "tagline": "Three graduated slatted natural bamboo organizers lined in cream linen to conceal backup towels, toilet rolls, and guest refills.",
    "material": "Slatted Natural Bamboo & Linen Liner",
    "pieces": "Set of 3 Boxes",
    "price": 1360,
    "image": "assets/skus/MS-BTH-029.jpg",
    "dims": "L: 34×18×24 · M: 28×15×20 · S: 22×12×16 cm",
    "mounting": "Freestanding · Nesting 3-piece set",
    "care": "Spot clean liners; wipe slatted bamboo dry.",
    "unit_label": "Per set"
  },
  {
    "id": "MS-BTH-030",
    "collection": "storage",
    "name": "Coton Woven Rope Guest Towel Baskets (3-Pc)",
    "tagline": "Three structured hand-coiled ivory cotton-rope baskets with integrated side handles for rolled hand towels and spa amenities.",
    "material": "100% Heavyweight Woven Cotton Rope",
    "pieces": "Set of 3 Baskets",
    "price": 540,
    "image": "assets/skus/MS-BTH-030.jpg",
    "dims": "L: 28×14×20 · M: 24×12×17 · S: 20×10×14 cm",
    "mounting": "Freestanding · Nested 3-piece set",
    "care": "Steam or stuff briefly to reshape after shipping.",
    "unit_label": "Per set"
  },
  {
    "id": "MS-BTH-031",
    "collection": "storage",
    "name": "Atelier Matte Black 5-Piece Architectural Shower Caddy Suite",
    "tagline": "Zero-drill rust-proof powder-coated matte black wire corner shelves, twin soap racks, and vertical tumbler caddy for crisp shower organization.",
    "material": "Powder-Coated Rust-Proof Metal",
    "pieces": "5-Piece Wall Suite",
    "price": 540,
    "image": "assets/skus/MS-BTH-031.jpg",
    "dims": "Corner 30 × 6 × 22 cm · Caddy 12 × 14 × 8 cm",
    "mounting": "Zero-drill adhesive wall mount · Hardware included",
    "care": "Allow 24 hrs adhesive cure on clean dry tile.",
    "unit_label": "Per set",
    "isolated_image": "assets/skus/isolated/MS-BTH-031.jpg"
  },
  {
    "id": "MS-BTH-032",
    "collection": "storage",
    "name": "Nuage Oatmeal Terry 100% Cotton Spa Bathrobe",
    "tagline": "Plush, heavyweight 100% pure cotton shawl-collar hotel bathrobe in signature warm oatmeal-taupe.",
    "material": "100% Pure Heavyweight Cotton Terry",
    "pieces": "Single Bathrobe",
    "price": 1520,
    "image": "assets/skus/MS-BTH-032.jpg",
    "dims": "One Size (Relaxed) · Length 120 cm (47.2 in)",
    "mounting": "Ready to hang · Belt included",
    "care": "Machine wash warm 40 °C; tumble dry low.",
    "unit_label": "Per piece"
  }
];

const SUITES = [
  {
    "id": "kit_signature_stone",
    "roman": "TURNKEY SUITE I",
    "name": "The Alba Signature Master Bath Kit",
    "positioning": "Flagship Luxury Listing · Zamalek / New Cairo / El Gouna Penthouse",
    "matchNote": "Best for warm beige, travertine, or wood-toned bathrooms — matte limestone porcelain and oiled oak elevate neutral tile immediately.",
    "description": "Our flagship stone-and-oak architectural setup combining the 6-piece limestone-matte porcelain master suite, oiled oak tissue vessel, amber apothecary jar, walnut-and-brass mirror, signature fragrance coffret, and seagrass hamper.",
    "sku_ids": [
      "MS-BTH-001",
      "MS-BTH-010",
      "MS-BTH-011",
      "MS-BTH-014",
      "MS-BTH-018",
      "MS-BTH-025",
      "MS-BTH-028"
    ],
    "hero_image": "assets/suites/suite_alba.jpg",
    "bundle_price": 11400,
    "img_w": 1200,
    "img_h": 800,
    "numeral": "I",
    "short_pos": "Warm stone and oiled oak curated for flagship urban penthouses.",
    "summary": "Balanced neutral ensemble designed for calm, high-ADR master bathrooms.",
    "care": "Wipe porcelain, marble, and oak dry after heavy steam; removable seagrass liner is cold machine washable.",
    "fit": "Pairs cleanly with beige, travertine, sand porcelain, and warm wood vanities."
  },
  {
    "id": "kit_warm_organic",
    "roman": "TURNKEY SUITE II",
    "name": "The Verona Travertine & Cane Vanity Kit",
    "positioning": "Boutique Design Stay · High-ADR Editorial Unit",
    "matchNote": "Best for white marble or bright minimalist bathrooms — blush travertine and French cane add immediate editorial warmth for listing photos.",
    "description": "Built around solid honed blush-travertine stone, woven French cane, fluted stoneware, and sculpted candle vessels for warm, magazine-ready listing photography.",
    "sku_ids": [
      "MS-BTH-003",
      "MS-BTH-013",
      "MS-BTH-015",
      "MS-BTH-019",
      "MS-BTH-022",
      "MS-BTH-024",
      "MS-BTH-026"
    ],
    "hero_image": "assets/suites/vanity_suite.jpg",
    "bundle_price": 9000,
    "img_w": 1152,
    "img_h": 864,
    "numeral": "II",
    "short_pos": "Blush stone and woven cane adding warmth to bright, minimalist spaces.",
    "summary": "Tactile natural accents styled to soften white marble and sunlit walls.",
    "care": "Use neutral stone cleaner only on blush marble; keep French cane tray away from standing water.",
    "fit": "Pairs cleanly with white marble, pale plaster, and brushed brass or chrome fixtures."
  },
  {
    "id": "kit_coastal_spa",
    "roman": "TURNKEY SUITE III",
    "name": "The Sahel Coastal & Onsen Spa Kit",
    "positioning": "North Coast / Red Sea Villa · Barefoot Luxury",
    "matchNote": "Best for Sahel and El Gouna villas — moisture-hardy bamboo, woven jute, and plush cotton terry built for humid coastal stays.",
    "description": "Moisture-hardy natural bamboo, woven jute macramé, stoneware planters, wood-wick candles, slatted bamboo bath mat, and plush oatmeal cotton spa robe.",
    "sku_ids": [
      "MS-BTH-006",
      "MS-BTH-017",
      "MS-BTH-020",
      "MS-BTH-025",
      "MS-BTH-027",
      "MS-BTH-030",
      "MS-BTH-032"
    ],
    "hero_image": "assets/suites/spa_sanctuary.jpg",
    "bundle_price": 4750,
    "img_w": 1152,
    "img_h": 864,
    "numeral": "III",
    "short_pos": "Breezy bamboo, jute, and plush terry made for relaxed coastal villas.",
    "summary": "Airy, moisture-conscious pieces tailored to North Coast and Red Sea stays.",
    "care": "Stand slatted bamboo mat upright to dry between uses; spot-clean jute and launder bathrobe at 40 °C.",
    "fit": "Pairs cleanly with light stone, microcement, sandy tile, and bright coastal daylight."
  },
  {
    "id": "kit_superhost_modern",
    "roman": "TURNKEY SUITE IV",
    "name": "The Onyx Superhost Turnkey Kit",
    "positioning": "Multi-Unit Portfolio Manager · High-Turnover Value & Cohesion",
    "matchNote": "Best for modern grey/dark tiles or high-turnover multi-unit portfolios — durable fluted charcoal, bamboo, and zero-drill shower caddies.",
    "description": "Cohesive fluted charcoal & bamboo 6-piece suite paired with matte architectural shower caddies, linen-leatherette valet tissue box, cotton rope towel baskets, and bamboo storage boxes — engineered for effortless scalability.",
    "sku_ids": [
      "MS-BTH-005",
      "MS-BTH-008",
      "MS-BTH-012",
      "MS-BTH-021",
      "MS-BTH-029",
      "MS-BTH-030",
      "MS-BTH-031"
    ],
    "hero_image": "assets/suites/hardware_suite.jpg",
    "bundle_price": 4650,
    "img_w": 1152,
    "img_h": 864,
    "numeral": "IV",
    "short_pos": "Crisp charcoal, bamboo, and wall-mounted storage built for busy turnovers.",
    "summary": "Streamlined, easy-to-reset setup suited to multi-unit portfolios and modern tiles.",
    "care": "Zero-drill shower caddies install with included adhesives (24 hr cure); wipe fluted surfaces damp.",
    "fit": "Pairs cleanly with grey slate, dark ceramic, concrete-look tile, and matte black fixtures."
  }
];

const CHAPTERS = [
  {
    "id": "vanity",
    "roman": "CHAPTER I",
    "short": "Vanity",
    "title": "Sculptural Vanity Suites & Dispensers",
    "subtitle": "Sculptural dispensers, tumblers, and countertop ensembles that set a quiet tone at the sink.",
    "banner": "assets/chapters/chapter_vanity.jpg",
    "banner_w": 1200,
    "banner_h": 800,
    "numeral": "I",
    "tone": "stone",
    "accent": "Warm Honed Stone & Matte Porcelain"
  },
  {
    "id": "vessels",
    "roman": "CHAPTER II",
    "short": "Vessels & Trays",
    "title": "Countertop Vessels, Trays & Hardwood Objects",
    "subtitle": "Mirrors, trays, tissue covers, and canisters sized for effortless countertop organization.",
    "banner": "assets/chapters/chapter_vessels.jpg",
    "banner_w": 1200,
    "banner_h": 675,
    "numeral": "II",
    "tone": "linen",
    "accent": "Oiled Oak, Walnut & Amber Glass"
  },
  {
    "id": "scent",
    "roman": "CHAPTER III",
    "short": "Scent & Botanicals",
    "title": "Signature Scent, Candlelight & Botanicals",
    "subtitle": "Diffusers, warm candlelight, taper holders, and botanical vessels for layered calm.",
    "banner": "assets/chapters/chapter_scent.jpg",
    "banner_w": 1200,
    "banner_h": 675,
    "numeral": "III",
    "tone": "umber",
    "accent": "Charcoal Glass, Wax & Botanicals"
  },
  {
    "id": "storage",
    "roman": "CHAPTER IV",
    "short": "Storage & Spa",
    "title": "Woven Storage, Spa Textiles & Shower Architecture",
    "subtitle": "Hampers, baskets, bath textiles, and zero-drill shower hardware for tidy turnovers.",
    "banner": "assets/chapters/chapter_storage.jpg",
    "banner_w": 1200,
    "banner_h": 675,
    "numeral": "IV",
    "tone": "sage",
    "accent": "Seagrass, Bamboo & Cotton Terry"
  }
];

const MS_BY_ID = Object.fromEntries(SKUS.map(s => [s.id, s]));
const MS_SUITE_BY_ID = Object.fromEntries(SUITES.map(s => [s.id, s]));
const MS_CHAPTER_BY_ID = Object.fromEntries(CHAPTERS.map(c => [c.id, c]));

function buildWaUrl(message) {
  const base = WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(message)}`;
}

function escAttr(str) {
  return String(str || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function escHtml(str) {
  return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function toWebp(imgPath) {
  return String(imgPath || "").replace(/\.jpe?g$/i, ".webp");
}

function toThumbWebp(imgPath) {
  return String(imgPath || "").replace(/\/([^/]+)\.jpe?g$/i, "/thumbs/$1.webp");
}

window.markImgReady = function markImgReady(img) {
  if (!img) return;
  img.classList.add("is-loaded");
  const shell = img.closest(".img-shell");
  if (shell) shell.classList.add("img-ready");
};

function wireLoadedImages(root) {
  if (!root) return;
  root.querySelectorAll("img.fade-img").forEach(img => {
    if (img.complete && img.naturalWidth > 0) window.markImgReady(img);
  });
}

function pictureHtml(jpgPath, alt, opts = {}) {
  const {
    width = 800,
    height = 600,
    lazy = true,
    imgClass = "",
    pictureClass = "",
    sizes = "",
    fetchPriority = "",
  } = opts;
  const webp = toWebp(jpgPath);
  const isHero = jpgPath.endsWith("/hero_campaign.jpg");
  const srcset = isHero
    ? `assets/suites/hero_campaign-768.webp 768w, ${webp} 1344w`
    : webp;
  const sizesAttr = isHero ? ` sizes="${sizes || "100vw"}"` : "";
  const picClassAttr = pictureClass ? ` class="${pictureClass}"` : "";
  const classes = [imgClass, "fade-img"].filter(Boolean).join(" ");
  const loadAttr = lazy ? ' loading="lazy"' : "";
  const fpAttr = fetchPriority ? ` fetchpriority="${fetchPriority}"` : "";
  const decAttr = fetchPriority === "high" ? 'decoding="sync"' : 'decoding="async"';
  return `<picture${picClassAttr}><source type="image/webp" srcset="${srcset}"${sizesAttr} /><img src="${jpgPath}" alt="${escAttr(alt)}" width="${width}" height="${height}"${loadAttr}${fpAttr} ${decAttr} class="${classes}" onload="markImgReady(this)" onerror="markImgReady(this)" /></picture>`;
}

function thumbPictureHtml(jpgPath, alt, size, imgClass = "") {
  const thumbWebp = toThumbWebp(jpgPath);
  const classes = [imgClass, "fade-img"].filter(Boolean).join(" ");
  return `<picture><source type="image/webp" srcset="${thumbWebp}" /><img src="${jpgPath}" alt="${escAttr(alt)}" width="${size}" height="${size}" loading="lazy" decoding="async" class="${classes}" onload="markImgReady(this)" onerror="markImgReady(this)" /></picture>`;
}
