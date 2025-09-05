import { useState, useDeferredValue } from "react";
import mockjs from "mockjs";
import { Flex, Input, List } from "antd";
import './App.css';
/* 
  useDeferredValue 是 React 18 新增的 Hook，用于延迟某些状态的更新，直到主渲染任务完成。这对于高频更新的内容（如输入框、滚动等）非常有用，可以让 UI 更加流畅，避免由于频繁更新而导致的性能问题。
  - 用法：const deferredValue = useDeferredValue(value);
  - 参数：value 是你想要延迟更新的值，支持任意类型。
  - 返回值：返回一个延迟更新的值，在初始渲染期间，返回的延迟值将与您提供的值相同。
*/

interface Item {
  id: number;
  name: number;
  address: string;
}
function App() {
  const [inputValue, setInputValue] = useState<string>('');
  const [itemList] = useState<Item[]>(() => {
    return mockjs.mock({
      'list|1000': [{
        'id|+1': 1,
        'name': '@natural',
        'address': '@county(true)'
      }]
    }).list; //返回数组
  });
  const deferredValue = useDeferredValue(inputValue);
  const isStale = deferredValue !== inputValue; //判断是否过时，制作一个过渡效果
  console.log(deferredValue, '---', inputValue);
  const findItemFn = () => {
    // 根据延迟值过略数组
    return itemList.filter(item => item.name.toString().includes(deferredValue));
  }

  return (
    <>
      <Flex>
        <Input value={inputValue} placeholder="请输入姓名" onChange={(e) => setInputValue(e.target.value)}/>
      </Flex>
      <List
        style={{opacity: isStale ? 0.3 : 1, transition: 'opacity .3s ease'}}
        dataSource={findItemFn()}
        renderItem={item => (
          <List.Item>
            <List.Item.Meta title={item.name} description={item.address} />
          </List.Item>
        )}
      >
      </List>
    </>
  )
}
export default App;