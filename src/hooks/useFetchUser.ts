import { useEffect, useState } from "react"
import type {ServerData} from "../components/userData/UserData.types"

interface FetchState {
    data: ServerData;
    loading: boolean;
    error: string | null;
}

export const useFetchUser = (fetchFn: ()=> Promise<ServerData>)=> {

    const [state, setState] = useState<FetchState>({
        data: {data:[], total:0},
        loading: true,
        error: null
    })

    useEffect(()=>{

        async function fetchData() {
            try {
                const res = await fetchFn();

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