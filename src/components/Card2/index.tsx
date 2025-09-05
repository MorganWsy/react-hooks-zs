import { use } from "react";
import "./index.css";

interface Data {
  name: string;
  age: number;
  address: string;
  avatar: string;
}

const getData = async () => {
  // 模拟网络请求，延缓2s执行
  await new Promise((resolve) => setTimeout(resolve, 2000));
  return (await fetch("http://localhost:5173/data.json").then((res) => res.json())) as { data: Data };
};
const dataPromise = getData();
export default function Card2() {
  // use 是一个 React API，它可以让你读取类似于 Promise 或 context 的资源的值。
  const { data } = use(dataPromise);
  return (
    <div className="card">
      <header className="card-header">
        <div className="card-name">{data.name}</div>
        <div className="card-age">{data.age}</div>
      </header>
      <section className="card-content">
        <div className="card-address">{data.address}</div>
        <div className="card-avatar">
          <img width={50} height={50} src={data.avatar} alt="" />
        </div>
      </section>
    </div>
  );
}

// import React, { Suspense, lazy } from "react";
// import Skeleton from "./components/Skeleton";
// import Card2 from "./components/Card2";
// import "./App.css";
// export default function App() { 
//   return (
//     <>
//       <h1>异步组件</h1>
//       <Suspense fallback={<Skeleton/>}>
//         <Card2 />
//       </Suspense>
//     </>
//   )
// }

