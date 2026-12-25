export default {
  async fetch(request, env) {
    return new Response('ok-minimal', {status: 200});
  }
};
