
document.addEventListener("DOMContentLoaded", function() {

    const container = document.getElementById("products");

    if (container) {
        products.forEach(product => {

            const card = document.createElement("div");
            card.className = "product-card";

            const img = document.createElement("img");
            img.src = product.image;
            img.alt = product.name;

            const title = document.createElement("h3");
            title.textContent = product.name;

            const price = document.createElement("p");
            price.textContent = "Rs. " + product.price;

            const addButton = document.createElement("button");
            addButton.textContent = "Add to Cart";
            addButton.addEventListener("click", function() {
                addToCart(product.id);
            });

            const wishButton = document.createElement("button");
            wishButton.textContent = "Add to Wishlist";

            wishButton.addEventListener("click", function() {
                const wishlist = JSON.parse(
                    localStorage.getItem("wishlist") || "[]"
                );

                if (!wishlist.includes(product.id)) {
                    wishlist.push(product.id);
                    localStorage.setItem(
                        "wishlist",
                        JSON.stringify(wishlist)
                    );
                    alert("Added to wishlist!");
                } else {
                    alert("Already in wishlist!");
                }
            });

            card.append(
                img,
                title,
                price,
                addButton,
                wishButton
            );

            container.appendChild(card);
        });
    }

});
