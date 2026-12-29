/** Retira los botones flotantes mientras una escena, que ya lleva los suyos, ocupa la parte baja de la pantalla. */
export function ocultaFlotantes(selector: string) {
  const raiz = document.documentElement;
  const visibles = new Set<Element>();
  const obs = new IntersectionObserver(
    (es) => {
      es.forEach((e) => (e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target)));
      raiz.dataset.escena = visibles.size ? "si" : "no";
    },
    { rootMargin: "-88% 0px 0px 0px" },
  );
  document.querySelectorAll(selector).forEach((e) => obs.observe(e));
  return () => {
    obs.disconnect();
    delete raiz.dataset.escena;
  };
}
