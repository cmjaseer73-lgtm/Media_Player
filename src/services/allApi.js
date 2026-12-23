import serverUrl from "./server_url"
import commonApi from './commonAPI'

export const addVedioAPI=async(video)=>{
   return await commonApi('POST',`${serverUrl}/allvedios`,video)
   
}
export const getVedioAPI=async()=>{
    return await commonApi('GET',`${serverUrl}/allvedios`,'')
}

export const deleteVedioAPI=async(vedioId)=>{
    return await commonApi('DELETE',`${serverUrl}/allvedios/${vedioId}`,{})
}

export const saveHistoryAPI=async(vedio)=>{
    return await commonApi('POST',`${serverUrl}/history`,vedio)
}

export const getHistoryAPI=async()=>{
    return await commonApi('GET',`${serverUrl}/history`,{})
}

export const deleteHistoryAPI=async(vedioId)=>{
    return await commonApi('DELETE',`${serverUrl}/history/${vedioId}`,{})
}

export const addCategoryAPI=async(categoryDetails)=>{
    return await commonApi('POST',`${serverUrl}/category`,categoryDetails)
}

export const getCategoryAPI=async()=>{
    return await commonApi('GET',`${serverUrl}/category`,{})
}
export const deleteCategoryAPI=async(vedioId)=>{
    return await commonApi('DELETE',`${serverUrl}/category/${vedioId}`,{})
}
export const updateCategoryAPI=async(catId,categoryDetails)=>{
    return await commonApi('PUT',`${serverUrl}/category/${catId}`,categoryDetails)
}