import BidsAmount from "./BidsAmount";
import FavItem from "./FavItem";
import NoFav from "./NoFav";

const Favorite = ({ favorites, amount, removeFromFav }) => {
  return (
    <div className="w-[30%]">
      <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th className="text-center">
                Favorite Items: {favorites.length}
              </th>
            </tr>
          </thead>
          <tbody></tbody>
        </table>
      </div>
      {favorites.length > 0 ? (
        favorites.map((item) => (
          <FavItem
            key={item.id}
            item={item}
            removeFromFav={removeFromFav}
          ></FavItem>
        ))
      ) : (
        <NoFav></NoFav>
      )}
      <BidsAmount amount={amount} />
    </div>
  );
};

export default Favorite;
