extend("fiskheroes:hero_basic");
loadTextures({
    "layer1": "omega:infinity_hulk_layer1",
    "layer2": "omega:infinity_hulk_layer2",
    "banner": "omega:infinity_hulk_banner",
    "banner2": "omega:infinity_hulk_banner_layer2"
});

var utils = implement("fiskheroes:external/utils");

function init(renderer) {
    parent.init(renderer);
    renderer.setTexture((entity, renderLayer) => {
        var hulk = entity.getInterpolatedData("omega:dyn/hulk_timer") > 0;
        if (renderLayer == "LEGGINGS") {
            return hulk ? "layer2" : "banner2";
        }
        return hulk ? "layer1" : "banner";
    });
    renderer.showModel("CHESTPLATE", "head", "headwear", "body", "rightArm", "leftArm");
    renderer.fixHatLayer("HELMET", "CHESTPLATE");
}

function initEffects(renderer) {
    utils.bindBeam(renderer, "fiskheroes:heat_vision", "omega:gamma_blast", "head", 0x39FF14, [
        { "firstPerson": [2.2, 0.0, 2.0], "offset": [1.7, -1.0, -4.0], "size": [2.0, 2.0] },
        { "firstPerson": [-2.2, 0.0, 2.0], "offset": [-1.7, -1.0, -4.0], "size": [2.0, 2.0] }
    ]);
}
