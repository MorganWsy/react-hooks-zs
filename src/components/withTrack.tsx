import { useEffect } from "react";

/* 
  封装一个通用的HOC，实现埋点统计，比如点击事件，页面挂载，页面卸载等。可以根据自己的业务自行扩展。
  - trackType表示发送埋点的组件类型
  - data表示发送的数据
  - eventData表示需要统计的用户行为数据
  - navigator.sendBeacon是浏览器提供的一种安全可靠的异步数据传输方式，适合发送少量数据，比如埋点数据,并且浏览器关闭时，数据也会发送，不会阻塞页面加载
*/
const trackService = {
  sendEvent: <T,>(trackType: string, data: T) => {
    const eventData = {
      timeStamp: Date.now(), // 时间戳
      trackType, // 埋点类型
      data, // 埋点数据
      userAgent: navigator.userAgent, // 用户代理信息
      location: window.location.href, //用户当前访问的地址
    }
    // 在开发环境中只打印日志，不发送请求
    // if(process.env.NODE_ENV === 'development'){
    // 这是 Vite 提供的环境变量访问方式，适用于TypeScript项目。import.meta.env.DEV在开发环境中为true，在生产环境中为false，这样就可以区分不同的环境并采取相应的处理方式。
    if(import.meta.env?.DEV){
      console.log('埋点数据:', eventData);
    }else{
      // 在生产环境中发送埋点数据
      navigator.sendBeacon('http://localhost:5173', JSON.stringify(eventData));
    }
  }
}
// 实现HOC高阶组件，通过useEffect统计组件挂载和卸载，并且封装一个trackEvent方法，传递给子组件，子组件可以自行调用，统计用户行为。
export default function withTrack<P>(Component: React.ComponentType<P>, trackType: string){
  return (props: P) => {
    useEffect(() => {
      // 组件挂载时发生事件，并记录时间
      const now = Date.now();
      trackService.sendEvent(`${trackType}-mounted`, {name: 'mounted', time: now});
      return () => {
        // 组件卸载时发送事件，并记录时间
        const now = Date.now();
        trackService.sendEvent(`${trackType}-unmounted`, {name: 'unmounted', time: now});
      }
    }, []);
    // 传递给子组件调用，追踪事件
    const trackEvent = (eventType: string, data: any) => {
      trackService.sendEvent(`${trackType}-${eventType}`, data);
    }
    return <Component {...props} trackEvent={trackEvent} />
  }
}

const Button = (props: any) => {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    props.trackEvent(e.type, {
      name: 'click',
      type: e.type,
      time: Date.now(),
      clientX: e.clientX,
      clientY: e.clientY
    });
  }
  return <button onClick={handleClick}>click me</button>
}
export {Button};