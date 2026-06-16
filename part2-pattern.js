// ============================================================
//  PARTIE 2 — MODULE PATTERN + SINGLETON
//
//  Module Pattern  : toute la logique est enfermée dans une
//                    closure (IIFE). Zéro variable globale exposée.
//  Singleton       : une seule instance du panier peut exister.
//                    Cart.getInstance() retourne toujours la même.
// ============================================================

const Cart = (function () {

  // ── Instance unique (Singleton) ───────────────────────────
  let _instance = null;

  // ── Constructeur privé ────────────────────────────────────
  function createCart() {
    // Données privées — inaccessibles depuis l'extérieur
    let _items = [];

    // ── Méthodes privées ────────────────────────────────────
    function _find(name) {
      return _items.find(item => item.name === name) ?? null;
    }

    function _total() {
      return _items.reduce((sum, item) => sum + item.quantity * item.price, 0);
    }

    // ── API publique ─────────────────────────────────────────
    return {
      addItem(name, quantity, price) {
        const existing = _find(name);
        if (existing) {
          existing.quantity += quantity;
          console.log(`Quantité mise à jour : ${name} (x${existing.quantity})`);
        } else {
          _items.push({ name, quantity, price });
          console.log(`Ajouté : ${name} (x${quantity}) à ${price.toFixed(2)} TND`);
        }
      },

      removeItem(name) {
        const index = _items.findIndex(item => item.name === name);
        if (index === -1) {
          console.log(`Article introuvable : ${name}`);
          return;
        }
        _items.splice(index, 1);
        console.log(`Supprimé : ${name}`);
      },

      clearCart() {
        _items = [];
        console.log("Panier vidé.");
      },

      viewCart() {
        if (_items.length === 0) {
          console.log("Le panier est vide.");
          return;
        }
        console.log("\n--- Panier ---");
        _items.forEach(({ name, quantity, price }) => {
          console.log(`${name} (x${quantity}) - ${(quantity * price).toFixed(2)} TND`);
        });
        console.log(`Total : ${_total().toFixed(2)} TND`);
        console.log("--------------\n");
      },

      getTotal()     { return _total(); },
      getItemCount() { return _items.length; },
    };
  }

  // ── Interface publique du Singleton ───────────────────────
  return {
    getInstance() {
      if (!_instance) {
        _instance = createCart();
        console.log("🛒 Panier créé (instance unique)");
      }
      return _instance;
    },
  };

})();

// ── Démonstration ─────────────────────────────────────────────
console.log("=== PARTIE 2 : MODULE + SINGLETON ===\n");

const cart1 = Cart.getInstance();
const cart2 = Cart.getInstance();
console.log("Même instance ?", cart1 === cart2); // true

cart1.addItem("Apple",  2, 1.5);
cart1.addItem("Orange", 3, 2.0);
cart1.addItem("Banana", 4, 0.8);

cart1.viewCart();

cart1.removeItem("Apple");
cart1.viewCart();

cart1.addItem("Orange", 2, 2.0); // mise à jour quantité via cart2
cart2.viewCart();                  // même panier → changement visible

cart1.clearCart();
cart1.viewCart();

// console.log(cart1._items); // undefined — données privées inaccessibles
