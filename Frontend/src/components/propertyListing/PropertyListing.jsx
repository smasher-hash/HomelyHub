import React, { useEffect } from "react";
import "../../css/PropertyListing.css";
import "../../css/PropertyListing.css";
import PropertyImg from "./PropertyImg";
import PaymentForm from "./PaymentForm";
import PropertyAmenities from "./PropertyAmenities";
import PropertMapInfo from "./PropertyMapInfo";
import { useParams } from "react-router-dom";
import LoadingSpinner from "../LoadingSpinner";


 import {getPropertyDetails} from "../../store/PropertyDetails/propertyDetails-action";

 import { useDispatch, useSelector } from "react-redux";

const PropertyListing = () => {
  
  const { id } = useParams();
  const dispatch = useDispatch();

  // STATIC: was `useSelector((state) => state.propertydetails)`.
  // TODO: replace with your own fetch logic.
 const {loading,propertydetails,error}=useSelector((state)=>state.propertyDetails);

  useEffect(() => {
    // TODO: fetch the property details for `id` here and set them below.
    // Statically we just look the property up in the placeholder data.
    dispatch(getPropertyDetails(id))
  },[dispatch,id]);

  if (loading)
    return (
      <div className="row justify-content-around mt-5">
        <LoadingSpinner />
      </div>
    );

  if (error || !propertydetails) {
    return (
      <div className="property-container">
        <p className="property-header">{error || "Property not found"}</p>
      </div>
    );
  }

  const {
    propertyName,
    address,
    description,
    images,
    amenities,
    maximumGuest,
    pricePerNight,
    price,
    currentBookings,
  } = propertydetails;

  return (
    <div className="property-container">
      <p className="property-header">{propertyName}</p>
      <h6 className="property-location">
        <span className="material-symbols-outlined">house</span>
        <span className="location">{`${address?.area}, ${address?.city}, ${address?.state}`}</span>
      </h6>
      <PropertyImg images={images} />
      <div className="middle-container row">
        <div className="des-and-amenities col-md-8 col-sm-12 col-12">
          <h2 className="property-description-header">Description</h2>
          <p className="property-description">
            {description} <br></br>
            <br></br>Max number of guests: {maximumGuest}
          </p>
          <hr></hr>
          <PropertyAmenities amenities={amenities} />
        </div>
        <div className="property-payment col-md-4 col-sm-12 col-12">
          <PaymentForm
            propertyId={id}
            price={pricePerNight ?? price}
            propertyName={propertyName}
            address={address}
            maximumGuest={maximumGuest}
            currentBookings={currentBookings ?? []}
          />
        </div>
      </div>
      <hr></hr>
      <div className="property-map">
        <div className="map-image-exinfo-container row">
          <PropertMapInfo address={address} />
        </div>
      </div>
    </div>
  );
};

export default PropertyListing;
