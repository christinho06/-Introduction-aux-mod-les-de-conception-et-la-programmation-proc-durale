# Rapport de réflexion — Panier d'achat

## Défis rencontrés lors de la refactorisation

Le principal défi a été de passer d'un état global mutable (`var cart = []`) à un état **privé et encapsulé**. Dans la version procédurale, n'importe quelle fonction — ou même n'importe quelle ligne de code extérieure — peut lire ou modifier directement le tableau `cart`. Cela rend le débogage difficile : si le panier se retrouve dans un état incohérent, il faut inspecter toutes les fonctions pour trouver laquelle a causé le problème.

Lors de la refactorisation, le défi principal était de comprendre comment la **closure** (IIFE) crée un environnement privé : la variable `_items` n'existe qu'à l'intérieur de la fonction auto-exécutée, et seules les méthodes retournées dans l'API publique peuvent y accéder. Cette logique est différente de la pensée procédurale classique et demande un changement de perspective.

## Ce que le patron de conception a amélioré

L'application du **Module Pattern combiné au Singleton** a apporté trois améliorations concrètes :

1. **Encapsulation** : `_items` est totalement privé. L'extérieur ne peut interagir avec le panier qu'à travers `addItem`, `removeItem`, `viewCart` et `clearCart`. Toute modification non autorisée est impossible.

2. **Instance unique garantie** : avec le Singleton, `Cart.getInstance()` retourne toujours le même objet. Impossible d'avoir deux paniers différents qui coexistent accidentellement dans l'application.

3. **Maintenabilité** : pour ajouter une fonctionnalité (ex. appliquer un code promo), il suffit d'ajouter une méthode dans l'API publique, sans risque de casser le reste du code.

## Quand choisir un patron plutôt que du procédural ?

Le code procédural est adapté pour des scripts courts, des prototypes rapides ou des traitements linéaires sans état partagé. Dès qu'un état doit être partagé entre plusieurs parties de l'application, ou que le code doit être réutilisé, testé et maintenu par une équipe, un patron de conception devient nécessaire. Dans le cas du panier d'achat, qui est utilisé depuis plusieurs composants (affichage, paiement, inventaire), le Module Singleton est le choix le plus approprié car il garantit la cohérence des données tout en cachant les détails d'implémentation.
