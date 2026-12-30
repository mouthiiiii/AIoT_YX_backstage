import axios from "axios"

const BASE_URL = import.meta.env.VITE_API_BASE || "/api"

const apiClient = axios.create({
    baseURL: BASE_URL,
   
})

export const postUploadBrand = (body, params) => {
    // 上傳品牌資料 data
    return apiClient.post('/information/upload_brand', body, { params })
}

export const postListBrands = (params) => {
    return apiClient.post('/information/list_brands', null, { params })
}

export const getGetAllTags = (params) => {
    return apiClient.get('/information/get_all_tags', { params }, null)
}

export const postBrandInformation = (params) => {
    return apiClient.post('/information/api/brand_information', null, { params })
}

export const postDeleteBrand = (params) => {
    return apiClient.post('/information/delete_brand', null, { params })
}

export const postGetBrandTags = (params) => {
    return apiClient.post('/information/get_brand_tags', null, { params })
}