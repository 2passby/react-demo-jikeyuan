import http from "@/utils/request"

export const getChannelList = ()=>{
    return  http.get('/v1_0/channels')
}
