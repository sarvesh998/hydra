function placeOrder() {
    let name = document.getElementById('name').value.trim();
    let address = document.getElementById('address').value.trim();
    let quantity = document.getElementById('quantity').value;

    if (!name || !address) {
        alert('Please fill in all details.');
        return;
    }

    let prices = { "2": 5000, "4": 7000, "6": 10000, "8": 18000 };
    let price = prices[quantity];

    let message = `Hello, I want to order Hydra 2.0 Series – D20 Model.%0AName: ${name}%0AAddress: ${address}%0AQuantity: ${quantity} HFs%0APrice: ₹${price}`;

    window.open(`https://wa.me/919036966656?text=${message}`, '_blank');
}
