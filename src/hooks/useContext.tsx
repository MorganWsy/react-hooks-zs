import React, { useState, useContext } from "react";
import './App.css';

interface ThemeContextType {
  theme: string;
  setTheme: (theme: string) => void;
}
// 创建一个上下文
const ThemeContext = React.createContext<ThemeContextType>({} as ThemeContextType);
const Child = () => {
  const themeCtx = useContext(ThemeContext);
  const styles = {
    backgroundColor: themeCtx.theme === 'light' ? '#fff' : '#333',
    color: themeCtx.theme === 'light' ? '#333' : '#fff',
    width: '200px',
    height: '200px',
    border: '1px solid #bfa'
  }
  return (
    <div style={styles}>
      子组件
    </div>
  )
}
const Parent = () => {
  const themeCtx = useContext(ThemeContext);
  const styles = {
    backgroundColor: themeCtx.theme === 'light' ? '#fff' : '#333',
    color: themeCtx.theme === 'light' ? '#333' : '#fff',
    width: '200px',
    height: '200px',
    border: '1px solid #bfa'
  }
  return (
    <>
      <div style={styles}>
        父组件
      </div>  
      <Child />
    </>
  )
}
function App(){
  const [theme, setTheme] = useState('light');
  return (
    <>
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>切换主题</button>
      <h3>当前主题：{theme}</h3>
      {/* React18 */}
      {/* <ThemeContext.Provider value={{theme, setTheme}}>
        <Parent />
      </ThemeContext.Provider> */}
      {/* React19 */}
      <ThemeContext value={{theme, setTheme}}>
        <Parent />
      </ThemeContext>
    </>
  )
}
export default App;