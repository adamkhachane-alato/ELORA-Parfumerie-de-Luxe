let btn = document.getElementById("theme");
let sombre = localStorage.getItem('theme') === 'sombre';
const toast = document.getElementById('toast');
let toastTimeout;
if(sombre) {
        document.body.classList.add("sombre");
        btn.textContent = "🔆";
        btn.style.backgroundColor = "#F5F0E8";
    }
    else {
        btn.textContent = "🌙";
        btn.style.backgroundColor = "#222";
    }
btn.addEventListener("click", function() {
    let estSombre = document.body.classList.toggle("sombre");
    if(estSombre) {
        btn.textContent = "🔆";
        btn.style.backgroundColor = "#F5F0E8";
        localStorage.setItem('theme', 'sombre');
    }
    else {
        btn.textContent = "🌙";
        btn.style.backgroundColor = "#222";
        localStorage.removeItem('theme');
    }
});

let cart = JSON.parse(localStorage.getItem('panier')) || [];
const openCartLink = document.querySelector('.cart-icon');
const cartOverlay = document.getElementById('cart-overlay');
const closeCartBtn = document.getElementById('close-cart-btn');
const badge = document.querySelector('.badge');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
openCartLink.addEventListener('click', function() {
    cartOverlay.classList.remove('hidden');
 });
closeCartBtn.addEventListener('click', function() {
    cartOverlay.classList.add('hidden');
});
cartOverlay.addEventListener('click', function(e) {
    if (e.target === cartOverlay) cartOverlay.classList.add('hidden');
});

let ajouter = document.querySelectorAll('.buy-btn');
for(let ajout of ajouter) {
    ajout.addEventListener("click", function(e) {
        const card = e.target.closest('.product-card');
        console.log(card);
        const image = card.querySelector('img').getAttribute("src");
        const name = card.querySelector("h3").textContent.trim();
        const price = parseFloat(card.querySelector(".price").textContent.replace(',', '.'));
        const existingItem = cart.find(item => item.name === name);
        if(existingItem) {
            existingItem.qty ++;
        }
        else {
            cart.push({name, price, image, qty: 1});
        }
        updateCart();
        toast.textContent = `✓ "${name}" a été ajouté au panier`;
        toast.classList.remove("hidden");
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(function() {
            toast.classList.add("hidden");
        }, 5000);
    });
}
function updateCart() {
    cartItemsContainer.innerHTML = "";
    let totalCount = 0;
    let totalPrice = 0;
    if(cart.length === 0) {
        cartItemsContainer.innerHTML = "Votre panier est vide.";
    }
    else {
        for(let item of cart) {
            totalCount += item.qty;
            totalPrice += item.price * item.qty;
            const div = document.createElement('div');
            div.className = "cart-item";
            div.innerHTML = `
            <div>
                <img src="${item.image}">
                <div>
                    <strong>${item.name}</strong><br>
                    <small>${item.price} € × ${item.qty}<button class="minus-btn">-</button>${item.qty}<button class="plus-btn">+</button></small>
                </div>
            </div>
            <button class="remove-btn">✕</button>
            `;
            div.querySelector(".remove-btn").addEventListener("click", function() {
                cart = cart.filter(product => product.name != item.name);
                updateCart();
            });
            div.querySelector(".plus-btn").addEventListener("click", function() {
                item.qty ++;
                updateCart();
            });
            div.querySelector(".minus-btn").addEventListener("click", function() {
                if(item.qty > 1) {
                    item.qty --;
                }
                else {
                    cart = cart.filter(product => product.name != item.name);
                }
                updateCart();
            });
            cartItemsContainer.appendChild(div);
        }
    }
    badge.textContent = totalCount;
    cartTotal.textContent = totalPrice.toFixed(2).replace('.', ',');
    localStorage.setItem('panier', JSON.stringify(cart));
};
updateCart();
let checks = document.querySelector(".checkout-btn");
    checks.addEventListener("click", function() {
        if(cart.length > 0) {
        cart = [];
        updateCart();
        cartOverlay.classList.add('hidden');
        toast.textContent = "✓ Merci pour votre commande !";
        toast.classList.remove("hidden");
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(function() {
            toast.classList.add("hidden");
        }, 5000);
    }
    else {
        cartOverlay.classList.add('hidden');
        toast.textContent = "Aucun produit en panier pour l'instant.";
        toast.classList.remove("hidden");
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(function() {
            toast.classList.add("hidden");
        }, 5000);
    }
});

let search = document.getElementById("search_bar");
search.addEventListener("input", function() {
    let bar = search.value.trim().toLowerCase();
    let cards = document.querySelectorAll(".product-card");
    for(let card of cards) {
        let title = card.querySelector("h3");
        if(!title.dataset.originalTitle) {
            title.dataset.originalTitle = title.textContent;
        }
        let originalText = title.dataset.originalTitle;
        if(bar === "") {
            title.innerHTML = originalText;
        }
        else {
            let regex = new RegExp(`(${bar})`, "gi");
            title.innerHTML = originalText.replace(regex, "<mark>$1</mark>");
        }
        if (originalText.toLowerCase().includes(bar)) {
            card.style.display = "";
        }
        else {
            card.style.display = "none";
            title.innerHTML = originalText;
        }
    }
});

let contact = document.getElementById("contact2");
if(contact) {
    contact.addEventListener("click", function() {
    document.getElementById("menu").checked = false;
});
}

let form = document.getElementById("contact-form");
if(form) {
    form.addEventListener("submit", function(e) {
    e.preventDefault();
    form.reset();
    toast.textContent = "✓ Merci ! Votre message a bien été envoyé.";
    toast.classList.remove("hidden");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(function() {
        toast.classList.add("hidden");
    }, 5000);
});
}
