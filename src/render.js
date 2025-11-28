export function mount(vnode, container) {
    if (typeof vnode === "string" || typeof vnode === "number") {
        container.appendChild(document.createTextNode(vnode));
        return;
    }

    const el = document.createElement(vnode.type);

    // Assign props / events
    for (const [key, value] of Object.entries(vnode.props || {})) {
        el[key] = value;
    }

    vnode.children.forEach(child => mount(child, el));
    container.appendChild(el);
}