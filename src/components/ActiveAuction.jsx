import ItemTable from "./ItemTable";
import Favorite from "./Favorite";
import { Suspense } from "react";

const dataPromise = fetch("./fakedata.json").then((res) => res.json());

const ActiveAuction = () => {
  return (
    <div>
      <h1 className="text-3xl">Active Auctions</h1>
      <h3 className="text-lg">Discover and bid on extraordinary items</h3>
      <div className="flex gap-20">
        <Suspense fallback={<h1>Loading...</h1>}>
          <ItemTable dataPromise={dataPromise}></ItemTable>
        </Suspense>
        <Favorite />
      </div>
    </div>
  );
};

export default ActiveAuction;
