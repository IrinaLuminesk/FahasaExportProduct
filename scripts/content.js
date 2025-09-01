chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    let products = []
    if (request.action === "scrapeProducts") {
        document.querySelectorAll(".product-cart-left").forEach((parent, index) => {
            parent.querySelectorAll(".item-product-cart").forEach((item, index2) => {
                try {
                    
                    let checkbox = item.querySelector(".checked-product-cart input[type='checkbox']");
                    if (!checkbox || checkbox.disabled) {
                        return; // skip this product
                    }

                    let titleContainer = item.querySelector(".product-name-full-text a");

                    let title = titleContainer?.innerText || "";


                    let currentPrice = item.querySelector(".cart-fhsItem-price > div:first-child .price")?.innerText || "";

                    // Old price (inside .fhsItem-price-old .price)
                    let oldPrice = item.querySelector(".cart-fhsItem-price .fhsItem-price-old .price")?.innerText || "";



                    products.push({
                        index2,
                        title,
                        currentPrice,
                        oldPrice
                    });
                } catch (err) {
                    alert(err)
                }
            });

        });
        sendResponse(products);
    }
    return true;
});

