import { useEffect } from 'react'
import { getArticleDetail } from '@/apis/article'
const useRebackInfo = (id, forminstance) => {
  useEffect(() => {
    const Getinfo = async () => {
      const res = await getArticleDetail(id)
      console.log('reback-info', res.data)
     
      if (forminstance) forminstance.setFieldsValue(res.data)
    }
    if (id) Getinfo()
  }, [id, forminstance])
}

export default useRebackInfo
