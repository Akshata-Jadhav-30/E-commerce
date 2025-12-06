

const productReducer = (state,action) => {

    switch(action.type) {
        case "SET_LOADING":
           return{
            ...state,
            isLoading:true
           };

        case "SET_JSON_DATA":
            const featureData = action.payload.filter((curElem)=>{
                return curElem.featured === true;

            })
            return{
                ...state,
                isLoading: false,
                products: action.payload,
                featureProducts:featureData
            }

        case "DATA_ERROR":
            return{
                ...state,
                isLoading:false,
                isError:true
            };
        case "Single_Loading":
           return{
            ...state,
            isSingleLoading:true
           };

        case "SET_SINGLE_PRODUCT":
            return{
              ...state,
            isSingleLoading:false,
            singleProducts:action.payload 
            }
             case "SET_SINGLE_ERROR":
            return{
                ...state,
               isSingleLoading:false,
                isError:true
            };
            
        
         default:
            return state;
    }
   

    // return state

}

export default productReducer