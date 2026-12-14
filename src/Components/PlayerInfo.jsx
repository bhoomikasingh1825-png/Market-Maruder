function PlayerInfo({player}) {
return(
<div className="w-full rounded-xl border border-blue-900 bg-[#171427]
p-4 shadow-lg">
  <h2 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase text-violet-300">
  👤 Player Info
</h2>
<div className="mb-3 flex items-center justify-between rounded-lg bg-[#26213c] px-4 py-3">
  <div className="flex items-center gap-2">

<span className="text-2xl">👤</span>

<p className="font-semibold text-white">
  {player.name} 
</p>
  <p className="text-white">
   
   Position: {player.position}
  
  </p>

<div className="flex gap-8">
  <p className="text-yellow-400">
🪙 Gold: {player.gold}
</p>

<p className="text-blue-400">
💳 Credits: {player.credits}
</p>


 <p className="text-green-400">
🌱 Seeds: {player.seeds}
</p>
<p className="text-brown-400">
  ore: {player.seeds}
</p>
</div>
</div>
</div>


</div>

);
}
export default PlayerInfo;
