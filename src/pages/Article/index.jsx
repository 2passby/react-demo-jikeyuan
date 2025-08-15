import { Link } from 'react-router-dom'
import {
  Card,
  Breadcrumb,
  Form,
  Button,
  Radio,
  DatePicker,
  Select,
  Table,
  Tag,
  Space,
  Popconfirm,
} from 'antd'
import { EditOutlined, DeleteOutlined } from '@ant-design/icons'
import locale from 'antd/es/date-picker/locale/zh_CN'
import useChannel from '@/hooks/useChannel'
import useArticleList from '@/hooks/useArticleList'
import { deleteArticle } from '@/apis/article'
import { useState } from 'react'
import { message } from 'antd'
import { useNavigate } from 'react-router-dom'
const { Option } = Select
const { RangePicker } = DatePicker

const Article = () => {
  const navigate = useNavigate()
  const { channelList } = useChannel()
  const [formdata, setFormdata] = useState({
    status: '',
    channel_id: '',
    begin_pubdate: '',
    end_pubdate: '',
    page: '',
    per_page: '',
  })
  const { articleList, total } = useArticleList(formdata)
  const img404 = 'src/assets/error.png'
  const Formsubmit = (data) => {
    console.log('data', data)
    setFormdata((formdata) => ({
      ...formdata,
      channel_id: data.channel_id,
      status: data.status,
      begin_pubdate: data.date ? data.date[0].format('YYYY-MM-DD') : '',
      end_pubdate: data.date ? data.date[1].format('YYYY-MM-DD') : '',
      page: '1',
      per_page: '10',
    }))
  }

  const pageChange = (page) => {
    setFormdata((formdata) => ({
      ...formdata,
      page,
    }))
  }
  const delte = async (data) => {
    await deleteArticle(data.id)
    message.success('删除成功')
    setFormdata((formdata) => ({
      ...formdata,
    }))
  }
  // 准备列数据
  const columns = [
    {
      title: '封面',
      dataIndex: 'cover',
      width: 120,
      render: (cover) => {
        return (
          <img src={cover.images[0] || img404} width={80} height={60} alt='' />
        )
      },
    },
    {
      title: '标题',
      dataIndex: 'title',
      width: 220,
    },
    {
      title: '状态',
      dataIndex: 'status',
      render: (data) =>
        data === 1 ? (
          <Tag color='red'>审核中</Tag>
        ) : (
          <Tag color='green'>审核通过</Tag>
        ),
    },
    {
      title: '发布时间',
      dataIndex: 'pubdate',
    },
    {
      title: '阅读数',
      dataIndex: 'read_count',
    },
    {
      title: '评论数',
      dataIndex: 'comment_count',
    },
    {
      title: '点赞数',
      dataIndex: 'like_count',
    },
    {
      title: '操作',
      render: (_, data) => {
        return (
          <Space size='middle'>
            <Button
              type='primary'
              shape='circle'
              icon={<EditOutlined />}
              onClick={() => navigate(`/publish?id=${data.id}`)}
            />
            <Popconfirm title='确认删除吗？' onConfirm={() => delte(data)}>
              <Button
                danger
                type='primary'
                shape='circle'
                icon={<DeleteOutlined />}
              />
            </Popconfirm>
          </Space>
        )
      },
    },
  ]

  return (
    <div>
      <Card
        title={
          <Breadcrumb
            items={[
              { title: <Link to={'/'}>首页</Link> },
              { title: '文章列表' },
            ]}
          />
        }
        style={{ marginBottom: 20 }}
      >
        <Form initialValues={{ status: '' }} onFinish={Formsubmit}>
          <Form.Item label='状态' name='status'>
            <Radio.Group>
              <Radio value={''}>全部</Radio>
              <Radio value={0}>草稿</Radio>
              <Radio value={1}>审核中</Radio>
              <Radio value={2}>审核通过</Radio>
            </Radio.Group>
          </Form.Item>

          <Form.Item label='频道' name='channel_id'>
            <Select placeholder='请选择文章频道' style={{ width: 160 }}>
              {channelList.map((item) => (
                <Option key={item.id} value={item.id}>
                  {item.name}
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item label='日期' name='date'>
            {/* 传入locale属性 控制中文显示*/}
            <RangePicker locale={locale}></RangePicker>
          </Form.Item>

          <Form.Item>
            <Button type='primary' htmlType='submit' style={{ marginLeft: 40 }}>
              筛选
            </Button>
          </Form.Item>
        </Form>
      </Card>
      <Card>
        <div>
          {/*        */}
          <Card title={`根据筛选条件共查询到 ${total} 条结果：`}>
            <Table rowKey='id' columns={columns} dataSource={articleList} />
          </Card>
        </div>
      </Card>
    </div>
  )
}

export default Article
