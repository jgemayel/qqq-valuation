import { useState } from "react";
const CP = 608;
const BASE_EPS = 18.24;
const font = "'Inter', -apple-system, sans-serif";
const scenarios = [
  {id:"bear",name:"Bear",sub:"Tech selloff, AI winter",epsGrowth:[0,-5,3,6,8],termPE:24,divs:[3.10,3.10,3.10,3.20,3.30],note:"AI spending disappoints. Multiple compresses as rates stay higher for longer. Tech underperforms value for an extended period. NASDAQ-100 returns to 10-year average P/E."},
  {id:"slow",name:"Slow Growth",sub:"Rotation out of tech",epsGrowth:[6,6,7,7,8],termPE:27,divs:[3.20,3.40,3.50,3.60,3.80],note:"Moderate earnings growth but market rotates toward value. Tech premium narrows. Returns are positive but lag historical averages."},
  {id:"base",name:"Base Case",sub:"AI delivers, growth continues",epsGrowth:[12,12,11,10,10],termPE:30,divs:[3.30,3.50,3.80,4.00,4.20],note:"AI spending continues. Mega-cap earnings grow at low double digits. Multiple stays near current levels. The default path most analysts expect."},
  {id:"bull",name:"Bull Case",sub:"AI supercycle extends",epsGrowth:[16,15,14,13,12],termPE:33,divs:[3.40,3.70,4.10,4.50,5.00],note:"AI monetization exceeds expectations across the board. NVIDIA, Microsoft, Alphabet all beat estimates. Earnings acceleration justifies premium multiple."},
  {id:"super",name:"Super Bull",sub:"New tech paradigm",epsGrowth:[20,18,16,15,13],termPE:36,divs:[3.60,4.00,4.50,5.00,5.50],note:"AI creates a productivity revolution on par with the internet. Enterprise adoption accelerates beyond consensus. NASDAQ-100 earnings double in 5 years."}
];
function compute(s) {
  let eps = BASE_EPS;
  const yd = [];
  let cumDiv = 0;
  for (let i = 0; i < 5; i++) { eps = eps * (1 + s.epsGrowth[i] / 100); cumDiv += s.divs[i]; yd.push({ yr: 2026 + i, epsG: s.epsGrowth[i], eps: eps.toFixed(2), div: s.divs[i], cumDiv: cumDiv.toFixed(2) }); }
  const termPrice = eps * s.termPE;
  const totDiv = s.divs.reduce((a, b) => a + b, 0);
  const total = termPrice + totDiv;
  const totRet = (total / CP - 1) * 100;
  const ann = (Math.pow(total / CP, 0.2) - 1) * 100;
  return { yd, termPrice, totDiv, totRet, ann };
}
export default function Scenarios() {
  const [sel, setSel] = useState("base");
  const all = {};
  scenarios.forEach(s => { all[s.id] = compute(s); });
  const act = scenarios.find(s => s.id === sel);
  const ad = all[sel];
  return (
    <div style={{ background: "#FAFAF8", minHeight: "100vh", fontFamily: font }}>
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "48px 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <p style={{ fontSize: 11, letterSpacing: 4, color: "#AAA", textTransform: "uppercase", marginBottom: 8 }}>Five-Year Total Return Analysis</p>
          <h1 style={{ fontSize: 32, fontWeight: 400, color: "#111", margin: "0 0 6px 0", fontFamily: "'Georgia', serif" }}>QQQ (QQQ)</h1>
          <p style={{ fontSize: 13, color: "#999" }}>Entry at ~$608 &middot; Earnings growth + multiple stability + dividends</p>
        </div>
        <div style={{ overflowX: "auto", marginBottom: 40 }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead><tr style={{ borderBottom: "2px solid #333" }}>
              {["Scenario", "Terminal P/E", "Price 2030", "Dividends", "Total Return", "Annualized"].map(h => (
                <th key={h} style={{ padding: "8px 10px", textAlign: h === "Scenario" ? "left" : "right", fontSize: 11, letterSpacing: 0.5, color: "#999", fontWeight: 600, textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {scenarios.map((s) => { const d = all[s.id]; const active = s.id === sel; return (
                <tr key={s.id} onClick={() => setSel(s.id)} style={{ cursor: "pointer", borderBottom: "1px solid #E5E5E0", background: active ? "#F5F5F0" : undefined, borderLeft: active ? "3px solid #111" : "3px solid transparent" }}>
                  <td style={{ padding: "10px" }}><span style={{ fontWeight: 600, color: "#111" }}>{s.name}</span><div style={{ fontSize: 11, color: "#999", marginTop: 2 }}>{s.sub}</div></td>
                  <td style={{ textAlign: "right", padding: "10px", color: "#555" }}>{s.termPE}x</td>
                  <td style={{ textAlign: "right", padding: "10px", fontWeight: 600, color: d.termPrice > CP ? "#111" : "#C00" }}>${Math.round(d.termPrice).toLocaleString()}</td>
                  <td style={{ textAlign: "right", padding: "10px", color: "#888" }}>${d.totDiv.toFixed(2)}</td>
                  <td style={{ textAlign: "right", padding: "10px", fontWeight: 700, color: d.totRet > 0 ? "#111" : "#C00" }}>{d.totRet > 0 ? "+" : ""}{d.totRet.toFixed(0)}%</td>
                  <td style={{ textAlign: "right", padding: "10px", fontWeight: 600, color: d.ann > 0 ? "#555" : "#C00" }}>{d.ann > 0 ? "+" : ""}{d.ann.toFixed(1)}%/yr</td>
                </tr>); })}
            </tbody>
          </table>
        </div>
        <div style={{ display: "flex", gap: 0, marginBottom: 24, borderBottom: "1px solid #E5E5E0" }}>
          {scenarios.map(s => (<button key={s.id} onClick={() => setSel(s.id)} style={{ background: "none", border: "none", borderBottom: sel === s.id ? "2px solid #111" : "2px solid transparent", padding: "8px 14px", fontSize: 12, fontWeight: sel === s.id ? 600 : 400, color: sel === s.id ? "#111" : "#999", cursor: "pointer" }}>{s.name}</button>))}
        </div>
        <div style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: 22, fontWeight: 400, color: "#111", margin: "0 0 6px 0", fontFamily: "'Georgia', serif" }}>{act.name}: {act.sub}</h2>
          <p style={{ fontSize: 13, color: "#999", margin: "0 0 24px 0" }}>{act.note}</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }}>
            {[{ label: "Entry Price", val: `$608`, sub: "March 2026" },{ label: "Exit Price (2030)", val: `$${Math.round(ad.termPrice).toLocaleString()}`, sub: `${ad.termPrice > CP ? "+" : ""}${((ad.termPrice / CP - 1) * 100).toFixed(0)}% appreciation` },{ label: "Dividends Collected", val: `$${ad.totDiv.toFixed(2)}/sh`, sub: `${(ad.totDiv / CP * 100).toFixed(1)}% cumulative yield` },{ label: "5-Year Total Return", val: `${ad.totRet > 0 ? "+" : ""}${ad.totRet.toFixed(0)}%`, sub: `${ad.ann.toFixed(1)}% annualized` }].map((c, i) => (
              <div key={i} style={{ background: "#FFF", border: "1px solid #E5E5E0", padding: "16px 14px" }}>
                <p style={{ fontSize: 10, letterSpacing: 1, color: "#AAA", textTransform: "uppercase", margin: "0 0 8px 0" }}>{c.label}</p>
                <p style={{ fontSize: 24, fontWeight: 600, color: "#111", margin: "0 0 4px 0" }}>{c.val}</p>
                <p style={{ fontSize: 11, color: "#999", margin: 0 }}>{c.sub}</p>
              </div>))}
          </div>
          <p style={{ fontSize: 11, letterSpacing: 1, color: "#AAA", textTransform: "uppercase", fontWeight: 600, margin: "0 0 8px 0" }}>Year-by-Year EPS</p>
          <div style={{ overflowX: "auto", marginBottom: 28 }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead><tr style={{ borderBottom: "2px solid #333" }}>{["Year","EPS Growth","EPS","Div/Sh","Cumul. Div"].map(h=>(<th key={h} style={{ padding: "8px 10px", textAlign: h === "Year" ? "left" : "right", fontSize: 11, letterSpacing: 0.5, color: "#999", fontWeight: 600 }}>{h}</th>))}</tr></thead>
              <tbody>{ad.yd.map((yr)=>(<tr key={yr.yr} style={{ borderBottom: "1px solid #E5E5E0" }}><td style={{ padding: "7px 10px", fontWeight: 600, color: "#333" }}>{yr.yr}</td><td style={{ textAlign: "right", padding: "7px 10px", color: yr.epsG < 0 ? "#C00" : "#555" }}>{yr.epsG > 0 ? "+" : ""}{yr.epsG}%</td><td style={{ textAlign: "right", padding: "7px 10px", fontWeight: 600, color: "#111" }}>${yr.eps}</td><td style={{ textAlign: "right", padding: "7px 10px", color: "#888" }}>${yr.div.toFixed(2)}</td><td style={{ textAlign: "right", padding: "7px 10px", fontWeight: 600, color: "#555" }}>${yr.cumDiv}</td></tr>))}</tbody>
            </table>
          </div>
          <p style={{ fontSize: 11, letterSpacing: 1, color: "#AAA", textTransform: "uppercase", fontWeight: 600, margin: "0 0 12px 0" }}>$10,000 Invested Today</p>
          {(()=>{const shares=10000/CP;const divInc=shares*ad.totDiv;const exitVal=shares*ad.termPrice;const total=exitVal+divInc;const profit=total-10000;return(<div style={{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:16,marginBottom:28}}>{[{label:"Invested",val:"$10,000",sub:`${shares.toFixed(1)} shares`},{label:"Stock Value (2030)",val:`$${Math.round(exitVal).toLocaleString()}`,sub:`@ $${Math.round(ad.termPrice).toLocaleString()}/share`},{label:"Dividends Collected",val:`$${Math.round(divInc).toLocaleString()}`,sub:"Cash over 5 years"},{label:"Total Value",val:`$${Math.round(total).toLocaleString()}`,sub:`${profit>0?"+":""}$${Math.round(profit).toLocaleString()} profit`}].map((c,i)=>(<div key={i} style={{background:i===3?"#F5F5F0":"#FFF",border:"1px solid #E5E5E0",padding:"16px 14px"}}><p style={{fontSize:10,letterSpacing:1,color:"#AAA",textTransform:"uppercase",margin:"0 0 8px 0"}}>{c.label}</p><p style={{fontSize:22,fontWeight:600,color:i===3?(profit>0?"#111":"#C00"):"#111",margin:"0 0 4px 0"}}>{c.val}</p><p style={{fontSize:11,color:"#999",margin:0}}>{c.sub}</p></div>))}</div>);})()}
          <p style={{ fontSize: 11, letterSpacing: 1, color: "#AAA", textTransform: "uppercase", fontWeight: 600, margin: "0 0 12px 0" }}>All Scenarios ($10k invested)</p>
          {scenarios.map(s=>{const d=all[s.id];const shares=10000/CP;const total=shares*d.termPrice+shares*d.totDiv;const maxT=(()=>{const e=all[scenarios[scenarios.length-1].id];return 10000/CP*e.termPrice+10000/CP*e.totDiv;})();const w=Math.max(8,total/maxT*100);return(<div key={s.id} style={{marginBottom:10,cursor:"pointer"}} onClick={()=>setSel(s.id)}><div style={{display:"flex",alignItems:"center",gap:8,marginBottom:3}}><span style={{fontSize:12,fontWeight:600,color:s.id===sel?"#111":"#888",width:110}}>{s.name}</span><span style={{fontSize:11,color:"#BBB",width:60}}>{s.termPE}x</span></div><div style={{display:"flex",alignItems:"center",gap:10}}><div style={{height:24,width:`${w}%`,background:s.id===sel?"#111":"#CCC",borderRadius:2,display:"flex",alignItems:"center",paddingLeft:8,transition:"all 0.2s",minWidth:70}}><span style={{fontSize:12,fontWeight:700,color:"#FFF"}}>${Math.round(total).toLocaleString()}</span></div><span style={{fontSize:12,fontWeight:600,color:d.totRet>0?"#555":"#C00"}}>{d.totRet>0?"+":""}{d.totRet.toFixed(0)}%</span></div></div>);})}
        </div>
        <div style={{ borderTop: "2px solid #111", borderBottom: "2px solid #111", padding: "16px 0", marginTop: 32, marginBottom: 24 }}>
          <p style={{ fontSize: 13, color: "#555", lineHeight: 1.8, margin: 0 }}>QQQ is the default growth allocation. At 33x earnings, the expected 5-year return is 5-10% annualized in the base case, which is solid but not exceptional relative to its own history. The risk is a multiple compression if AI disappoints. The reward is participation in the biggest technology platform shift since cloud computing. For most investors, QQQ should be a core holding, but position sizing should reflect the valuation premium you are paying today.</p>
        </div>
        <p style={{ fontSize: 11, color: "#CCC", fontStyle: "italic" }}>For informational and educational purposes only. Not investment advice.</p>
      </div>
    </div>
  );
}
