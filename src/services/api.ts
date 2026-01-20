const BASE_URL= "https://dummyjson.com";
import type {ServerData} from "../components/userData/UserData.types"

function processResult(result:any) : ServerData {
    let res: ServerData = {data:[], total:0};
    res.data = result.users.map((item:any)=>{
        return {
            id: item.id,
            firstName:item.firstName, 
            lastName:item.lastName,
            age: item.age,
            gender: item.gender,
            email: item.email,
            birthDate: item.birthDate
        }
    })

    res.total = result.total;
    return res;
}

export const fetchUsers = async (id?:string)=>{

    const url = id ? `${BASE_URL}/users/${id}` : `${BASE_URL}/users`

    const response = await fetch(url)

    if(!response.ok) {
        throw new Error("Failed to fetch Users")    
    }
    const result = await response.json();

    console.log(`BKS res: ${JSON.stringify(result)}`)
    
    if(id) {
        return result;
    }
    return processResult(result);
}