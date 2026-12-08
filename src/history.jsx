const HistoryTable = (item)=>{
    
    return(
        <tr>
            <td>{item.hisData.moneyOnLine}</td>
            <td>{item.hisData.status}</td>
            <td>{item.hisData.money.toFixed(2)}</td>
        </tr>
    )
}

const History = ({history}) =>{
    console.log("HEHEHEHE", history)
    return(
        <div className="historyWrapper">
            <div className="historyColumn">
                <table>
                    <thead>
                        <tr>
                            <th>MONEY GAMBLED</th>
                            <th>WON/LOSS</th>
                            <th>RESULT</th>
                        </tr>

                    </thead>

                    <tbody>
                        {
                            history.toReversed().map((item)=>(
                                <HistoryTable 
                                    key = {item.id}
                                    hisData = {item}
                                />
                            ))
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default History