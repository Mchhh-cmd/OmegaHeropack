function init(hero) {
    hero.setName("Rune King Thor");
    hero.setVersion("Marvel Comics");
    hero.setTier(10);

    hero.setChestplate("item.superhero_armor.piece.chestpiece");
    hero.setLeggings("item.superhero_armor.piece.pants");
    hero.setBoots("item.superhero_armor.piece.boots");

    hero.addPrimaryEquipment("fisktag:weapon{WeaponType:omega:mjolnir}", true, item => item.nbt().getString("WeaponType") == 'omega:mjolnir');

    hero.addPowers("omega:odin_force");

    hero.addAttribute("PUNCH_DAMAGE", 11.0, 0);
    hero.addAttribute("WEAPON_DAMAGE", 8.0, 0);
    hero.addAttribute("SPRINT_SPEED", 0.2, 1);
    hero.addAttribute("JUMP_HEIGHT", 1.0, 0);
    hero.addAttribute("FALL_RESISTANCE", 1.0, 1);
    hero.addAttribute("BASE_SPEED_LEVELS", 1.0, 0);

    hero.addKeyBind("HEAT_VISION", "God Blast", 1);

    hero.setDefaultScale(1.05);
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
