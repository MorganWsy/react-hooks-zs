import { NavLink, useLoaderData, useSubmit } from "react-router";
import { Card, Form, Input, Button } from 'antd';
/* 演示useSubmit钩子 */
const Home: React.FC = () => {
  const submit = useSubmit();
  const {data} = useLoaderData();
  //通过onFinish提交给action，再发送请求
  const onFinish = (values: any) => {
    //values对应表单的数据
    submit(values, {
      method: 'post',
      encType: 'application/json' //编码格式，默认格式是multipart/form-data
      // encType: 'multipart/form-data'
    })
  }
  return (
    <Card>
      <h2>我是Home组件</h2>
      <NavLink to='/about'>跳转至About</NavLink>
      <Form onFinish={onFinish}>
        <Form.Item name='name' label='姓名'>
          <Input />
        </Form.Item>
        <Form.Item name='email' label='邮箱'>
          <Input />
        </Form.Item>
        <Button type="primary" htmlType="submit">提交</Button>
      </Form>
      {
        data.map((item: any) => {
          return <div key={item.id}>{item.name}--{item.email}</div>
        })
      }
    </Card>
  );
}
export default Home;