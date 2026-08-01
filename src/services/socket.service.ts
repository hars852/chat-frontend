import { io, type Socket } from 'socket.io-client'
import { env } from '../config/env'
let socket: Socket | undefined
export const socketService = { connect: () => (socket ??= io(env.socketUrl, { autoConnect: true })), disconnect: () => { socket?.disconnect(); socket = undefined } }
