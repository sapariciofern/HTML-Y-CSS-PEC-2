import "bootstrap/js/dist/collapse";

const currentPage =
  location.pathname
    .split("/")
    .pop()
    .replace(/\.html$/, "") || "index";

document
  .querySelectorAll(".site-nav__link, .site-footer__link")
  .forEach((link) => {
    const linkPage = link
      .getAttribute("href")
      .split("/")
      .pop()
      .replace(/\.html$/, "");

    if (linkPage === currentPage) {
      link.setAttribute("aria-current", "page");
    }
  });
