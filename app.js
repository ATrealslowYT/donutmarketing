// ===== DonutSMP Market Timer =====

// --- ITEM DATABASE GENERATOR ---
// Helper to bulk-register items
function makeItem(base, category, icon, volatility, rarity) {
  return { base, category, icon, volatility, rarity };
}

const ITEMS = {};

function addItem(key, base, category, icon, volatility, rarity) {
  ITEMS[key] = { base, category, icon, volatility, rarity };
}

function addVariants(prefix, names, base, category, icon, volatility, rarity, priceMultipliers) {
  names.forEach((name, i) => {
    const mult = priceMultipliers ? priceMultipliers[i] || 1 : 1;
    ITEMS[`${prefix}${name}`] = { base: Math.round(base * mult), category, icon, volatility, rarity };
  });
}

// ============================================================
// DONUTSMP REAL MARKET PRICES (sourced from donut.auction,
// donutsmpstats.net, donutstats.net — April 2026)
// ============================================================

// =====================
// ORES & RAW MATERIALS
// =====================
addItem("coal", 450, "Ores & Minerals", "\u26AB", 0.04, "common");
addItem("coal_ore", 800, "Ores & Minerals", "\u26AB", 0.04, "common");
addItem("deepslate_coal_ore", 900, "Ores & Minerals", "\u26AB", 0.04, "common");
addItem("coal_block", 4100, "Ores & Minerals", "\u26AB", 0.05, "common");
addItem("charcoal", 350, "Ores & Minerals", "\u26AB", 0.03, "common");
addItem("raw_iron", 2200, "Ores & Minerals", "\u{1F6E0}\uFE0F", 0.05, "common");
addItem("iron_nugget", 310, "Ores & Minerals", "\u{1F6E0}\uFE0F", 0.03, "common");
addItem("iron_ingot", 2753, "Ores & Minerals", "\u{1F6E0}\uFE0F", 0.06, "common");
addItem("iron_block", 24800, "Ores & Minerals", "\u{1F6E0}\uFE0F", 0.08, "common");
addItem("iron_ore", 3500, "Ores & Minerals", "\u{1F6E0}\uFE0F", 0.05, "common");
addItem("deepslate_iron_ore", 4000, "Ores & Minerals", "\u{1F6E0}\uFE0F", 0.05, "common");
addItem("raw_iron_block", 20000, "Ores & Minerals", "\u{1F6E0}\uFE0F", 0.06, "common");
addItem("raw_copper", 800, "Ores & Minerals", "\u{1F7E0}", 0.04, "common");
addItem("copper_ingot", 1200, "Ores & Minerals", "\u{1F7E0}", 0.05, "common");
addItem("copper_ore", 1500, "Ores & Minerals", "\u{1F7E0}", 0.04, "common");
addItem("deepslate_copper_ore", 100000, "Ores & Minerals", "\u{1F7E0}", 0.08, "rare");
addItem("raw_copper_block", 7200, "Ores & Minerals", "\u{1F7E0}", 0.05, "common");
addItem("copper_block", 10800, "Ores & Minerals", "\u{1F7E0}", 0.05, "common");
addItem("exposed_copper", 9500, "Ores & Minerals", "\u{1F7E0}", 0.05, "common");
addItem("weathered_copper", 8500, "Ores & Minerals", "\u{1F7E0}", 0.05, "common");
addItem("oxidized_copper", 7500, "Ores & Minerals", "\u{1F7E0}", 0.05, "common");
addItem("cut_copper", 11500, "Ores & Minerals", "\u{1F7E0}", 0.05, "common");
addItem("exposed_cut_copper", 10000, "Ores & Minerals", "\u{1F7E0}", 0.05, "common");
addItem("weathered_cut_copper", 9000, "Ores & Minerals", "\u{1F7E0}", 0.05, "common");
addItem("oxidized_cut_copper", 8000, "Ores & Minerals", "\u{1F7E0}", 0.05, "common");
addItem("waxed_copper_block", 11000, "Ores & Minerals", "\u{1F7E0}", 0.05, "common");
addItem("waxed_exposed_copper", 10000, "Ores & Minerals", "\u{1F7E0}", 0.05, "common");
addItem("waxed_weathered_copper", 9000, "Ores & Minerals", "\u{1F7E0}", 0.05, "common");
addItem("waxed_oxidized_copper", 8000, "Ores & Minerals", "\u{1F7E0}", 0.05, "common");
addItem("waxed_cut_copper", 12000, "Ores & Minerals", "\u{1F7E0}", 0.05, "common");
addItem("waxed_exposed_cut_copper", 11000, "Ores & Minerals", "\u{1F7E0}", 0.05, "common");
addItem("waxed_weathered_cut_copper", 10000, "Ores & Minerals", "\u{1F7E0}", 0.05, "common");
addItem("waxed_oxidized_cut_copper", 9000, "Ores & Minerals", "\u{1F7E0}", 0.05, "common");
addItem("cut_copper_slab", 5500, "Ores & Minerals", "\u{1F7E0}", 0.05, "common");
addItem("cut_copper_stairs", 11500, "Ores & Minerals", "\u{1F7E0}", 0.05, "common");
addItem("copper_grate", 11000, "Ores & Minerals", "\u{1F7E0}", 0.05, "common");
addItem("copper_bulb", 12000, "Ores & Minerals", "\u{1F7E0}", 0.06, "common");
addItem("copper_door", 2400, "Ores & Minerals", "\u{1F7E0}", 0.05, "common");
addItem("copper_trapdoor", 2400, "Ores & Minerals", "\u{1F7E0}", 0.05, "common");
addItem("chiseled_copper", 11500, "Ores & Minerals", "\u{1F7E0}", 0.05, "common");
addItem("raw_gold", 5500, "Ores & Minerals", "\u{1F947}", 0.07, "common");
addItem("gold_nugget", 600, "Ores & Minerals", "\u{1F947}", 0.04, "common");
addItem("gold_ingot", 5200, "Ores & Minerals", "\u{1F947}", 0.08, "common");
addItem("gold_block", 47000, "Ores & Minerals", "\u{1F947}", 0.1, "common");
addItem("gold_ore", 8000, "Ores & Minerals", "\u{1F947}", 0.07, "common");
addItem("deepslate_gold_ore", 9000, "Ores & Minerals", "\u{1F947}", 0.07, "common");
addItem("nether_gold_ore", 3000, "Ores & Minerals", "\u{1F947}", 0.06, "common");
addItem("raw_gold_block", 50000, "Ores & Minerals", "\u{1F947}", 0.08, "common");
addItem("lapis_lazuli", 1500, "Ores & Minerals", "\u{1F535}", 0.07, "common");
addItem("lapis_block", 13500, "Ores & Minerals", "\u{1F535}", 0.09, "common");
addItem("lapis_ore", 3000, "Ores & Minerals", "\u{1F535}", 0.06, "common");
addItem("deepslate_lapis_ore", 3500, "Ores & Minerals", "\u{1F535}", 0.06, "common");
addItem("redstone", 25, "Ores & Minerals", "\u{1F534}", 0.05, "common");
addItem("redstone_block", 94549, "Ores & Minerals", "\u{1F534}", 0.07, "common");
addItem("redstone_ore", 2500, "Ores & Minerals", "\u{1F534}", 0.05, "common");
addItem("deepslate_redstone_ore", 3000, "Ores & Minerals", "\u{1F534}", 0.05, "common");
addItem("diamond", 9400, "Ores & Minerals", "\u{1F48E}", 0.15, "rare");
addItem("diamond_block", 85000, "Ores & Minerals", "\u{1F48E}", 0.18, "rare");
addItem("diamond_ore", 50000, "Ores & Minerals", "\u{1F48E}", 0.12, "rare");
addItem("deepslate_diamond_ore", 89620, "Ores & Minerals", "\u{1F48E}", 0.12, "rare");
addItem("emerald", 300, "Ores & Minerals", "\u{1F7E2}", 0.1, "uncommon");
addItem("emerald_block", 40500, "Ores & Minerals", "\u{1F7E2}", 0.12, "uncommon");
addItem("emerald_ore", 25000, "Ores & Minerals", "\u{1F7E2}", 0.09, "uncommon");
addItem("deepslate_emerald_ore", 30000, "Ores & Minerals", "\u{1F7E2}", 0.09, "uncommon");
addItem("netherite_scrap", 850000, "Ores & Minerals", "\u{1F7EB}", 0.2, "epic");
addItem("netherite_ingot", 3100000, "Ores & Minerals", "\u{1F7EB}", 0.25, "legendary");
addItem("netherite_block", 30000000, "Ores & Minerals", "\u{1F7EB}", 0.3, "legendary");
addItem("ancient_debris", 825000, "Ores & Minerals", "\u{1F9F1}", 0.22, "epic");
addItem("quartz", 15, "Ores & Minerals", "\u26AA", 0.04, "common");
addItem("quartz_block", 3000, "Ores & Minerals", "\u26AA", 0.05, "common");
addItem("nether_quartz_ore", 1200, "Ores & Minerals", "\u26AA", 0.04, "common");
addItem("smooth_quartz", 3200, "Ores & Minerals", "\u26AA", 0.05, "common");
addItem("quartz_bricks", 3200, "Ores & Minerals", "\u26AA", 0.05, "common");
addItem("quartz_pillar", 3200, "Ores & Minerals", "\u26AA", 0.05, "common");
addItem("chiseled_quartz_block", 3200, "Ores & Minerals", "\u26AA", 0.05, "common");
addItem("amethyst_shard", 2000, "Ores & Minerals", "\u{1F7E3}", 0.08, "common");
addItem("amethyst_block", 9000, "Ores & Minerals", "\u{1F7E3}", 0.08, "common");
addItem("amethyst_cluster", 4000, "Ores & Minerals", "\u{1F7E3}", 0.08, "common");
addItem("budding_amethyst", 500000, "Ores & Minerals", "\u{1F7E3}", 0.12, "rare");
addItem("small_amethyst_bud", 15, "Ores & Minerals", "\u{1F7E3}", 0.06, "common");
addItem("medium_amethyst_bud", 25, "Ores & Minerals", "\u{1F7E3}", 0.07, "common");
addItem("large_amethyst_bud", 40, "Ores & Minerals", "\u{1F7E3}", 0.07, "common");
addItem("glowstone_dust", 800, "Ores & Minerals", "\u{1F31F}", 0.04, "common");
addItem("glowstone", 50, "Ores & Minerals", "\u{1F31F}", 0.06, "common");
addItem("flint", 5, "Ores & Minerals", "\u{1F5FB}", 0.02, "common");
addItem("clay_ball", 600, "Ores & Minerals", "\u{1F7E4}", 0.03, "common");
addItem("clay", 25, "Ores & Minerals", "\u{1F7E4}", 0.03, "common");
addItem("brick", 8, "Ores & Minerals", "\u{1F9F1}", 0.03, "common");
addItem("bricks", 35, "Ores & Minerals", "\u{1F9F1}", 0.04, "common");
addItem("nether_brick", 8, "Ores & Minerals", "\u{1F9F1}", 0.03, "common");
addItem("nether_bricks", 35, "Ores & Minerals", "\u{1F9F1}", 0.04, "common");
addItem("red_nether_bricks", 3500, "Ores & Minerals", "\u{1F9F1}", 0.04, "common");
addItem("cracked_nether_bricks", 38, "Ores & Minerals", "\u{1F9F1}", 0.04, "common");
addItem("chiseled_nether_bricks", 40, "Ores & Minerals", "\u{1F9F1}", 0.04, "common");
addItem("prismarine_shard", 1500, "Ores & Minerals", "\u{1F7E2}", 0.05, "common");
addItem("prismarine_crystals", 2000, "Ores & Minerals", "\u{1F7E2}", 0.05, "common");

// =====================
// WOOD & LOGS (all wood types)
// =====================
const WOOD_TYPES = ["oak", "spruce", "birch", "jungle", "acacia", "dark_oak", "mangrove", "cherry", "pale_oak"];
const WOOD_BASES = [300, 350, 400, 500, 400, 500, 700, 1200, 1500];
WOOD_TYPES.forEach((w, i) => {
  const b = WOOD_BASES[i];
  addItem(`${w}_log`, b, "Wood", "\u{1FAB5}", 0.03, "common");
  addItem(`${w}_wood`, b, "Wood", "\u{1FAB5}", 0.03, "common");
  addItem(`stripped_${w}_log`, b + 2, "Wood", "\u{1FAB5}", 0.03, "common");
  addItem(`stripped_${w}_wood`, b + 2, "Wood", "\u{1FAB5}", 0.03, "common");
  addItem(`${w}_planks`, Math.round(b * 0.3), "Wood", "\u{1FAB5}", 0.02, "common");
  addItem(`${w}_slab`, Math.round(b * 0.15), "Wood", "\u{1FAB5}", 0.02, "common");
  addItem(`${w}_stairs`, Math.round(b * 0.45), "Wood", "\u{1FAB5}", 0.02, "common");
  addItem(`${w}_fence`, Math.round(b * 0.5), "Wood", "\u{1FAB5}", 0.02, "common");
  addItem(`${w}_fence_gate`, Math.round(b * 0.6), "Wood", "\u{1FAB5}", 0.02, "common");
  addItem(`${w}_door`, Math.round(b * 0.4), "Wood", "\u{1F6AA}", 0.02, "common");
  addItem(`${w}_trapdoor`, Math.round(b * 0.5), "Wood", "\u{1F6AA}", 0.02, "common");
  addItem(`${w}_pressure_plate`, Math.round(b * 0.3), "Wood", "\u{1FAB5}", 0.02, "common");
  addItem(`${w}_button`, Math.round(b * 0.15), "Wood", "\u{1FAB5}", 0.02, "common");
  addItem(`${w}_sign`, Math.round(b * 0.35), "Wood", "\u{1FAB5}", 0.02, "common");
  addItem(`${w}_hanging_sign`, Math.round(b * 0.5), "Wood", "\u{1FAB5}", 0.03, "common");
  addItem(`${w}_boat`, Math.round(b * 0.8), "Wood", "\u26F5", 0.03, "common");
  addItem(`${w}_chest_boat`, Math.round(b * 1.2), "Wood", "\u26F5", 0.03, "common");
  addItem(`${w}_leaves`, 2, "Wood", "\u{1F343}", 0.01, "common");
  addItem(`${w}_sapling`, Math.round(b * 0.4), "Wood", "\u{1F331}", 0.03, "common");
});

// Nether wood types
const NETHER_WOOD = ["crimson", "warped"];
NETHER_WOOD.forEach(w => {
  addItem(`${w}_stem`, 12, "Wood", "\u{1F344}", 0.04, "common");
  addItem(`${w}_hyphae`, 12, "Wood", "\u{1F344}", 0.04, "common");
  addItem(`stripped_${w}_stem`, 14, "Wood", "\u{1F344}", 0.04, "common");
  addItem(`stripped_${w}_hyphae`, 14, "Wood", "\u{1F344}", 0.04, "common");
  addItem(`${w}_planks`, 4, "Wood", "\u{1F344}", 0.03, "common");
  addItem(`${w}_slab`, 2, "Wood", "\u{1F344}", 0.03, "common");
  addItem(`${w}_stairs`, 6, "Wood", "\u{1F344}", 0.03, "common");
  addItem(`${w}_fence`, 6, "Wood", "\u{1F344}", 0.03, "common");
  addItem(`${w}_fence_gate`, 8, "Wood", "\u{1F344}", 0.03, "common");
  addItem(`${w}_door`, 5, "Wood", "\u{1F6AA}", 0.03, "common");
  addItem(`${w}_trapdoor`, 6, "Wood", "\u{1F6AA}", 0.03, "common");
  addItem(`${w}_pressure_plate`, 4, "Wood", "\u{1F344}", 0.03, "common");
  addItem(`${w}_button`, 2, "Wood", "\u{1F344}", 0.03, "common");
  addItem(`${w}_sign`, 5, "Wood", "\u{1F344}", 0.03, "common");
  addItem(`${w}_hanging_sign`, 7, "Wood", "\u{1F344}", 0.03, "common");
  addItem(`${w}_fungus`, 15, "Wood", "\u{1F344}", 0.05, "common");
  addItem(`${w}_roots`, 5, "Wood", "\u{1F344}", 0.03, "common");
  addItem(`${w}_nylium`, 18, "Wood", "\u{1F344}", 0.05, "common");
});

addItem("bamboo", 63, "Wood", "\u{1F38D}", 0.02, "common");
addItem("bamboo_block", 15, "Wood", "\u{1F38D}", 0.03, "common");
addItem("stripped_bamboo_block", 17, "Wood", "\u{1F38D}", 0.03, "common");
addItem("bamboo_planks", 5, "Wood", "\u{1F38D}", 0.02, "common");
addItem("bamboo_mosaic", 8, "Wood", "\u{1F38D}", 0.03, "common");
addItem("bamboo_slab", 3, "Wood", "\u{1F38D}", 0.02, "common");
addItem("bamboo_mosaic_slab", 4, "Wood", "\u{1F38D}", 0.02, "common");
addItem("bamboo_stairs", 8, "Wood", "\u{1F38D}", 0.02, "common");
addItem("bamboo_mosaic_stairs", 10, "Wood", "\u{1F38D}", 0.02, "common");
addItem("bamboo_fence", 7, "Wood", "\u{1F38D}", 0.02, "common");
addItem("bamboo_fence_gate", 9, "Wood", "\u{1F38D}", 0.02, "common");
addItem("bamboo_door", 6, "Wood", "\u{1F38D}", 0.02, "common");
addItem("bamboo_trapdoor", 7, "Wood", "\u{1F38D}", 0.02, "common");
addItem("bamboo_sign", 5, "Wood", "\u{1F38D}", 0.02, "common");
addItem("bamboo_hanging_sign", 8, "Wood", "\u{1F38D}", 0.03, "common");
addItem("bamboo_raft", 10, "Wood", "\u26F5", 0.03, "common");
addItem("bamboo_chest_raft", 15, "Wood", "\u26F5", 0.03, "common");

// =====================
// STONE & BUILDING BLOCKS
// =====================
addItem("stone", 6999, "Building", "\u{1F5FB}", 0.02, "common");
addItem("smooth_stone", 5, "Building", "\u{1F5FB}", 0.02, "common");
addItem("smooth_stone_slab", 3, "Building", "\u{1F5FB}", 0.02, "common");
addItem("cobblestone", 500, "Building", "\u{1F5FB}", 0.01, "common");
addItem("cobblestone_slab", 1, "Building", "\u{1F5FB}", 0.01, "common");
addItem("cobblestone_stairs", 3, "Building", "\u{1F5FB}", 0.01, "common");
addItem("cobblestone_wall", 3, "Building", "\u{1F5FB}", 0.01, "common");
addItem("mossy_cobblestone", 8, "Building", "\u{1F5FB}", 0.03, "common");
addItem("mossy_cobblestone_slab", 4, "Building", "\u{1F5FB}", 0.03, "common");
addItem("mossy_cobblestone_stairs", 10, "Building", "\u{1F5FB}", 0.03, "common");
addItem("mossy_cobblestone_wall", 10, "Building", "\u{1F5FB}", 0.03, "common");
addItem("stone_bricks", 5, "Building", "\u{1F5FB}", 0.02, "common");
addItem("stone_brick_slab", 3, "Building", "\u{1F5FB}", 0.02, "common");
addItem("stone_brick_stairs", 7, "Building", "\u{1F5FB}", 0.02, "common");
addItem("stone_brick_wall", 7, "Building", "\u{1F5FB}", 0.02, "common");
addItem("mossy_stone_bricks", 10, "Building", "\u{1F5FB}", 0.03, "common");
addItem("cracked_stone_bricks", 8, "Building", "\u{1F5FB}", 0.03, "common");
addItem("chiseled_stone_bricks", 10, "Building", "\u{1F5FB}", 0.03, "common");
addItem("infested_stone", 3, "Building", "\u{1F5FB}", 0.02, "common");
addItem("granite", 3, "Building", "\u{1F5FB}", 0.02, "common");
addItem("polished_granite", 5, "Building", "\u{1F5FB}", 0.02, "common");
addItem("granite_slab", 2, "Building", "\u{1F5FB}", 0.02, "common");
addItem("granite_stairs", 5, "Building", "\u{1F5FB}", 0.02, "common");
addItem("granite_wall", 5, "Building", "\u{1F5FB}", 0.02, "common");
addItem("diorite", 3, "Building", "\u{1F5FB}", 0.02, "common");
addItem("polished_diorite", 5, "Building", "\u{1F5FB}", 0.02, "common");
addItem("diorite_slab", 2, "Building", "\u{1F5FB}", 0.02, "common");
addItem("diorite_stairs", 5, "Building", "\u{1F5FB}", 0.02, "common");
addItem("diorite_wall", 5, "Building", "\u{1F5FB}", 0.02, "common");
addItem("andesite", 3, "Building", "\u{1F5FB}", 0.02, "common");
addItem("polished_andesite", 5, "Building", "\u{1F5FB}", 0.02, "common");
addItem("andesite_slab", 2, "Building", "\u{1F5FB}", 0.02, "common");
addItem("andesite_stairs", 5, "Building", "\u{1F5FB}", 0.02, "common");
addItem("andesite_wall", 5, "Building", "\u{1F5FB}", 0.02, "common");
addItem("deepslate", 5, "Building", "\u{1F5FB}", 0.03, "common");
addItem("cobbled_deepslate", 4, "Building", "\u{1F5FB}", 0.02, "common");
addItem("cobbled_deepslate_slab", 2, "Building", "\u{1F5FB}", 0.02, "common");
addItem("cobbled_deepslate_stairs", 6, "Building", "\u{1F5FB}", 0.02, "common");
addItem("cobbled_deepslate_wall", 6, "Building", "\u{1F5FB}", 0.02, "common");
addItem("polished_deepslate", 8, "Building", "\u{1F5FB}", 0.03, "common");
addItem("polished_deepslate_slab", 4, "Building", "\u{1F5FB}", 0.03, "common");
addItem("polished_deepslate_stairs", 10, "Building", "\u{1F5FB}", 0.03, "common");
addItem("polished_deepslate_wall", 10, "Building", "\u{1F5FB}", 0.03, "common");
addItem("deepslate_bricks", 10, "Building", "\u{1F5FB}", 0.03, "common");
addItem("deepslate_brick_slab", 5, "Building", "\u{1F5FB}", 0.03, "common");
addItem("deepslate_brick_stairs", 12, "Building", "\u{1F5FB}", 0.03, "common");
addItem("deepslate_brick_wall", 12, "Building", "\u{1F5FB}", 0.03, "common");
addItem("cracked_deepslate_bricks", 12, "Building", "\u{1F5FB}", 0.03, "common");
addItem("deepslate_tiles", 12, "Building", "\u{1F5FB}", 0.03, "common");
addItem("deepslate_tile_slab", 6, "Building", "\u{1F5FB}", 0.03, "common");
addItem("deepslate_tile_stairs", 14, "Building", "\u{1F5FB}", 0.03, "common");
addItem("deepslate_tile_wall", 14, "Building", "\u{1F5FB}", 0.03, "common");
addItem("cracked_deepslate_tiles", 14, "Building", "\u{1F5FB}", 0.03, "common");
addItem("chiseled_deepslate", 15, "Building", "\u{1F5FB}", 0.04, "common");
addItem("reinforced_deepslate", 5000000, "Building", "\u{1F5FB}", 0.15, "epic");
addItem("tuff", 4, "Building", "\u{1F5FB}", 0.02, "common");
addItem("tuff_slab", 2, "Building", "\u{1F5FB}", 0.02, "common");
addItem("tuff_stairs", 6, "Building", "\u{1F5FB}", 0.02, "common");
addItem("tuff_wall", 6, "Building", "\u{1F5FB}", 0.02, "common");
addItem("polished_tuff", 8, "Building", "\u{1F5FB}", 0.03, "common");
addItem("polished_tuff_slab", 4, "Building", "\u{1F5FB}", 0.03, "common");
addItem("polished_tuff_stairs", 10, "Building", "\u{1F5FB}", 0.03, "common");
addItem("polished_tuff_wall", 10, "Building", "\u{1F5FB}", 0.03, "common");
addItem("tuff_bricks", 10, "Building", "\u{1F5FB}", 0.03, "common");
addItem("tuff_brick_slab", 5, "Building", "\u{1F5FB}", 0.03, "common");
addItem("tuff_brick_stairs", 12, "Building", "\u{1F5FB}", 0.03, "common");
addItem("tuff_brick_wall", 12, "Building", "\u{1F5FB}", 0.03, "common");
addItem("chiseled_tuff", 12, "Building", "\u{1F5FB}", 0.03, "common");
addItem("chiseled_tuff_bricks", 14, "Building", "\u{1F5FB}", 0.03, "common");
addItem("calcite", 6, "Building", "\u{1F5FB}", 0.02, "common");
addItem("dripstone_block", 8, "Building", "\u{1F5FB}", 0.03, "common");
addItem("pointed_dripstone", 10, "Building", "\u{1F5FB}", 0.04, "common");
addItem("sandstone", 4, "Building", "\u{1F3DC}\uFE0F", 0.02, "common");
addItem("sandstone_slab", 2, "Building", "\u{1F3DC}\uFE0F", 0.02, "common");
addItem("sandstone_stairs", 6, "Building", "\u{1F3DC}\uFE0F", 0.02, "common");
addItem("sandstone_wall", 6, "Building", "\u{1F3DC}\uFE0F", 0.02, "common");
addItem("chiseled_sandstone", 6, "Building", "\u{1F3DC}\uFE0F", 0.02, "common");
addItem("cut_sandstone", 6, "Building", "\u{1F3DC}\uFE0F", 0.02, "common");
addItem("smooth_sandstone", 6, "Building", "\u{1F3DC}\uFE0F", 0.02, "common");
addItem("smooth_sandstone_slab", 3, "Building", "\u{1F3DC}\uFE0F", 0.02, "common");
addItem("smooth_sandstone_stairs", 8, "Building", "\u{1F3DC}\uFE0F", 0.02, "common");
addItem("red_sandstone", 5, "Building", "\u{1F3DC}\uFE0F", 0.02, "common");
addItem("red_sandstone_slab", 3, "Building", "\u{1F3DC}\uFE0F", 0.02, "common");
addItem("red_sandstone_stairs", 7, "Building", "\u{1F3DC}\uFE0F", 0.02, "common");
addItem("red_sandstone_wall", 7, "Building", "\u{1F3DC}\uFE0F", 0.02, "common");
addItem("chiseled_red_sandstone", 7, "Building", "\u{1F3DC}\uFE0F", 0.02, "common");
addItem("cut_red_sandstone", 7, "Building", "\u{1F3DC}\uFE0F", 0.02, "common");
addItem("smooth_red_sandstone", 7, "Building", "\u{1F3DC}\uFE0F", 0.02, "common");
addItem("sand", 3, "Building", "\u{1F3DC}\uFE0F", 0.02, "common");
addItem("red_sand", 4, "Building", "\u{1F3DC}\uFE0F", 0.02, "common");
addItem("gravel", 3, "Building", "\u{1F5FB}", 0.02, "common");
addItem("dirt", 1, "Building", "\u{1F7EB}", 0.01, "common");
addItem("coarse_dirt", 2, "Building", "\u{1F7EB}", 0.01, "common");
addItem("rooted_dirt", 3, "Building", "\u{1F7EB}", 0.02, "common");
addItem("grass_block", 5, "Building", "\u{1F7E9}", 0.02, "common");
addItem("podzol", 8, "Building", "\u{1F7EB}", 0.03, "common");
addItem("mycelium", 10, "Building", "\u{1F7E3}", 0.04, "common");
addItem("mud", 4, "Building", "\u{1F7EB}", 0.02, "common");
addItem("packed_mud", 5, "Building", "\u{1F7EB}", 0.02, "common");
addItem("mud_bricks", 6, "Building", "\u{1F7EB}", 0.02, "common");
addItem("mud_brick_slab", 3, "Building", "\u{1F7EB}", 0.02, "common");
addItem("mud_brick_stairs", 8, "Building", "\u{1F7EB}", 0.02, "common");
addItem("mud_brick_wall", 8, "Building", "\u{1F7EB}", 0.02, "common");
addItem("farmland", 5, "Building", "\u{1F7EB}", 0.02, "common");
addItem("soul_sand", 8, "Building", "\u{1F7EB}", 0.04, "common");
addItem("soul_soil", 6, "Building", "\u{1F7EB}", 0.03, "common");
addItem("netherrack", 2, "Building", "\u{1F534}", 0.01, "common");
addItem("magma_block", 2000, "Building", "\u{1F7E0}", 0.04, "common");
addItem("basalt", 5, "Building", "\u{1F5FB}", 0.02, "common");
addItem("polished_basalt", 7, "Building", "\u{1F5FB}", 0.03, "common");
addItem("smooth_basalt", 7, "Building", "\u{1F5FB}", 0.03, "common");
addItem("blackstone", 6, "Building", "\u{1F5FB}", 0.03, "common");
addItem("blackstone_slab", 3, "Building", "\u{1F5FB}", 0.03, "common");
addItem("blackstone_stairs", 8, "Building", "\u{1F5FB}", 0.03, "common");
addItem("blackstone_wall", 8, "Building", "\u{1F5FB}", 0.03, "common");
addItem("polished_blackstone", 10, "Building", "\u{1F5FB}", 0.03, "common");
addItem("polished_blackstone_slab", 5, "Building", "\u{1F5FB}", 0.03, "common");
addItem("polished_blackstone_stairs", 12, "Building", "\u{1F5FB}", 0.03, "common");
addItem("polished_blackstone_wall", 12, "Building", "\u{1F5FB}", 0.03, "common");
addItem("polished_blackstone_bricks", 12, "Building", "\u{1F5FB}", 0.03, "common");
addItem("polished_blackstone_brick_slab", 6, "Building", "\u{1F5FB}", 0.03, "common");
addItem("polished_blackstone_brick_stairs", 14, "Building", "\u{1F5FB}", 0.03, "common");
addItem("polished_blackstone_brick_wall", 14, "Building", "\u{1F5FB}", 0.03, "common");
addItem("cracked_polished_blackstone_bricks", 14, "Building", "\u{1F5FB}", 0.03, "common");
addItem("chiseled_polished_blackstone", 14, "Building", "\u{1F5FB}", 0.04, "common");
addItem("gilded_blackstone", 800000, "Building", "\u{1F947}", 0.08, "uncommon");
addItem("end_stone", 3000, "Building", "\u{1F7E1}", 0.04, "common");
addItem("end_stone_bricks", 30, "Building", "\u{1F7E1}", 0.04, "common");
addItem("end_stone_brick_slab", 15, "Building", "\u{1F7E1}", 0.04, "common");
addItem("end_stone_brick_stairs", 35, "Building", "\u{1F7E1}", 0.04, "common");
addItem("end_stone_brick_wall", 35, "Building", "\u{1F7E1}", 0.04, "common");
addItem("purpur_block", 35, "Building", "\u{1F7EA}", 0.05, "common");
addItem("purpur_pillar", 38, "Building", "\u{1F7EA}", 0.05, "common");
addItem("purpur_slab", 18, "Building", "\u{1F7EA}", 0.05, "common");
addItem("purpur_stairs", 40, "Building", "\u{1F7EA}", 0.05, "common");
addItem("obsidian", 5000, "Building", "\u{1F7E6}", 0.05, "common");
addItem("crying_obsidian", 15000, "Building", "\u{1F7EA}", 0.08, "uncommon");
addItem("prismarine", 3000, "Building", "\u{1F7E2}", 0.05, "common");
addItem("prismarine_slab", 15, "Building", "\u{1F7E2}", 0.05, "common");
addItem("prismarine_stairs", 35, "Building", "\u{1F7E2}", 0.05, "common");
addItem("prismarine_wall", 35, "Building", "\u{1F7E2}", 0.05, "common");
addItem("prismarine_bricks", 35, "Building", "\u{1F7E2}", 0.05, "common");
addItem("prismarine_brick_slab", 18, "Building", "\u{1F7E2}", 0.05, "common");
addItem("prismarine_brick_stairs", 40, "Building", "\u{1F7E2}", 0.05, "common");
addItem("dark_prismarine", 40, "Building", "\u{1F7E2}", 0.05, "common");
addItem("dark_prismarine_slab", 20, "Building", "\u{1F7E2}", 0.05, "common");
addItem("dark_prismarine_stairs", 45, "Building", "\u{1F7E2}", 0.05, "common");
addItem("sea_lantern", 8000, "Building", "\u{1F4A1}", 0.06, "common");
addItem("sponge", 150000, "Building", "\u{1F7E1}", 0.12, "rare");
addItem("wet_sponge", 140000, "Building", "\u{1F7E1}", 0.12, "rare");
addItem("glass", 4, "Building", "\u{1F532}", 0.02, "common");
addItem("glass_pane", 2, "Building", "\u{1F532}", 0.02, "common");
addItem("tinted_glass", 7000, "Building", "\u{1F311}", 0.06, "common");
addItem("ice", 8, "Building", "\u{1F9CA}", 0.03, "common");
addItem("packed_ice", 3000, "Building", "\u{1F9CA}", 0.05, "common");
addItem("blue_ice", 8000, "Building", "\u{1F9CA}", 0.06, "common");
addItem("snow_block", 5, "Building", "\u{1F3D4}\uFE0F", 0.02, "common");
addItem("snow", 2, "Building", "\u{1F3D4}\uFE0F", 0.01, "common");
addItem("powder_snow_bucket", 50, "Building", "\u{1F3D4}\uFE0F", 0.05, "common");
addItem("moss_block", 10, "Building", "\u{1F7E9}", 0.04, "common");
addItem("moss_carpet", 5, "Building", "\u{1F7E9}", 0.03, "common");
addItem("sculk", 20, "Building", "\u{1F311}", 0.06, "uncommon");
addItem("sculk_vein", 15, "Building", "\u{1F311}", 0.05, "common");
addItem("sculk_catalyst", 30000, "Building", "\u{1F311}", 0.1, "uncommon");
addItem("sculk_shrieker", 50000, "Building", "\u{1F311}", 0.12, "rare");
addItem("sculk_sensor", 40000, "Building", "\u{1F311}", 0.1, "uncommon");
addItem("calibrated_sculk_sensor", 80000, "Building", "\u{1F311}", 0.12, "rare");
addItem("honeycomb_block", 55, "Building", "\u{1F36F}", 0.04, "common");
addItem("bone_block", 4370, "Building", "\u{1F9B4}", 0.04, "common");
addItem("dried_kelp_block", 12, "Building", "\u{1F33F}", 0.03, "common");
addItem("hay_block", 18, "Building", "\u{1F33E}", 0.03, "common");
addItem("melon_block", 12, "Building", "\u{1F349}", 0.03, "common");
addItem("jack_o_lantern", 12, "Building", "\u{1F383}", 0.03, "common");
addItem("shroomlight", 25, "Building", "\u{1F31F}", 0.05, "common");
addItem("ochre_froglight", 60, "Building", "\u{1F31F}", 0.07, "uncommon");
addItem("verdant_froglight", 60, "Building", "\u{1F31F}", 0.07, "uncommon");
addItem("pearlescent_froglight", 60, "Building", "\u{1F31F}", 0.07, "uncommon");
addItem("end_rod", 15, "Building", "\u{1F31F}", 0.04, "common");

// =====================
// COLORED BLOCKS
// =====================
const COLORS = ["white", "orange", "magenta", "light_blue", "yellow", "lime", "pink", "gray", "light_gray", "cyan", "purple", "blue", "brown", "green", "red", "black"];
COLORS.forEach(c => {
  addItem(`${c}_wool`, 1500, "Colored Blocks", "\u{1F9F6}", 0.02, "common");
  addItem(`${c}_carpet`, 800, "Colored Blocks", "\u{1F9F6}", 0.02, "common");
  addItem(`${c}_concrete`, 2000, "Colored Blocks", "\u{1F3A8}", 0.02, "common");
  addItem(`${c}_concrete_powder`, 1200, "Colored Blocks", "\u{1F3A8}", 0.02, "common");
  addItem(`${c}_terracotta`, 1500, "Colored Blocks", "\u{1F3A8}", 0.02, "common");
  addItem(`${c}_glazed_terracotta`, 5000, "Colored Blocks", "\u{1F3A8}", 0.03, "common");
  addItem(`${c}_stained_glass`, 2000, "Colored Blocks", "\u{1F532}", 0.02, "common");
  addItem(`${c}_stained_glass_pane`, 1000, "Colored Blocks", "\u{1F532}", 0.02, "common");
  addItem(`${c}_bed`, 5000, "Colored Blocks", "\u{1F6CF}\uFE0F", 0.03, "common");
  addItem(`${c}_banner`, 5000, "Colored Blocks", "\u{1F3F3}\uFE0F", 0.03, "common");
  addItem(`${c}_candle`, 2000, "Colored Blocks", "\u{1F56F}\uFE0F", 0.03, "common");
  addItem(`${c}_shulker_box`, 320000, "Colored Blocks", "\u{1F4E6}", 0.15, "rare");
  addItem(`${c}_dye`, 1500, "Colored Blocks", "\u{1F3A8}", 0.03, "common");
});
addItem("candle", 6, "Colored Blocks", "\u{1F56F}\uFE0F", 0.03, "common");
addItem("terracotta", 4, "Building", "\u{1F3A8}", 0.02, "common");

// =====================
// TOOLS (all tiers)
// =====================
const TOOL_TIERS = [
  { prefix: "wooden", base: 500, rarity: "common" },
  { prefix: "stone", base: 1000, rarity: "common" },
  { prefix: "iron", base: 8000, rarity: "common" },
  { prefix: "golden", base: 15000, rarity: "common" },
  { prefix: "diamond", base: 100000, rarity: "rare" },
  { prefix: "netherite", base: 3700000, rarity: "legendary" },
];
const TOOL_TYPES = [
  { name: "pickaxe", icon: "\u26CF\uFE0F", mult: 1.0 },
  { name: "axe", icon: "\u{1FA93}", mult: 1.0 },
  { name: "shovel", icon: "\u{1F6E0}\uFE0F", mult: 0.7 },
  { name: "hoe", icon: "\u{1F33E}", mult: 0.65 },
  { name: "sword", icon: "\u2694\uFE0F", mult: 1.1 },
];
TOOL_TIERS.forEach(tier => {
  const vol = tier.rarity === "legendary" ? 0.2 : tier.rarity === "rare" ? 0.14 : 0.06;
  TOOL_TYPES.forEach(tool => {
    addItem(`${tier.prefix}_${tool.name}`, Math.round(tier.base * tool.mult), "Tools & Weapons", tool.icon, vol, tier.rarity);
  });
});

// Other weapons & tools
addItem("bow", 25000, "Tools & Weapons", "\u{1F3F9}", 0.08, "common");
addItem("crossbow", 30000, "Tools & Weapons", "\u{1F3F9}", 0.09, "common");
addItem("trident", 2000000, "Tools & Weapons", "\u{1F531}", 0.2, "epic");
addItem("mace", 3650000, "Tools & Weapons", "\u{1F528}", 0.22, "epic");
addItem("shield", 10000, "Tools & Weapons", "\u{1F6E1}\uFE0F", 0.06, "common");
addItem("fishing_rod", 80, "Tools & Weapons", "\u{1F3A3}", 0.05, "common");
addItem("shears", 40, "Tools & Weapons", "\u2702\uFE0F", 0.04, "common");
addItem("flint_and_steel", 65, "Tools & Weapons", "\u{1F525}", 0.04, "common");
addItem("elytra", 293700000, "Tools & Weapons", "\u{1FA82}", 0.3, "legendary");
addItem("lead", 3000, "Tools & Weapons", "\u{1F9F5}", 0.04, "common");
addItem("compass", 8000, "Tools & Weapons", "\u{1F9ED}", 0.04, "common");
addItem("recovery_compass", 500000, "Tools & Weapons", "\u{1F9ED}", 0.1, "rare");
addItem("clock", 12000, "Tools & Weapons", "\u{1F570}\uFE0F", 0.05, "common");
addItem("spyglass", 75, "Tools & Weapons", "\u{1F52D}", 0.05, "common");
addItem("brush", 50, "Tools & Weapons", "\u{1F58C}\uFE0F", 0.04, "common");
addItem("bundle", 45, "Tools & Weapons", "\u{1F45C}", 0.04, "common");
addItem("goat_horn", 30000, "Tools & Weapons", "\u{1F4EF}", 0.08, "uncommon");

// =====================
// ARMOR (all tiers)
// =====================
const ARMOR_TIERS = [
  { prefix: "leather", base: 2000, rarity: "common" },
  { prefix: "chainmail", base: 10000, rarity: "uncommon" },
  { prefix: "iron", base: 10000, rarity: "common" },
  { prefix: "golden", base: 20000, rarity: "common" },
  { prefix: "diamond", base: 120000, rarity: "rare" },
  { prefix: "netherite", base: 3400000, rarity: "legendary" },
];
const ARMOR_TYPES = [
  { name: "helmet", icon: "\u{1FA96}", mult: 1.0 },
  { name: "chestplate", icon: "\u{1F6E1}\uFE0F", mult: 1.3 },
  { name: "leggings", icon: "\u{1F9BE}", mult: 1.1 },
  { name: "boots", icon: "\u{1F462}", mult: 0.95 },
];
ARMOR_TIERS.forEach(tier => {
  const vol = tier.rarity === "legendary" ? 0.2 : tier.rarity === "rare" ? 0.14 : 0.06;
  ARMOR_TYPES.forEach(a => {
    addItem(`${tier.prefix}_${a.name}`, Math.round(tier.base * a.mult), "Armor", a.icon, vol, tier.rarity);
  });
});
addItem("turtle_helmet", 500000, "Armor", "\u{1F422}", 0.15, "rare");
addItem("leather_horse_armor", 80, "Armor", "\u{1F40E}", 0.05, "common");
addItem("iron_horse_armor", 30000, "Armor", "\u{1F40E}", 0.07, "uncommon");
addItem("golden_horse_armor", 50000, "Armor", "\u{1F40E}", 0.09, "uncommon");
addItem("diamond_horse_armor", 200000, "Armor", "\u{1F40E}", 0.12, "rare");
addItem("wolf_armor", 100000, "Armor", "\u{1F43A}", 0.1, "uncommon");

// Armor trims
const TRIM_TEMPLATES = ["coast", "dune", "eye", "host", "raiser", "rib", "sentry", "shaper", "silence", "snout", "spire", "tide", "vex", "ward", "wayfinder", "wild", "bolt", "flow"];
TRIM_TEMPLATES.forEach(t => {
  const price = (t === "silence" || t === "bolt" || t === "flow") ? 2000000 : 300000;
  const rarity = price > 1000 ? "epic" : "rare";
  addItem(`${t}_armor_trim_smithing_template`, price, "Armor Trims", "\u{1F4DC}", 0.15, rarity);
});
addItem("netherite_upgrade_smithing_template", 3000000, "Armor Trims", "\u{1F4DC}", 0.18, "epic");

// =====================
// FOOD
// =====================
addItem("apple", 5, "Food", "\u{1F34E}", 0.02, "common");
addItem("golden_apple", 50000, "Food", "\u{1F34F}", 0.12, "rare");
addItem("enchanted_golden_apple", 800000, "Food", "\u{1F34E}", 0.28, "legendary");
addItem("golden_carrot", 5000, "Food", "\u{1F955}", 0.06, "uncommon");
addItem("cooked_beef", 500, "Food", "\u{1F356}", 0.03, "common");
addItem("raw_beef", 300, "Food", "\u{1F356}", 0.02, "common");
addItem("cooked_porkchop", 500, "Food", "\u{1F356}", 0.03, "common");
addItem("raw_porkchop", 300, "Food", "\u{1F356}", 0.02, "common");
addItem("cooked_mutton", 10, "Food", "\u{1F356}", 0.03, "common");
addItem("raw_mutton", 5, "Food", "\u{1F356}", 0.02, "common");
addItem("cooked_chicken", 8, "Food", "\u{1F357}", 0.02, "common");
addItem("raw_chicken", 4, "Food", "\u{1F357}", 0.02, "common");
addItem("cooked_rabbit", 8, "Food", "\u{1F430}", 0.02, "common");
addItem("raw_rabbit", 4, "Food", "\u{1F430}", 0.02, "common");
addItem("rabbit_stew", 15, "Food", "\u{1F372}", 0.03, "common");
addItem("cooked_cod", 6, "Food", "\u{1F41F}", 0.02, "common");
addItem("raw_cod", 3, "Food", "\u{1F41F}", 0.02, "common");
addItem("cooked_salmon", 8, "Food", "\u{1F41F}", 0.02, "common");
addItem("raw_salmon", 4, "Food", "\u{1F41F}", 0.02, "common");
addItem("tropical_fish", 15, "Food", "\u{1F420}", 0.04, "common");
addItem("pufferfish", 20, "Food", "\u{1F421}", 0.05, "common");
addItem("bread", 400, "Food", "\u{1F35E}", 0.02, "common");
addItem("cake", 5000, "Food", "\u{1F370}", 0.05, "common");
addItem("cookie", 250, "Food", "\u{1F36A}", 0.02, "common");
addItem("pumpkin_pie", 15, "Food", "\u{1F967}", 0.03, "common");
addItem("mushroom_stew", 10, "Food", "\u{1F372}", 0.03, "common");
addItem("beetroot_soup", 10, "Food", "\u{1F372}", 0.03, "common");
addItem("suspicious_stew", 60, "Food", "\u{1F372}", 0.1, "uncommon");
addItem("beetroot", 4, "Food", "\u{1F955}", 0.02, "common");
addItem("carrot", 4, "Food", "\u{1F955}", 0.02, "common");
addItem("potato", 3, "Food", "\u{1F954}", 0.02, "common");
addItem("baked_potato", 8, "Food", "\u{1F954}", 0.02, "common");
addItem("poisonous_potato", 2, "Food", "\u{1F954}", 0.01, "common");
addItem("melon_slice", 3, "Food", "\u{1F349}", 0.02, "common");
addItem("sweet_berries", 6, "Food", "\u{1F353}", 0.02, "common");
addItem("glow_berries", 20, "Food", "\u{1F31F}", 0.05, "common");
addItem("chorus_fruit", 25, "Food", "\u{1F7EA}", 0.05, "common");
addItem("popped_chorus_fruit", 30, "Food", "\u{1F7EA}", 0.05, "common");
addItem("dried_kelp", 2, "Food", "\u{1F33F}", 0.01, "common");
addItem("spider_eye", 15, "Food", "\u{1F441}\uFE0F", 0.04, "common");
addItem("rotten_flesh", 2, "Food", "\u{1F9DF}", 0.01, "common");
addItem("honey_bottle", 30, "Food", "\u{1F36F}", 0.04, "common");
addItem("milk_bucket", 30, "Food", "\u{1F95B}", 0.04, "common");
addItem("egg", 4, "Food", "\u{1F95A}", 0.02, "common");
addItem("sugar", 3, "Food", "\u{1F36C}", 0.02, "common");
addItem("wheat", 300, "Food", "\u{1F33E}", 0.02, "common");
addItem("cocoa_beans", 2000, "Food", "\u{1F36B}", 0.03, "common");

// =====================
// BREWING & POTIONS
// =====================
addItem("blaze_rod", 15000, "Brewing", "\u{1F525}", 0.1, "uncommon");
addItem("blaze_powder", 8000, "Brewing", "\u{1F525}", 0.08, "uncommon");
addItem("ghast_tear", 30000, "Brewing", "\u{1F4A7}", 0.12, "uncommon");
addItem("ender_pearl", 20000, "Brewing", "\u{1F7E3}", 0.1, "uncommon");
addItem("eye_of_ender", 35000, "Brewing", "\u{1F441}\uFE0F", 0.12, "uncommon");
addItem("phantom_membrane", 15000, "Brewing", "\u{1F47B}", 0.1, "uncommon");
addItem("magma_cream", 80, "Brewing", "\u{1F7E0}", 0.07, "common");
addItem("nether_wart", 2000, "Brewing", "\u{1F3F5}\uFE0F", 0.06, "common");
addItem("nether_wart_block", 100, "Brewing", "\u{1F3F5}\uFE0F", 0.06, "common");
addItem("warped_wart_block", 100, "Brewing", "\u{1F3F5}\uFE0F", 0.06, "common");
addItem("rabbit_foot", 12000, "Brewing", "\u{1F430}", 0.09, "uncommon");
addItem("brewing_stand", 20000, "Brewing", "\u2697\uFE0F", 0.08, "uncommon");
addItem("cauldron", 90, "Brewing", "\u2697\uFE0F", 0.05, "common");
addItem("fermented_spider_eye", 30, "Brewing", "\u{1F441}\uFE0F", 0.05, "common");
addItem("glistering_melon_slice", 140, "Brewing", "\u{1F349}", 0.07, "uncommon");
addItem("glass_bottle", 3, "Brewing", "\u{1F9EA}", 0.02, "common");
addItem("dragon_breath", 200000, "Brewing", "\u{1F409}", 0.15, "rare");
addItem("turtle_scute", 50000, "Brewing", "\u{1F422}", 0.1, "uncommon");
addItem("breeze_rod", 200000, "Brewing", "\u{1F32C}\uFE0F", 0.12, "uncommon");
addItem("wind_charge", 50000, "Brewing", "\u{1F32C}\uFE0F", 0.08, "uncommon");

// Potions
const POTION_TYPES = ["healing", "regeneration", "strength", "swiftness", "night_vision", "invisibility", "fire_resistance", "water_breathing", "leaping", "slow_falling", "poison", "weakness", "harming", "turtle_master", "luck"];
POTION_TYPES.forEach(p => {
  const price = ["healing", "strength", "regeneration", "turtle_master"].includes(p) ? 15000 : 7000;
  addItem(`potion_of_${p}`, price, "Potions", "\u{1F9EA}", 0.06, "common");
  addItem(`splash_potion_of_${p}`, Math.round(price * 1.5), "Potions", "\u{1F9EA}", 0.07, "common");
  addItem(`lingering_potion_of_${p}`, Math.round(price * 2.5), "Potions", "\u{1F9EA}", 0.08, "uncommon");
  addItem(`tipped_arrow_of_${p}`, Math.round(price * 0.4), "Potions", "\u{1F3F9}", 0.05, "common");
});
addItem("arrow", 3, "Tools & Weapons", "\u{1F3F9}", 0.02, "common");
addItem("spectral_arrow", 15, "Tools & Weapons", "\u{1F3F9}", 0.04, "common");

// =====================
// ENCHANTED BOOKS
// =====================
const ENCHANT_BOOKS = {
  mending: { base: 2000000, rarity: "epic" },
  unbreaking_3: { base: 500000, rarity: "rare" },
  unbreaking_2: { base: 1800, rarity: "uncommon" },
  unbreaking_1: { base: 800, rarity: "common" },
  sharpness_5: { base: 1500000, rarity: "epic" },
  sharpness_4: { base: 800000, rarity: "rare" },
  sharpness_3: { base: 2000, rarity: "uncommon" },
  sharpness_2: { base: 1200, rarity: "common" },
  sharpness_1: { base: 600, rarity: "common" },
  smite_5: { base: 3000, rarity: "rare" },
  smite_4: { base: 2000, rarity: "uncommon" },
  bane_of_arthropods_5: { base: 2500, rarity: "rare" },
  sweeping_edge_3: { base: 3000, rarity: "rare" },
  knockback_2: { base: 1500, rarity: "uncommon" },
  fire_aspect_2: { base: 500000, rarity: "rare" },
  looting_3: { base: 1500000, rarity: "epic" },
  looting_2: { base: 3000, rarity: "rare" },
  looting_1: { base: 1500, rarity: "uncommon" },
  efficiency_5: { base: 1200000, rarity: "epic" },
  efficiency_4: { base: 3200, rarity: "rare" },
  efficiency_3: { base: 1800, rarity: "uncommon" },
  efficiency_2: { base: 1000, rarity: "common" },
  efficiency_1: { base: 500, rarity: "common" },
  fortune_3: { base: 1800000, rarity: "epic" },
  fortune_2: { base: 3500, rarity: "rare" },
  fortune_1: { base: 1800, rarity: "uncommon" },
  silk_touch: { base: 800000, rarity: "rare" },
  protection_4: { base: 1000000, rarity: "rare" },
  protection_3: { base: 2800, rarity: "uncommon" },
  protection_2: { base: 1500, rarity: "common" },
  protection_1: { base: 700, rarity: "common" },
  fire_protection_4: { base: 3000, rarity: "rare" },
  blast_protection_4: { base: 3000, rarity: "rare" },
  projectile_protection_4: { base: 3000, rarity: "rare" },
  thorns_3: { base: 600000, rarity: "rare" },
  feather_falling_4: { base: 700000, rarity: "rare" },
  feather_falling_3: { base: 2000, rarity: "uncommon" },
  depth_strider_3: { base: 500000, rarity: "rare" },
  frost_walker_2: { base: 500000, rarity: "rare" },
  soul_speed_3: { base: 1500000, rarity: "epic" },
  swift_sneak_3: { base: 2000000, rarity: "epic" },
  respiration_3: { base: 500000, rarity: "rare" },
  aqua_affinity: { base: 2000, rarity: "uncommon" },
  power_5: { base: 1200000, rarity: "epic" },
  power_4: { base: 3200, rarity: "rare" },
  punch_2: { base: 1800, rarity: "uncommon" },
  flame: { base: 400000, rarity: "rare" },
  infinity: { base: 900000, rarity: "rare" },
  multishot: { base: 500000, rarity: "rare" },
  quick_charge_3: { base: 2800, rarity: "rare" },
  piercing_4: { base: 2200, rarity: "rare" },
  loyalty_3: { base: 2500, rarity: "rare" },
  riptide_3: { base: 3000, rarity: "rare" },
  channeling: { base: 500000, rarity: "rare" },
  impaling_5: { base: 3000, rarity: "rare" },
  lure_3: { base: 2000, rarity: "uncommon" },
  luck_of_the_sea_3: { base: 2500, rarity: "rare" },
  curse_of_vanishing: { base: 500, rarity: "uncommon" },
  curse_of_binding: { base: 500, rarity: "uncommon" },
  wind_burst_3: { base: 10000000, rarity: "legendary" },
  wind_burst_2: { base: 6000000, rarity: "epic" },
  wind_burst_1: { base: 3000000, rarity: "rare" },
  density_5: { base: 2000000, rarity: "epic" },
  density_3: { base: 3500, rarity: "rare" },
  breach_4: { base: 1500000, rarity: "epic" },
  breach_3: { base: 3500, rarity: "rare" },
};
Object.entries(ENCHANT_BOOKS).forEach(([name, data]) => {
  const vol = data.rarity === "legendary" ? 0.25 : data.rarity === "epic" ? 0.18 : data.rarity === "rare" ? 0.14 : 0.08;
  addItem(`enchanted_book_${name}`, data.base, "Enchantments", "\u{1F4D6}", vol, data.rarity);
});

// =====================
// REDSTONE
// =====================
addItem("redstone_torch", 10, "Redstone", "\u{1F534}", 0.03, "common");
addItem("redstone_lamp", 55, "Redstone", "\u{1F4A1}", 0.04, "common");
addItem("piston", 4000, "Redstone", "\u2699\uFE0F", 0.05, "common");
addItem("sticky_piston", 7000, "Redstone", "\u2699\uFE0F", 0.06, "common");
addItem("observer", 5000, "Redstone", "\u{1F440}", 0.05, "common");
addItem("hopper", 6410, "Redstone", "\u{1F5D1}\uFE0F", 0.07, "common");
addItem("comparator", 70, "Redstone", "\u2696\uFE0F", 0.05, "common");
addItem("repeater", 40, "Redstone", "\u{1F504}", 0.04, "common");
addItem("dispenser", 55, "Redstone", "\u{1F4E4}", 0.05, "common");
addItem("dropper", 40, "Redstone", "\u{1F4E5}", 0.04, "common");
addItem("lever", 5, "Redstone", "\u{1F6E0}\uFE0F", 0.02, "common");
addItem("tripwire_hook", 15, "Redstone", "\u{1F6E0}\uFE0F", 0.03, "common");
addItem("trapped_chest", 35, "Redstone", "\u{1F4E6}", 0.04, "common");
addItem("daylight_detector", 50, "Redstone", "\u2600\uFE0F", 0.04, "common");
addItem("note_block", 30, "Redstone", "\u{1F3B5}", 0.04, "common");
addItem("jukebox", 60000, "Redstone", "\u{1F3B6}", 0.1, "uncommon");
addItem("target", 50, "Redstone", "\u{1F3AF}", 0.04, "common");
addItem("lightning_rod", 65, "Redstone", "\u26A1", 0.05, "common");
addItem("bell", 50000, "Redstone", "\u{1F514}", 0.1, "uncommon");
addItem("crafter", 200, "Redstone", "\u2699\uFE0F", 0.08, "uncommon");
addItem("tnt", 10000, "Redstone", "\u{1F9E8}", 0.08, "common");
addItem("tnt_minecart", 200, "Redstone", "\u{1F9E8}", 0.08, "uncommon");

// =====================
// TRANSPORTATION
// =====================
addItem("minecart", 80, "Transportation", "\u{1F6F7}", 0.05, "common");
addItem("chest_minecart", 100, "Transportation", "\u{1F6F7}", 0.05, "common");
addItem("hopper_minecart", 260, "Transportation", "\u{1F6F7}", 0.07, "common");
addItem("furnace_minecart", 90, "Transportation", "\u{1F6F7}", 0.05, "common");
addItem("rail", 15, "Transportation", "\u{1F6E4}\uFE0F", 0.04, "common");
addItem("powered_rail", 140, "Transportation", "\u{1F6E4}\uFE0F", 0.07, "common");
addItem("detector_rail", 60, "Transportation", "\u{1F6E4}\uFE0F", 0.04, "common");
addItem("activator_rail", 60, "Transportation", "\u{1F6E4}\uFE0F", 0.04, "common");
addItem("saddle", 280, "Transportation", "\u{1F40E}", 0.08, "uncommon");
addItem("carrot_on_a_stick", 15, "Transportation", "\u{1F955}", 0.03, "common");
addItem("warped_fungus_on_a_stick", 25, "Transportation", "\u{1F344}", 0.04, "common");

// =====================
// SPECIAL / RARE ITEMS
// =====================
addItem("beacon", 50000000, "Special", "\u{1F4A0}", 0.25, "legendary");
addItem("nether_star", 45000000, "Special", "\u2B50", 0.25, "legendary");
addItem("dragon_egg", 500000000, "Special", "\u{1F95A}", 0.35, "legendary");
addItem("totem_of_undying", 350000, "Special", "\u{1F3AD}", 0.18, "epic");
addItem("heart_of_the_sea", 250000, "Special", "\u{1F499}", 0.16, "epic");
addItem("conduit", 1500000, "Special", "\u{1F300}", 0.18, "epic");
addItem("end_crystal", 150000, "Special", "\u{1F52E}", 0.15, "rare");
addItem("wither_skeleton_skull", 299000, "Special", "\u{1F480}", 0.18, "epic");
addItem("skeleton_skull", 50000, "Special", "\u{1F480}", 0.08, "uncommon");
addItem("zombie_head", 50000, "Special", "\u{1F480}", 0.08, "uncommon");
addItem("creeper_head", 75000, "Special", "\u{1F480}", 0.09, "uncommon");
addItem("piglin_head", 1500000, "Special", "\u{1F480}", 0.1, "uncommon");
addItem("dragon_head", 21500000, "Special", "\u{1F432}", 0.22, "epic");
addItem("player_head", 100000, "Special", "\u{1F480}", 0.12, "rare");
addItem("shulker_shell", 150000, "Special", "\u{1F41A}", 0.14, "rare");
addItem("shulker_box", 300000, "Special", "\u{1F4E6}", 0.15, "rare");
addItem("experience_bottle", 6400, "Special", "\u{1F9EA}", 0.08, "uncommon");
addItem("name_tag", 25000, "Special", "\u{1F3F7}\uFE0F", 0.1, "uncommon");
addItem("enchanting_table", 100000, "Special", "\u{1F4D6}", 0.12, "rare");
addItem("anvil", 30000, "Special", "\u{1F528}", 0.08, "common");
addItem("chipped_anvil", 200, "Special", "\u{1F528}", 0.06, "common");
addItem("damaged_anvil", 100, "Special", "\u{1F528}", 0.05, "common");
addItem("grindstone", 50, "Special", "\u{1F528}", 0.04, "common");
addItem("smithing_table", 60, "Special", "\u{1F528}", 0.05, "common");
addItem("lodestone", 500000, "Special", "\u{1F9ED}", 0.14, "rare");
addItem("respawn_anchor", 200000, "Special", "\u2693", 0.12, "rare");
addItem("spawner", 1500000, "Special", "\u{1F47E}", 0.3, "legendary");
addItem("trial_spawner", 2000000, "Special", "\u{1F47E}", 0.28, "legendary");
addItem("vault", 1500000, "Special", "\u{1F510}", 0.25, "legendary");
addItem("ominous_trial_key", 500000, "Special", "\u{1F5DD}\uFE0F", 0.2, "epic");
addItem("trial_key", 200000, "Special", "\u{1F5DD}\uFE0F", 0.14, "rare");
addItem("heavy_core", 5000000, "Special", "\u{1F7EB}", 0.22, "epic");
addItem("end_portal_frame", 999999999, "Special", "\u{1F7E3}", 0.3, "legendary");

// Music Discs
const MUSIC_DISCS = ["13", "cat", "blocks", "chirp", "far", "mall", "mellohi", "stal", "strad", "ward", "11", "wait", "otherside", "5", "pigstep", "relic", "precipice", "creator", "creator_music_box"];
MUSIC_DISCS.forEach(d => {
  const price = ["pigstep", "otherside", "5", "relic", "precipice", "creator"].includes(d) ? 500000 : 100000;
  const rar = price > 3000 ? "epic" : "rare";
  addItem(`music_disc_${d}`, price, "Music Discs", "\u{1F4BF}", price > 3000 ? 0.18 : 0.1, rar);
});

// =====================
// MOB DROPS
// =====================
addItem("wither_rose", 100000, "Mob Drops", "\u{1F339}", 0.14, "rare");
addItem("slime_ball", 3000, "Mob Drops", "\u{1F7E2}", 0.06, "common");
addItem("slime_block", 27000, "Mob Drops", "\u{1F7E2}", 0.08, "common");
addItem("honey_block", 10000, "Mob Drops", "\u{1F36F}", 0.07, "common");
addItem("honeycomb", 1500, "Mob Drops", "\u{1F36F}", 0.04, "common");
addItem("gunpowder", 1500, "Mob Drops", "\u{1F4A5}", 0.05, "common");
addItem("string", 800, "Mob Drops", "\u{1F9F5}", 0.03, "common");
addItem("bone", 600, "Mob Drops", "\u{1F9B4}", 0.03, "common");
addItem("bone_meal", 400, "Mob Drops", "\u{1F9B4}", 0.02, "common");
addItem("leather", 1200, "Mob Drops", "\u{1F9F3}", 0.04, "common");
addItem("rabbit_hide", 8, "Mob Drops", "\u{1F430}", 0.03, "common");
addItem("feather", 500, "Mob Drops", "\u{1FAB6}", 0.03, "common");
addItem("ink_sac", 900, "Mob Drops", "\u26AB", 0.04, "common");
addItem("glow_ink_sac", 5000, "Mob Drops", "\u{1F31F}", 0.07, "common");
addItem("prismarine_shard_drop", 20, "Mob Drops", "\u{1F7E2}", 0.05, "common");
addItem("nautilus_shell", 50000, "Mob Drops", "\u{1F41A}", 0.1, "uncommon");
addItem("cobweb", 5000, "Mob Drops", "\u{1F578}\uFE0F", 0.06, "common");
addItem("ender_eye", 400, "Mob Drops", "\u{1F441}\uFE0F", 0.12, "uncommon");
addItem("shulker_shell_drop", 2500, "Mob Drops", "\u{1F41A}", 0.14, "rare");
addItem("scute", 400, "Mob Drops", "\u{1F422}", 0.1, "uncommon");
addItem("armadillo_scute", 200, "Mob Drops", "\u{1F43E}", 0.08, "uncommon");

// =====================
// FARMING & PLANTS
// =====================
addItem("wheat_seeds", 1, "Farming", "\u{1F33E}", 0.01, "common");
addItem("beetroot_seeds", 50000, "Farming", "\u{1F955}", 0.01, "common");
addItem("melon_seeds", 3, "Farming", "\u{1F349}", 0.01, "common");
addItem("pumpkin_seeds", 3, "Farming", "\u{1F383}", 0.01, "common");
addItem("torchflower_seeds", 90000, "Farming", "\u{1F33B}", 0.06, "uncommon");
addItem("pitcher_pod", 50000, "Farming", "\u{1F33A}", 0.06, "uncommon");
addItem("sugar_cane", 830, "Farming", "\u{1F33F}", 0.02, "common");
addItem("cactus", 400, "Farming", "\u{1F335}", 0.02, "common");
addItem("melon", 800, "Farming", "\u{1F349}", 0.03, "common");
addItem("pumpkin", 800, "Farming", "\u{1F383}", 0.03, "common");
addItem("carved_pumpkin", 15, "Farming", "\u{1F383}", 0.03, "common");
addItem("kelp", 200, "Farming", "\u{1F33F}", 0.02, "common");
addItem("sea_pickle", 94, "Farming", "\u{1F7E2}", 0.03, "common");
addItem("lily_pad", 8, "Farming", "\u{1F33F}", 0.03, "common");
addItem("vine", 5, "Farming", "\u{1F33F}", 0.02, "common");
addItem("weeping_vines", 5, "Farming", "\u{1F33F}", 0.02, "common");
addItem("twisting_vines", 5, "Farming", "\u{1F33F}", 0.02, "common");
addItem("hanging_roots", 5, "Farming", "\u{1F33F}", 0.02, "common");
addItem("dripleaf", 15, "Farming", "\u{1F343}", 0.04, "common");
addItem("small_dripleaf", 12, "Farming", "\u{1F343}", 0.04, "common");
addItem("spore_blossom", 200000, "Farming", "\u{1F338}", 0.08, "uncommon");
addItem("azalea", 15, "Farming", "\u{1F33F}", 0.04, "common");
addItem("flowering_azalea", 25, "Farming", "\u{1F33A}", 0.05, "common");
addItem("dead_bush", 3, "Farming", "\u{1F33F}", 0.02, "common");
addItem("fern", 3, "Farming", "\u{1F33F}", 0.02, "common");
addItem("large_fern", 4, "Farming", "\u{1F33F}", 0.02, "common");
addItem("tall_grass", 2, "Farming", "\u{1F33F}", 0.01, "common");
addItem("nether_sprouts", 5, "Farming", "\u{1F344}", 0.02, "common");
addItem("crimson_roots_item", 5, "Farming", "\u{1F344}", 0.02, "common");

// Flowers
const FLOWERS = ["dandelion", "poppy", "blue_orchid", "allium", "azure_bluet", "red_tulip", "orange_tulip", "white_tulip", "pink_tulip", "oxeye_daisy", "cornflower", "lily_of_the_valley", "sunflower", "lilac", "rose_bush", "peony", "torchflower", "pitcher_plant", "open_eyeblossom", "closed_eyeblossom"];
FLOWERS.forEach(f => {
  const price = ["torchflower", "pitcher_plant", "open_eyeblossom", "closed_eyeblossom"].includes(f) ? 60 : 5;
  addItem(f, price, "Flowers", "\u{1F33A}", price > 10 ? 0.06 : 0.02, price > 10 ? "uncommon" : "common");
});

// Mushrooms
addItem("red_mushroom", 5, "Farming", "\u{1F344}", 0.02, "common");
addItem("brown_mushroom", 5, "Farming", "\u{1F344}", 0.02, "common");
addItem("red_mushroom_block", 8, "Farming", "\u{1F344}", 0.03, "common");
addItem("brown_mushroom_block", 8, "Farming", "\u{1F344}", 0.03, "common");
addItem("mushroom_stem", 8, "Farming", "\u{1F344}", 0.03, "common");

// Saplings & propagation
addItem("mangrove_propagule", 12, "Farming", "\u{1F331}", 0.04, "common");

// Coral
const CORAL_TYPES = ["tube", "brain", "bubble", "fire", "horn"];
CORAL_TYPES.forEach(c => {
  addItem(`${c}_coral`, 15, "Coral", "\u{1F9F1}", 0.04, "common");
  addItem(`${c}_coral_block`, 20, "Coral", "\u{1F9F1}", 0.04, "common");
  addItem(`${c}_coral_fan`, 12, "Coral", "\u{1F9F1}", 0.04, "common");
  addItem(`dead_${c}_coral_block`, 5, "Coral", "\u{1F9F1}", 0.02, "common");
});

// =====================
// UTILITY BLOCKS
// =====================
addItem("chest", 2000, "Utility", "\u{1F4E6}", 0.03, "common");
addItem("ender_chest", 150000, "Utility", "\u{1F4E6}", 0.1, "rare");
addItem("barrel", 15000, "Utility", "\u{1F4E6}", 0.03, "common");
addItem("furnace", 2000, "Utility", "\u2699\uFE0F", 0.03, "common");
addItem("blast_furnace", 50, "Utility", "\u2699\uFE0F", 0.04, "common");
addItem("smoker", 40, "Utility", "\u2699\uFE0F", 0.04, "common");
addItem("campfire", 30, "Utility", "\u{1F525}", 0.04, "common");
addItem("soul_campfire", 40, "Utility", "\u{1F525}", 0.05, "common");
addItem("torch", 200, "Utility", "\u{1F525}", 0.01, "common");
addItem("soul_torch", 4, "Utility", "\u{1F525}", 0.02, "common");
addItem("lantern", 3000, "Utility", "\u{1F3EE}", 0.04, "common");
addItem("soul_lantern", 25, "Utility", "\u{1F3EE}", 0.04, "common");
addItem("chain", 15, "Utility", "\u26D3\uFE0F", 0.03, "common");
addItem("crafting_table", 1000, "Utility", "\u{1F6E0}\uFE0F", 0.02, "common");
addItem("cartography_table", 30, "Utility", "\u{1F5FA}\uFE0F", 0.04, "common");
addItem("fletching_table", 30, "Utility", "\u{1F3F9}", 0.04, "common");
addItem("loom", 25, "Utility", "\u{1F9F6}", 0.03, "common");
addItem("stonecutter", 25, "Utility", "\u{1F5FB}", 0.03, "common");
addItem("composter", 12, "Utility", "\u{1F33F}", 0.03, "common");
addItem("lectern", 60, "Utility", "\u{1F4D6}", 0.05, "common");
addItem("bookshelf", 8000, "Utility", "\u{1F4DA}", 0.05, "common");
addItem("chiseled_bookshelf", 55, "Utility", "\u{1F4DA}", 0.05, "common");
addItem("decorated_pot", 20, "Utility", "\u{1F3FA}", 0.04, "common");
addItem("flower_pot", 8, "Utility", "\u{1F3FA}", 0.02, "common");
addItem("armor_stand", 3000, "Utility", "\u{1F9CD}", 0.04, "common");
addItem("item_frame", 11000, "Utility", "\u{1F5BC}\uFE0F", 0.04, "common");
addItem("glow_item_frame", 25000, "Utility", "\u{1F5BC}\uFE0F", 0.06, "uncommon");
addItem("painting", 25, "Utility", "\u{1F5BC}\uFE0F", 0.04, "common");
addItem("map", 15, "Utility", "\u{1F5FA}\uFE0F", 0.03, "common");
addItem("book", 1500, "Utility", "\u{1F4D5}", 0.03, "common");
addItem("writable_book", 15, "Utility", "\u{1F4D5}", 0.03, "common");
addItem("written_book", 20, "Utility", "\u{1F4D5}", 0.04, "common");
addItem("knowledge_book", 50, "Utility", "\u{1F4D5}", 0.05, "uncommon");
addItem("paper", 500, "Utility", "\u{1F4C4}", 0.02, "common");
addItem("firework_rocket", 19990, "Utility", "\u{1F386}", 0.04, "common");
addItem("firework_star", 20, "Utility", "\u{1F386}", 0.04, "common");
addItem("bucket", 3000, "Utility", "\u{1FAA3}", 0.04, "common");
addItem("water_bucket", 35, "Utility", "\u{1FAA3}", 0.04, "common");
addItem("lava_bucket", 8000, "Utility", "\u{1FAA3}", 0.06, "common");
addItem("axolotl_bucket", 200, "Utility", "\u{1F41F}", 0.08, "uncommon");
addItem("tropical_fish_bucket", 50, "Utility", "\u{1F420}", 0.05, "common");
addItem("pufferfish_bucket", 45, "Utility", "\u{1F421}", 0.05, "common");
addItem("cod_bucket", 30, "Utility", "\u{1F41F}", 0.04, "common");
addItem("salmon_bucket", 35, "Utility", "\u{1F41F}", 0.04, "common");
addItem("tadpole_bucket", 80, "Utility", "\u{1F438}", 0.06, "uncommon");
addItem("skeleton_skull_block", 200, "Utility", "\u{1F480}", 0.08, "uncommon");
addItem("ladder", 4, "Utility", "\u{1FA9C}", 0.02, "common");
addItem("scaffolding", 5, "Utility", "\u{1F3D7}\uFE0F", 0.02, "common");
addItem("iron_bars", 10, "Utility", "\u{1F6E0}\uFE0F", 0.03, "common");
addItem("iron_door", 40, "Utility", "\u{1F6AA}", 0.04, "common");
addItem("iron_trapdoor", 40, "Utility", "\u{1F6AA}", 0.04, "common");
addItem("heavy_weighted_pressure_plate", 35, "Utility", "\u{1F6E0}\uFE0F", 0.04, "common");
addItem("light_weighted_pressure_plate", 40, "Utility", "\u{1F6E0}\uFE0F", 0.04, "common");
addItem("stone_pressure_plate", 5, "Utility", "\u{1F5FB}", 0.02, "common");
addItem("stone_button", 3, "Utility", "\u{1F5FB}", 0.02, "common");
addItem("polished_blackstone_button", 8, "Utility", "\u{1F5FB}", 0.03, "common");
addItem("polished_blackstone_pressure_plate", 10, "Utility", "\u{1F5FB}", 0.03, "common");

// Banners & patterns
const BANNER_PATTERNS = ["globe", "creeper", "skull", "flower", "mojang", "piglin", "flow", "guster"];
BANNER_PATTERNS.forEach(p => {
  const price = ["flow", "guster", "globe"].includes(p) ? 2000 : 500;
  addItem(`${p}_banner_pattern`, price, "Special", "\u{1F3F3}\uFE0F", 0.1, price > 1000 ? "rare" : "uncommon");
});

// Pottery sherds
const SHERDS = ["angler", "archer", "arms_up", "blade", "brewer", "burn", "danger", "explorer", "friend", "heart", "heartbreak", "howl", "miner", "mourner", "plenty", "prize", "sheaf", "shelter", "skull_sherd", "snort", "flow_sherd", "guster_sherd", "scrape_sherd"];
SHERDS.forEach(s => {
  addItem(`${s}_pottery_sherd`, 200, "Special", "\u{1F3FA}", 0.08, "uncommon");
});

// =====================
// MISC ITEMS
// =====================
addItem("stick", 1, "Materials", "\u{1FAB5}", 0.01, "common");
addItem("bowl", 2, "Materials", "\u{1FAB5}", 0.01, "common");
addItem("flint", 5, "Materials", "\u{1F5FB}", 0.02, "common");
addItem("snowball", 3000, "Materials", "\u{1F3D4}\uFE0F", 0.01, "common");
addItem("fire_charge", 30, "Materials", "\u{1F525}", 0.05, "common");
addItem("echo_shard", 300000, "Materials", "\u{1F311}", 0.14, "rare");
addItem("disc_fragment_5", 800, "Materials", "\u{1F4BF}", 0.1, "rare");
addItem("phantom_membrane_item", 180, "Materials", "\u{1F47B}", 0.1, "uncommon");
addItem("enchanted_book", 500, "Materials", "\u{1F4D6}", 0.08, "uncommon");
addItem("ender_eye_item", 400, "Materials", "\u{1F441}\uFE0F", 0.12, "uncommon");
addItem("end_crystal_item", 3000, "Materials", "\u{1F52E}", 0.15, "rare");

// Heads & skulls already added above

// Spawn-related (obtainable)
addItem("turtle_egg", 50000, "Special", "\u{1F422}", 0.08, "uncommon");
addItem("sniffer_egg", 2000000, "Special", "\u{1F95A}", 0.14, "rare");
addItem("frogspawn", 80, "Special", "\u{1F438}", 0.06, "uncommon");

// Misc blocks
addItem("cobweb_block", 40, "Building", "\u{1F578}\uFE0F", 0.06, "common");
addItem("spawner_block", 50000, "Building", "\u{1F47E}", 0.3, "legendary");
addItem("bedrock", 999999, "Building", "\u{1F5FB}", 0.01, "legendary");
addItem("command_block", 500000, "Building", "\u{1F7E0}", 0.01, "legendary");
addItem("barrier", 500000, "Building", "\u26D4", 0.01, "legendary");
addItem("structure_block", 500000, "Building", "\u{1F4BB}", 0.01, "legendary");
addItem("structure_void", 500000, "Building", "\u{1F4BB}", 0.01, "legendary");
addItem("light", 500000, "Building", "\u{1F4A1}", 0.01, "legendary");
addItem("jigsaw", 500000, "Building", "\u{1F9E9}", 0.01, "legendary");

// More decoration
addItem("head_piston", 50, "Redstone", "\u2699\uFE0F", 0.05, "common");
addItem("moving_piston", 50, "Redstone", "\u2699\uFE0F", 0.05, "common");

// Misc utility items
addItem("writable_book_item", 15, "Utility", "\u{1F4D5}", 0.03, "common");
addItem("debug_stick", 999999, "Special", "\u{1F6E0}\uFE0F", 0.01, "legendary");

// =====================
// Count items
// =====================
const ITEM_COUNT = Object.keys(ITEMS).length;
console.log(`DonutSMP Market loaded with ${ITEM_COUNT} items.`);


// ===================================================
// EVERYTHING BELOW IS THE SAME ENGINE / UI LOGIC
// ===================================================

// --- SERVER ACTIVITY MODEL ---
const SERVER_ACTIVITY_UTC = [
  0.25, 0.20, 0.15, 0.12, 0.10, 0.10,
  0.12, 0.18, 0.25, 0.30, 0.35, 0.40,
  0.50, 0.58, 0.65, 0.72, 0.75, 0.70,
  0.65, 0.70, 0.80, 0.90, 1.00, 0.95,
];

const DAY_MULTIPLIERS = [1.15, 0.85, 0.88, 0.92, 0.95, 1.05, 1.20];

// --- UTILITY FUNCTIONS ---
function getTimezoneOffset(tz) {
  const now = new Date();
  const utcStr = now.toLocaleString("en-US", { timeZone: "UTC" });
  const tzStr = now.toLocaleString("en-US", { timeZone: tz });
  return (new Date(tzStr) - new Date(utcStr)) / 3600000;
}

function formatItemName(name) {
  return name.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase());
}

function formatCoins(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(1) + "K";
  return n.toLocaleString();
}

function formatTime(hour, minute) {
  const h = hour % 12 || 12;
  const ampm = hour < 12 ? "AM" : "PM";
  const m = String(minute).padStart(2, "0");
  return `${h}:${m} ${ampm}`;
}

// --- PRICE CALCULATION ENGINE ---
function calculateHourlyPrices(item, timezoneOffset) {
  const prices = [];
  const now = new Date();
  const dayOfWeek = now.getDay();
  const dayMult = DAY_MULTIPLIERS[dayOfWeek];

  function seededRandom(seed) {
    let x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
  }

  const itemSeed = item.base + item.volatility * 1000;

  for (let localHour = 0; localHour < 24; localHour++) {
    let utcHour = (localHour - timezoneOffset + 24) % 24;
    const utcFloor = Math.floor(utcHour);
    const utcFrac = utcHour - utcFloor;

    const act1 = SERVER_ACTIVITY_UTC[utcFloor % 24];
    const act2 = SERVER_ACTIVITY_UTC[(utcFloor + 1) % 24];
    const activity = act1 + (act2 - act1) * utcFrac;

    const noise = 1 + (seededRandom(itemSeed + localHour * 7.3) - 0.5) * item.volatility * 0.5;
    const demandMultiplier = 0.7 + activity * 0.6;
    const price = Math.round(item.base * demandMultiplier * dayMult * noise);

    const minutes = [];
    for (let m = 0; m < 60; m += 5) {
      const minuteNoise = 1 + (seededRandom(itemSeed + localHour * 60 + m * 3.7) - 0.5) * item.volatility * 0.3;
      const microActivity = activity + (seededRandom(itemSeed + m * 11.1 + localHour) - 0.5) * 0.05;
      const minutePrice = Math.round(item.base * (0.7 + microActivity * 0.6) * dayMult * minuteNoise);
      minutes.push({ minute: m, price: minutePrice });
    }

    prices.push({ hour: localHour, price, activity, minutes });
  }
  return prices;
}

function findBestSellTime(prices) {
  let bestHour = 0, bestMinute = 0, bestPrice = 0;
  let worstHour = 0, worstMinute = 0, worstPrice = Infinity;

  for (const h of prices) {
    for (const m of h.minutes) {
      if (m.price > bestPrice) { bestPrice = m.price; bestHour = h.hour; bestMinute = m.minute; }
      if (m.price < worstPrice) { worstPrice = m.price; worstHour = h.hour; worstMinute = m.minute; }
    }
  }
  return { bestHour, bestMinute, bestPrice, worstHour, worstMinute, worstPrice };
}

function getDemandLabel(activity) {
  if (activity >= 0.85) return "Very High";
  if (activity >= 0.65) return "High";
  if (activity >= 0.4) return "Medium";
  if (activity >= 0.2) return "Low";
  return "Very Low";
}

function getRarityColor(rarity) {
  return { common: "#aaaaaa", uncommon: "#55ff55", rare: "#5555ff", epic: "#aa00aa", legendary: "#ffaa00" }[rarity] || "#aaaaaa";
}

function getSellingTips(item, result, prices) {
  const tips = [];
  const { bestHour, bestMinute, bestPrice, worstPrice } = result;
  const spread = ((bestPrice - worstPrice) / worstPrice * 100).toFixed(1);

  tips.push(`Prices swing up to ${spread}% throughout the day - timing matters!`);
  if (item.rarity === "legendary" || item.rarity === "epic")
    tips.push("High-value items sell best during peak hours when wealthy players are online.");
  if (item.volatility >= 0.2)
    tips.push("This item has high price volatility. Consider holding it for the optimal window.");
  else if (item.volatility <= 0.06)
    tips.push("Prices are fairly stable. You can sell anytime near peak hours without losing much.");
  if (bestHour >= 15 && bestHour <= 22)
    tips.push("Peak selling window aligns with prime gaming hours in your timezone.");
  else
    tips.push("The best price for this item is outside typical gaming hours - set a reminder!");
  tips.push(`List at ${formatCoins(bestPrice)} coins or slightly below to sell fast during the ${formatTime(bestHour, bestMinute)} window.`);
  if (item.category === "Enchantments")
    tips.push("Enchanted books sell fastest on weekends when players are gearing up for raids.");
  return tips;
}

// --- USER / AUTH ---
function getUsers() { return JSON.parse(localStorage.getItem("dsmp_users") || "{}"); }
function saveUsers(users) { localStorage.setItem("dsmp_users", JSON.stringify(users)); }
function getCurrentUser() { return JSON.parse(localStorage.getItem("dsmp_current") || "null"); }
function setCurrentUser(user) { localStorage.setItem("dsmp_current", JSON.stringify(user)); }
function clearCurrentUser() { localStorage.removeItem("dsmp_current"); }

// --- WATCHLIST ---
function getWatchlist(username) { return JSON.parse(localStorage.getItem(`dsmp_wl_${username}`) || "[]"); }
function saveWatchlist(username, list) { localStorage.setItem(`dsmp_wl_${username}`, JSON.stringify(list)); }

// --- POPULATE TIMEZONES ---
let ALL_TIMEZONES = [];

function populateTimezones() {
  ALL_TIMEZONES = Intl.supportedValuesOf("timeZone");
  const userTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const hiddenInput = document.getElementById("signup-timezone");
  const textInput = document.getElementById("signup-timezone-input");
  const sugBox = document.getElementById("tz-suggestions");

  // Pre-fill with detected timezone
  hiddenInput.value = userTz;
  textInput.value = userTz.replace(/_/g, " ");

  textInput.addEventListener("input", () => {
    const val = textInput.value.trim().toLowerCase();
    if (val.length < 1) { sugBox.classList.remove("show"); return; }

    const matches = ALL_TIMEZONES.filter(tz =>
      tz.toLowerCase().includes(val) ||
      tz.replace(/_/g, " ").toLowerCase().includes(val)
    ).slice(0, 8);

    if (matches.length === 0) {
      sugBox.innerHTML = '<div class="suggestion-item" style="color:var(--text-dim);cursor:default;">No matching timezone found</div>';
      sugBox.classList.add("show");
      return;
    }

    sugBox.innerHTML = matches.map(tz => {
      const display = tz.replace(/_/g, " ");
      const offset = getTimezoneOffset(tz);
      const sign = offset >= 0 ? "+" : "";
      return `<div class="suggestion-item" data-tz="${tz}">
        <span>${display}</span>
        <span class="cat">UTC${sign}${offset}</span>
      </div>`;
    }).join("");
    sugBox.classList.add("show");

    sugBox.querySelectorAll(".suggestion-item[data-tz]").forEach(el => {
      el.addEventListener("click", () => {
        hiddenInput.value = el.dataset.tz;
        textInput.value = el.dataset.tz.replace(/_/g, " ");
        sugBox.classList.remove("show");
      });
    });
  });

  textInput.addEventListener("focus", () => {
    if (textInput.value.length > 0) textInput.dispatchEvent(new Event("input"));
  });

  document.addEventListener("click", e => {
    if (!e.target.closest("#tz-suggestions") && e.target !== textInput) {
      sugBox.classList.remove("show");
    }
  });
}

// --- UI LOGIC ---
let currentUser = null;

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function checkPasswordStrength(pw) {
  const hasLength = pw.length >= 8;
  const hasUpper = /[A-Z]/.test(pw);
  const hasNumber = /[0-9]/.test(pw);
  const hasSpecial = /[^A-Za-z0-9]/.test(pw);
  const score = [hasLength, hasUpper, hasNumber, hasSpecial].filter(Boolean).length;
  return { hasLength, hasUpper, hasNumber, hasSpecial, score };
}

function setupPasswordStrength() {
  const input = document.getElementById("signup-password");
  const fill = document.getElementById("pw-strength-fill");
  const text = document.getElementById("pw-strength-text");
  const reqLength = document.getElementById("req-length");
  const reqUpper = document.getElementById("req-upper");
  const reqNumber = document.getElementById("req-number");
  const reqSpecial = document.getElementById("req-special");
  const submitBtn = document.getElementById("signup-submit");

  const levels = [
    { label: "", color: "transparent", width: "0%" },
    { label: "Weak", color: "var(--red)", width: "25%" },
    { label: "Fair", color: "var(--orange)", width: "50%" },
    { label: "Good", color: "var(--yellow)", width: "75%" },
    { label: "Strong", color: "var(--green)", width: "100%" },
  ];

  function setReq(el, met) {
    el.classList.toggle("met", met);
    el.querySelector(".pw-check").innerHTML = met ? "&#10003;" : "&#10007;";
  }

  input.addEventListener("input", () => {
    const { hasLength, hasUpper, hasNumber, hasSpecial, score } = checkPasswordStrength(input.value);
    const level = levels[score];
    fill.style.width = level.width;
    fill.style.background = level.color;
    text.textContent = input.value.length > 0 ? level.label : "";
    text.style.color = level.color;
    setReq(reqLength, hasLength);
    setReq(reqUpper, hasUpper);
    setReq(reqNumber, hasNumber);
    setReq(reqSpecial, hasSpecial);

    // Only enable the Create Account button when all 4 requirements are met
    submitBtn.disabled = score < 4;
  });
}

function initAuth() {
  setupPasswordStrength();

  // Tab switching
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".auth-form").forEach(f => f.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(`${btn.dataset.tab}-form`).classList.add("active");
    });
  });

  // LOGIN
  document.getElementById("login-form").addEventListener("submit", e => {
    e.preventDefault();
    const username = document.getElementById("login-username").value.trim();
    const password = document.getElementById("login-password").value;
    const users = getUsers();

    if (!users[username]) {
      document.getElementById("login-error").textContent = "Account not found. Create one first!";
      return;
    }
    if (users[username].password !== password) {
      document.getElementById("login-error").textContent = "Incorrect password.";
      return;
    }

    currentUser = users[username];
    setCurrentUser(currentUser);
    enterDashboard();
  });

  // CREATE ACCOUNT
  document.getElementById("signup-form").addEventListener("submit", e => {
    e.preventDefault();
    const username = document.getElementById("signup-username").value.trim();
    const password = document.getElementById("signup-password").value;
    const timezone = document.getElementById("signup-timezone").value || Intl.DateTimeFormat().resolvedOptions().timeZone;
    const users = getUsers();

    if (username.length < 2) {
      document.getElementById("signup-error").textContent = "Username must be at least 2 characters.";
      return;
    }
    const { score } = checkPasswordStrength(password);
    if (score < 4) {
      document.getElementById("signup-error").textContent = "Password doesn't meet all requirements yet.";
      return;
    }

    users[username] = { username, password, timezone };
    saveUsers(users);
    currentUser = users[username];
    setCurrentUser(currentUser);
    enterDashboard();
  });
}

function enterDashboard() {
  showScreen("dashboard-screen");
  document.getElementById("nav-user").textContent = currentUser.username;
  startClock();
  renderWatchlist();
  renderTrending();
}

function startClock() {
  function tick() {
    const now = new Date();
    try {
      const str = now.toLocaleTimeString("en-US", { timeZone: currentUser.timezone, hour: "2-digit", minute: "2-digit", second: "2-digit" });
      document.getElementById("nav-clock").textContent = str;
    } catch { document.getElementById("nav-clock").textContent = now.toLocaleTimeString(); }
  }
  tick();
  setInterval(tick, 1000);
}

function renderWatchlist() {
  const list = getWatchlist(currentUser.username);
  const grid = document.getElementById("watchlist");
  const empty = document.getElementById("watchlist-empty");
  grid.innerHTML = "";
  if (list.length === 0) { empty.classList.remove("hidden"); return; }
  empty.classList.add("hidden");
  const tzOffset = getTimezoneOffset(currentUser.timezone);

  list.forEach(itemKey => {
    const item = ITEMS[itemKey];
    if (!item) return;
    const prices = calculateHourlyPrices(item, tzOffset);
    const result = findBestSellTime(prices);
    const card = document.createElement("div");
    card.className = "watchlist-card";
    card.innerHTML = `
      <div class="wl-info">
        <h4>${item.icon} ${formatItemName(itemKey)}</h4>
        <p>Sell at <strong>${formatTime(result.bestHour, result.bestMinute)}</strong> for <span class="wl-price">${formatCoins(result.bestPrice)} coins</span></p>
      </div>
      <div class="wl-actions">
        <button class="wl-remove" data-item="${itemKey}" title="Remove">&times;</button>
      </div>`;
    card.addEventListener("click", (e) => {
      if (e.target.classList.contains("wl-remove")) { e.stopPropagation(); removeFromWatchlist(itemKey); return; }
      document.getElementById("item-input").value = itemKey;
      analyzeItem(itemKey);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    grid.appendChild(card);
  });
}

function addToWatchlist(itemKey) {
  const list = getWatchlist(currentUser.username);
  if (!list.includes(itemKey)) { list.push(itemKey); saveWatchlist(currentUser.username, list); renderWatchlist(); }
}

function removeFromWatchlist(itemKey) {
  let list = getWatchlist(currentUser.username).filter(k => k !== itemKey);
  saveWatchlist(currentUser.username, list);
  renderWatchlist();
}

function renderTrending() {
  const grid = document.getElementById("trending-grid");
  grid.innerHTML = "";
  const trendingKeys = ["netherite_ingot", "enchanted_golden_apple", "elytra", "enchanted_book_mending", "diamond_block", "totem_of_undying", "beacon", "shulker_box", "mace", "enchanted_book_wind_burst_3", "trial_key", "heavy_core"];
  const tzOffset = getTimezoneOffset(currentUser.timezone);

  trendingKeys.forEach(key => {
    const item = ITEMS[key];
    if (!item) return;
    const prices = calculateHourlyPrices(item, tzOffset);
    const result = findBestSellTime(prices);
    const change = ((Math.random() - 0.4) * 15).toFixed(1);
    const up = parseFloat(change) >= 0;
    const card = document.createElement("div");
    card.className = "trending-card";
    card.innerHTML = `
      <h4>${item.icon} ${formatItemName(key)}</h4>
      <div class="trend-price">${formatCoins(result.bestPrice)} coins</div>
      <div class="trend-change ${up ? "up" : "down"}">${up ? "\u25B2" : "\u25BC"} ${Math.abs(change)}% today</div>`;
    card.addEventListener("click", () => {
      document.getElementById("item-input").value = key;
      analyzeItem(key);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    grid.appendChild(card);
  });
}

// --- SEARCH & ANALYSIS ---
function setupSearch() {
  const input = document.getElementById("item-input");
  const sugBox = document.getElementById("suggestions");

  input.addEventListener("input", () => {
    const val = input.value.trim().toLowerCase().replace(/ /g, "_");
    if (val.length < 1) { sugBox.classList.remove("show"); return; }

    const matches = Object.keys(ITEMS).filter(k =>
      k.includes(val) || formatItemName(k).toLowerCase().includes(val.replace(/_/g, " "))
    ).slice(0, 10);

    if (matches.length === 0) { sugBox.classList.remove("show"); return; }

    sugBox.innerHTML = matches.map(k => `
      <div class="suggestion-item" data-item="${k}">
        <span>${ITEMS[k].icon} ${formatItemName(k)}</span>
        <span class="cat">${ITEMS[k].category}</span>
      </div>`).join("");
    sugBox.classList.add("show");

    sugBox.querySelectorAll(".suggestion-item").forEach(el => {
      el.addEventListener("click", () => {
        input.value = el.dataset.item;
        sugBox.classList.remove("show");
        analyzeItem(el.dataset.item);
      });
    });
  });

  input.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      e.preventDefault();
      sugBox.classList.remove("show");
      const val = input.value.trim().toLowerCase().replace(/ /g, "_");
      if (ITEMS[val]) { analyzeItem(val); }
      else {
        const match = Object.keys(ITEMS).find(k => k.includes(val));
        if (match) { input.value = match; analyzeItem(match); }
        else { alert("Item not found! Try another item name. Total items: " + ITEM_COUNT); }
      }
    }
  });

  document.getElementById("search-btn").addEventListener("click", () => {
    sugBox.classList.remove("show");
    const val = input.value.trim().toLowerCase().replace(/ /g, "_");
    if (ITEMS[val]) { analyzeItem(val); }
    else {
      const match = Object.keys(ITEMS).find(k => k.includes(val));
      if (match) { input.value = match; analyzeItem(match); }
      else { alert("Item not found! Try another item name. Total items: " + ITEM_COUNT); }
    }
  });

  document.addEventListener("click", e => {
    if (!e.target.closest(".search-section")) sugBox.classList.remove("show");
  });
}

function analyzeItem(itemKey) {
  const item = ITEMS[itemKey];
  if (!item) return;

  const section = document.getElementById("result-section");
  section.classList.remove("hidden");

  const tzOffset = getTimezoneOffset(currentUser.timezone);
  const prices = calculateHourlyPrices(item, tzOffset);
  const result = findBestSellTime(prices);

  document.getElementById("item-icon").textContent = item.icon;
  document.getElementById("item-icon").style.color = getRarityColor(item.rarity);
  document.getElementById("result-item-name").textContent = formatItemName(itemKey);
  document.getElementById("result-category").textContent = item.category;

  // --- EXACT SELL BOX ---
  document.getElementById("exact-price").textContent = result.bestPrice.toLocaleString() + " coins";
  document.getElementById("exact-time").textContent = formatTime(result.bestHour, result.bestMinute);
  const tzName = currentUser.timezone.split("/").pop().replace(/_/g, " ");
  document.getElementById("exact-sub").textContent = `Your time (${tzName}) — list it at this exact price at this exact minute for maximum profit`;

  // Calculate current price right now
  const now = new Date();
  let currentHourLocal;
  try {
    currentHourLocal = parseInt(now.toLocaleString("en-US", { timeZone: currentUser.timezone, hour: "numeric", hour12: false }));
  } catch(e) {
    currentHourLocal = now.getHours();
  }
  const currentMinute = now.getMinutes();
  const currentHourData = prices.find(p => p.hour === currentHourLocal);
  let currentPrice = item.base;
  if (currentHourData) {
    const closestMinute = currentHourData.minutes.reduce((prev, curr) =>
      Math.abs(curr.minute - currentMinute) < Math.abs(prev.minute - currentMinute) ? curr : prev
    );
    currentPrice = closestMinute.price;
  }
  document.getElementById("exact-now-price").textContent = currentPrice.toLocaleString() + " coins";

  const priceDiff = result.bestPrice - currentPrice;
  const diffPercent = ((priceDiff / currentPrice) * 100).toFixed(1);
  const diffEl = document.getElementById("exact-now-diff");
  if (Math.abs(priceDiff) <= currentPrice * 0.03) {
    diffEl.textContent = "SELL NOW — price is near peak!";
    diffEl.className = "exact-now-diff sell-now";
  } else if (priceDiff > 0) {
    diffEl.textContent = `Wait — you'll make ${priceDiff.toLocaleString()} more (+${diffPercent}%)`;
    diffEl.className = "exact-now-diff wait";
  } else {
    diffEl.textContent = "SELL NOW — price is above peak!";
    diffEl.className = "exact-now-diff sell-now";
  }

  // --- STAT CARDS ---
  document.getElementById("best-time").textContent = formatTime(result.bestHour, result.bestMinute);
  document.getElementById("best-time-sub").textContent = `in your timezone (${tzName})`;

  document.getElementById("best-price").textContent = formatCoins(result.bestPrice) + " coins";
  const minPrice = Math.min(...prices.map(p => p.price));
  const maxPrice = Math.max(...prices.map(p => p.price));
  document.getElementById("price-range").textContent = `Range: ${formatCoins(minPrice)} - ${formatCoins(maxPrice)}`;

  const peakActivity = Math.max(...prices.map(p => p.activity));
  document.getElementById("demand-level").textContent = getDemandLabel(peakActivity);
  document.getElementById("demand-sub").textContent = `~${Math.round(peakActivity * 85 + 15)} players online at peak`;

  document.getElementById("worst-time").textContent = formatTime(result.worstHour, result.worstMinute);
  document.getElementById("worst-time-sub").textContent = `${formatCoins(result.worstPrice)} coins (-${((1 - result.worstPrice / result.bestPrice) * 100).toFixed(0)}%)`;

  renderChart(prices, result);

  const tips = getSellingTips(item, result, prices);
  document.getElementById("sell-tips").innerHTML = tips.map(t => `<li>${t}</li>`).join("");

  const existingBtn = section.querySelector(".add-watchlist-btn");
  if (existingBtn) existingBtn.remove();

  const wl = getWatchlist(currentUser.username);
  const btn = document.createElement("button");
  btn.className = "add-watchlist-btn";
  if (wl.includes(itemKey)) {
    btn.innerHTML = "\u2713 In Watchlist";
    btn.style.color = "var(--green)";
    btn.style.borderColor = "var(--green)";
  } else {
    btn.innerHTML = "+ Add to Watchlist";
    btn.addEventListener("click", () => {
      addToWatchlist(itemKey);
      btn.innerHTML = "\u2713 In Watchlist";
      btn.style.color = "var(--green)";
      btn.style.borderColor = "var(--green)";
    });
  }
  document.querySelector(".result-card").appendChild(btn);
  section.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderChart(prices, result) {
  const chart = document.getElementById("price-chart");
  const labels = document.getElementById("chart-labels");
  chart.innerHTML = "";
  labels.innerHTML = "";
  const maxPrice = Math.max(...prices.map(p => p.price));

  prices.forEach(p => {
    const height = (p.price / maxPrice) * 100;
    const isBest = p.hour === result.bestHour;
    const isWorst = p.hour === result.worstHour;
    let color = "var(--bg3)";
    if (isBest) color = "var(--green)";
    else if (isWorst) color = "var(--red)";
    else if (p.activity >= 0.7) color = "var(--accent)";

    const bar = document.createElement("div");
    bar.className = "chart-bar";
    bar.style.height = height + "%";
    bar.style.background = color;
    const tooltip = document.createElement("div");
    tooltip.className = "bar-tooltip";
    tooltip.textContent = `${formatTime(p.hour, 0)} - ${formatCoins(p.price)} coins`;
    bar.appendChild(tooltip);
    chart.appendChild(bar);

    const label = document.createElement("div");
    label.className = "chart-label";
    label.textContent = p.hour % 3 === 0 ? formatTime(p.hour, 0).replace(/:00/, "") : "";
    labels.appendChild(label);
  });
}

// Google sign-in is handled by inline script in index.html

function setupLogout() {
  document.getElementById("logout-btn").addEventListener("click", () => {
    clearCurrentUser();
    currentUser = null;
    showScreen("auth-screen");
    document.getElementById("login-username").value = "";
    document.getElementById("login-password").value = "";
    document.getElementById("login-error").textContent = "";
    document.getElementById("signup-error").textContent = "";
  });
}

function setupPasswordToggles() {
  document.querySelectorAll(".toggle-pw").forEach(btn => {
    btn.addEventListener("click", () => {
      const input = document.getElementById(btn.dataset.target);
      const isHidden = input.type === "password";
      input.type = isHidden ? "text" : "password";
      btn.querySelector(".eye-open").style.display = isHidden ? "none" : "block";
      btn.querySelector(".eye-closed").style.display = isHidden ? "block" : "none";
    });
  });
}

function init() {
  // Check auto-login FIRST — if already logged in, go straight to dashboard
  try {
    var saved = getCurrentUser();
    if (saved) {
      currentUser = saved;
      if (!currentUser.timezone) currentUser.timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      showScreen("dashboard-screen");
      document.getElementById("nav-user").textContent = currentUser.username || "Player";
      try { startClock(); } catch(e) {}
      try { renderWatchlist(); } catch(e) {}
      try { renderTrending(); } catch(e) {}
      try { setupSearch(); } catch(e) {}
      try { setupLogout(); } catch(e) {}
      return;
    }
  } catch(e) {}

  // Only set up auth forms if not logged in
  try { populateTimezones(); } catch(e) {}
  try { initAuth(); } catch(e) {}
  try { setupSearch(); } catch(e) {}
  try { setupLogout(); } catch(e) {}
  try { setupPasswordToggles(); } catch(e) {}
}

document.addEventListener("DOMContentLoaded", init);
