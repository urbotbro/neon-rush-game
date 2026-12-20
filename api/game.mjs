import {page} from '../platform/game.mjs';
export default {fetch(request){return request.method==='GET'||request.method==='HEAD'?page('home'):new Response(null,{status:405})}};
