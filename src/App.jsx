import { useSelector,useDispatch } from "react-redux"
import { Fetchdata } from "./components/action";
import { useEffect } from "react";



function App() {

  const Counter=useSelector(state=>state.Counter);
  const Color=useSelector(state=>state.Color);
  const {loading,data,error}=useSelector(state=>state.Data)
  const dispatch=useDispatch();

 

  useEffect(()=>{
      dispatch(Fetchdata())
  },[dispatch])

   if(loading) return <div>Loading....</div>
  if(error) return <div>Error</div>

  return (
   <div style={{backgroundColor:Color,color:"white"}}>
      <div style={{textAlign:"center",padding:"10px"}}>
        <h2>Counter</h2>
        <div style={{display:"flex",justifyContent:"center",gap:"20px"}}>
        <button style={{cursor:"pointer"}} onClick={()=>dispatch({type:"INCREMENT"})}>Increment</button>
        <p>count:{Counter}</p>
        <button style={{cursor:"pointer"}} onClick={()=>dispatch({type:"DECREMENT"})}>decrement</button>
        </div>
        <button style={{cursor:"pointer",marginBottom:"20px"}} onClick={()=>dispatch({type:"RESET"})}>Reset</button>
        <div>
          <h2>Color</h2>
          <input type="text" placeholder="Enter color" onChange={(e)=>dispatch({type:"SET_COLOR",payload:e.target.value})}/>
        </div>
        <div>
          <h2>POSTS</h2>
          {data.map(x=>(
            <div key={x.id}>
              <h2>{x.title}</h2>
              <p>{x.body}</p>
            </div>
          ))}
        </div>
      </div>
   </div>
  )
}

export default App
