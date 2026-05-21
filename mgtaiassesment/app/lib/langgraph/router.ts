import {DocumentState} from './state'
export function routerDocument(state : DocumentState) {
   const type = state.documentType?.toLowerCase().trim();
   switch(type) {
    case 'contract' :
        return 'contract';
    default :
        return 'unknown';
   }
}