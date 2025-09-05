import { useEffect, useLayoutEffect, useState, useRef } from "react";
import './App.css';
/* 1.测试阻塞DOM */
function App(){
  const [count, setCount] = useState(0);
  // 阻塞DOM。DOM元素会在useLayoutEffect执行完毕后渲染。因为useLayoutEffect是同步执行的。
  // useLayoutEffect(() => {
  //   for(let i=0; i<50000; i++){
  //     setCount(count => count + 1);
  //   }
  // }, []);

  // 不阻塞DOM。因为useEffect是异步执行的。会发现浏览器先显示“测试阻塞DOM”，等useEffect执行完后才显示数字。
  useEffect(() => {
    for(let i=0; i<50000; i++){
      setCount(count => count + 1);
    }
  }, []);
  
  return (
    <div className="App">
      <h1>测试阻塞DOM</h1>
      {
        Array.from({length: count}).map((_, index) => (
          <div key={index}>{index}</div>
        ))
      }
    </div>
  )
}
export default App;

/* 2.测试同步和异步渲染
  useEffect 实现的动画效果:
    1.初始渲染时 opacity: 0
    2.浏览器完成绘制
    3.useEffect 异步执行，设置 opacity: 1
    4.用户可以看到完整的淡入动画过渡效果

  useLayoutEffect 实现的动画效果:
    1.初始渲染时 opacity: 0
    2.DOM 更新后立即同步执行 useLayoutEffect
    3.设置 opacity: 1
    4.浏览器绘制时已经是最终状态
    5.用户看不到过渡动画效果
*/
/* function App(){
  const app1Ref = useRef<HTMLDivElement | null>(null);
  const app2Ref = useRef<HTMLDivElement | null>(null);
  // 使用 useEffect 实现动画效果。用户能看到动画效果。
  useEffect(() => {
    if(app1Ref.current){
      app1Ref.current.style.opacity = '1';
      app1Ref.current.style.transition = 'opacity 2s';
    }
  }, []);
   // 使用 useLayoutEffect 实现动画效果。用户看不到动画效果。
  useLayoutEffect(() => {
    if(app2Ref.current){
      app2Ref.current.style.opacity = '1';
      app2Ref.current.style.transition = 'opacity 2s';
    }
  }, []);
  return (
    <div>
      <div id="app1" ref={app1Ref} style={{opacity: 0}}>app1</div>
      <div id="app2" ref={app2Ref} style={{opacity: 0}}>app2</div>
    </div>
  )
}
export default App; */

/* 3.可以记录滚动条位置，等用户返回这个页面时，滚动到之前记录的位置。增强用户体验。*/
/* function App() { 
  const listRef = useRef<HTMLUListElement | null>(null);
  const handleScroll = (e: React.UIEvent<HTMLUListElement>) => {
    // 返回滚动条的位置
    const scrollTop = e.currentTarget.scrollTop;
    // 将滚动条的位置保存在history中，滚动时url会变化
    window.history.replaceState(null, '', `?top=${scrollTop}`);
  }
  // 滚动到某个位置后，刷新页面，滚动条自动停留在之前的位置。使用useEffect也能行，但可能会导致页面闪动。
  useLayoutEffect(() => {
    if(listRef.current){
      // 获取url中滚动条的位置。方法1
      // const scrollTop = window.location.search.split('=')[1];
      // console.log(scrollTop); //首次挂载时，返回undefined Number(undefined) => NaN
      // 更安全的URL参数解析。方法2
      const urlParams = new URLSearchParams(window.location.search);
      const scrollTop = urlParams.get('top');
      console.log(scrollTop); //首次挂载时，返回null Number(null) => 0
      // 滚动到指定位置。KEY: 解决首次挂载时，scrollTop为undefined或者null的问题
      listRef.current.scrollTop = Number(scrollTop) || 0; 
    }
  }, []); //只需要执行一次
  return (
    <ul ref={listRef} style={{height: 500, overflow: 'auto'}} onScroll={handleScroll}>
      {
        Array.from({length: 500}).map((_, i) => (
          <li key={i}>Item {i+1}</li>
        ))
      }
    </ul>
  )
}
export default App; */