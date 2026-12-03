extend("fiskheroes:hero_basic");
loadTextures({
    "layer1": "omega:sentinel_layer1",
    "layer2": "omega:sentinel_layer2"
});

var utils = implement("fiskheroes:external/utils");

function initEffects(renderer) {
    parent.initEffects(renderer);
    utils.bindBeam(renderer, "fiskheroes:heat_vision", "omega:sentinel_beam", "head", 0xFF6EC7, [
        { "firstPerson": [2.2, 0.0, 2.0], "offset": [1.7, -1.0, -4.0], "size": [1.5, 0.8] },
        { "firstPerson": [-2.2, 0.0, 2.0], "offset": [-1.7, -1.0, -4.0], "size": [1.5, 0.8] }
    ]);
}

function initAnimations(renderer) {
    parent.initAnimations(renderer);
    utils.addFlightAnimation(renderer, "sentinel.FLIGHT", "fiskheroes:flight/default.anim.json");
    utils.addHoverAnimation(renderer, "sentinel.HOVER", "fiskheroes:flight/idle/default");
}
