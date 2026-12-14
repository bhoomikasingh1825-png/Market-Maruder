import "./ActionPanel.css";
import { tradeGoldForCredits } from "../game/trading";
import { useState } from "react";
function ActionPanel({ endTurn, onConvert,onTrade,
}) 
 {
  const [showTradeOptions, setShowTradeOptions] = useState(false);
// ore area 
  return (
    <div className="action-panel">

      <h2>Action Area</h2>

      <div className="refinery-actions">
        <button
          className="refine-button"
          onClick={() => onConvert("gold")}
        >
          2 Ore → 1 Gold
        </button>

        <button
          className="refine-button"
          onClick={() => onConvert("credits")}
        >
          2 Ore → 3 Credits
        </button>

        <button
          className="refine-button"
          onClick={() => onConvert("seeds")}
        >
          2 Ore → 2 Seeds
        </button>

  </div>

  {/* Trade Section */} 
  
<div className="trade-section">
   <button 
   className="trade-btn" 
   onClick={() =>
   setShowTradeOptions((prev) => !prev) } >
     Trade {showTradeOptions ? "▲" : "▼"} 
     </button> {showTradeOptions && 
     ( <div className="trade-options">
      
     <button className="trade-option-btn" onClick={onTrade} > 
      1 Gold → 5 Credits </button>
       </div> 
      )} 
       </div>
     {/* end turn*/}
      <button
        className="end-turn-button"
        onClick={endTurn}
      >
        End Turn
      </button>

    </div>
  )
};

export default ActionPanel;