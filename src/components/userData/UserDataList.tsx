import type { UserProps } from "./UserData.types"

export const UserDataList = ({data, handleSort}: UserProps) =>{

    if(data && data.length === 0) {
        return(
            <div> No user found </div>
        )
    }

    console.log(`BKS users: ${JSON.stringify(data)}`)
    return(
        <div className="userDataContainer">
             <div className="userRow"> 
                        <div> Id </div>
                        <div onClick={()=>handleSort("firstName")}> firstName</div>
                        <div onClick={()=> handleSort("lastName")}> lastName</div>
                        <div onClick={()=> handleSort("email")}> email</div>
                        <div onClick={()=>handleSort("age")}> age</div>
                        <div > birthDate</div>
            </div>
            {
                data?.map((item)=>{
                    return (
                    <div className="userRow"> 
                        <div> {item.id}</div>
                        <div> {item.firstName}</div>
                        <div> {item.lastName}</div>
                        <div> {item.email}</div>
                        <div> {item.age}</div>
                        <div> {item.birthDate}</div>
                    </div>)
                })
            }
        </div>
    )
}