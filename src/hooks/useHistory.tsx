import { useSyncExternalStore } from "react";

const useHistory = () => {
  const subscribe = (callback: () => void) => {
    window.addEventListener('popstate', callback);
    window.addEventListener('hashchange', callback);
    return () => {
      window.removeEventListener('popstate', callback);
      window.removeEventListener('hashchange', callback);
    }
  }

  const getSnapshot = () => {
    return window.location.href; // 返回当前的URL，如http://localhost:5173/
  }
  // 暴露出去的方法
  const push = (url: string) => {
    window.history.pushState(null, '', url);
    window.dispatchEvent(new Event('popstate')); // 手动触发订阅回调
  }
  const replace = (url: string) => {
    window.history.replaceState(null, '', url);
    window.dispatchEvent(new Event('popstate'));
  }
  // 每次 URL 变化时，useSyncExternalStore 会自动触发更新，使 res 始终保持最新路径。
  const res = useSyncExternalStore(subscribe, getSnapshot);
  return [res, push, replace] as const;
}

export default useHistory;

/*import useHistory from "./hooks/useHistory";
import './App.css';
function App(){
  const [history, push, replace] = useHistory();

  return (
    <>
      <h3>当前地址：{history}</h3>
      <button onClick={() => push('/abc')}>跳转</button>
      <button onClick={() => replace('/wsy')}>替换</button>
    </>
  )
}
export default App; */