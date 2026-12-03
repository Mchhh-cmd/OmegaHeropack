extend("fiskheroes:hero_basic");
loadTextures({
    "layer1": "omega:sentinel_layer1",
    "layer2": "omega:sentinel_layer2"
});

var utils = implement("fiskheroes:external/utils");

function init(renderer) {
    parent.init(renderer);
    renderer.showModel("CHESTPLATE", "head", "headwear", "body", "rightArm", "leftArm");
    renderer.fixHatLayer("HELMET", "CHESTPLATE");
}

function initEffects(renderer) {
    utils.bindBeam(renderer, "fiskheroes:heat_vision", "omega:sentinel_beam", "head", 0xFF6EC7, [
        { "firstPerson": [2.2, 0.0, 2.0], "offset": [1.7, -1.0, -4.0], "size": [1.5, 0.8] },
        { "firstPerson": [-2.2, 0.0, 2.0], "offset": [-1.7, -1.0, -4.0], "size": [1.5, 0.8] }
    ]);
    utils.bindBeam(renderer, "fiskheroes:energy_projection", "omega:sentinel_beam", "body", 0xFF6EC7, [
        { "firstPerson": [0.0, 6.0, 0.0], "offset": [0.0, 5.0, -4.0], "size": [3.0, 3.0] }
    ]);
    utils.bindBeam(renderer, "fiskheroes:charged_beam", "omega:sentinel_beam", "rightArm", 0xFFD9F0, [
        { "firstPerson": [-4.5, 3.75, -8.0], "offset": [-0.5, 9.0, 0.0], "size": [3.0, 3.0] }
    ]);
}

function initAnimations(renderer) {
    parent.initAnimations(renderer);
    utils.addFlightAnimation(renderer, "sentinel.FLIGHT", "fiskheroes:flight/default.anim.json");
    utils.addHoverAnimation(renderer, "sentinel.HOVER", "fiskheroes:flight/idle/default");
}
