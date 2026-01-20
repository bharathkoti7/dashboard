import { useNavigate, useParams } from "react-router-dom";
import { useFetchUser } from "../../hooks/useFetchUser"
import { fetchUsers } from "../../services/api"

export const MoreInfoCard = ()=>{
    
    const navigate = useNavigate()
    const {id} = useParams();
    const {data, loading, error} = useFetchUser(fetchUsers,id) ;  
    console.log(data)

    if(loading) {
        return (<div className="loading">Loading users...</div>)
    }

    
    if(error) {
        return <div className="error errorText"> {error} </div>
    }

    return(
        <>
            <button className="backBtn" onClick={() => navigate(-1)}>
            ← Back
            </button>
            <div className="moreInfoCard">
                <div className="infoSection">
                    <div><span>Name:</span> {data.firstName} {data.lastName}</div>
                    <div><span>DOB:</span> {data.birthDate}</div>
                    <div><span>Gender:</span> {data.gender}</div>
                    <div><span>Email:</span> {data.email}</div>
                    <div><span>Phone:</span> {data.phone}</div>
                    <div><span>Address:</span> {data.address.address}</div>
                </div>

                <div className="imageSection">
                    <img src={data.image} alt="User" />
                </div>
            </div>
        </>

    )
}