const BidsAmount = ({ amount }) => {
  return (
    <div className="mt-5 flex justify-around text-lg">
      <h3>Total Bids Amount: </h3>
      <h3>{amount} $</h3>
    </div>
  );
};

export default BidsAmount;
