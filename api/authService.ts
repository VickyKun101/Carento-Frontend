import api from "./api";

export const CreateAccount = async(data:any)=>{
    
    try {
        const res = await api.post("auth/register", data)
        return res.data
    } catch(error){

        console.error("Error creating account:", error);
        throw error;
    }
    }

    export const LoginUser = async(data:any)=>{
        try {
            const res = await api.post("auth/login", data)
            return res.data;
            
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

