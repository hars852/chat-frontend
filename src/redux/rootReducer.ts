import { combineReducers } from '@reduxjs/toolkit'
import auth from './slices/authSlice'
export const rootReducer = combineReducers({ auth })
