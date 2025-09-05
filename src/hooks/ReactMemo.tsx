import React, { useState } from "react";
import './App.css';

interface User{
  name: string;
  age: number;
  email: string;
}
interface CardProps{
  user: User;
}

// 不使用React.memo时，父组件中的输入框每次变化都会造成Card组件重新渲染
// 使用React.memo时，父组件中的输入框每次变化，Card组件会先判断props是否相等（浅比较，看内存地址），如果相等则不会重新渲染
const Card = React.memo(({ user }: CardProps) => {
  console.log('render Card组件');
  const styles = {
    backgroundColor: 'lightblue',
    padding: '20px',
    borderRadius: '10px',
    margin: '10px'
  }
  return (
    <div style={styles}>
      <h2>子组件</h2>
      <p>姓名：{user.name}</p>
      <p>年龄：{user.age}</p>
      <p>邮箱：{user.email}</p>
    </div>
  )
});

function App(){
  const [user, setUser] = useState<User>({
    name: 'wsy',
    age: 18,
    email: 'shuyang@alu.ncu.edu.cn'
  });
  const [search, setSearch] = useState('');
  return (
    <div className="App">
      <h1>App</h1>
      <input type="text" placeholder="请输入搜索内容..." value={search} onChange={(e) => setSearch(e.target.value)} />
      <button onClick={() => setUser({...user, name: 'www'})}>更新User</button>
      <Card user={user}/>
    </div>
  )
}
export default App;