import { prisma } from "@/lib/prisma";
import { 
    AppWindow, 
    Users, 
    ShieldCheck, 
    Zap,
    ArrowUpRight,
    Search
} from "lucide-react";

export default async function DashboardOverview() {
    const stats = {
        users: await prisma.user.count(),
        apps: await prisma.appClient.count(),
        assignments: await prisma.userAppRole.count(),
    };

    return (
        <div className="space-y-10">
            {/* Hero Section */}
            <div className="relative p-10 bg-gray-900 rounded-[2.5rem] overflow-hidden text-white shadow-2xl shadow-gray-200">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-green-600/20 to-transparent"></div>
                <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-green-500/10 rounded-full blur-3xl"></div>
                
                <div className="relative z-10 max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold text-green-400 border border-white/10 mb-6">
                        <Zap className="w-3.5 h-3.5 fill-current" />
                        Identity Provider System Active
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Pusat Otoritas Digital IPNU IPPNU Magetan</h1>
                    <p className="text-gray-400 text-lg font-medium leading-relaxed">
                        Kelola seluruh akses pengurus ke berbagai instrumen aplikasi dalam satu dashboard terenkripsi. Aman, Cepat, dan Terpusat.
                    </p>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard 
                    label="Total Pengurus" 
                    value={stats.users} 
                    icon={<Users className="w-6 h-6" />} 
                    color="bg-blue-600" 
                    description="User terdaftar di sistem SSO"
                />
                <StatCard 
                    label="Aplikasi Terhubung" 
                    value={stats.apps} 
                    icon={<AppWindow className="w-6 h-6" />} 
                    color="bg-green-600" 
                    description="Klien aplikasi aktif (OIDC)"
                />
                <StatCard 
                    label="Active Roles" 
                    value={stats.assignments} 
                    icon={<ShieldCheck className="w-6 h-6" />} 
                    color="bg-orange-500" 
                    description="Total jabatan ditugaskan"
                />
            </div>

            {/* Quick Actions / Recent Activity Placeholder */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
                    <h3 className="text-xl font-bold text-gray-800 mb-6">Akses Cepat</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <QuickAction href="/dashboard/apps" label="Tambah Aplikasi" sub="Register Client" />
                        <QuickAction href="/dashboard/users" label="Tugaskan User" sub="Set Privileges" />
                    </div>
                </div>

                <div className="bg-green-50/50 p-8 rounded-[2rem] border border-green-100/50 relative overflow-hidden group">
                    <div className="relative z-10">
                        <h3 className="text-xl font-bold text-green-900 mb-2">Panduan Integrasi</h3>
                        <p className="text-green-700/70 text-sm mb-6 leading-relaxed">
                            Butuh bantuan menghubungkan aplikasi baru (Klien)? Gunakan SDK Better Auth SSO untuk integrasi dalam 5 menit.
                        </p>
                        <button className="px-6 py-3 bg-green-600 text-white font-bold rounded-xl text-sm flex items-center gap-2 hover:bg-green-700 transition">
                            Buka Dokumentasi <ArrowUpRight className="w-4 h-4" />
                        </button>
                    </div>
                    <ShieldCheck className="absolute -bottom-8 -right-8 w-40 h-40 text-green-600/5 rotate-12 group-hover:rotate-0 transition-transform duration-700" />
                </div>
            </div>
        </div>
    );
}

function StatCard({ label, value, icon, color, description }: any) {
    return (
        <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className={`p-3 rounded-2xl ${color} text-white w-fit mb-6 shadow-lg transform group-hover:scale-110 transition-transform`}>
                {icon}
            </div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{label}</p>
            <h3 className="text-4xl font-bold text-gray-900 mb-2 tracking-tighter">{value}</h3>
            <p className="text-xs text-gray-500 font-medium">{description}</p>
        </div>
    );
}

function QuickAction({ href, label, sub }: any) {
    return (
        <a href={href} className="p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:bg-white hover:border-green-200 hover:shadow-sm transition-all group">
            <p className="font-bold text-gray-800 mb-1 group-hover:text-green-700">{label}</p>
            <p className="text-xs text-gray-400 font-medium">{sub}</p>
        </a>
    );
}
