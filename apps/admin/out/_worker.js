export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/v1/health') return Response.json({status:'ok',service:'multi-ai-manager-api',timestamp:new Date().toISOString()});
    if (url.pathname === '/api/v1/system/version') return Response.json({name:'Multi AI Manager',version:'0.1.0',phase:1,status:'foundation'});
    return env.ASSETS.fetch(request);
  }
};
