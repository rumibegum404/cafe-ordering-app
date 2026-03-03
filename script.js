// cart will hold all the items we add
var cart = [];

// get the elements we need
var cartList = document.querySelector('.cart-list');
var totalItemsSpan = document.getElementById('total-items');
var totalPriceSpan = document.getElementById('total-price');
var checkoutBtn = document.getElementById('checkout-btn');
var confirmationOverlay = document.getElementById('confirmation-overlay');
var closeConfirmBtn = document.getElementById('close-confirm');

// when add to cart is clicked we need to add the item
function addToCart(id, name, price) {
  var found = false;
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart[i].quantity = cart[i].quantity + 1;
      found = true;
      break;
    }
  }
  if (!found) {
    cart.push({
      id: id,
      name: name,
      price: parseFloat(price),
      quantity: 1
    });
  }
  updateCartDisplay();
}

// when user clicks minus we decrease quantity
function decreaseQuantity(id) {
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart[i].quantity = cart[i].quantity - 1;
      if (cart[i].quantity <= 0) {
        cart.splice(i, 1);
      }
      break;
    }
  }
  updateCartDisplay();
}

// when user clicks remove we take item out completely
function removeItem(id) {
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart.splice(i, 1);
      break;
    }
  }
  updateCartDisplay();
}

// count how many items total in cart
function getTotalItemsCount() {
  var count = 0;
  for (var i = 0; i < cart.length; i++) {
    count = count + cart[i].quantity;
  }
  return count;
}

// add up the total price
function getTotalPriceAmount() {
  var total = 0;
  for (var i = 0; i < cart.length; i++) {
    total = total + (cart[i].price * cart[i].quantity);
  }
  return total;
}

// show price with pound sign
function formatPrice(num) {
  return '£' + num.toFixed(2);
}

// this function draws the cart on the page and updates the totals
function updateCartDisplay() {
  totalItemsSpan.textContent = getTotalItemsCount();
  totalPriceSpan.textContent = formatPrice(getTotalPriceAmount());

  if (cart.length === 0) {
    checkoutBtn.disabled = true;
    cartList.innerHTML = '<li class="cart-empty">Your cart is empty. Add items from the menu.</li>';
    return;
  }

  checkoutBtn.disabled = false;

  var html = '';
  for (var i = 0; i < cart.length; i++) {
    var item = cart[i];
    html = html + '<li class="cart-item" data-id="' + item.id + '">';
    html = html + '<div class="cart-item-info">';
    html = html + '<p class="cart-item-name">' + item.name + '</p>';
    html = html + '<p class="cart-item-price">' + formatPrice(item.price) + ' each</p>';
    html = html + '</div>';
    html = html + '<div class="cart-item-actions">';
    html = html + '<span class="cart-item-qty">' + item.quantity + '</span>';
    html = html + '<button type="button" class="btn btn-decrease" data-id="' + item.id + '">−</button>';
    html = html + '<button type="button" class="btn btn-remove" data-id="' + item.id + '">Remove</button>';
    html = html + '</div>';
    html = html + '</li>';
  }
  cartList.innerHTML = html;

  // add click listeners to the new buttons
  var decreaseButtons = cartList.querySelectorAll('.btn-decrease');
  for (var j = 0; j < decreaseButtons.length; j++) {
    decreaseButtons[j].onclick = function() {
      var id = this.getAttribute('data-id');
      decreaseQuantity(id);
    };
  }
  var removeButtons = cartList.querySelectorAll('.btn-remove');
  for (var k = 0; k < removeButtons.length; k++) {
    removeButtons[k].onclick = function() {
      var id = this.getAttribute('data-id');
      removeItem(id);
    };
  }
}

// when checkout is clicked clear cart and show success message
function doCheckout() {
  if (cart.length === 0) {
    return;
  }
  cart = [];
  updateCartDisplay();
  confirmationOverlay.classList.add('visible');
}

// close the success message
function closeConfirmation() {
  confirmationOverlay.classList.remove('visible');
}

// add click to all Add to cart buttons
var addButtons = document.querySelectorAll('.btn-add');
for (var i = 0; i < addButtons.length; i++) {
  addButtons[i].onclick = function() {
    var card = this.closest('.menu-card');
    var id = card.getAttribute('data-id');
    var name = card.getAttribute('data-name');
    var price = card.getAttribute('data-price');
    addToCart(id, name, price);
  };
}

checkoutBtn.onclick = doCheckout;
closeConfirmBtn.onclick = closeConfirmation;

// when they click outside the box close it
confirmationOverlay.onclick = function(event) {
  if (event.target === confirmationOverlay) {
    closeConfirmation();
  }
};

// run once when page loads to show empty cart
updateCartDisplay();
