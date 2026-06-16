import React from "react";
function ImageCard({ img, addToCart }) {
  return (
    <div className="card">

      <img src={img.imageUrl} alt={img.title} />

      <h3>{img.title}</h3>
      <p>{img.category}</p>
      <p>₹{img.price}</p>

      <button onClick={() => addToCart(img)}>
        Add to Cart 🛒
      </button>

    </div>
  );
}



export default ImageCard;


