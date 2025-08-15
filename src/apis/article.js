import http from '@/utils/request'
//发布文章
export const publishArticle = (data) => {
  return http.post('/v1_0/mp/articles', data)
}
//获取文章列表

export const getArticleList = (data) => {
  return http.get('/v1_0/mp/articles', {
    params: {
      ...data,
    },
  })
}

export const deleteArticle = (target) => {
  return http({
    method: 'DELETE',
    url: `/v1_0/mp/articles/${target}`,
  })
}

// 获取文章详情

export const getArticleDetail = (id) => {
  return http.get(`/v1_0/mp/articles/${id}`)
}

//编辑文章

export const editArticle = (ID, data) => {
  return http.put(`/v1_0/mp/articles/${ID}`, data)
}
