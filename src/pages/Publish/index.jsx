import {
  Card,
  Breadcrumb,
  Form,
  Button,
  Radio,
  Input,
  Upload,
  Space,
  Select,
  message
} from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import { Link } from 'react-router-dom'
import './index.scss'
import { getChannelList } from '@/apis/channel'
import { useEffect,useState } from 'react'
import ReactQuill from 'react-quill'
import 'react-quill/dist/quill.snow.css'
import { publishArticle } from '@/apis/article'
const { Option } = Select

const Publish = () => {
  const [channelList,setChannelList] = useState([])
  useEffect(()=>{
    const getchannelInfo = async ()=>{
        const res = await getChannelList()
        console.log('channel',res)
        setChannelList(res.data.channels)
    }
    getchannelInfo()
  },[])
  const submitForm =  async (value)=>{
    const {channel_id,content,title} = value
   try{
     const res = await publishArticle({
      title,
      content,
      channel_id,
      cover:{
        type:0,
        images:[]
      },
    })
    message.success('发布成功')
   }catch(err){
    message.error(err.message)
   }

   

  }
  return (
    <div className="publish">
      <Card
        title={
          <Breadcrumb items={[
            { title: <Link to={'/'}>首页</Link> },
            { title: '发布文章' },
          ]}
          />
        }
      >
        <Form
          labelCol={{ span: 4 }}
          wrapperCol={{ span: 16 }}
          initialValues={{ type: 1 }}
          onFinish={submitForm}
        >
          <Form.Item
            label="标题"
            name="title"
            rules={[{ required: true, message: '请输入文章标题' }]}
          >
            <Input placeholder="请输入文章标题" style={{ width: 400 }} />
          </Form.Item>
          <Form.Item
            label="频道"
            name="channel_id"
            rules={[{ required: true, message: '请选择文章频道' }]}
          >
            <Select placeholder="请选择文章频道" style={{ width: 400 }}>
              {channelList.map((item)=><Option key={item.id} value={item.id}>{item.name}</Option>)}
            </Select>
          </Form.Item>
          <Form.Item
            label="内容"
            name="content"
            rules={[{ required: true, message: '请输入文章内容' }]}
          >
          <ReactQuill
          className="publish-quill"
          theme="snow"
          placeholder="请输入文章内容"
        />

          </Form.Item>

          <Form.Item wrapperCol={{ offset: 4 }}>
            <Space>
              <Button size="large" type="primary" htmlType="submit">
                发布文章
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </div>
  )
}

export default Publish