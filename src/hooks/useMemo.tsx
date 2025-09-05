import { useMemo, useState } from "react";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [goods, setGoods] = useState([{
    id: 1,
    name: '苹果',
    price: 10,
    count: 1,
  },{
    id: 2,
    name: '香蕉',
    price: 5,
    count: 1,
  },{
    id: 3,
    name: '橘子',
    price: 8,
    count: 1,
  },{
    id: 4,
    name: '葡萄',
    price: 15,
    count: 1,
  }]);
  const handleAdd = (id: number) => {
    setGoods(goods.map(item => item.id === id ? {...item, count: item.count + 1} : item));
  }
  const handleSub = (id: number) => {
    setGoods(goods.map(item => item.id === id ? {...item, count: item.count - 1} : item));
  }
  /* 
  - 当totalPrice函数没有使用useMemo包裹时，输入框每次变化，都会导致totalPrice函数重新创建并执行，造成不必要的性能浪费。
  - 当totalPrice函数使用useMemo包裹时，输入框每次变化，totalPrice函数只会在goods数组发生变化时才重新执行。此时totalPrice存储的是缓存的值，而不是函数。
  */
 const totalPrice = useMemo(() => {
   console.log('totalPrice 调用');
   return goods.reduce((arr, item) => arr + item.price * item.count, 0);
  }, [goods]);

  /* ❌ 错误用法
    为什么不使用useCallback，而是使用useMemo？
    1. useCallback返回的是一个函数，而useMemo返回的是一个值。
    2. 每次组件重渲染时，无论依赖项goods是否变化，缓存的totalPrice函数仍会被执行，函数内部的逻辑仍会运行。这样的缓存是没有意义的。
    <h2>总价：{totalPrice()}</h2>
  */
  // const totalPrice = useCallback(() => {
  //   console.log('totalPrice 调用');
  //   return goods.reduce((arr, item) => arr + item.price * item.count, 0);
  // }, [goods]);

  return (
    <div>
      <h1>父组件</h1>
      <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} />
      <table border={1} cellPadding={5} cellSpacing={0} style={{marginTop: '20px'}}>
        <thead>
          <tr>
            <th>商品名称</th>
            <th>商品价格</th>
            <th>商品数量</th>
          </tr>
        </thead>
        <tbody>
          {goods.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.price * item.count}</td>
              <td>
                <button onClick={() => handleAdd(item.id)}>+</button>
                <span>{item.count}</span>
                <button onClick={() => handleSub(item.id)}>-</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2>总价：{totalPrice}</h2>
      {/* <h2>总价：{totalPrice()}</h2> */}
    </div>
  );
}
export default App;