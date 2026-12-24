export const LANGS = ["en", "es"] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = "en";

export const ui = {
  en: {
    dateLocale: "en-EN",
    siteDesc: "A blog to share my developer journey",
    skipToContent: "Skip to content",
    openMenu: "Open Menu",
    closeMenu: "Close Menu",
    posts: "Posts",
    tags: "Tags",
    search: "Search",
    aboutMe: "About Me",
    toggleTheme: "Toggles light & dark",
    switchLang: "Leer en español",
    home: "Home",
    page: "page",
    heroIntro:
      "Hi!, I'm Mariano and this is my little personal blog. <br>This is an opportunity to share what I have learned (and am still learning) on my backend developer journey. Here you'll find posts related to best development practices, emerging technologies, and some random cool stuff that we can all love.",
    heroOutro: "I hope you'll enjoy this as much as I did creating it.",
    featured: "Featured",
    recentPosts: "Recent Posts",
    allPosts: "All Posts",
    postsDesc: "All the articles I've posted.",
    tagsDesc: "All the tags used in posts.",
    tagDesc: (tag: string) => `All the articles with the tag "${tag}".`,
    searchDesc: "Search any article ...",
    searchPlaceholder: "Search for anything...",
    searchFound: (n: number, q: string) =>
      `Found ${n} ${n === 1 ? "result" : "results"} for '${q}'`,
    prev: "Prev",
    next: "Next",
    goBack: "Go back",
    postedOn: "Posted on:",
    at: "at",
    rights: "All rights reserved.",
  },
  es: {
    dateLocale: "es-AR",
    siteDesc: "Un blog para compartir mi camino como desarrollador",
    skipToContent: "Ir al contenido",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    posts: "Posts",
    tags: "Etiquetas",
    search: "Buscar",
    aboutMe: "Sobre mí",
    toggleTheme: "Cambiar entre claro y oscuro",
    switchLang: "Read in English",
    home: "Inicio",
    page: "página",
    heroIntro:
      "¡Hola! Soy Mariano y este es mi pequeño blog personal. <br>Es una oportunidad para compartir lo que aprendí (y sigo aprendiendo) en mi camino como desarrollador backend. Acá vas a encontrar posts sobre buenas prácticas de desarrollo, tecnologías emergentes y algunas cosas copadas que nos pueden gustar a todos.",
    heroOutro: "Espero que lo disfrutes tanto como yo disfruté creándolo.",
    featured: "Destacados",
    recentPosts: "Posts recientes",
    allPosts: "Todos los posts",
    postsDesc: "Todos los artículos que publiqué.",
    tagsDesc: "Todas las etiquetas usadas en los posts.",
    tagDesc: (tag: string) => `Todos los artículos con la etiqueta "${tag}".`,
    searchDesc: "Buscá cualquier artículo ...",
    searchPlaceholder: "Buscá lo que quieras...",
    searchFound: (n: number, q: string) =>
      `${n} ${n === 1 ? "resultado" : "resultados"} para '${q}'`,
    prev: "Anterior",
    next: "Siguiente",
    goBack: "Volver",
    postedOn: "Publicado el:",
    at: "a las",
    rights: "Todos los derechos reservados.",
  },
} as const;

export const otherLang = (lang: Lang): Lang => (lang === "en" ? "es" : "en");

export const getLangFromUrl = (url: URL): Lang =>
  /^\/es(\/|$)/.test(url.pathname) ? "es" : "en";

/** "/posts" -> "/posts" (en) or "/es/posts" (es) */
export const localePath = (lang: Lang, path: string) =>
  lang === DEFAULT_LANG ? path : `/${lang}${path === "/" ? "/" : path}`;

/** Same page in the other language: "/posts/2" <-> "/es/posts/2" */
export const swapLangPath = (url: URL) => {
  const lang = getLangFromUrl(url);
  const path =
    lang === DEFAULT_LANG ? url.pathname : url.pathname.slice(3) || "/";
  return localePath(otherLang(lang), path);
};

/** getStaticPaths entries for [...lang] routes: en at the root, es under /es */
export const langPaths = () =>
  LANGS.map(lang => ({
    params: { lang: lang === DEFAULT_LANG ? undefined : lang },
    props: { lang },
  }));
