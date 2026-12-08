import { useEffect, useState } from "react";

const min = 0;
const max = 2;
let nigga;


const slotData = ["🍉", "🍒", "🍋"]
const adder = (balance,amountGambled,resultOfGamble) =>{
    if (resultOfGamble=="jackpot") {
        balance = balance + ((amountGambled)*2)
    }else if (resultOfGamble=="win") {
        balance = balance + ((amountGambled) * 1.2)
    }else if (resultOfGamble=="lose") {
        balance = balance - (amountGambled)
    }

    nigga = balance;
    return balance;
   
}

const Slots = ({ history, setHistory, balae, setBalae} ) =>{
    console.log(balae)
    const [popupData, setPopupData] = useState(null);
    const [isOpen, setIsOpen] = useState(false);
    
    let [showIcon, setshowIcon] = useState(["🍉", "🍒", "🍋"])
    
    function runTimes(fn, delay, count) {
        return new Promise((resolve) => {
            let executed = 0;
            let finalResult;
            async function run() {
                if (executed >= count) return;

                const result = await fn(executed);
                finalResult = result;
                console.log(result)
                executed++;

                if (executed < count) {
                setTimeout(run, delay);
                }else{
                    resolve(finalResult)
                }
            }
        run();
        })

    }

    

    const parentReel = (reelIndex) =>{
        const randomReel = () =>{

            const randomInt = Math.floor(Math.random() * (max - min + 1)) + min;
            let temp = slotData[randomInt]
            
            const updateItemAtIndex = (targetIndex, newValue) => {
                setshowIcon((prevItems) => prevItems.map((item, index) => (index === targetIndex ? newValue : item))
                    );
                };

            updateItemAtIndex(reelIndex, temp)
            return temp;

        }

        return runTimes(() => {
            return randomReel()

        }, 50, 30);

        
        
    }
    let guh = {};
    let value;
    
    const caller = async () =>{
        
        const reel0 = parentReel(0)
        const reel1 = parentReel(1)
        const reel2 = parentReel(2)
        
        const amtGamble = Number(document.getElementById("amtgam").value)
        console.log("AMOUNT:", amtGamble);
        console.log("IS NUMBER:", Number.isFinite(amtGamble));
        console.log("CONDITION:", Boolean(amtGamble));
        const finalSlot = await Promise.all([reel0, reel1, reel2]);

    
        console.log("DONEEEEEE")
        let stat;
        if (amtGamble) {
            if (finalSlot[0] === finalSlot[1] && finalSlot[1] === finalSlot[2]) {
                console.log("YOU WIN!");
                stat = "jackpot"
                value = adder(balae,amtGamble,"jackpot")
            }else if (finalSlot[0]===finalSlot[1] || (finalSlot[1]===finalSlot[2]) || (finalSlot[0]===finalSlot[2])) {
                console.log("WONNN!!!")
                stat = "win"
                value = adder(balae,amtGamble,"win" )

            }else{
                value = adder(balae,amtGamble,"lose")
                stat = "lose"
            }


            const historyObj = {
                moneyOnLine: amtGamble,
                status: stat,
                money: value,
                id: crypto.randomUUID()
            }

            setBalae(historyObj.money)

            setPopupData(historyObj)
            setIsOpen(true);
            setHistory(prev => {
                console.log("PREVIOUS HISTORY:", prev);
                return [...prev, historyObj];
            });
            

            console.log(history)
            console.log(value)
            console.log(historyObj)
        }
        

    }
    useEffect(() => {
            localStorage.setItem("balance", balae)
        }, [balae]);

    useEffect(()=>{
    }, [showIcon])



    return(

        

        <div className="slotWrapper">

            

            <div className="slotMidWrapper">
                <div className="slotHeader">SLOT MACHINE</div>
                <div className="diffSlots">
                    <div className="slots" id="slot1">{showIcon[0]}</div>
                    <div className="slots" id="slot2">{showIcon[1]}</div>
                    <div className="slots" id="slot3">{showIcon[2]}</div>
                </div>
                <div className="slotSpin">
                    <input type="number" className="moneyInput" min="1" id="amtgam" placeholder="amount you want to gamble"/>
                    <button className="spinner" onClick={()=>{
                        caller()
                    }} >SPIN</button>
                </div>

                
                {isOpen && (
                    <div className="popup">
                        <h1>{popupData.status.toUpperCase()}</h1>
                        <h2>money gambled ${popupData.moneyOnLine}</h2>
                        <h2>Total balance now ${popupData.money.toFixed(2)}</h2>

                        <button className="closeBtn" onClick={() => setIsOpen(false)}>
                            Close
                        </button>
                    </div>
                )}
            </div>
            <div className="slotFooter">THREE MATCHING SYMBOL = JACKPOT</div>
        </div>
    )
}

export  { Slots, nigga}