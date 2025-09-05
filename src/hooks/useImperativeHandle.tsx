import { useState, useRef, useImperativeHandle } from "react";
import './App.css';

interface FormRef {
   validate: () => string | true;
   reset: () => void
}
function Form({ref}: {ref: React.Ref<FormRef>}){
  const [form, setForm] = useState({
    username: '',
    password: '',
    email: '',
  });

  const validate = () => {
    if(!form.username) return '用户名不能为空';
    if(!form.password) return '密码不能为空';
    if(!form.email) return '邮箱不能为空';
    return true;
  }
  const reset = () => {
    setForm({username: '', password: '', email: ''});
  }
  useImperativeHandle(ref, () => {
    return {
      name: 'Form',
      validate,
      reset
    }
  });
  return (
    <div style={{marginTop: '20px'}}>
      <h3>表单组件</h3>
      <label htmlFor="username">
        <input type="text" id="username" value={form.username} placeholder="请输入用户名..." onChange={e => setForm({...form, username: e.target.value})}/>
      </label>
      <label htmlFor="password">
        <input type="password" id="password" value={form.password} placeholder="请输入密码..." onChange={e => setForm({...form, password: e.target.value})}/>
      </label>
      <label htmlFor="email">
        <input type="email" id="email" value={form.email} placeholder="请输入邮箱..." onChange={e => setForm({...form, email: e.target.value})}/>
      </label>
    </div>
  )
}

function App(){
  const formRef = useRef<FormRef>(null);
  const showRefInfo = () => {
    console.log(formRef.current);
  }
  const submit = () => {
    const res = formRef.current?.validate();
    alert(res);
  }
  const reset = () => {
    formRef.current?.reset();
  }

  return (
    <div>
      <h2>父组件</h2>
      <button onClick={showRefInfo}>获取子组件信息</button>
      <button onClick={submit}>校验</button>
      <button onClick={reset}>重置</button>
      <hr />
      <Form ref={formRef}/>
    </div>
  )
}
export default App;