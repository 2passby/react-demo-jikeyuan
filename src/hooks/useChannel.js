import { useState, useEffect } from 'react'
import { getChannelList } from '@/apis/channel'
const useChannel = () => {
  const [channelList, setChannelList] = useState([])
  useEffect(() => {
    const getchannelInfo = async () => {
      const res = await getChannelList()
      console.log('channel', res)
      setChannelList(res.data.channels)
    }
    getchannelInfo()
  }, [])
  return { channelList }
}

export default useChannel
