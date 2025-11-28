import { mount } from "./render.js";

let rootComponent = null;
let rootContainer = null;

export function render(component, container) {
    rootComponent = component;
    rootContainer = container;
    mount(component.render(), container);
}

// Called whenever setState happens
export function rerender() {
    rootContainer.innerHTML = "";          // temporary naive approach
    mount(rootComponent.render(), rootContainer);
}
