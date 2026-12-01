import {createSlice} from '@reduxjs/toolkit';

const propertyDetailsSlice=createSlice({
    name:'propertyDetails',
    initialState:{
        propertydetails:null,
        loading:true,
        error:null
    },
    reducers:{
        getListRequest(state){
            state.loading=true;
            state.error=null;
            state.propertydetails=null;
        },
        getPropertyDetails(state,action){
            state.propertydetails=action.payload;
            state.loading=false;
            state.error=null;
        },
        getErrors(state,action){
            state.error=action.payload;
            state.loading=false;
        }
    }
})

export const propertyDetailsAction=propertyDetailsSlice.actions;
export default propertyDetailsSlice.reducer;