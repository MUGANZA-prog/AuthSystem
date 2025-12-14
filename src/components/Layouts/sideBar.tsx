import { BarChart3, Calendar, ChevronDown, CreditCard, FileText, LayoutDashboard, MessageSquare, Package, Settings, ShoppingBag, Users, Zap } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

const menuItems = [
  {
    id: "dashboard",
    icon: LayoutDashboard,
    active: true,
    badge: "New"
  },
  {
    id: "analytics",
    icon: BarChart3,
    label: "Analytics",
    submenu: [
      {id: "overview", label: "Overview"},
      {id: "reports", label: "Reports"},
      {id: "insights", label: "Insights"}
    ]
  },
  {
    id: "users",
    icon: Users,
    label: "Users",
    count: "2.4K",
    submenu: [
      { id: "all-users", label: "All Users" },
      { id: "roles", label: "Roles & Permissions" },
      { id: "activity", label: "User Activity"}
    ]
  },
  {
    id: "ecommerce",
    icon: ShoppingBag,
    label: "E-commerce",
    submenu: [
      { id: "products", label: "Products" },
      { id: "orders", label: "Orders" },
      { id: "customers", label: "Customers" }
    ]
  },
  {
    id: "inventory",
    icon: Package,
    label: "Inventory",
    count: "847"
  },
  {
    id: "transaction",
    icon: CreditCard,
    label: "Transaction"
  },
  {
    id: "messages",
    icon: MessageSquare,
    label: "Messages",
    badge: "12"
  },
  {
    id: "calendar",
    icon: Calendar,
    label: "Calendar"
  },
  {
    id: "reports",
    icon: FileText,
    label: "Reports"
  },
  {
    id: "settings",
    icon: Settings,
    label: "Settings"
  }
]

const SideBar = () => {
  return (
    <div className=' transition duration-300 ease-in-out bg-white-800 dart:bg-slate-900/
    80  backdrop-blur-xl border-r border-slate-600/50 dark:border-slate-700/50 flex flex-col
    relative z-10'>
        <div className=' p-6 border-b bg-slate-700/50 dark:border-slate-700/50'>
           <div className=' flex items-center space-x-3'>
             <div className=' w-10 h-10 bg-linear-to-r from-blue-600
              to-purple-600 rounded-xl flex items-center justify-center shadow-lg'>
                <Zap className=' w-6 h-6 text-white'/>
              </div>

              <div>
                    <h1 className='text-xl font-bold text-slate-800 dark:text-white'>Nexus</h1>
                    <p className=' text-sm text-slate-500 dark:text-slate-400'>Admin panel</p>
              </div>
           </div>
        </div>

        <nav className='flex-1 p-4 space-y-2 overflow-y-auto'>
          {menuItems.map((item) => (
            <div key = {item.id}>
              <button className={`w-full flex items-center justify-between p-3 rounded-xl transition-all
                duration-200`}>
                  <div className='flex items-center space-x-3'>
                    <item.icon className = {`w-5 h-5`}/>
                    <>
                     <span className='font-medium ml-2'>{item.label}</span>
                     {item.badge && (
                      <span className='px-2 py-1 text-xs bg-red-500
                      text-white- rounded-full'>{item.badge}</span>
                     )}

                     {item.count && (
                      <span className='px-2 py-1 text-xs bg-slatete-200
                     dark:bg-slate-700 text-slate-600 dark:text-slate-300
                      rounded-full'>{item.count}</span>
                     )}
                    </>
                  </div>
                {item.submenu && <ChevronDown className=' w-5 h-5 transition-transform'/>}
                </button>
                {/* {item.submenu && (
                <div className='ml-8 mt-2 space-y-1'>
                  {item.submenu.map((subitem) => (
                     <button key={subitem.id}>{subitem.label}</button>
                  ))}
                </div>
                )} */}
            </div>
          ))}
        </nav>
              <div className=' p-4 border-t border-slate-200/50 dark:border-slate-700/50'>
                <div className=' flex items-center space-x-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50'>
                  <Image src="https://images.pexels.com/photos/1435517/pexels-photo-1435517.jpeg" width={100} height={100} alt = " " className='w-10 h-10  rounded-full ring-2 ring-blue-500'/>
                  <div className=' flex-1 min-w-0'>
                    <div className=' flex-1 min-w-0'>
                        <p className='text-sm font-medium text-slate-800 dark:text-white truncate'>Alex John</p>
                        <p className='text-xs text-slate-500 dark:text-slate-400 truncate'>AdminStrator</p>
                    </div>
                  </div>
                </div>
              </div>
    </div>
  )
}

export default SideBar