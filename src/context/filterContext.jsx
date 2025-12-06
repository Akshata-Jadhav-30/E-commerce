import { createContext, useContext, useEffect, useReducer } from "react"
import { useProductContext } from "./productContext"
import reducer from "../reducer/filterReducer"
const FilterContext = createContext()

const initialState ={
    filter_products: [],
    all_products:[],
    sorting_value:"lowest",
     category: "all"
}

const FilterContextProvider =({children})=>{
    const {products} = useProductContext()
    const [state, dispatch] = useReducer(reducer, initialState)
    const sorting =(value)=>{
      dispatch({type:"GET_SORT_VALUE",payload:value})
    }
    // to sort the product
    useEffect(()=>{
        dispatch({type:"SORTING_PRODUCTS",payload:products})

    },[state.sorting_value,state.all_products])

    const updateCategory =(value) =>{
        dispatch({type:"UPDATE_CATEGORY",payload:value})
    }
 

    // generate unique categories
    const categories = ["all",...new Set(state.all_products.map((p)=>p.category))]

     useEffect(() => {
    dispatch({ type: "FILTER_PRODUCTS" });
  }, [state.category]);
    useEffect(()=>{
        
        dispatch({type:"LOAD_FILTER_PRODUCTS",payload:products})
    },[products])
    return(
        <FilterContext.Provider value={{...state,sorting,updateCategory,categories}}>{children}</FilterContext.Provider>
    )
}

const useFilterContext =()=>{
    return useContext(FilterContext)
}


export {useFilterContext,FilterContextProvider}