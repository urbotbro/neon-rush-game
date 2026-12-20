import {hosted} from '../platform/host.mjs';
export default {fetch(request){return hosted(request,'/api/account')}};
