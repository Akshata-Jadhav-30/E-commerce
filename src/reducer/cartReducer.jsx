

const cartReducer = (state,action) => {

    if(action.type === "ADD_TO_CART"){
        let {id, product, amount} = action.payload;
        let cartProduct ={
            id: id,
            image:product.image,
            name:product.name,
            amount,
            price:product.price,
            stock:product.stock

        }

        return{
            ...state,
            cart:[...state.cart,cartProduct]
        }

   
    }
 if(action.type ==="REMOVE_ITEM"){
    return{
        ...state,
        cart : state.cart.filter((item)=> item.id !== action.payload)
    }
 }

  // TOTAL ITEMS + SUBTOTAL
  if (action.type === "CART_TOTAL_PRICE") {
    let { total_item, subtotal } = state.cart.reduce(
      (acc, item) => {
        acc.total_item += item.amount;
        acc.subtotal += item.price * item.amount;
        return acc;
      },
      { total_item: 0, subtotal: 0 }
    );

    return { ...state, total_item, subtotal };
  }

    return state;
 
}

export default cartReducer