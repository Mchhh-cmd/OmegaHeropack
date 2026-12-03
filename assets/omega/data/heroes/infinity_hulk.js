function init(hero) {
    hero.setName("Infinity Hulk");
    hero.setVersion("What If...?");
    hero.setTier(10);

    hero.setChestplate("item.superhero_armor.piece.chestpiece");
    hero.setLeggings("item.superhero_armor.piece.pants");
    hero.setBoots("item.superhero_armor.piece.boots");

    hero.addPrimaryEquipment("fisktag:weapon{WeaponType:omega:gamma_gauntlets}", true, item => item.nbt().getString("WeaponType") == 'omega:gamma_gauntlets');

    hero.addPowers("omega:infinity_hulk_physiology");

    hero.addAttribute("FALL_RESISTANCE", 1.0, 1);
    hero.addAttribute("PUNCH_DAMAGE", 14.0, 0);
    hero.addAttribute("WEAPON_DAMAGE", 6.0, 0);
    hero.addAttribute("SPRINT_SPEED", 0.3, 1);
    hero.addAttribute("JUMP_HEIGHT", 2.0, 0);

    hero.addKeyBind("HEAT_VISION", "Gamma Blast", 1);
    hero.addKeyBind("GROUND_SMASH", "Thunderclap", 2);
    hero.addKeyBindFunc("func_HULK", hulkKey, "Transform", 3);

    hero.addAttributeProfile("BANNER", bannerProfile);
    hero.setAttributeProfile(getAttributeProfile);
    hero.setModifierEnabled(isModifierEnabled);
    hero.setKeyBindEnabled(isKeyBindEnabled);

    hero.setDefaultScale(1.35);
    hero.setHasProperty(hasProperty);
}

function hulkKey(player, manager) {
    var flag = player.getData("omega:dyn/hulk");
    manager.setData(player, "omega:dyn/hulk", !flag);
    return true;
}

function bannerProfile(profile) {
    profile.inheritDefaults();
    profile.addAttribute("PUNCH_DAMAGE", 1.0, 0);
    profile.addAttribute("WEAPON_DAMAGE", 0.0, 0);
    profile.addAttribute("SPRINT_SPEED", -0.15, 1);
    profile.addAttribute("JUMP_HEIGHT", 0.0, 0);
}

function getAttributeProfile(entity) {
    return entity.getData("omega:dyn/hulk_timer") > 0 ? null : "BANNER";
}

function isModifierEnabled(entity, modifier) {
    switch (modifier.name()) {
    case "fiskheroes:heat_vision":
        return entity.getData("omega:dyn/hulk_timer") > 0;
    case "fiskheroes:leaping":
    case "fiskheroes:regeneration":
        return entity.getData("omega:dyn/hulk_timer") > 0;
    default:
        return true;
    }
}

function isKeyBindEnabled(entity, keyBind) {
    switch (keyBind) {
    case "func_HULK":
        var timer = entity.getData("omega:dyn/hulk_timer");
        return timer == 0 || timer == 1;
    case "HEAT_VISION":
    case "GROUND_SMASH":
        return entity.getData("omega:dyn/hulk_timer") > 0;
    default:
        return true;
    }
}

function hasProperty(entity, property) {
    return property == "BREATHE_SPACE";
}
