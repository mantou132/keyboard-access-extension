const origDefine = customElements.define.bind(customElements);
customElements.define = (name, constructor, options) => {
  if (!customElements.get(name)) {
    origDefine(name, constructor, options);
  }
};
export { origDefine };
