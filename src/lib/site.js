/** Ruta de un archivo de public/, válida también en subcarpetas como /portfolio/. */
export const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export const external = { target: "_blank", rel: "noreferrer" };
