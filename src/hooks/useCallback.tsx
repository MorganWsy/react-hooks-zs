import React, { useCallback, useState } from "react";

/* 案例1: 验证函数式组件中的函数会在组件重新渲染时重新创建。 */
/* const fncMap = new WeakMap();
let count = 1;
function App() {
  console.log('App render');
  const [search, setSearch] = useState('');
  // const changeSearch = (e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value);
  // 使用useCallback缓存函数，避免每次组件重新渲染时，函数重新创建
  const changeSearch = useCallback((e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value), []);

  // 组件挂载时，fncMap中没有changeSearch，则创建并保持1个key为changeSearch，值为1。
  // 组件重新渲染时，changeSearch被重新创建（内存地址不同），因此fncMap中没有changeSearch函数，此时创建并保存1个key为changeSearch，值+1。
  if(!fncMap.has(changeSearch)){
    fncMap.set(changeSearch, count++);
  }
  console.log('changeSearch数量: ', fncMap.get(changeSearch));
  return (
    <div className="App">
      <h1>App</h1>
      <input type="text" placeholder="请输入搜索内容..." value={search} onChange={changeSearch} />
      
    </div>
  )
}
export default App; */


/* 案例2: 向子组件传递函数 */
const Child = React.memo(({ user, callback }: { user: { name: string; age: number }; callback: () => void }) => {
  console.log("Render Child");
  const styles = {
    color: "red",
    fontSize: "20px"
  };
  return (
    <div style={styles}>
      <div>{user.name}</div>
      <div>{user.age}</div>
      <button onClick={callback}>callback</button>
    </div>
  );
});

const App: React.FC = () => {
  const [search, setSearch] = useState("");
  const [user, setUser] = useState({
    name: "John",
    age: 20
  });
  // const childCallback = () => {
  //   console.log("callback 执行了");
  // };
  const childCallback = useCallback(() => {
    console.log("callback 执行了");
  }, []);
  return (
    <>
      <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} />
      <Child callback={childCallback} user={user} />
    </>
  );
};
export default App;
