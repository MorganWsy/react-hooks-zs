import { NavLink, useLoaderData } from 'react-router';
/* 演示useLoaderData钩子，获取数据并渲染 */
interface Address {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: {
    lat: string;
    lng: string;
  };
}
interface ResponseData {
  data: Array<{id: number, name: string, address: Address, email: string}>;
  message: string;
}
const About: React.FC = () => {
  const {data, message} = useLoaderData() as ResponseData;
  return (
    <div>
      <h2>我是About组件</h2>
      {/* 路由跳转 */}
      <NavLink to="/home">跳转至Home</NavLink>
      {
        message === 'success' ? data.map((item) => {
          return (
            <div key={item.id}>
              <p>{item.name}</p>
              <p>{item.address.street}</p>
              <p>{item.email}</p>
            </div>
          );
        }) : null
      }
    </div>
  );
};
export default About;