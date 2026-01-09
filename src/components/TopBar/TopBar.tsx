import { useEffect, useState } from "react"

type TimeProps = {
    isLoggedIn: boolean
}
export const TopBar = ({isLoggedIn}: TimeProps)=>{
    const [displayTime, setDisplayTime] = useState(new Date());

    useEffect(()=>{
        
        if(!isLoggedIn)
        return;

        const interval = setInterval(()=> {
            setDisplayTime(new Date())
        }, 1000)

        return ()=> clearInterval(interval)
    })

    if(!isLoggedIn) return null;
    
    return (
        <div className="topBar">
            {displayTime.toLocaleTimeString()}
        </div>
    )
}