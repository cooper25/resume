
import * as React from "react";
import Marquee from "react-fast-marquee";
import "../style/main.css"

const headerMarquee = [  
  { text: "Cooper Tsoris" },  
  { text: "Accounting Student at UW-Milwaukee" },  
  { text: "Honors Student" },  
  { text: "Shift Manager at Culver's" },
  { text: "‎ ‎ ‎"}
];

export default function IndexPage() {
  const line = headerMarquee.map(item => item.text).join("‎ ‎ ‎ ‎ ‎ ‎ ‎");
  return (
    <main>
      <div className="pg-container">
        <div className="hdr-container">
          {/*<div className="hd-shot"></div>*/}
          <div className="hdr">
              <div className="hdr-contents">
                <h1 >Cooper Tsoris</h1>
              </div>
              <Marquee className="mrq" speed={25} autoFill={false}>
                <div className="mrq-txt">{line}</div>
              </Marquee>
          </div>
        </div>
      </div>
    </main>
  );
}
