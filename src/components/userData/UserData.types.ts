export type Sortkey = "firstName" | "lastName" | "email" | "age";

export interface User {
    id: string;
    firstName: string;
    lastName: string;
    age: number;
    gender: string;
    email: string;
    birthDate: string;
}

export interface UserProps {
    data: User[] | null,
    handleSort: (key:Sortkey) => void
}


export interface ServerData {
    data: User[],
    total: number
}