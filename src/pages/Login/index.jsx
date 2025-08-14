import './index.scss'
import { Card, Form, Input, Button } from 'antd'
import logo from '@/assets/logo.png'
import { LoginApi } from '@/apis/login'
import useUserinfoStore from '@/store/user'
import { useNavigate } from 'react-router-dom'
const Login = () => {
  const { token, setToken } = useUserinfoStore()
  const navigate = useNavigate()
  const onFinish = async (formdata) => {
    const {
      data: {
        data: { token },
      },
    } = await LoginApi({
      mobile: formdata.username,
      code: formdata.password,
    })
    setToken(token)
    console.log(useUserinfoStore.getState())
    navigate('/home')
  }
  const formRules = {
    username: [
      { required: true, message: '请输入手机号' },
      { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号' },
    ],
    password: [
      { required: true, message: '请输入密码' },
      { pattern: /^[a-zA-Z0-9]{6,12}$/, message: '请输入6-12位字母或数字' },
    ],
  }
  return (
    <div className='login'>
      <Card className='login-container'>
        <img className='login-logo' src={logo} alt='' />
        {/* 登录表单 */}
        <Form onFinish={onFinish} validateTrigger={['onBlur', 'onChange']}>
          <Form.Item name='username' label='账号' rules={formRules.username}>
            <Input size='large' placeholder='请输入手机号' />
          </Form.Item>
          <Form.Item name='password' label='密码' rules={formRules.password}>
            <Input size='large' placeholder='请输入验证码' />
          </Form.Item>
          <Form.Item>
            <Button type='primary' htmlType='submit' size='large' block>
              登录
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  )
}

export default Login
