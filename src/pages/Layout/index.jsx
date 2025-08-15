import { Layout, Menu, Popconfirm } from 'antd'
import {
  HomeOutlined,
  DiffOutlined,
  EditOutlined,
  LogoutOutlined,
} from '@ant-design/icons'
import './index.scss'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { getUserinfo } from '@/apis/user'
import useUserinfoStore from '@/store/user'
import { message } from 'antd'
const { Header, Sider } = Layout

const items = [
  {
    label: '首页',
    key: '/',
    icon: <HomeOutlined />,
  },
  {
    label: '文章管理',
    key: '/article',
    icon: <DiffOutlined />,
  },
  {
    label: '创建文章',
    key: '/publish',
    icon: <EditOutlined />,
  },
]

const GeekLayout = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { userinfo, setUserinfo, setToken } = useUserinfoStore()
  let selectKeys = [location.pathname]
  const menuSelect = (obj) => {
    console.log('key', obj.key)
    navigate(obj.key)
  }
  const confirmLogout = () => {
    setToken('')
    setUserinfo({})
    navigate('/login')
    message.success('退出成功')
  }
  useEffect(() => {
    const getinfo = async () => {
      const info = await getUserinfo()
      console.log('info', info)
      setUserinfo(info.data)
      return info.data
    }
    getinfo()
  }, [setUserinfo])
  return (
    <Layout>
      <Header className='header'>
        <div className='logo'>
          <img src='src/assets/logo.png' alt='' />
        </div>
        <div className='user-info'>
          <img
            src={userinfo.photo}
            alt=''
            style={{ width: '30px', height: '30px', borderRadius: '20px' }}
          />
          <span className='user-name'>{userinfo.name}</span>
          <span className='user-logout'>
            <Popconfirm
              title='是否确认退出？'
              okText='退出'
              cancelText='取消'
              onConfirm={confirmLogout}
            >
              <LogoutOutlined /> 退出
            </Popconfirm>
          </span>
        </div>
      </Header>
      <Layout>
        <Sider width={200} className='site-layout-background'>
          <Menu
            mode='inline'
            theme='dark'
            onSelect={menuSelect}
            selectedKeys={selectKeys}
            items={items}
            style={{ height: '100%', borderRight: 0 }}
          ></Menu>
        </Sider>
        <Layout className='layout-content' style={{ padding: 20 }}>
          <Outlet />
        </Layout>
      </Layout>
    </Layout>
  )
}
export default GeekLayout
