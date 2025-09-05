/* 兄弟组件通信的方式——发布订阅模式 */
export default function Test(){
  const event = new Event('myClick'); //定义事件
  const clickHandler = () => {
    console.log(event);
    event.params = {name: 'wsy'}; //自定义事件参数
    window.dispatchEvent(event); //派发事件
  }
  return (
    <div>
      <button onClick={clickHandler}>派发事件</button>
    </div>
  )
}

declare global {
  interface Event {
    params: any;
  }
}

// function App() { 
//   return (
//     <>
//       <h1>APP</h1>
//       <Test />
//       <Card />
//     </>
//   )
// }