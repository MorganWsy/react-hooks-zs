/* 
  useTransition 是 React 18 中引入的一个 Hook，用于管理 UI 中的过渡状态，特别是在处理长时间运行的状态更新时。它允许你将某些更新标记为“过渡”状态，这样 React 可以优先处理更重要的更新，比如用户输入，同时延迟处理过渡更新。
  - 用法：const [isPending, startTransition] = useTransition();
    - useTransition 不需要任何参数。
  - 返回值：useTransition 返回一个数组，包含两个元素。
    - isPending：boolean，告诉你是否存在待处理的 transition。
    - startTransition：函数，你可以使用此方法将状态更新标记为 transition。
  - 不是很重要，在实际项目中可能不会经常使用，但了解它的存在和基本用法是有益的。
*/
import { useTransition, useState } from "react";
import { Input, Flex, List } from "antd";
import './App.css';

interface Item {
  id: number;
  name: string;
  address: string;
}

function App(){
  const [inputValue, setInputValue] = useState('');
  const [isPending, startTransition] = useTransition(); //无需任何参数
  const [list, setList] = useState<Item[]>([]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    if(value.trim() === '') {
      setList([]);
      return;
    }
    // 当降低浏览器对cpu的占用率时，可以发现，使用过渡会显著提升体验
    fetch(`/api/list?keyWord=${value}`).then(res => res.json()).then(data => {
      const res = data.list ?? [];
      // 使用过渡
      startTransition(() => {
        setList([...res]);
      });
      // 不使用过渡
      // setList([...res]);
    });
  }

  return (
    <>
      <Flex>
        <Input value={inputValue} placeholder="请输入姓名" onChange={handleInputChange}/>
      </Flex>
      {
        isPending && <div>Loading...</div>
      }
      <List
        dataSource={list}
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