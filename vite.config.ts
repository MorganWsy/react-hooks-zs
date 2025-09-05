import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import type { Plugin } from 'vite';
import mockjs from 'mockjs';
// 使用mockjs库，结合vite插件实现一个api，帮助我们模拟数据。这样就不用专门搭建一个后端服务来提供数据了。
const viteMockServer = (): Plugin => {
  return {
    name: 'vite-mock-server',
    // apply: 'serve',
    // 在这里我们使用了vite的configureServer钩子，在开发服务器启动时注册一个中间件。
    // 该中间件会拦截所有以/api开头的请求，并返回模拟数据。
    // 注意：该插件仅在开发环境下生效。生产环境中应使用真实的后端API。
    configureServer(server) {
      server.middlewares.use('/api/list', async (req, res) => {
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        console.log(req.originalUrl); //'/api/list?keyWord=wsy'
        const parsedURL = new URL(req.originalUrl!, 'http://localhost:5173');
        const query = parsedURL.searchParams; //URLSearchParams对象，用于获取查询参数。{'keyWord': 'wsy'}
        // mock方法返回1个对象，'list|1000'，这里的list就是返回的对象包含的属性，可以更改。
        const data = mockjs.mock({
          // 模拟1000条数据
          'list|1000': [{
            'id|+1': 1, //id自增
            'name': query.get('keyWord'),
            'address': '@county(true)', //address为随机县级地址，true表示返回完整地址（省市县）
          }]
        });
        // 返回数据
        res.end(JSON.stringify(data));
      });
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), viteMockServer()],
  css: {
    modules: {
      localsConvention: 'camelCase',
      generateScopedName: '[name]_[local]_[hash:base64:5]'
    }
  }
})