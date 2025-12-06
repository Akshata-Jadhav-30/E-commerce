import { act } from "react";


const filterReducer = (state,action) => {

    switch(action.type){

        case "LOAD_FILTER_PRODUCTS":
            return{
                ...state,
                filter_products:[...action.payload], //... using copy of data
                all_products:[...action.payload]
            }

        case "GET_SORT_VALUE":
            // let userSortValue = document.getElementById("sort")
            // let sort_value = userSortValue.options[userSortValue.selectedIndex].value;
            return{
                ...state,
                sorting_value: action.payload
            }
        
        case "UPDATE_CATEGORY":
      return {
        ...state,
        category: action.payload,
      };
        
            case "FILTER_PRODUCTS":{
          let tempProducts = [...state.all_products]

          if(state.category !== "all"){
            tempProducts = tempProducts.filter(
                (item) =>item.category === state.category
            )
          }
          return{
            ...state,
            filter_products: tempProducts
          }
      }


     case "SORTING_PRODUCTS":
    const sortValue = state.sorting_value;
  let tempProducts = [...state.filter_products];

      if ( sortValue=== "lowest") {
        tempProducts.sort((a, b) => a.price - b.price);
      }

      if (sortValue === "highest") {
        tempProducts.sort((a, b) => b.price - a.price);
      }

      if (sortValue === "a-z") {
        tempProducts.sort((a, b) => a.name.localeCompare(b.name));
      }

      if (sortValue === "z-a") {
        tempProducts.sort((a, b) => b.name.localeCompare(a.name));
      }

      return {
        ...state,
         filter_products: tempProducts,
      };

  
       





     
        default:
            return state
    }
 
}

export default filterReducer