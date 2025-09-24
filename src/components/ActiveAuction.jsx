import ItemTable from "./ItemTable";
import Favorite from "./Favorite";
import { Suspense, useState } from "react";

const dataPromise = fetch("./fakedata.json").then((res) => res.json());

const ActiveAuction = () => {
  const [favorites, setFavorites] = useState([]);
  const [amount, setAmount] = useState(0);

  const handleAddToFav = (item) => {
    setFavorites((prev) => [...prev, item]);
    setAmount((prev) => prev + item.currentBidPrice);
  };

  return (
    <div>
      <h1 className="text-3xl">Active Auctions</h1>
      <h3 className="text-lg">Discover and bid on extraordinary items</h3>
      <div className="flex gap-20">
        <Suspense
          fallback={
            <span className="loading loading-spinner text-warning"></span>
          }
        >
          <ItemTable
            dataPromise={dataPromise}
            handleAddToFav={handleAddToFav}
          ></ItemTable>
        </Suspense>
        <Favorite favorites={favorites} amount={amount} />
      </div>
    </div>
  );
};

export default ActiveAuction;
