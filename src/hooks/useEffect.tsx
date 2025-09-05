import { useState, useEffect } from "react";
import './App.css';

/* 
  练习一个真实的用户信息获取案例，通过id获取用户信息，并且当id发生改变时，会获取新的用户信息。
*/
interface UserData {
   name: string;
   email: string;
   username: string;
   phone: string;
   website: string;
}
function App(){
  const [userId, setUserId] = useState(1);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>('');

  useEffect(() => {
    setLoading(true);
    const fetchUserData = async () => {
      try {
        //https://jsonplaceholder.typicode.com/users 是免费的api接口，可以直接使用
        const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
        if(!res.ok){
          throw new Error('网络响应不正常！');
        }
        const data = await res.json();
        setUserData(data);
        setError(null); //清除之前的错误
      }catch(err){
        if(err instanceof Error){
          setError(err.message);
        }else{
          setError('未知错误！');
        }
      }finally{
        setLoading(false);
      }
    }
    fetchUserData();
  }, [userId]);

  return (
    <div className="App">
      <h1>用户信息应用</h1>
      <div>
        <label htmlFor="userId">用户ID：</label>
        <input type="number" id="userId" value={userId} onChange={(e) => setUserId(Number(e.target.value))} min={1} max={10}/>
      </div>
      {loading && <p>加载中...</p>}
      {error && <p style={{color: 'red'}}>错误：{error}</p>}
      {
        userData && (
          <div>
            <h2>用户信息</h2>
            <p>姓名：{userData.name}</p>
            <p>昵称：{userData.username}</p>
            <p>邮箱：{userData.email}</p>
            <p>电话：{userData.phone}</p>
            <p>网址：{userData.website}</p>
          </div>
        )
      }
    </div>
  )
}
export default App;