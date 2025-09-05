import { createBrowserRouter } from "react-router";
import Home from "../pages/Home";
import About from "../pages/About";
import Layout from "../pages";

// const router = createBrowserRouter([
  // { //嵌套路由1
  //   path: '/index', // 默认是/，如果不是，则子路由的path需要加上父路由的path
  //   Component: Layout,
  //   children: [{
  //     path: '/index/home',
  //     Component: Home,
  //   }, {
  //     path: '/index/about',
  //     Component: About,
  //   }]
  // },
  // { //嵌套路由2
  //   path: '/',
  //   Component: Layout,
  //   children: [{
  //     path: 'home',
  //     Component: Home,
  //   }, {
  //     path: 'about',
  //     Component: About,
  //   }]
  // },
  // { //索引路由：索引路由使用index: true来定义，作为父路由的默认子路由。
  //   path: '/index',
  //   Component: Layout,
  //   children: [{
  //     index: true, // 默认子路由，此时访问/index，会自动跳转到Home组件
  //     // path: '/index/home',
  //     Component: Home,
  //   }, {
  //     path: '/index/about',
  //     Component: About,
  //   }]
  // },
  // { //布局路由：父路由可以省略 path，这样不会向URL添加额外的路径
  //   // path: '/index', 
  //   Component: Layout, //无法访问http://localhost:5173/
  //   children: [{
  //     path: '/home', //http://localhost:5173/home
  //     Component: Home,
  //   }, {
  //     path: '/about',
  //     Component: About,
  //   }]
  // },
  // { //前缀路由只设置path属性而不设置Component属性，用于给一组路由添加统一的路径前缀。
  //   path: '/index', //访问该path，不报错但无内容
  //   //Component: Layout, //可省略
  //   children: [
  //     {
  //       path: 'home', //http://localhost:5173/index/home
  //       Component: Home,
  //     },
  //     {
  //       path: 'about',
  //       Component: About,
  //     },
  //   ]
  // },
// ]);

// 演示懒加载
// 模拟异步请求
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
// const router = createBrowserRouter([
//   {
//     path: '/',
//     Component: Layout,
//     children: [{
//       path: 'about',
//       lazy: async () => {
//         // 模拟异步请求
//         await sleep(2000);
//         // 异步导入组件
//         const Component = await import('../pages/About');
//         return { Component: Component.default };
//       },
//     },{
//       path: 'home',
//       Component: Home
//     }]
//   }
// ]);

// 演示loader函数的用法：请求数据
// const router = createBrowserRouter([
//   {
//     path: '/',
//     Component: Layout,
//     children: [{
//       path: 'about',
//       Component: About,
//       loader: async () => {
//         await sleep(2000);
//         const res = await fetch('https://jsonplaceholder.typicode.com/users');
//         return {
//           data: await res.json(),
//           message: 'success'
//         }
//       }
//     },{
//       path: 'home',
//       Component: Home
//     }]
//   }
// ]);

// 演示action函数的用法：表单提交、修改、删除等操作
const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [{
      path: 'home',
      Component: Home,
      loader: async () => {
        const res = await fetch('https://jsonplaceholder.typicode.com/users');
        console.log(await res.json());
        if(res.ok){
          return {
            data: await res.json(),
            message: 'success'
          }
        }else{
          return {
            data: null,
            message: 'fail'
          }
        }
      },
      action: async ({request}) => {
        // const formData = await request.formData(); //报错，Antd不适配react19，无法获取表单格式的数据
        const formData = await request.json(); //获取表单数据，需要和useSubmit钩子的编码格式一致
        console.log(formData);
        
        // 发送post请求
        const res = await fetch('https://jsonplaceholder.typicode.com/users', {
          method: 'POST',
          body: JSON.stringify({
            id: 111,
            name: formData.name,
            email: formData.email,
          }),
          headers: {
            'Content-type': 'application/json; charset=UTF-8',
          },
        });
        // 请求成功后，会向数据库添加一条数据，再自动调用loader函数，获取一次数据，呈现到页面上，不需要我们手动刷新数据了（这个测试接口不能提交数据）
        if(res.ok){
          return {
            data: await res.json(),
            message: 'success',
          };
        }else{
          return {
            data: await res.json(),
            message: 'fail',
          };
        }
      }
    },{
      path: 'about',
      Component: About,
      loader: async () => {
        const res = await fetch('https://jsonplaceholder.typicode.com/users');
        return {
          data: await res.json(),
          message: 'success'
        }
      }
    }]
  }
]);

export default router;



