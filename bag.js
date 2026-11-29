let bagItems = [];
let bagListeners = [];

function addToBag(item, quantity) {
    if (quantity === undefined) {
        quantity = 1;
    }

    if (item === undefined || item === null || item.id === undefined || item.name === undefined) {
        console.warn("addToBag: the item needs an id and a name. Check the object you passed in:", item);
        return false;
    }

    quantity = Number(quantity);

    if (Number.isInteger(quantity) === false || quantity < 1) {
        console.warn("addToBag: the quantity needs to be a whole number, 1 or more. It was:", quantity);
        return false;
    }

    let itemInBag = findInBag(item.id);

    if (itemInBag !== null) {
        itemInBag.quantity = itemInBag.quantity + quantity;
    } else {
        bagItems.push({
            id: String(item.id),
            name: String(item.name),
            price: Number(item.price) || 0,
            quantity: quantity
        });
    }

    bagChanged();
    return true;
}

function getBag() {
    let copy = [];
    for (let bagItem of bagItems) {
        copy.push({
            id: bagItem.id,
            name: bagItem.name,
            price: bagItem.price,
            quantity: bagItem.quantity
        });
    }
    return copy;
}

function onBagChange(callback) {
    if (typeof callback !== "function") {
        console.warn("onBagChange: please pass in a function. It was:", callback);
        return;
    }
    bagListeners.push(callback);
}

function loadBag(savedItems) {
    if (Array.isArray(savedItems) === false) {
        console.warn("loadBag: please pass in an array. It was:", savedItems);
        return false;
    }

    let newItems = [];
    for (let saved of savedItems) {
        let quantity = Number(saved.quantity);
        if (saved.id === undefined || saved.name === undefined || Number.isInteger(quantity) === false || quantity < 1) {
            console.warn("loadBag: skipped an item that was missing an id, a name or a whole-number quantity:", saved);
            continue;
        }
        newItems.push({
            id: String(saved.id),
            name: String(saved.name),
            price: Number(saved.price) || 0,
            quantity: quantity
        });
    }

    bagItems = newItems;
    bagChanged();
    return true;
}

function removeFromBag(id) {
    let kept = [];
    for (let bagItem of bagItems) {
        if (bagItem.id !== String(id)) {
            kept.push(bagItem);
        }
    }
    bagItems = kept;
    bagChanged();
}

function findInBag(id) {
    for (let bagItem of bagItems) {
        if (bagItem.id === String(id)) {
            return bagItem;
        }
    }
    return null;
}

function bagChanged() {
    showBag();
    for (let listener of bagListeners) {
        listener(getBag());
    }
}

function formatPrice(amount) {
    if (amount === 0) {
        return "Free";
    }
    return new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD" }).format(amount);
}

function showBag() {
    let box = document.getElementById("bag-contents");

    if (box === null) {
        console.warn('bag.js: there is no element with id="bag-contents" on this page, so the bag has nowhere to show.');
        return;
    }

    box.textContent = "";

    if (bagItems.length === 0) {
        let message = document.createElement("p");
        message.className = "bag-empty";
        message.textContent = "Your bag is empty.";
        box.appendChild(message);
        return;
    }

    let list = document.createElement("ul");
    list.className = "bag-list";
    let total = 0;

    for (let bagItem of bagItems) {
        let lineTotal = bagItem.price * bagItem.quantity;
        total = total + lineTotal;

        let row = document.createElement("li");
        row.className = "bag-item";

        let text = document.createElement("span");
        text.textContent = bagItem.name + " × " + bagItem.quantity + ": " + formatPrice(lineTotal);

        let button = document.createElement("button");
        button.type = "button";
        button.className = "bag-remove";
        button.dataset.id = bagItem.id;
        button.textContent = "Remove";
        button.setAttribute("aria-label", "Remove " + bagItem.name + " from your bag");

        row.appendChild(text);
        row.appendChild(button);
        list.appendChild(row);
    }

    let totalLine = document.createElement("p");
    totalLine.className = "bag-total";
    totalLine.textContent = "Total: " + formatPrice(total);

    box.appendChild(list);
    box.appendChild(totalLine);
}

function setUpBag() {
    let box = document.getElementById("bag-contents");

    if (box !== null) {
        box.addEventListener("click", function (event) {
            let button = event.target.closest(".bag-remove");
            if (button !== null) {
                removeFromBag(button.dataset.id);
            }
        });
    }

    showBag();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setUpBag);
} else {
    setUpBag();
}
