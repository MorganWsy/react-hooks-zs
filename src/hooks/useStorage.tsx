import { useSyncExternalStore } from "react";
/* 
  useSyncExternalStore 是 React18 引入的一个 Hook，用于从外部存储（例如状态管理库、浏览器API等）获取状态并在组件中同步显示。这对于需要跟踪外部状态的应用非常有用。
  - 场景
    - 订阅外部 store 例如redux,Zustand
    - 订阅浏览器API 例如online,storage,location
    - 抽离逻辑，编写自定义hooks
    - 服务端渲染支持
  - 用法：const res = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot?)
    - subscribe：用来订阅数据源的变化，接收一个回调函数，在数据源更新时调用该回调函数。
    - getSnapshot：获取当前数据源的快照（即当前状态）。
    - getServerSnapshot?：在服务器端渲染时用来获取数据源的快照。
  - 返回值：res的当前快照，可以在你的渲染逻辑中使用
*/
/* const subscribe = (callback: () => void) => {
  // 订阅
  callback() 
  return () => { 
    // 取消订阅
  }
}
const getSnapshot = () => {
  return data
}
const res = useSyncExternalStore(subscribe, getSnapshot) 
*/

/* 
1. 订阅浏览器Api 实现自定义hook(useStorage)
- 我们实现一个useStorage Hook，用于订阅 localStorage 数据。这样做的好处是，我们可以确保组件在 localStorage 数据发生变化时，自动更新同步。
- 我们将创建一个 useStorage Hook，能够存储数据到 localStorage，并在不同浏览器标签页之间同步这些状态。此 Hook 接收一个键值参数用于存储数据的键名，还可以接收一个默认值用于在无数据时的初始化。 
*/
const useStorage = (key: string, defaultValue?: unknown) => {
  const subscribe = (callback: () => void) => {
    // 订阅
    window.addEventListener('storage', (e) => {
      console.log('storage event', e);
      callback();
    });
    return () => {
      // 取消订阅
      window.removeEventListener('storage', callback);
    }
  }

  const getSnapshot = () => {
    // localStorage中的值是JSON字符串，需要解析
    const storedValue = localStorage.getItem(key);
    return storedValue ? JSON.parse(storedValue) : defaultValue;
  }
  //暴露出去的方法 
  const setStorage = (value: unknown) => {
    localStorage.setItem(key, JSON.stringify(value));
    // 手动触发订阅回调
    window.dispatchEvent(new Event('storage'));
  }
  const res = useSyncExternalStore(subscribe, getSnapshot);
  return [res, setStorage] as const; // as const 返回一个元组，第一个元素是当前值，第二个元素是设置值的函数
}
export default useStorage;


/* 
  在 App.tsx 中，我们可以直接使用 useStorage，来实现一个简单的计数器。值会存储在 localStorage 中，并且在刷新或其他标签页修改数据时自动更新。
  - 效果：
    - 值的持久化：点击按钮增加 val，页面刷新后依然会保留最新值。
    - 跨标签页同步：在多个标签页打开该应用时，任意一个标签页修改 val，其他标签页会实时更新，保持同步状态。
*/
/* 
import useStorage from "./hooks/useStorage";
import "./App.css";
function App(){
  const [val, setVal] = useStorage('data', 0);

  return (
    <>
      <h3>{val}</h3>
      <button onClick={() => setVal(val + 1)}>+1</button>
    </>
  )
}
export default App;
*/