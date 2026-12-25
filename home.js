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
    const menuContainer = document.querySelector(".third");

    menuItems.forEach((item) => {

        // Create a card div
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