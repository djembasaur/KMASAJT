import { jsx as reactJsx, jsxs as reactJsxs, Fragment } from "react/jsx-runtime";
import { english, translate } from "./language";
export { Fragment };

function children(value: unknown): unknown {
  if (typeof value === "string") return translate(value);
  if (Array.isArray(value)) return value.map(children);
  return value;
}

function localize(factory: typeof reactJsx): typeof reactJsx {
  return (type, props, key) => {
    if (!english || (typeof type !== "string" && type !== Fragment) || !props) return factory(type, props, key);
    const localized = { ...(props as Record<string, any>) };
    for (const name of ["title", "alt", "aria-label", "placeholder"]) {
      if (typeof localized[name] === "string") localized[name] = translate(localized[name]);
    }
    if (type === "a" && typeof localized.href === "string" &&
        /^\/(?!\/|en(?:\/|$))/.test(localized.href) && !localized.hrefLang && !localized.href.startsWith("/dokumenta/"))
      localized.href = "/en" + localized.href;
    if (type === "option" && localized.value === undefined && typeof localized.children === "string")
      localized.value = localized.children;
    localized.children = children(localized.children);
    return factory(type, localized, key);
  };
}
export const jsx = localize(reactJsx);
export const jsxs = localize(reactJsxs);
