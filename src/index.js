import * as cartService from './services/cart.js';
import createItem from './services/item.js';

const myCart = [];
const myWhishlist = [];

console.log("Welcome to your Shopee Cart!");

const item1 = await createItem("hotweels ferrari", 20.99, 1);
const item2 = await createItem("hotweels lamborguini", 39.99, 3);

// Adicionei dois items ao carrinho
await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);

await cartService.removeItem(myCart, item2);
await cartService.removeItem(myCart, item2);

await cartService.displayCart(myCart);

// Deletei dois itens do carrinho
// await cartService.deleteItem(myCart, item2.name);
// await cartService.deleteItem(myCart, item1.name);

await cartService.calculateTotal(myCart);