interface FCProps {
  children?: React.ReactNode; //React 18版本之后均需要手动声明这个属性
  name?: string;
}

const FC: React.FC<FCProps> = ({children, name='wsy'}) => { 
  return (
    <div>
      <h2>{name}</h2>
      {children}
    </div>
  )
}
export default FC;

// function App() { 
//   return (
//     <>
//       <h1>APP</h1>
//       <FC>
//         <h2>我是Test组件</h2>
//       </FC>
//     </>
//   )
// }
// export default App;