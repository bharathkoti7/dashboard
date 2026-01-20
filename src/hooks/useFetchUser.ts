import { useEffect, useState } from "react"
import type {ServerData} from "../components/userData/UserData.types"

interface FetchState {
    data: ServerData | any;
    loading: boolean;
    error: string | null;
}

export const useFetchUser = (fetchFn: (id?:string)=> Promise<ServerData>, id?: string)=> {

    const [state, setState] = useState<FetchState>({
        data: {data:[], total:0},
        loading: true,
        error: null
    })

    console.log(`BKS id: ${id}`)

    useEffect(()=>{

        async function fetchData() {
            try {
                const res = await fetchFn(id);

                setState({
                    data: res,
                    loading: false,
                    error: null
                })
            } catch(err) {
                setState({
                    data: {data:[], total:0},
                    loading: false,
                    error: err instanceof Error ? err.message : "Something went wrong"
                })
            }

        }
        fetchData();

    }, [fetchFn])
    
    return state;
    
}