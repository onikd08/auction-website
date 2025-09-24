import { use } from "react";
import TableRow from "./TableRow";

const ItemTable = ({ dataPromise, handleAddToFav, favorites }) => {
  const data = use(dataPromise);

  return (
    <div className="w-[70%]">
      <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th>Items</th>
              <th>Current Bid</th>
              <th>Time left</th>
              <th>Bid Now</th>
            </tr>
          </thead>
          <tbody>
            {/* row 1 */}
            {data.map((item) => (
              <TableRow
                handleAddToFav={handleAddToFav}
                key={item.id}
                item={item}
                favorites={favorites}
              ></TableRow>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ItemTable;
