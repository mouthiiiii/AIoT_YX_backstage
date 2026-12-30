import axios from "axios"

const BASE_URL = import.meta.env.VITE_API_BASE || "/api"

const apiClient = axios.create({
    baseURL: BASE_URL,
   
})

export const postAgeGenderLayerData = (params) => {
    // 撈取各年齡層訪客數
    return apiClient.post('/data/age_gender_layer_data', null, { params })
}

export const postDetectData = (params) => {
    // 撈取機台操作數據
    return apiClient.post('/data/detect_data', null, { params })
}

export const postTimelineData = (params) => {
    // 撈取每日個群體訪問次數/停留數據
    return apiClient.post('/data/timeline_data', null, { params })
}

export const postCustomerTypeData = (params) => {
    // 撈取各年齡層訪客數占比數據
    return apiClient.post('/data/customer_type_data', null, { params })
}