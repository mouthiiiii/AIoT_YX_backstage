import axios from "axios"

const BASE_URL = import.meta.env.VITE_API_BASE || "/api"

const apiClient = axios.create({
    baseURL: BASE_URL,
   
})

export const postLogin = (body) => {
    return apiClient.post('/auth/login', body, null)
}

export const postVerifytoken = (headers) => {
    return axios.create({
        baseURL: import.meta.env.VITE_API_BASE || "/api",
        headers: headers
    }).post('/auth/verifytoken')
}

export const postUploadCamera = (formData) => {
    // 圖片 base64 to https
    return apiClient.post('/information/api/upload_camera', formData)
}

export const postUploadVideo = (body, params) => {
    return apiClient.post('/information/upload_video', body, { params })
}

export const getListPlayInfo = () => {
    // 取得首頁輪播 data
    return apiClient.get('/information/list_play_info')
}

export const postChangePlayRank = (body) => {
    // 更新首頁輪播排序
    return apiClient.post('/information/change_play_rank', body, null)
}

export const getListStandbyPlayInfo = () => {
    // 取得待機輪播 data
    return apiClient.get('/information/list_standby_play_info')
}

export const postChangeStandbyPlayRank = (body) => {
    // 更新待機畫面輪播排序
    return apiClient.post('/information/change_standby_play_rank', body, null)
}

export const postTrafficInfo = (params) => {
    // 取得交通資訊 data
    return apiClient.post('/information/traffic_info', null, { params })
}

export const postAddTrafficInfo = (body) => {
    // 上傳交通資訊 data
    return apiClient.post('/information/add_traffic_info', body)
}

export const postCustomerService = () => {
    // 取得顧客服務 data
    return apiClient.post('/information/customer_service')
}

export const postAddCustomerService = (body) => {
    // 上傳顧客服務 data
    return apiClient.post('/information/add_customer_service', body)
}

export const postUploadMembersInfo = (body) => {
    // 上傳會員專區 data
    return apiClient.post('/information/upload_members_info', body)
}

export const postListMembersInfo = (params) => {
    // 取得會員專區列表
    return apiClient.post('/information/list_members_info', null, { params })
}

export const postMembersInfoPage = (params) => {
    // 取得會員專區指定訊息資料
    return apiClient.post('/information/members_info_page', null, { params })
}

export const postDeleteMembersInfo = (params) => {
    // 刪除會員專區列表指定訊息 (一則)
    return apiClient.post('/information/delete_members_info', null, { params })
}

export const postChangeMemberInfoRank = (body) => {
    // 更新會員專區列表排序
    return apiClient.post('/information/change_member_info_rank', body)
}

export const postGetEmailList = (params) => {
    // 取得拍貼機用戶 email
    return apiClient.post('/data/get_email_list', null, { params })
}

export const getGetMaps = () => {
    // 取得當前前台樓層導覽各樓層地圖
    return apiClient.get('/information/get_maps')
}

export const postUploadMap = (formData, params) => {
    // 上傳地圖
    return apiClient.post('/information/upload_map', formData, { params })
}

export const postGetTempMap = (params) => {
    // 取得目前暫存的地圖資料
    return apiClient.post('/information/get_temp_map', null, { params })
}

export const postTestColorRegion = (params) => {
    // 上傳地圖顏色: AI 辨識用
    return apiClient.post('/information/test_color_region', null, { params })
}

export const postUploadNTestIcon = (formData, params) => {
    // 上傳 Icon
    // icon_name 應填入值 電梯:lift, 手扶梯:elevator, 提款機: ATM, 哺乳室: lactation, 男生廁所: man, 女生廁所: women, 殘障廁所: disable
    return apiClient.post('/information/uploadNtest_icon', formData, { params })
}

export const getGetRegionParameter = () => {
    // 取得機台目前辨識用顏色
    return apiClient.get('/information/get_region_parameter')
}

export const postConfirmUpload = (body, params) => {
    // 上傳地圖指引 data
    return apiClient.post('/information/confirm_upload', body, { params })
}

export const getProcessMaps = () => {
    // 上傳地圖後呼叫後端開始製作地圖
    return apiClient.get('/information/process_maps')
}

export const getProcessState = () => {
    // 撈取後端上傳地圖狀態
    return apiClient.get('/information/process_state')
}

export const postDeleteTempMap = (params) => {
    // 刪除地圖指引暫存地圖
    return apiClient.post('/information/delete_temp_map', null, { params })
}

export const postDeleteTempIcon = (params) => {
    // 刪除地圖指引暫存的 icon
    return apiClient.post('/information/delete_temp_icon', null, { params })
}

export const postSaveVideoInfo2db = (body, params) => {
    // 上傳待機畫面影片
    return apiClient.post('/information/save_video_info2db', body, { params })
}

export const postUploadInformat = (body, params) => {
    // 上傳最新消息 data
    return apiClient.post('/information/upload_informat', body, { params })
}

export const postDeleteInformation = (params) => {
    // 刪除最新消息
    return apiClient.post('/information/delete_information', null, { params })
}

export const postInformationPage = (params) => {
    // 查找最新消息詳細信息
    return apiClient.post('/information/information_page', null, { params })
}