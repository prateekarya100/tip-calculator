import React, { useState } from "react";

function App() {
  /* Lifting state up here in the parent component. */
  const [total, setTotal] = useState("");
  const [myTip, setMyTip] = useState("");
  const [friendTip, setFriendTip] = useState("");

  const avgTip = (myTip + friendTip) / 2;

  function ResetButton() {
    return (
      <>
        <br></br>
        <button
          onClick={() => {
            setTotal("");
            setMyTip("");
            setFriendTip("");
          }}
        >
          Reset
        </button>
      </>
    );
  }

  function handleTotalChange(e) {
    setTotal(Number(e.target.value));
  }

  return (
    <>
      <TotalBill total={total} onTotalChange={handleTotalChange} />
      <MyServicePercent myTip={myTip} setMyTip={setMyTip} />
      <FriendServicePercent friendTip={friendTip} setFriendTip={setFriendTip} />
      <TipCalculatorMessage total={total} avgTip={avgTip} />
      <ResetButton />
    </>
  );
}

export default App;

function TotalBill({ total, onTotalChange }) {
  // const [total, setTotal] = useState("");

  // function handleTotalInput(e) {
  //   setTotal(Number(e.target.value));
  // }
  return (
    <>
      Total Bill :
      <input
        type="text"
        placeholder="add total amount of bill?"
        value={total}
        onChange={onTotalChange}
      />
    </>
  );
}

const tips = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

function MyServicePercent({ myTip, setMyTip }) {
  // const [myTip, setMyTip] = useState("");

  // function handleMyTip(e) {
  //   setMyTip(Number(Number(e.target.value)));
  // }

  return (
    <>
      <br />
      How much do you want to tip? :
      <select type="number" onChange={(e) => setMyTip(Number(e.target.value))}>
        {tips.map((tip, i) => (
          <option value={tip} key={i}>
            Tip only {tip}%
          </option>
        ))}
      </select>
      {/* <p>You Selected tip : ${myTip}</p> */}
    </>
  );
}

function FriendServicePercent({ friendTip, setFriendTip }) {
  // const [friendTip, setFriendTip] = useState("");

  // function handleFriendTip(e) {
  //   setFriendTip(Number(e.target.value));
  // }
  return (
    <>
      <br />
      How much do your friend want to tip? :{" "}
      <select
        type="number"
        value={friendTip}
        onChange={(e) => setFriendTip(Number(e.target.value))}
      >
        {tips.map((friendTip, i) => (
          <option value={friendTip} key={i}>
            Tip only {friendTip}%
          </option>
        ))}
      </select>
      {/* <p>Your Friend Selected tip : ${friendTip}</p> */}
    </>
  );
}

function TipCalculatorMessage({ total, avgTip }) {
  const TotalBill = total + avgTip;
  return (
    <>
      <br></br>
      {`Total Bill : $${TotalBill} , Average Tip : $${avgTip}`}
    </>
  );
}
