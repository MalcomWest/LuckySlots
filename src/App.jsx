import React from "react"
import ReactDOM from "react-dom/client";
import Header from "./header.jsx"
import Body from "./body.jsx"
import Footer from "./footer.jsx"
import { useState, useEffect } from "react";


const AppLayout = () => {
    const [balae, setBalae] = useState(
            Number(localStorage.getItem("balance")) || 500
    )

    return(
        <>
            <Header balae = {balae}/>
            <Body balae = {balae} setBalae = {setBalae}/>
            <Footer />
        </>
    )
}



const root = ReactDOM.createRoot(
    document.getElementById("root")
);


root.render(<AppLayout />);