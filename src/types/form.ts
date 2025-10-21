export interface FormAData {
    name: string;
    email: string;
    inn: string;
    phone: string;
}

export interface FormBData {
    name: string;
    surname: string;
    patronymic: string;
    birthhDate: string;
    login: string;
    email: string;
}

export interface FormResponse {
    requestId?: string;
    classifier?: string;
    error?: string;
}