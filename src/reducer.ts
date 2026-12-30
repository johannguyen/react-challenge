import { Action } from './actions'
import {Comment} from './CommentInterface'

export interface ApplicationState {
  id:number,
  inputName: string,
  inputDescription: string,
  inputComment: string,
  commentList: Array<Comment>,
  selectedComment?: Comment
}

const getDefaultState = () => ({
  id:1,
  inputName: '',
  inputDescription:'',
  inputComment:'',
  commentList:[]
})

export default function reducer (
  state: ApplicationState = getDefaultState(),
  action: Action
): ApplicationState {
  switch (action.type) {
    case 'id-increase':
      return {...state, id: state.id+1}
    case 'input-clear':
      return {...state, inputName:'', inputDescription: '', inputComment: ''}  
    case 'inputName-set':
      return { ...state, inputName: action.payload as string }
    case 'inputDescription-set':
      return { ...state, inputDescription: action.payload as string }
    case 'inputComment-set':
      return { ...state, inputComment: action.payload as string }
    case 'commentList-set':
      return { ...state, commentList: action.payload as Comment[] }
    case 'commentList-add':
      return { ...state, commentList: [...state.commentList, action.payload as Comment], inputName:'', inputDescription: '', inputComment: ''}
    case 'commentList-remove':
      return {...state, commentList: state.commentList.filter(item => item.id !== action.payload)}
    case 'selectComment':
      return {...state, selectedComment: action.payload as Comment | undefined}
    default:
      return state
  }
}
