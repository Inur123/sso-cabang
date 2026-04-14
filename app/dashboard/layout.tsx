"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, AppWindow, ShieldCheck, Users, Settings, LogOut, Search } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function IdentityLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();
    const { data: session, isPending } = authClient.useSession();

    const handleLogout = async () => {
        await authClient.signOut();
        router.push("/login");
    };

    if (isPending) {
        return (
            <div className="h-screen w-screen flex items-center justify-center bg-white">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-green-100 border-t-green-600 rounded-full animate-spin" />
                    <p className="text-slate-400 text-sm font-medium animate-pulse">Verifying Identity...</p>
                </div>
            </div>
        );
    }

    if (!session) {
        router.push("/login");
        return null;
    }

    const user = session.user;

    const navItems = [
        { name: "Overview", icon: LayoutDashboard, href: "/dashboard" },
        { name: "Applications", icon: AppWindow, href: "/dashboard/apps" },
        { name: "Roles & Access", icon: ShieldCheck, href: "/dashboard/roles" },
        { name: "Users", icon: Users, href: "/dashboard/users" },
        { name: "Security", icon: Settings, href: "/dashboard/security" },
    ];

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-slate-200 flex flex-col hidden md:flex">
                <div className="p-6">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                            <ShieldCheck className="text-white w-5 h-5" />
                        </div>
                        <span className="font-bold text-slate-800 text-lg tracking-tight">SSO Hub</span>
                    </div>
                </div>

                <nav className="flex-1 px-4 py-2 space-y-1">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                                    isActive 
                                        ? "bg-green-50 text-green-700" 
                                        : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                                }`}
                            >
                                <item.icon className={`w-4 h-4 ${isActive ? "text-green-600" : ""}`} />
                                {item.name}
                                {isActive && (
                                    <motion.div 
                                        layoutId="activeNav"
                                        className="ml-auto w-1 h-4 bg-green-600 rounded-full"
                                    />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-slate-100">
                    <button 
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-3 py-2 w-full rounded-xl text-sm font-medium text-rose-600 hover:bg-rose-50 transition-colors"
                    >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col h-screen overflow-hidden">
                {/* Top Header */}
                <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
                    <div className="flex items-center bg-slate-100 px-3 py-1.5 rounded-full w-full max-w-md">
                        <Search className="w-4 h-4 text-slate-400 mr-2" />
                        <input 
                            type="text" 
                            placeholder="Find apps, users, or logs..." 
                            className="bg-transparent border-none text-sm focus:ring-0 w-full text-slate-600 placeholder:text-slate-400"
                        />
                    </div>
                    
                    <div className="flex items-center gap-4">
                        <div className="text-right hidden sm:block">
                            <p className="text-xs font-medium text-slate-400">Identity ID: 0021</p>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-green-500 to-emerald-400 border-2 border-white shadow-sm" />
                    </div>
                </header>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                    <div className="max-w-6xl mx-auto">
                        {children}
                    </div>
                </div>
            </main>
        </div>
    );
}
