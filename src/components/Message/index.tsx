import { createRoot, type Root } from 'react-dom/client'
import './index.css'

/* 访Antd库的Message组件。 */
interface MessageProps {
  message: string;
}
interface Item{
  root: Root;
  container: HTMLElement
}
export default function Message({ message }: MessageProps){
  return (
    <div className='message'> 
      {message}
    </div>
  )
}

const quene: Item[] = [];
window.onShowMessage = (message: string, timeout: number = 2000) => { 
  const container = document.createElement('div');
  container.className = 'message';
  // 第一次添加Message组件的时候，quene.lengt为0，因此需要加个10px，设置top为10px
  container.style.top = `${quene.length * 50 + 10}px`;
  document.body.appendChild(container);
  const root = createRoot(container);
  root.render(<Message message={message} />)
  quene.push({
    container,
    root
  });

  setTimeout(() => {
    // 查找对应的item，进行卸载删除
    const item = quene.find(item => item.container === container)!;
    // 卸载Message组件
    item.root.unmount();
    // 删除对应的dom元素
    document.body.removeChild(item.container);
    // 移除对应的item
    quene.splice(quene.indexOf(item), 1);
  }, timeout);
}

declare global {
  interface Window {
    onShowMessage: (message: string, timeout: number) => void;
  }
}


// import Card from "./components/Card";
// import "./App.css";
// function App() { 
//   return (
//     <>
//       <h1>APP</h1>
//       <button onClick={() => window.onShowMessage('Yes!', 20000)}>提示</button>
//       <Card />
//     </>
//   )
// }
// export default App;