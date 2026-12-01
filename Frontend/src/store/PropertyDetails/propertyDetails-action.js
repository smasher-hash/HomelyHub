import {propertyDetailsAction} from './propertyDetails-slice';

import {axiosInstance} from '../../utils/axios';

export const getPropertyDetails=(id)=>async(dispatch)=>{
try {
     dispatch(propertyDetailsAction.getListRequest());
     const response=await axiosInstance(`/v1/rent/listing/${id}`);
     console.log(response);
     if(!response){
        throw new Error("Could not fetch property details")
     }

     const{data} = response.data;
     if(!data){
        throw new Error("Property not found")
     }
     dispatch(propertyDetailsAction.getPropertyDetails(data));
} catch (error) {
    const message = error.response?.data?.message || error.response?.data?.error || error.message;
    dispatch(propertyDetailsAction.getErrors(message));
}
    
}

