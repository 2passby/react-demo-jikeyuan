import http from "@/utils/request"
export const getUserinfo = ()=>{
    return http.get('/v1_0/user/profile')
}