const root = document.documentElement;
const nav = document.querySelector("#main-nav");
const menuToggle = document.querySelector("[data-menu-toggle]");
const themeToggle = document.querySelector("[data-theme-toggle]");
const themeColor = document.querySelector('meta[name="theme-color"]');

const locale = root.lang.toLowerCase().startsWith("pt")
  ? "pt"
  : root.lang.toLowerCase().startsWith("es")
    ? "es"
    : "en";

const labels = {
  pt: {
    dark: "Ativar tema escuro",
    light: "Ativar tema claro",
    open: "Abrir menu",
    close: "Fechar menu",
  },
  en: {
    dark: "Enable dark theme",
    light: "Enable light theme",
    open: "Open menu",
    close: "Close menu",
  },
  es: {
    dark: "Activar tema oscuro",
    light: "Activar tema claro",
    open: "Abrir menú",
    close: "Cerrar menú",
  },
}[locale];

function setTheme(theme, save = true) {
  const dark = theme === "dark";
  root.dataset.theme = dark ? "dark" : "light";
  themeToggle.setAttribute("aria-pressed", String(dark));
  themeToggle.setAttribute("aria-label", dark ? labels.light : labels.dark);
  themeToggle.title = dark ? labels.light : labels.dark;
  themeColor.content = dark ? "#101416" : "#ffffff";

  if (save) {
    try {
      localStorage.setItem("ovenbird-theme", root.dataset.theme);
    } catch {}
  }
}

function closeMenu() {
  nav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", labels.open);
}

menuToggle.setAttribute("aria-label", labels.open);
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? labels.close : labels.open);
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

themeToggle.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

let savedTheme;
try {
  savedTheme = localStorage.getItem("ovenbird-theme");
} catch {}

setTheme(
  savedTheme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
  false,
);


const screenshotRotator = document.querySelector("[data-screenshot-rotator]");

if (screenshotRotator) {
  const screenshots = [...screenshotRotator.querySelectorAll("[data-screenshot]")];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeIndex = Math.max(
    0,
    screenshots.findIndex((image) => image.classList.contains("is-active")),
  );
  let rotationTimer;

  const rotateScreenshot = () => {
    if (document.hidden) return;

    screenshots[activeIndex].classList.remove("is-active");
    screenshots[activeIndex].setAttribute("aria-hidden", "true");
    activeIndex = (activeIndex + 1) % screenshots.length;
    screenshots[activeIndex].classList.add("is-active");
    screenshots[activeIndex].removeAttribute("aria-hidden");
  };

  const startRotation = () => {
    if (screenshots.length > 1 && !reducedMotion.matches && !rotationTimer) {
      rotationTimer = window.setInterval(rotateScreenshot, 6000);
    }
  };

  const stopRotation = () => {
    window.clearInterval(rotationTimer);
    rotationTimer = undefined;
  };

  reducedMotion.addEventListener("change", (event) => {
    if (event.matches) {
      stopRotation();
    } else {
      startRotation();
    }
  });

  startRotation();
}

const downloads = document.querySelector("[data-package-downloads]");

if (downloads) {
  const tabList = downloads.querySelector("[data-system-tabs]");
  const tabs = [...tabList.querySelectorAll("[data-system-tab]")];
  const panels = [...downloads.querySelectorAll("[data-system-panel]")];
  const platform = navigator.userAgentData?.platform || navigator.platform;
  const preferred = /win/i.test(platform) ? "Windows" : /mac/i.test(platform) ? "macOS" : "Linux";

  function selectSystem(index, focus = false) {
    tabs.forEach((tab, position) => {
      const selected = position === index;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[position].hidden = !selected;
    });
    if (focus) tabs[index].focus();
  }

  tabList.setAttribute("role", "tablist");
  tabs.forEach((tab, index) => {
    const system = tab.dataset.systemTab;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", `panel-${system}`);
    panels[index].setAttribute("role", "tabpanel");
    panels[index].setAttribute("aria-labelledby", tab.id);
    tab.addEventListener("click", () => selectSystem(index));
    tab.addEventListener("keydown", (event) => {
      const next = {
        ArrowRight: (index + 1) % tabs.length,
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      }[event.key];
      if (next !== undefined) {
        event.preventDefault();
        selectSystem(next, true);
      }
    });
  });

  selectSystem(Math.max(0, tabs.findIndex((tab) => tab.dataset.systemTab === preferred)));
  tabList.hidden = false;
}
