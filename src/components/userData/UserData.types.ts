export type Sortkey = "firstName" | "lastName" | "email" | "age";

export interface UserList {
    id: string;
    firstName: string;
    lastName: string;
    age: number;
    gender: string;
    email: string;
    birthDate: string;
}

export interface UserProps {
    data: UserList[] | null,
    handleSort: (key:Sortkey) => void
}


export interface ServerData {
    data: UserList[],
    total: number
}