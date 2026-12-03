extend("fiskheroes:hero_basic");
loadTextures({
    "layer1": "omega:infinity_hulk_layer1",
    "layer2": "omega:infinity_hulk_layer2"
});

var utils = implement("fiskheroes:external/utils");

function initEffects(renderer) {
    parent.initEffects(renderer);
    utils.bindBeam(renderer, "fiskheroes:heat_vision", "omega:gamma_blast", "body", 0x39FF14, [
        { "firstPerson": [0.0, 3.75, -7.0], "offset": [0.0, 2.0, -4.0], "size": [3.5, 3.5] }
    ]);
}
