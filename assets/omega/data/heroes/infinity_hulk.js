function init(hero) {
    hero.setName("Infinity Hulk");
    hero.setVersion("Marvel Comics");
    hero.setTier(10);

    hero.setChestplate("item.superhero_armor.piece.chestpiece");
    hero.setLeggings("item.superhero_armor.piece.pants");
    hero.setBoots("item.superhero_armor.piece.boots");

    hero.addPrimaryEquipment("fisktag:weapon{WeaponType:omega:gamma_gauntlets}", true, item => item.nbt().getString("WeaponType") == 'omega:gamma_gauntlets');

    hero.addPowers("omega:infinity_hulk_physiology");

    hero.addAttribute("PUNCH_DAMAGE", 14.0, 0);
    hero.addAttribute("WEAPON_DAMAGE", 6.0, 0);
    hero.addAttribute("SPRINT_SPEED", 0.3, 1);
    hero.addAttribute("JUMP_HEIGHT", 2.0, 0);
    hero.addAttribute("FALL_RESISTANCE", 1.0, 1);
    hero.addAttribute("BASE_SPEED_LEVELS", 1.0, 0);

    hero.addKeyBind("HEAT_VISION", "Gamma Blast", 1);
    hero.addKeyBind("SUPER_SPEED", "key.superSpeed", 2);

    hero.setDefaultScale(1.25);
    hero.setHasProperty(hasProperty);
}

function hasProperty(entity, property) {
    switch (property) {
        case "BREATHE_SPACE":
            return true;
        default:
            return true;
    }
}
