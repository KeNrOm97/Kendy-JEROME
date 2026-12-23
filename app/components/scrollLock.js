// Bloque le défilement de la page et renvoie la fonction qui le rétablit.
// Le blocage va sur <html> : il porte déjà overflow-x (globals.css), c'est donc lui
// qui défile, et un overflow posé sur <body> n'aurait aucun effet.
export function lockPageScroll(win = window) {
  const root = win.document.documentElement;
  const { overflow, paddingRight } = root.style;
  // Compense la barre de défilement qui disparaît, pour que la page ne se décale pas.
  const scrollbar = win.innerWidth - root.clientWidth;

  root.style.overflow = "hidden";
  if (scrollbar > 0) root.style.paddingRight = `${scrollbar}px`;

  return () => {
    root.style.overflow = overflow;
    root.style.paddingRight = paddingRight;
  };
}
