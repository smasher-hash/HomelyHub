import React, { useState } from "react";
import Modal from "./Modal";

const PropertyImg = ({ images }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const propertyImages = Array.isArray(images) ? images : [];

  const handleShowAllPhotos = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      {propertyImages.length > 0 && (
        <div className="property-img-container">
          {propertyImages.slice(0, 5).map((image, index) => (
            <div className={index === 0 ? "img-item" : undefined} key={image._id || image.public_id || index}>
              <img
                src={image.url}
                className="images"
                style={
                  index === 0
                    ? {
                        borderTopLeftRadius: "10px",
                        borderBottomLeftRadius: "10px",
                      }
                    : index === Math.min(propertyImages.length, 5) - 1
                      ? { borderBottomRightRadius: "10px" }
                      : undefined
                }
                alt={`property-${index + 1}`}
              />
              {index === Math.min(propertyImages.length, 5) - 1 && propertyImages.length > 1 && (
                <button className="similar-photos" onClick={handleShowAllPhotos}>
                  <span className="material-symbols-outlined">photo_library</span>
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="similar-photos-container"></div>
      {isModalOpen && <Modal images={propertyImages} onClose={handleCloseModal} />}
    </>
  );
};

export default PropertyImg;
