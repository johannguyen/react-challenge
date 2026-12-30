import {Comment} from './CommentInterface'

// Reducer accepts arbitrary Redux action types; known payloads are interpreted by its switch.
export interface Action { type: string, payload?: unknown }

export const increaseId = () =>({
  type: 'id-increase'
})

export const clearInputs = () => ({
  type: 'input-clear'
})

export const setInputName = (payload: string) => ({
  type: 'inputName-set',
  payload
})

export const setInputDescription = (payload: string) => ({
  type: 'inputDescription-set',
  payload
})

export const setInputComment = (payload: string) => ({
  type: 'inputComment-set',
  payload
})

export const addComment = (payload: Comment) => ({
  type: 'commentList-add',
  payload
}) 

export const removeComment = (payload: number) => ({
  type: 'commentList-remove',
  payload
})
