const font = "'Inter', -apple-system, sans-serif";
const serif = "'Georgia', serif";
function Section({n,title,children}){return(<div style={{marginBottom:48}}><div style={{display:"flex",alignItems:"baseline",gap:12,marginBottom:16,borderBottom:"1px solid #DDD",paddingBottom:8}}><span style={{fontSize:13,color:"#AAA",fontFamily:font,fontWeight:600}}>{n}</span><h2 style={{fontSize:22,fontWeight:400,color:"#111",margin:0,fontFamily:serif}}>{title}</h2></div>{children}</div>);}
function P({children}){return <p style={{fontSize:14,lineHeight:1.8,color:"#666",margin:"0 0 14px 0",fontFamily:font,fontWeight:400}}>{children}</p>;}
function T({headers,rows}){return(<div style={{overflowX:"auto",marginBottom:24}}><table style={{width:"100%",borderCollapse:"collapse",fontSize:13,fontFamily:font}}><thead><tr style={{borderBottom:"2px solid #333"}}>{headers.map((h,i)=><th key={i} style={{padding:"8px 10px",color:"#333",fontWeight:600,textAlign:i===0?"left":"right",fontSize:11,letterSpacing:0.5,textTransform:"uppercase"}}>{h}</th>)}</tr></thead><tbody>{rows.map((r,ri)=><tr key={ri} style={{borderBottom:"1px solid #E5E5E0",background:r.em?"#F5F5F0":undefined}}>{r.c.map((c,ci)=><td key={ci} style={{padding:"7px 10px",textAlign:ci===0?"left":"right",color:r.em?"#111":"#555",fontWeight:r.em?600:400}}>{c}</td>)}</tr>)}</tbody></table></div>);}
export default function Memo(){
  return (
    <div style={{background:"#FAFAF8",minHeight:"100vh",fontFamily:serif}}>
      <div style={{maxWidth:780,margin:"0 auto",padding:"48px 24px"}}>
        <div style={{textAlign:"center",marginBottom:48}}>
          <p style={{fontSize:11,letterSpacing:4,color:"#AAA",textTransform:"uppercase",fontFamily:font,marginBottom:20}}>Confidential</p>
          <h1 style={{fontSize:36,fontWeight:400,color:"#111",margin:"0 0 6px 0"}}>Invesco QQQ Trust</h1>
          <p style={{fontSize:15,color:"#888",fontStyle:"italic",margin:"0 0 4px 0"}}>The NASDAQ-100 Index</p>
          <p style={{fontSize:12,color:"#BBB",fontFamily:font,margin:0}}>March 10, 2026 &middot; NASDAQ: QQQ &middot; ~$608</p>
        </div>
        <div style={{borderTop:"2px solid #111",borderBottom:"2px solid #111",padding:"16px 0",textAlign:"center",marginBottom:48}}>
          <p style={{fontSize:11,letterSpacing:3,color:"#999",textTransform:"uppercase",fontFamily:font,margin:"0 0 6px 0"}}>Verdict</p>
          <p style={{fontSize:20,fontWeight:400,color:"#111",margin:"0 0 4px 0"}}>Fully Valued at Premium</p>
          <p style={{fontSize:13,color:"#888",fontFamily:font,margin:0}}>P/E 33x vs 5Y avg 30x &middot; Premium justified by AI earnings acceleration &middot; Modest near-term upside</p>
        </div>
        <Section n="" title="What This Means in Plain English">
          <P>QQQ is the most popular way to own the 100 largest non-financial companies on NASDAQ. In practice, it is a concentrated bet on American technology dominance. The top 10 holdings (Apple, Microsoft, NVIDIA, Broadcom, Amazon, Meta, Alphabet, Tesla, Costco, Netflix) represent roughly 50% of the fund. When people say "I own tech stocks," this is usually what they mean.</P>
          <P>The fund has been a spectacular performer. It has beaten the S&P 500 seven out of the last ten years, compounding at roughly 18% annualized over the past five years. The NASDAQ-100 has delivered an 82% cumulative return over five years versus ~88% for the S&P 500, with the gap narrowing recently as tech has pulled back from its 2025 highs.</P>
          <P>At a P/E of 33x, QQQ is not cheap. It trades at a meaningful premium to the S&P 500 (28x) and well above historical norms. The question is whether the premium is justified. The bull case is that AI is driving a genuine earnings acceleration across the largest holdings. Microsoft, NVIDIA, Alphabet, Amazon, and Meta are all posting 15-30% revenue growth driven by cloud and AI spending. The bear case is that these multiples leave no room for disappointment, and any deceleration in AI spending would compress valuations sharply.</P>
          <P>For you as an investor, QQQ is the default growth allocation in any portfolio. It is not a stock-picking exercise. It is a decision about how much exposure you want to large-cap U.S. technology. At current valuations, the expected forward return is roughly 8-12% annualized, which is solid but not exceptional by QQQ's own historical standards.</P>
        </Section>
        <Section n="01" title="Fund Overview">
          <T headers={["Metric","Value"]} rows={[
            {c:["Price (Mar 10, 2026)","~$608"]},{c:["AUM","$391B"]},{c:["Holdings","100 companies (non-financial NASDAQ)"]},
            {c:["Expense Ratio","0.20%"]},{c:["P/E Ratio","~33x"]},{c:["Dividend Yield","~0.5%"]},
            {c:["52-Week Range","$402 - $637"]},{c:["5Y Annualized Return","~18%"],em:true},{c:["10Y Annualized Return","~15%"]},
            {c:["Inception","March 1999"]},{c:["Top 10 Concentration","~50%"]},
          ]} />
        </Section>
        <Section n="02" title="Top Holdings">
          <T headers={["Holding","Weight","P/E","Rev Growth"]} rows={[
            {c:["Apple","~8.5%","28x","~5%"]},{c:["Microsoft","~8.0%","26x","~17%"]},{c:["NVIDIA","~7.5%","40x","~55%"],em:true},
            {c:["Broadcom","~5.5%","32x","~25%"]},{c:["Amazon","~5.0%","35x","~12%"]},{c:["Meta","~4.5%","24x","~20%"]},
            {c:["Alphabet (GOOGL+GOOG)","~5.5%","22x","~14%"]},{c:["Tesla","~3%","55x","~15%"]},
            {c:["Costco","~2.5%","52x","~8%"]},{c:["Netflix","~2%","38x","~15%"]},
          ]} />
          <P>The portfolio is heavily influenced by AI spending. NVIDIA, Microsoft, Broadcom, Amazon, Alphabet, and Meta collectively represent ~36% of the fund and are all direct beneficiaries of enterprise AI infrastructure buildout. When AI sentiment shifts, QQQ moves with it.</P>
        </Section>
        <Section n="03" title="Valuation & Fair Value">
          <T headers={["Period","Avg P/E","Current P/E","Premium/Discount"]} rows={[
            {c:["1-Year Average","33.3x","33.3x","In line"]},{c:["5-Year Average","30.2x","33.3x","+10% premium"]},
            {c:["10-Year Average","27.3x","33.3x","+22% premium"]},{c:["20-Year Average","22.4x","33.3x","+49% premium"],em:true},
          ]} />
          <P>QQQ trades at a 10% premium to its 5-year average P/E but roughly in line with its 1-year average. The premium relative to longer-term history reflects the structural shift in the NASDAQ-100 toward higher-margin, faster-growing businesses. Whether this premium is permanent or cyclical is the central debate.</P>
          <T headers={["","Conservative","Base","Optimistic"]} rows={[
            {c:["Annual EPS Growth","8%","12%","16%"]},{c:["Terminal P/E","28x","30x","34x"]},
            {c:["Implied 2030 Price","$758","$967","$1,315"]},{c:["+ Cumul. Dividends","~$18","~$20","~$22"]},
            {c:["5Y Total Return","+28%","+62%","+120%"],em:true},{c:["Annualized","5.1%","10.1%","17.1%"],em:true},
          ]} />
        </Section>
        <Section n="04" title="Historical Performance">
          <T headers={["Year","QQQ Return","S&P 500","Outperformance"]} rows={[
            {c:["2020","+48.6%","+18.4%","+30.2%"],em:true},{c:["2021","+27.4%","+28.7%","-1.3%"]},
            {c:["2022","-32.6%","-18.1%","-14.5%"]},{c:["2023","+54.8%","+26.3%","+28.5%"],em:true},
            {c:["2024","+25.6%","+24.9%","+0.7%"]},{c:["2025","+22%E","~+20%","+2%"]},
          ]} />
        </Section>
        <Section n="05" title="Key Risks">
          {[
            ["Concentration","Top 10 holdings = 50% of fund. NVIDIA alone is ~7.5%. A sharp selloff in any mega-cap tech name disproportionately impacts returns."],
            ["Valuation Compression","At 33x earnings, any growth disappointment triggers a sharp de-rating. A return to the 10-year average P/E of 27x would imply ~18% downside from current levels."],
            ["AI Spending Slowdown","QQQ is effectively a leveraged bet on AI infrastructure spending. If hyperscaler capex disappoints, NVIDIA, Broadcom, and adjacent names could fall 20-30%."],
            ["Interest Rate Sensitivity","Growth stocks are sensitive to discount rates. Higher-for-longer rates compress the present value of future earnings, weighing on multiples."],
            ["Geopolitical Risk","The Iran conflict and potential semiconductor supply chain disruption (Taiwan risk) create tail risks for the tech-heavy portfolio."],
          ].map(([t,d],i)=><div key={i} style={{marginBottom:16}}><p style={{fontSize:13,fontWeight:600,color:"#333",margin:"0 0 4px 0",fontFamily:font}}>{t}</p><p style={{fontSize:13,color:"#888",lineHeight:1.65,margin:0,fontFamily:font}}>{d}</p></div>)}
        </Section>
        <div style={{borderTop:"1px solid #DDD",paddingTop:20}}><p style={{fontSize:11,color:"#BBB",lineHeight:1.7,fontFamily:font,fontStyle:"italic"}}>For informational and educational purposes only. Not investment advice.</p></div>
      </div>
    </div>
  );
}
