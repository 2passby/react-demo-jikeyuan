// import { useState } from 'react'
import { getArticleDetail } from '@/apis/article'
const useRebackInfo = (id, forminstance) => {
  const Getinfo = async () => {
    const res = await getArticleDetail(id)
    forminstance.setFieldsValue(res.data)
  }
  if (id) Getinfo()
}

export default useRebackInfo
