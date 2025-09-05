import { useEffect } from 'react';
import './index.css';

/* 模拟Antd组件库的Card组件。CSS在新版浏览器中支持嵌套语法！！ */
const callback = (e: any) => {
  console.log('myClick事件触发了! ', e.params);
};
export default function Card(){
  useEffect(() => {
    window.addEventListener('myClick', callback);
    return () => {
      window.removeEventListener('myClick', callback);
    };
  }, []);
  return (
    <div className="card">
      <header>
        <div>标题</div>
        <div>副标题</div>
      </header>
      <main>
        <div>内容</div>
      </main>
      <footer>
        <button>确认</button>
        <button>取消</button>
      </footer>
    </div>
  )
}