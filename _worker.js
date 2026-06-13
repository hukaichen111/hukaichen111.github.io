export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const assets = env.ASSETS;

    // 放行所有 .html 文件和根路径请求
    if (url.pathname === '/' || url.pathname.endsWith('.html')) {
      return assets.fetch(request);
    }

    // 放行其他静态资源
    return assets.fetch(request);
  },
};