import React from "react";

const FavItem = ({ item, removeFromFav }) => {
  const { title, currentBidPrice, bidsCount, image } = item;

  return (
    <div className="flex items-center gap-5 my-5">
      <div className="w-[30%]">
        <img src={image} alt={title} />
      </div>
      <div className="text-sm w-[60%]">
        <h3>{title}</h3>
        <p>
          $ {currentBidPrice} <span className="ml-5">Bids {bidsCount}</span>
        </p>
      </div>

      <div className="w-[10%]">
        <button onClick={() => removeFromFav(item)} className="btn">
          X
        </button>
      </div>
    </div>
  );
};

export default FavItem;
