function init(hero) {
    hero.setName("Sentinel");
    hero.setVersion("Days of Future Past");
    hero.setTier(9);

    hero.setChestplate("item.superhero_armor.piece.chestpiece");
    hero.setLeggings("item.superhero_armor.piece.pants");
    hero.setBoots("item.superhero_armor.piece.boots");

    hero.addPrimaryEquipment("fisktag:weapon{WeaponType:omega:sentinel_blade}", true, item => item.nbt().getString("WeaponType") == 'omega:sentinel_blade');

    hero.addPowers("omega:sentinel_protocol");

    hero.addAttribute("PUNCH_DAMAGE", 12.0, 0);
    hero.addAttribute("WEAPON_DAMAGE", 5.0, 0);
    hero.addAttribute("SPRINT_SPEED", 0.2, 1);
    hero.addAttribute("JUMP_HEIGHT", 1.5, 0);
    hero.addAttribute("FALL_RESISTANCE", 1.0, 1);

    hero.addKeyBind("HEAT_VISION", "Plasma Beam", 1);
    hero.addKeyBind("ENERGY_PROJECTION", "Plasma Volley", 2);
    hero.addKeyBind("CHARGED_BEAM", "Plasma Cannon", 3);

    hero.setDefaultScale(1.8);
    hero.setHasProperty(hasProperty);
}

function hasProperty(entity, property) {
    return property == "BREATHE_SPACE";
}
