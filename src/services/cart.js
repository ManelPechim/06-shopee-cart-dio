// casos de uso 
// => adicionar item no carrinho
async function addItem(userCart, item) {
    userCart.push(item);
};

// => calcular total
async function calculateTotal(userCart) {
    console.log("Shopee Cart total is: ");

    const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
    console.log(`💲 Total: ${result}`);
}

// -> deletar item do carrinho
async function deleteItem(userCart, name) {
    const index = userCart.findIndex((item) => item.name === name)

    if(index !== -1){
        userCart.splice(index, 1);
    };
};

// => remover um item - diminui um item
async function removeItem(userCart, item) {
    // 1. Encontrar o indice do item
   const indexFound = userCart.findIndex((p) => p.name === item.name);

   //2. Caso não encontre o item
   if (indexFound === -1) {
    console.log("item não encontrado");
    return;
   };

   //3. item > 1, subtrair um item 
   if (userCart[indexFound].quantity > 1) {
    userCart[indexFound].quantity -= 1;
    return;
   };

   //.4 item = 1, deletar o item
   if (userCart[indexFound].quantity === 1) {
    userCart.splice(indexFound, 1);
    return;
   };
   
    // // transforma o indice visual do usuario para o indice do backend
    // const deleteIndex = index - 1;

    // // verifica se o item (index) que quer remover é maior do que zero e se é menor que o tamanho do carrinho
    // if(index >= 0 && index < userCart.length){
    //     userCart.splice(deleteIndex, 1);
    // };
};

async function displayCart(userCart) {
    console.log('\nShopee cart list:');
    userCart.forEach((item, i) => {
        console.log(`${i + 1}. ${item.name} - R$ ${item.price} | ${
            item.quantity
        }x | Subtotal = ${item.subtotal()}\n`)
    });
};

export {
    addItem,
    calculateTotal,
    deleteItem,
    removeItem,
    displayCart
}
