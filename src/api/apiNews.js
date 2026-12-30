import axios from "axios"

const BASE_URL = import.meta.env.VITE_API_BASE || "/api"

const apiClient = axios.create({
    baseURL: BASE_URL,
   
})

export const postUploadInformat = (body, params) => {
    // 上傳最新消息 data
    return apiClient.post('/information/upload_informat', body, { params })
}

export const getListPlayInfo = () => {
    // 取得最新消息名單
    return apiClient.get('/information/list_play_info')
}

export const postListInfo = (params) => {
    // 取得最新消息名單 (有篩選器)
    return apiClient.post('/information/list_info', null, { params })
}

export const postInformationPage = (params) => {
    return apiClient.post('/information/information_page', null, { params })
}

export const postDeleteInformation = (params) => {
    return apiClient.post('/information/delete_information', null, { params })
}

export const postListBrands = (params) => {
    return apiClient.post('/information/list_brands', null, { params })
}

export const postChangeOriginalRank = (body) => {
    return apiClient.post('/information/change_original_rank', body, null)
}
