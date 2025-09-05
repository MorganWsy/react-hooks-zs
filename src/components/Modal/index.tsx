import { createPortal } from 'react-dom';
import './index.css';

export default function Modal(){
  return createPortal(
    <div className="modal">
      <header className="modal-header">
        <div className="modal-title">标题</div>
      </header>
      <main className='modal-content'>
        <p>modal组件</p>
      </main>
      <footer className='modal-footer'>
        <button className="modal-close-btn">关闭</button>
        <button className="modal-confirm-btn">确定</button>
      </footer>
    </div>
    , document.body
  )
}