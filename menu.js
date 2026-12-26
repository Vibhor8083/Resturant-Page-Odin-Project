const buttonItems = ["ALL", "STARTERS", "MAINS", "DESSERTS", "BEVERAGES"]

const menuItems = [
    {
        category: "STARTERS",
        image: "./img/pasta.jpg",
        items: [
            { name: "Burrata Salad", price: 16 },
            { name: "Garlic Bread", price: 10 },
            { name: "Crispy Calamari", price: 17 }
        ]
    },

    {
        category: "MAINS",
        image: "./img/pasta.jpg",
        items: [
            { name: "Grilled Salmon", price: 32 },
            { name: "Chicken Alfredo", price: 26 },
            { name: "Classic Beef Steak", price: 38 }
        ]
    },

    {
        category: "DESSERTS",
        image: "./img/pasta.jpg",
        items: [
            { name: "Chocolate Fondant", price: 14 },
            { name: "Tiramisu", price: 15 },
            { name: "Crème Brûlée", price: 12 }
        ]
    },

    {
        category: "BEVERAGES",
        image: "./img/pasta.jpg",
        items: [
            { name: "Signature Cocktail", price: 14 },
            { name: "Iced Latte", price: 7 },
            { name: "Classic Lemonade", price: 6 }
        ]
    },
    {
        category: "SALADS",
        image: "./img/pasta.jpg",
        items: [
            { name: "Classic Caesar Salad", price: 15 },
            { name: "Greek Salad", price: 14 },
            { name: "Fresh Garden Salad", price: 12 },
            { name: "Avocado Quinoa Salad", price: 18 }
        ]
    },

    {
        category: "SIDE DISHES",
        image: "./img/pasta.jpg",
        items: [
            { name: "Truffle French Fries", price: 12 },
            { name: "Creamy Mashed Potatoes", price: 10 },
            { name: "Grilled Vegetables", price: 13 },
            { name: "Onion Rings", price: 9 }
        ]
    }
];


export default function loadMenu(){
    const txt = document.querySelector(".text")
    txt.textContent = "";
    const heading = document.createElement("h1")
    heading.textContent = "OUR"
    heading.appendChild(document.createElement("br"));
    heading.append("MENU")
    const description = document.createElement("p");
    description.textContent = "A curated selection of dishes, crafted with the finest ingredients."
    txt.appendChild(heading);
    txt.appendChild(description);
    const third = document.querySelector(".third")
    third.textContent = "";
    const h5 = document.createElement("h5");
    const h1 = document.createElement("h1")
    h5.textContent = "OUR MENU";
    h1.textContent = "EXPLORE OUR CUISINE";
    third.appendChild(h5);
    third.appendChild(h1);
    const buttons = document.createElement("div")
    buttons.classList.add("buttons")
    buttonItems.forEach((btn) =>{
        const b = document.createElement("button");
        b.textContent = btn;
        buttons.appendChild(b)
        console.log(buttons);
    })
    third.appendChild(buttons);
    const display = document.createElement("div")
    display.classList.add("display")
    menuItems.forEach((items) =>{
       const card = document.createElement("div")
       card.classList.add("card");
       const img = document.createElement("img")
       img.src = items. image;
       const right = document.createElement("div")
       right.classList.add("right2");
       const h2 = document.createElement("h2");
       h2.textContent = items.category;
       right.appendChild(h2);
       const allItems = document.createElement("div")
       allItems.classList.add("allItems")
       items.items.forEach((i) =>{
        const div = document.createElement("div");
        div.classList.add("singleItem");
        const name = document.createElement("div")
        name.classList.add("name")
        const price = document.createElement("div")
        price.classList.add("price")
        name.textContent = i.name;
        price.textContent = `$${i.price}`
        div.appendChild(name);
        div.appendChild(price);
        allItems.appendChild(div);
       })
       right.appendChild(allItems);
       const viewMore = document.createElement("div");
       viewMore.classList.add("viewMore");
       const span = document.createElement("span");
       span.textContent = "VIEW MORE";
       viewMore.appendChild(span);
       const image = document.createElement("img")
       image.src = "./img/arrow.svg";
       viewMore.appendChild(image);
       right.appendChild(viewMore)
       card.appendChild(img);
       card.appendChild(right);
       display.appendChild(card);
    })
    third.appendChild(display);
}