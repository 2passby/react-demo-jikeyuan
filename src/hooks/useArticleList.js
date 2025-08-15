import { useState, useEffect } from 'react'
import { getArticleList } from '@/apis/article'

const useArticleList = (formdata = {}) => {
  const [articleList, setArticleList] = useState([])
  const [total, setTotal] = useState(0)
  useEffect(() => {
    const Getarticlelist = async () => {
      console.log('本次调用的formdata', formdata)
      const res = await getArticleList(formdata)
      console.log('formdata', formdata)
      console.log('articleList', res)
      setArticleList(res.data.results)
      setTotal(res.data.total_count)
    }
    Getarticlelist()
  }, [formdata])
  return { articleList, total }
}

export default useArticleList
