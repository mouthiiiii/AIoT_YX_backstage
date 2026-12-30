import axios from "axios"

const BASE_URL = import.meta.env.VITE_API_BASE || "/api"

const apiClient = axios.create({
    baseURL: BASE_URL,
   
})

export const postTop10LabelData = (params) => {
    // Top10 點擊計數
    return apiClient.post('/data/Top10_label_data', null, { params })
}

export const postTop10Brands = (params) => {
    // 熱門品牌總點擊
    return apiClient.post('/data/Top10_brands', null, { params })
}

export const postTimeHeatMap = (params) => {
    // 熱門點擊時間點
    return apiClient.post('/data/time_heat_map', null, { params })
}