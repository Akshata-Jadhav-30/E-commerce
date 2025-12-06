import { createContext, useReducer,useContext, useEffect } from "react";
import reducer from "../reducer/cartReducer"
const CartContext = createContext()
const initialState ={
    cart:[],
    total_item:"",
    total_amount:"",
     subtotal: 0,
    shipping_fee:100
}
const CartProvider =({children}) =>{
    const [state,dispatch] = useReducer(reducer,initialState)
   const addToCart =(id, product, amount) => {
    dispatch({type:"ADD_TO_CART",payload:{id, product, amount}})
   }

const removeItem =(id) =>{
    dispatch({type:"REMOVE_ITEM", payload:id})
}
  useEffect(() => {
    dispatch({ type: "CART_TOTAL_PRICE" });
  }, [state.cart]);
    return (
        <CartContext.Provider value={{...state,addToCart,removeItem}}>{children}</CartContext.Provider>
    )
}
const useCartContext =()=>{
    return useContext(CartContext)
}
export {CartProvider,useCartContext}