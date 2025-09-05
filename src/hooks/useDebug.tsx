import { useState, useDebugValue } from "react";
import "./App.css";
/* 
  (^| ) 匹配Cookie名称的起始位置：
    ^ 表示字符串的开始
    | 是"或"操作符
    (空格) 表示字面空格字符
    这部分确保Cookie名称前面要么是字符串开头，要么是空格。
  ${name} 动态插入要查找的Cookie名称。这是函数参数中传入的Cookie名称
  
  = 匹配等号字符
    Cookie的键值对通过等号连接

  ([^;]+) - 匹配并捕获Cookie值
    () 创建捕获组，用于提取匹配的值
    [^;]+ 匹配一个或多个非分号字符
    因为Cookie之间用分号分隔，所以值不会包含分号
*/
const useCookie = (name: string, initialValue: string = '') => {
  const getCookie = () => {
    // 匹配Cookie。例如：theme=dark; username=john_doe; lang=en
    const match = document.cookie.match(new RegExp(`(^| )${name}=([^;]+)`));
    return match ? match[2] : initialValue; //返回第二个捕获组的内容，即圆括号里的内容
  }
  const [cookie, setCookie] = useState(getCookie());
  // 用于更新或创建新的cookie
  const updateCookie = (value: string, options?: any) => {
    document.cookie = `${name}=${value};${options}`;
    setCookie(value);
  }
  //浏览器没有提供删除cookie的API，一般会设置cookie过期时间来实现相同的目的
  const deleteCookie = () => {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC`;
    setCookie(initialValue);
  }
  useDebugValue(cookie, (value) => `${name}: ${value}`);
  return [cookie, updateCookie, deleteCookie] as const;
}
function App(){
  const [cookie, updateCookie, deleteCookie] = useCookie('username', 'Wsy');
  return (
    <div>
      <h2>Cookie: {cookie}</h2>
      <button onClick={() => updateCookie('www')}>更新Cookie</button>
      <button onClick={() => deleteCookie()}>删除Cookie</button>
    </div>
  )
}
export default App;