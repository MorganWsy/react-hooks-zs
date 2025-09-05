/* 封装1个高阶组件，实现为组件添加权限识别功能。 */
enum Role {
  ADMIN = 'admin',
  USER = 'user',
}
const withAuthorization = <P extends {}>(role: Role) => (Component: React.ComponentType<P>) => {
  // 判断是否具有权限
  const isAuthorized = (role: Role) => {
    return role === Role.ADMIN;
  }
  return (props: P) => {
    if(isAuthorized(role)){
      // 如果是管理员，则渲染原始组件。记得透传props。
      return <Component {...props} />
    }else{
      return <h2>抱歉，您没有权限访问该页面。</h2>
    }
  }
}

const AdminPage = withAuthorization(Role.ADMIN)((props: any) => {
  return (
    <div>
      <h1>管理员页面</h1>
      <p>内容：{props.name}</p>
    </div>
  )
});
// 原始组件应该显示“用户页面”，但由于没有权限，因此显示的是“抱歉，您没有权限访问该页面。”
const UserPage = withAuthorization(Role.USER)((props: any) => {
  return (
    <div>
      <h1>用户页面</h1>
      <p>内容：{props.name}</p>
    </div>
  )
});

export {
  AdminPage,
  UserPage
}

// import React from "react";
// import { AdminPage, UserPage } from "./components/withAuthorization";
// import "./App.css";
// export default function App() { 
//   return (
//     <>
//       <h1>HOC</h1>
//       <AdminPage name="admin"/>
//       <UserPage name="user"/>
//     </>
//   )
// }
