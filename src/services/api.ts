import axios from "axios"

const Http = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com",
})

export const getApi = async (endpoint: string) => {
    const response = await Http.get(endpoint)
    return response.data
}