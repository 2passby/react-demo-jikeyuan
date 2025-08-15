import { useState, useEffect } from 'react'
import { getArticleList } from '@/apis/article'

const useArticleList = () => {
  const [articleList, setArticleList] = useState([])
  const [total, setTotal] = useState(0)
  useEffect(() => {
    const Getarticlelist = async () => {
      const res = await getArticleList()
      console.log('articleList', res)
      setArticleList(res.data.results)
      setTotal(res.data.total_count)
    }
    Getarticlelist()
  }, [])
  return { articleList, total }
}

export default useArticleList
