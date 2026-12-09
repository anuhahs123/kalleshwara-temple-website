
function setLanguage(language) {

    const elements = document.querySelectorAll("[data-en]");

    elements.forEach(function(element) {

        if (language === "kn") {
            element.textContent = element.getAttribute("data-kn");
        } else {
            element.textContent = element.getAttribute("data-en");
        }

    });

    document.documentElement.lang = language;

}
