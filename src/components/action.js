import axios from "axios"

export const Fetchdata=()=>{
    return async(dispatch)=>{
        dispatch({type:"FETCH_DATA_REQUEST"})
        try{
            const res=await axios.get("https://jsonplaceholder.typicode.com/posts")
            const data=res.data
            dispatch({type:"FETCH_DATA_SUCCESS",payload:data})
        }catch(e){
            dispatch({type:"FETCH_DATA_ERROR",payload:e.message})

        }
        
    }   
}