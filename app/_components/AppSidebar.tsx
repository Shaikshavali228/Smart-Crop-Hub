import React from 'react'
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Bot, BrainCircuit, Calendar, CalendarDays, CloudSun, FlaskConical, Home, Inbox, Landmark, LandPlotIcon, Leaf, Repeat, Search, Settings, Sprout, Users } from "lucide-react"
import Image from 'next/image'
import { usePathname } from 'next/navigation'

const items = [
    {
        title: "Home",
        url: "/dashboard",
        icon: Home,
    },
    {
        title: "Plant Disease Detection & Fertilizer Recommendation",
        url: "/ai-disease",
        icon: Leaf,
    },
    
    {
        title: "AI Farm Guide",
        url: "/crop-info",
        icon: BrainCircuit,
    },
    {
        title: "AI Chatbot",
        url: "/ai-chatbot",
        icon: Bot,
    },
     
    {
        title: "Crop Rotation planer",
        url: "/ai-rotation",
        icon: Repeat,
    },
    {
        title: "Seasonal Crop Planner and Calendar",
        url: "/ai-calender",
        icon: CalendarDays,
    },
    {
        title: "Expense Tracker & AI Weather Advisor",
        url: "/weather-advice",
        icon: CloudSun,
    },
    {
        title: "Community Forum",
        url: "/ai-forum",
        icon: Users,
    },
]

export function AppSidebar() {
    const path = usePathname();
    return (
        <Sidebar>
            <SidebarHeader>
                <div className='p-4'>
                    <Image src={'/logo.png'} alt='logo' width={100} height={100}
                        className='w-full h-full' />
                    <h2 className='text-sm text-gray-400 text-center'>Build Awesome</h2>
                </div>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>

                    <SidebarGroupContent>
                        <SidebarMenu className='mt-5'>
                            {items.map((item, index) => (
                                // <SidebarMenuItem key={item.title} className='p-2'>
                                //     <SidebarMenuButton asChild className=''>
                                <a href={item.url} key={index} className={`p-2 text-lg flex gap-2 items-center
                                 hover:bg-gray-100 rounded-lg ${path.includes(item.url) && 'bg-gray-200ß'}`}>
                                    <item.icon className='h-5 w-5' />
                                    <span>{item.title}</span>
                                </a>
                                //     </SidebarMenuButton>
                                // </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter>
                <h2 className='p-2 text-gray-400 text-sm'>Copyright @MULLA SHAIKSHAVALI</h2>
            </SidebarFooter>
        </Sidebar>
    )
}