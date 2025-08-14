import http from '@/utils/request'
export const LoginApi = (data) => {
  return http.post('/v1_0/authorizations', data)
}
