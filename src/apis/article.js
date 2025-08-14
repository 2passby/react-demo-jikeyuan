import http from "@/utils/request"
export const publishArticle = (data)=>{
    return http.post('/v1_0/mp/articles',data)
}