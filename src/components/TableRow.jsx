import { useState } from "react";

const TableRow = ({ item, handleAddToFav }) => {
  const { title, currentBidPrice, timeLeft, image } = item;

  const [fav, setFav] = useState(false);

  return (
    <tr>
      <td className="flex gap-5 items-center">
        <img className="w-45 h-30" src={image} alt={title} />
        <h3 className="text-md">{title}</h3>
      </td>
      <td>{currentBidPrice}$</td>
      <td>{timeLeft}</td>
      <td>
        <button
          //className="btn btn-circle disabled:!cursor-not-allowed"
          className="p-3 rounded-full cursor-pointer disabled:cursor-not-allowed"
          disabled={fav}
          onClick={() => {
            setFav(true);
            handleAddToFav(item);
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill={fav ? "red" : "currentColor"}
            fontSize={20}
            viewBox="0 0 24 24"
            strokeWidth="2.5"
            className="size-[1.2em]"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
            />
          </svg>
        </button>
      </td>
    </tr>
  );
};

export default TableRow;
