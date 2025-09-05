import {Menu as AntdMenu} from 'antd';
import {AppstoreOutlined} from '@ant-design/icons';
import type {MenuProps} from 'antd';
import { useNavigate } from 'react-router';

const menuItems = [{
  key: '/home', //如果父路由不是/，而是index开头，则子路由的path需要加上父路由的path。
  label: 'Home',
  icon: <AppstoreOutlined />
},{
  key: '/about', //如果父路由是/开头，则子路由写/about即可。
  label: 'About',
  icon: <AppstoreOutlined />
}];
export default function Menu(){
  const navigate = useNavigate(); //编程式导航
  const handleClick: MenuProps['onClick'] = (e) => {
    navigate(e.key);
  }
  return (
    <AntdMenu onClick={handleClick} style={{height: '100vh'}} items={menuItems}/>
  )
}