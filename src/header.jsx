const Header = ({balae}) => {


    return(
        <div className="navBar">
            <div className="left">
                <p>LUCKY SLOTS</p>
            </div>

            <div className="right" >
                <p id="balance">${balae.toFixed(2)}</p>
            </div>
        </div>
    )
}

export default Header