// ============================================================
//  PARTIE 1 — PROGRAMMATION PROCÉDURALE
//  Variable globale + fonctions indépendantes
// ============================================================

// Variable globale : toutes les fonctions y accèdent directement
var cart = [];

// Ajouter un article (ou augmenter la quantité s'il existe déjà)
function addItem(name, quantity, price) {
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].name === name) {
      cart[i].quantity += quantity;
      console.log("Quantité mise à jour : " + name + " (x" + cart[i].quantity + ")");
      return;
    }
  }
  cart.push({ name: name, quantity: quantity, price: price });
  console.log("Ajouté : " + name + " (x" + quantity + ") à " + price.toFixed(2) + " TND");
}

// Afficher tous les articles et le total
function viewCart() {
  if (cart.length === 0) {
    console.log("Le panier est vide.");
    return;
  }

  console.log("\n--- Panier ---");
  var total = 0;
  for (var i = 0; i < cart.length; i++) {
    var item    = cart[i];
    var subtotal = item.quantity * item.price;
    total += subtotal;
    console.log(item.name + " (x" + item.quantity + ") - " + subtotal.toFixed(2) + " TND");
  }
  console.log("Total : " + total.toFixed(2) + " TND");
  console.log("--------------\n");
}

// Supprimer un article par son nom
function removeItem(name) {
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].name === name) {
      cart.splice(i, 1);
      console.log("Supprimé : " + name);
      return;
    }
  }
  console.log("Article introuvable : " + name);
}

// Vider tout le panier
function clearCart() {
  cart = [];
  console.log("Panier vidé.");
}

// ── Démonstration ─────────────────────────────────────────────
console.log("=== PARTIE 1 : PROCÉDURAL ===\n");

addItem("Apple",  2, 1.5);
addItem("Orange", 3, 2.0);
addItem("Banana", 4, 0.8);

viewCart();

removeItem("Apple");

viewCart();

addItem("Orange", 2, 2.0); // augmente la quantité

viewCart();

clearCart();
viewCart();
