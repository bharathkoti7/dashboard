import { useState, useMemo, useEffect } from "react";
import SearchBar from "../components/SearchBar/SearchBar";
import { UserDataList } from "../components/userData/UserDataList";
import { useFetchUser } from "../hooks/useFetchUser";
import { fetchUsers } from "../services/api";
import type { Sortkey } from "../components/userData/UserData.types";

const ITEMS_PER_PAGE = 20
const ASC = "asc";
const DEC = "dec";
type SORTORDER = "asc" | "dec";

function Dashboard() {

    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const {data, loading, error} = useFetchUser(fetchUsers);
    const [currentPage, setCurrentPage] = useState(1);
    const [sortkey, setSortkey] = useState<Sortkey | null>(null)
    const [sortOrder, setSortOrder] = useState <SORTORDER>(ASC)
    let totalPages: number;

    useEffect(()=>{
        const timer = setTimeout(()=>setDebouncedSearch(search), 300)

        return ()=> clearTimeout(timer);
    }, [search])

    if(loading) {
        return (<div style={{ padding: "16px" }}>Loading users...</div>)
    }

    if(error) {
        return <div style={{ padding: "16px", color: "red" }}>{error}</div>
    }

    const handleSort = (key:Sortkey) => {

        if(key === sortkey) {
            setSortOrder((prev)=> prev === ASC ? DEC : ASC)
        } else {
            setSortOrder(ASC);
            setSortkey(key);
        }

    }
    

    const filteredSearch = data.data.filter((user)=> {
        console.log(`BKS ${user.firstName.toLowerCase()}`)
        console.log(`search: ${search}`)
        const res = user.firstName.toLowerCase().includes(debouncedSearch.toLowerCase()) || false
        return res;
    })

    console.log(`BKS filterSearch: ${JSON.stringify(filteredSearch)}`)

    const sortedUsers =  (()=>{
        
        if(!filteredSearch) return[];

        if(!sortkey) return filteredSearch;

        return [...filteredSearch].sort((a, b)=>{
            const aVal = a[sortkey]
            const bVal = b[sortkey];

            if(typeof aVal === "number" && typeof bVal === "number") {
                return sortOrder === ASC ? aVal - bVal : bVal - aVal
            }

            if(typeof aVal === "string" && typeof bVal === "string") {
                return sortOrder === ASC ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal); 
            }

            return 0;
        })

    })();

    const paginatedUser = (sortedUsers.length) ? sortedUsers.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE): []
    totalPages = Math.ceil((sortedUsers.length || 0) / ITEMS_PER_PAGE);

    console.log(`paginatedUser: ${paginatedUser}`)

    return (
        <div style={{ padding: "16px" }} className="dashboard">
            <h2>User Dashboard</h2>

            {/* Controls */}
            <div
                style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "16px",
                }}
            >
                <SearchBar value={search} onChange={setSearch} placeholder="search Users"/>
                <div>Sort</div>
            </div>

            {/* Table */}
            <div style={{ marginBottom: "8px" }}>
                <UserDataList  data={paginatedUser} handleSort={handleSort}/>
            </div>

            {/* Pagination */}
            <div style={{ marginTop: "4px", display: "flex", justifyContent:"flex-end" }}>
                <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage((p) => p - 1)}
                    style={{marginRight:"2px"}}
                >
                    Prev
                </button>

                <span>
                    Page {currentPage} of {totalPages}
                </span>

                <button
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage((p) => p + 1)}
                    style={{marginLeft:"2px"}}
                >
                    Next
                </button>
            </div>

        </div>
    );
}

export default Dashboard;