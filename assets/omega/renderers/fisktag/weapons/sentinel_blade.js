loadTextures({
    "base": "omega:sentinel_blade"
});

var utils = implement("fisktag:external/utils");

var model;

function init(renderer) {
    model = utils.createModel(renderer, "omega:sentinel_blade", "base");
    renderer.setModel(model);
}

function render(renderer, entity, glProxy, renderType, scopeTimer, recoil, isLeftSide) {
    if (renderType === "EQUIPPED") {
        glProxy.translate(0.6, 1.4, -1.0);
        glProxy.rotate(-75, 1, 0, 0);
        glProxy.rotate(10, 0, 0, 1);
        glProxy.scale(0.9);
    }
    else if (renderType === "EQUIPPED_FIRST_PERSON") {
        glProxy.translate(0.35, 1.2, -0.4);
        glProxy.rotate(-80, 1, 0, 0);
        glProxy.scale(0.9);
    }
    else if (renderType === "INVENTORY") {
        glProxy.translate(3.0, -1.5, 0.0);
        glProxy.rotate(50, 1, 0, 0);
        glProxy.rotate(35, 0, 1, 0);
        glProxy.rotate(10, 0, 0, 1);
        glProxy.scale(1.3);
    }
    else if (renderType === "ENTITY") {
        glProxy.translate(0.0, 1.0, 0.0);
        glProxy.rotate(95, 1, 0, 0);
        glProxy.rotate(35, 0, -1, 0);
        glProxy.scale(1.0);
    }
    else if (renderType === "EQUIPPED_IN_SUIT") {
        glProxy.translate(0.5, 2.0, 1.0);
        glProxy.rotate(-90, 1, 0, 0);
        glProxy.scale(0.9);
    }
}
