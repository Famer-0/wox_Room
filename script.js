const baseURL = new URL("./", import.meta.url);

function loadComponent(path, elementId) {
    const componentURL = new URL(path, baseURL)


    fetch(componentURL)
    .then(response => {
        return response.text();
    })
    .then(html => {

        const element = document.getElementById(elementId);

        element.innerHTML = html;

        resolveLinks(element);
    })
    .catch(error => console.error(error));


}

function resolveLinks(element) {
        const links = element.querySelectorAll('a[href^="./"]');

        links.forEach(link => {
            const path = link.getAttribute("href");
            const linkURL = new URL(path, baseURL);

            link.setAttribute("href", linkURL.href);
        });
}


loadComponent("./components/header.html", "header-container");
loadComponent("./components/footer.html", "footer-container");

