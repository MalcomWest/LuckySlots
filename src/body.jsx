import {Slots} from "./slots.jsx"
import History from "./history.jsx"
import { useState, useEffect } from "react";    

const Body = ({ balae, setBalae }) => {

    const [history, setHistory] = useState(() => {
        const saved = localStorage.getItem("history");

        if (saved === null) return [];

        try {
            return JSON.parse(saved);
        } catch {
            return [];
        }
    });

    useEffect(() => {
    localStorage.setItem("history", JSON.stringify(history));
}, [history]);

    return(
        <main>
            <div className="mainTop">
                <p>THE ARCADE</p>
                <p>EST. 2026</p>
            </div>

            <div className="mainMiddle">
                <div className="mainMiddleTop">
                    <p>TAKE A SPIN.</p>
                    <p>MAKE IT LUCKY.</p>
                    <p className="luckText">A little luck never hurt anyone.</p>
                </div>
                <div className="mainMiddleBottom">
                    {<Slots history={history} setHistory={setHistory} balae={balae} setBalae={setBalae} />}
                </div>
            </div>

            <div className="mainBottom">
                <div className="mainBottomTop">
                    <p>RECENT RESULT</p>
                    {<History history={history} />}
                </div>

                <div className="mainBottomBottom">
                </div>
            </div>
        </main>
    )
}

export default Body