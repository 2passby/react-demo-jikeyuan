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
  message,
} from 'antd'
import { PlusOutlined } from '@ant-design/icons'
import { Link, useSearchParams } from 'react-router-dom'
import './index.scss'
import { getChannelList } from '@/apis/channel'

import { useEffect, useState, useRef } from 'react'
import ReactQuill from 'react-quill'
import 'react-quill/dist/quill.snow.css'
import { publishArticle, getArticleDetail, editArticle } from '@/apis/article'
import useChannel from '@/hooks/useChannel'
// import useRebackInfo from '@/hooks/useRebackInfo'
const { Option } = Select

const Publish = () => {
  const [type, setType] = useState(0)
  const [imagesList, setImagesList] = useState([])
  const [fileList, setFileList] = useState([])
  const [params] = useSearchParams()
  let cacheList = useRef([])
  let articleRef = useRef(null)

  const { channelList } = useChannel()
  useEffect(() => {
    const id = params.get('id')
    const Getinfo = async () => {
      const res = await getArticleDetail(id)
      console.log('reback-info', res.data)
      console.log('res.data.cover', res.data.cover.type)

      if (articleRef.current)
        articleRef.current.setFieldsValue({
          ...res.data,
          type: res.data.cover.type,
        })
      setImagesList(res.data.cover.images.map((url) => url)) // 封面list
      setFileList(res.data.cover.images.map((url) => ({ url }))) // 封面list
      setType(res.data.cover.type)
      cacheList.current = res.data.cover.images.map((url) => ({ url }))
    }
    if (id) Getinfo()
  }, [articleRef, params])
  const submitForm = async (value) => {
    const { channel_id, content, title } = value
    const id = params.get('id')
    alert(id)
    if (!id) {
      try {
        await publishArticle({
          title,
          content,
          channel_id,
          cover: {
            type: type,
            images: imagesList,
          },
        })
        message.success('发布成功')
      } catch (err) {
        message.error(err.message)
      }
    } else {
      try {
        await editArticle(id, {
          title,
          content,
          channel_id,
          cover: {
            type: type,
            images: imagesList,
          },
        })
        message.success('修改成功')
      } catch (err) {
        message.error(err.message)
      }
    }

    articleRef.current.resetFields()
  }
  const changeType = (e) => {
    console.log('cacheList', cacheList.current)
    if (e.target.value === 1) {
      const list = cacheList.current[0] ? [cacheList.current[0]] : []
      setFileList(list)
    } else {
      setFileList(cacheList.current)
    }

    setType(e.target.value)
  }
  const onUploadChange = (info) => {
    setFileList(info.fileList)
    cacheList.current = info.fileList
    console.log('cacheList', cacheList.current)
    if (info.file.status === 'done') {
      // console.log('info', info)
      const newimgs = info.fileList.map((item) => {
        if (item.response) {
          return item.response.data.url
        }
        return item.url
      })

      setImagesList(newimgs)
      // console.log('上传成功', newimgs)
    }
  }
  return (
    <div className='publish'>
      <Card
        title={
          <Breadcrumb
            items={[
              { title: <Link to={'/'}>首页</Link> },
              { title: params.get('id') ? '编辑文章' : '发布文章' },
            ]}
          />
        }
      >
        <Form
          ref={articleRef}
          labelCol={{ span: 4 }}
          wrapperCol={{ span: 16 }}
          initialValues={{ type: type ? type : 0 }}
          onFinish={submitForm}
        >
          <Form.Item
            label='标题'
            name='title'
            rules={[{ required: true, message: '请输入文章标题' }]}
          >
            <Input placeholder='请输入文章标题' style={{ width: 400 }} />
          </Form.Item>
          <Form.Item
            label='频道'
            name='channel_id'
            rules={[{ required: true, message: '请选择文章频道' }]}
          >
            <Select placeholder='请选择文章频道' style={{ width: 400 }}>
              {channelList.map((item) => (
                <Option key={item.id} value={item.id}>
                  {item.name}
                </Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item label='封面'>
            <Form.Item name='type'>
              <Radio.Group onChange={changeType}>
                <Radio value={1}>单图</Radio>
                <Radio value={3}>三图</Radio>
                <Radio value={0}>无图</Radio>
              </Radio.Group>
            </Form.Item>
            {type > 0 && (
              <Upload
                listType='picture-card'
                showUploadList
                fileList={fileList}
                name='image'
                action={'http://geek.itheima.net/v1_0/upload'}
                onChange={onUploadChange}
                maxCount={type}
              >
                <div style={{ marginTop: 8 }}>
                  <PlusOutlined />
                </div>
              </Upload>
            )}
          </Form.Item>
          <Form.Item
            label='内容'
            name='content'
            rules={[{ required: true, message: '请输入文章内容' }]}
          >
            <ReactQuill
              className='publish-quill'
              theme='snow'
              placeholder='请输入文章内容'
            />
          </Form.Item>

          <Form.Item wrapperCol={{ offset: 4 }}>
            <Space>
              <Button size='large' type='primary' htmlType='submit'>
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
