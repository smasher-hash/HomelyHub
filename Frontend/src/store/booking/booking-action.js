import {axiosInstance} from "../../utils/axios";

import {setBookingDetails, setBookings, } from "./booking-slice";

export const fetchBookingDetails=(bookingId) => async (dispatch) => {
    try {
        const response = await axiosInstance.get(`/v1/rent/user/booking/${bookingId}`);
        dispatch(setBookingDetails(response.data));
    } catch (error) {
        console.error("Error fetching booking details:", error);
    }
}

export const fetchUserBookings = () => async (dispatch) => {
    try {
        const response = await axiosInstance.get('/v1/rent/user/bookings');
        dispatch(setBookings(response.data));
    } catch (error) {
        console.error("Error fetching bookings:", error);
    }
}