import { Link, Outlet } from 'react-router-dom'
import { routes } from '../config/routes'
export function MainLayout() { return <div className="app-layout"><nav><Link to={routes.home}>Chat App</Link><Link to={routes.chat}>Chats</Link><Link to={routes.settings}>Settings</Link></nav><main><Outlet /></main></div> }
