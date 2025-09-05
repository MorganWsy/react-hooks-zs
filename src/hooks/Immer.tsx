import { useState } from 'react'
import { useImmer, useImmerReducer } from 'use-immer'
import './App.css'

/* 
  useImmer 是基于 immer 库实现的一个 React Hook，它让你可以像修改可变数据一样来修改不可变数据。immer 是一个不可变的数据结构库，完全符合 React 的不可变性原则。

  - 核心特性
  🚀 简化状态更新：无需手动创建不可变更新
  🛡️ 类型安全：完整的 TypeScript 支持
  ⚡ 性能优化：只在真正需要时创建新对象
  🎯 直观语法：像修改可变数据一样编写代码  

  - useImmer库在实战开发中更常用。
  - 注意事项
    - 不要直接修改 draft 外的对象：immer 只能追踪在 draft 函数内的修改
    - 返回值处理：如果更新函数返回一个值，它会替换整个状态
    - 异步操作：在异步回调中使用 setState 时要注意闭包问题
*/

// 案例1
/* interface User {
  name: string
  age: number
  profile: {
    avatar: string
    bio: string
    preferences: {
      theme: 'light' | 'dark'
      notifications: boolean
    }
  }
}

function App() {
  // KEY: useImmer在处理深层嵌套对象时特别有用，无需手动展开对象的每一层
  const [user, setUser] = useImmer<User>({
    name: 'John Doe',
    age: 30,
    profile: {
      avatar: '/avatar.jpg',
      bio: '我是一名前端开发者',
      preferences: {
        theme: 'light',
        notifications: true,
      },
    },
  });

  const updateTheme = () => {
    setUser((draft) => {
      const theme = draft.profile.preferences.theme
      draft.profile.preferences.theme = (theme === 'light') ? 'dark' : 'light'
    })
  }

  const updateBio = (newBio: string) => {
    return () => {
      setUser((draft) => {
        draft.profile.bio = newBio //直接修改state，而不需要返回新的state
      })
    }
  }

  return (
    <div className='user-profile'>
      <h2>姓名：{user.name}</h2>
      <p>年龄：{user.age}</p>
      <p>个人简介：{user.profile.bio}</p>
      <p>主题：{user.profile.preferences.theme}</p>
      <button onClick={updateTheme}>切换主题</button>
      <button onClick={updateBio('我是一个全栈开发者')}>更新简介</button>
    </div>
  )
} */

// 案例2：状态为数组类型时，相较于useState操作变得更加简单，所有原生数组方法都可以直接使用
/* interface Todo{
  id: number
  text: string
  completed: boolean
}

function App(){
  const [todos, setTodos] = useImmer<Todo[]>([])

  const addTodo = (text: string) => {
    setTodos((draft) => {
      draft.push({
        id: Date.now(),
        text,
        completed: false
      })
    })
  }

  const toggleTodo = (id: number) => {
    setTodos(draft => {
      const todo = draft.find(item => item.id === id)
      if(todo){
        todo.completed = !todo.completed
      }
    })
  }

  const removeTodo = (id: number) => {
    setTodos(draft => {
      const idx = draft.findIndex(item => item.id === id)
      if(idx !== -1){
        draft.splice(idx, 1)
      }
    })
  }
  
  const clearCompleted = () => {
    setTodos(draft => {
      return draft.filter(item => !item.completed)
    })
  }

  return (
    <div className="todo-list">
      <h2>待办事项 ({todos.length})</h2>
      <div className="add-todo">
        <input
          type="text" 
          placeholder="请输入待办事项"
          onKeyDown={e => {
            if(e.key === 'Enter' && e.currentTarget.value.trim()){
              addTodo(e.currentTarget.value.trim())
              e.currentTarget.value = ''
            }
          }}
        />
      </div>
      <ul>
        {
          todos.map(todo => {
            return (
              <li key={todo.id} className={todo.completed ? 'completed' : ''}>
                <input type="checkbox" checked={todo.completed} onChange={() => toggleTodo(todo.id)}/>
                <span>{todo.text}</span>
                <button onClick={() => removeTodo(todo.id)}>删除</button>
              </li>
            )
          })
        }
      </ul>
      {//如果有已完成项，则显示清除按钮
        todos.some(item => item.completed) && (
          <button onClick={clearCompleted}>清除完成项</button>
        )
      }
    </div>
  )
} */

// 案例3：对于基本类型，useImmer与useState的行为完全一致。
/* function App(){
  const [count, setCount] = useImmer(0)
  const [isVisible, setIsVisible] = useImmer(true)

  const increment = () => setCount(count + 1)
  const decrement = () => setCount(count - 1)
  const reset = () => setCount(0)
  const toggleVisibility = () => setIsVisible(!isVisible)

  return (
    <div>
      {
        isVisible && (
          <>
            <h2>计数器：{count}</h2>
            <div>
              <button onClick={increment}>+</button>
              <button onClick={decrement}>-</button>
              <button onClick={reset}>重置</button>
            </div>
          </>
        )
      }
      <button onClick={toggleVisibility}>
        {isVisible ? '隐藏' : '显示'}计数器
      </button>
    </div>
  )
} */

// 案例4：使用useImmerReducer可以实现更复杂的状态更新逻辑。
// useImmerReducer结合了useReducer和immer的优势，让reducer函数更加简洁。
interface State {
  count: number
  history: number[]
  isLoading: boolean
}
type Action = 
  | {type: 'INCREMENT'}
  | {type: 'DECREMENT'}
  | {type: 'RESET'}
  | {type: 'SET_LOADING', payload: boolean}
  | {type: 'ADD_TO_HISTORY'}
const initialState: State = {
  count: 0,
  history: [],
  isLoading: false
}
function CountReducer(draft: State, action: Action){
  switch(action.type){
    case 'INCREMENT':
      draft.count += 1;
      break; //不需要return了
    case 'DECREMENT':
      draft.count -= 1;
      break;
    case 'RESET':
      draft.count = 0;
      break;
    case 'SET_LOADING':
      draft.isLoading = action.payload;
      break;
    case 'ADD_TO_HISTORY':
      draft.history.push(draft.count);
      break;
    default:
      throw new Error('Unknown action');
  }
}
function App(){
  const [state, dispatch] = useImmerReducer(CountReducer, initialState)
  const handleIncrement = () => {
    dispatch({type: 'SET_LOADING', payload: true})

    setTimeout(() => {
      dispatch({type: 'INCREMENT'})
      dispatch({type: 'ADD_TO_HISTORY'})
      dispatch({type: 'SET_LOADING', payload: false})
    }, 500)
  }
  return (
    <div className='advanced-counter'>
      <h2>高级计数器</h2>
      <div>
        <span>当前值：{state.count}</span>
        {state.isLoading && <span className='loading'>加载中...</span>}
      </div>
      <div className='controls'>
        <button onClick={handleIncrement} disabled={state.isLoading}>+</button>
        <button onClick={() => dispatch({type: 'DECREMENT'})} disabled={state.isLoading}>-</button>
        <button onClick={() => dispatch({type: 'RESET'})} disabled={state.isLoading}>reset</button>
      </div>
      {state.history.length > 0 && (
        <div className='history'>
          <h3>历史记录：</h3>
          <ul>
            {
              state.history.map((value, idx) => (
                <li key={idx}>{value}</li>
              ))
            }
          </ul>
        </div>
      )}
    </div>
  )
}
export default App
