import { combineReducers } from "redux";

const initialState={loading:false,data:[],error:''}

function CounterReducer(state=0,action){
    switch(action.type){
        case "INCREMENT":
            return state + 1;
        case "DECREMENT":
            return state - 1;
        case "RESET":
            return 0;
        default:
            return state;
    }
}

function ColorChange(state="black",action){
    switch(action.type){
        case "SET_COLOR":
            return state=action.payload;
        default:
            return state;
    }
}

function FetchData(state=initialState,action){
    switch(action.type){
        case "FETCH_DATA_REQUEST":
            return {...state,loading:true}
        case "FETCH_DATA_SUCCESS":
            return {loading:false,data:action.payload,error:''}
        case "FETCH_DATA_ERROR":
            return {loading:false,data:[],error:action.payload}
        default:
            return state
    }
}

const rootReducer=combineReducers({
    Counter:CounterReducer,
    Color:ColorChange,
    Data:FetchData
})

export default rootReducer