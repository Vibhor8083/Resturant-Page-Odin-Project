const menuItems = [
    {
        name: "SEARED SCALLOPS",
        description: "Pea purée, crispy pancetta, micro herbs",
        price: 18,
        image: "/img/seared.jpg"
    },

    {
        name: "GRILLED SALMON",
        description: "Fresh salmon, lemon butter, herbs",
        price: 22,
        image: "/img/seared.jpg"
    },

    {
        name: "TRUFFLE PASTA",
        description: "Creamy sauce, parmesan, black truffle",
        price: 16,
        image: "/img/seared.jpg"
    }
];
export default function loadHome() {
    const txt = document.querySelector(".text")
    const heading = document.createElement("h1")
    heading.textContent = "SAVOR "
    const span = document.createElement("span")
    span.textContent = "the "
    heading.appendChild(document.createElement("br"));
    heading.appendChild(span);
    heading.append("MOMENT")
    const description = document.createElement("p");

    description.textContent =
        "A seasonal menu inspired by locally sourced ingredients, thoughtfully prepared and beautifully served.";
    const button = document.createElement("button")
    button.textContent = "EXPLORE OUR MENU"
    txt.appendChild(heading);
    txt.appendChild(description);
    txt.appendChild(button);

    const third = document.querySelector(".third");
    const h5 = document.createElement("h5");
    const h1 = document.createElement("h1")
    h5.textContent = "MENU PREVIEW";
    h1.textContent = "CULINARY HIGHLIGHTS";
    third.appendChild(h5);
    third.appendChild(h1);
    const menuContainer = document.createElement("div")
    menuContainer.classList.add("menu-container")
    third.appendChild(menuContainer);
    const p = document.createElement("p");
    p.classList.add("underline")
    p.textContent = "VEIW FULL MENU"
    third.appendChild(p);
    menuItems.forEach((item) => {

        const card = document.createElement("div");
        card.classList.add("menu-card");

        // Create image
        const img = document.createElement("img");
        img.src = item.image;
        img.alt = item.name;

        // Create heading
        const heading = document.createElement("h3");
        heading.textContent = item.name;

        // Create description
        const description = document.createElement("p");
        description.textContent = item.description;

        // Create price
        const price = document.createElement("div");
        price.classList.add("price");
        price.textContent = `$${item.price}`;

        // Add everything to the card
        card.append(img, heading, description, price);

        // Add card to menu container
        menuContainer.appendChild(card);

    });
}
