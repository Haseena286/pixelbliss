
import ImageCard from "../Components/Imagecard";
import images from "../data/Image";

function Gallery({ filter }) {

  const addToCart = (item) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(item);
    localStorage.setItem("cart", JSON.stringify(cart));
  };

  const filteredImages = images.filter((img) => {
    return filter === "All" || img.category === filter;
  });

  return (
    <div className="grid">

      {filteredImages.map((img) => (
        <ImageCard
          key={img.id}
          img={img}
          addToCart={addToCart}
        />
      ))}

    </div>
  );
}

export default Gallery;
