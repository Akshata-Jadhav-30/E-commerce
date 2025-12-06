// create context
// provider 
// consumer =>useContext hook 

import {  createContext, useContext, useEffect, useReducer, useState } from "react";
// import productapi from "../data/productsjson.json";  
import products from "../data/productsjson.json";  

import reducer from "../reducer/productReducer"
// global warehouse to store data 

const AppContext = createContext()

const initialState ={
    isLoading:false,
    isError:false,
    products:[],
    featureProducts:[],
    isSingleLoading:false,
    // single Product is object
    singleProducts :{},
}
const AppProvider = ({children}) =>{
    // const [isproducts, setIsProducts] = useState([])
    const [state,dispatch] = useReducer(reducer,initialState)

    const getProducts =(products) =>{
        dispatch({type:"SET_LOADING"})
        try{
            //  setIsProducts(products)
        dispatch({type:"SET_JSON_DATA",payload:products})

        }catch(err){
            dispatch({type:"DATA_ERROR"})
        }
       
    }

    const getSingleProduct =(id)=>{
        dispatch({type:"Single_Loading"})
        try{
//             useParams() returns id as a string.
// But your JSON contains id as a number.
            const singleProducts = products.find((item)=> item.id === Number(id))
            dispatch({type:"SET_SINGLE_PRODUCT",payload:singleProducts})


        }catch(err){
            dispatch({type:"SET_SINGLE_ERROR"})
        }
    }

    useEffect(()=>{
        // setProducts(productapi)
        getProducts(products)

    },[])
    // 2 - proiver , consumer
    console.log(products)
    return (<AppContext.Provider value={{...state,getSingleProduct}}>{children}</AppContext.Provider>)
}
//  custome hook
const useProductContext = () =>{
    return useContext(AppContext)
}

export {AppProvider,useProductContext,AppContext}