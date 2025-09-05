// 布局页面，实现所有页面组件的串联
import Header from "./Header";
import Content from "./Content";
import Menu from "./Menu";
import {Layout as AntdLayout} from "antd";

export default function Layout(){
  return (
    <AntdLayout>
      <AntdLayout.Sider>
        <Menu />
      </AntdLayout.Sider>
      <AntdLayout>
        <Header />
        <AntdLayout.Content>
          <Content />
        </AntdLayout.Content>
      </AntdLayout>
    </AntdLayout>
  )
}