import { getAppClients, createAppClient, deleteAppClient } from "@/app/actions/app-actions";
import { Plus, Trash2, Globe, Key, ShieldCheck, ExternalLink } from "lucide-react";

export default async function AppsPage() {
    const apps = await getAppClients();

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900 tracking-tight">App Management</h2>
                    <p className="text-gray-500 mt-2">Daftar aplikasi yang terhubung ke Identity Provider Pusat.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Add App Form */}
                <div className="lg:col-span-1">
                    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm sticky top-28">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                                <Plus className="w-5 h-5" />
                            </div>
                            <h3 className="font-bold text-gray-800">Tambah Aplikasi Baru</h3>
                        </div>
                        
                        <form action={createAppClient} className="space-y-4">
                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block ml-1">Nama Aplikasi</label>
                                <input 
                                    name="name" 
                                    required 
                                    placeholder="Contoh: Laci Digital" 
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-green-500/20 outline-none transition-all"
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block ml-1">Client ID Unique</label>
                                <input 
                                    name="clientId" 
                                    required 
                                    placeholder="laci_digital_id" 
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-green-500/20 outline-none transition-all"
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block ml-1">Base URL</label>
                                <input 
                                    name="baseUrl" 
                                    required 
                                    placeholder="https://laci.ipnumagetan.id" 
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-green-500/20 outline-none transition-all"
                                />
                            </div>
                            <button className="w-full py-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-2xl shadow-lg shadow-green-100 transition-all active:scale-[0.98] mt-4">
                                Daftarkan Aplikasi
                            </button>
                        </form>
                    </div>
                </div>

                {/* App List */}
                <div className="lg:col-span-2 space-y-4">
                    {apps.length === 0 ? (
                        <div className="bg-white rounded-3xl border border-dashed border-gray-200 p-12 flex flex-col items-center justify-center text-center">
                            <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-4">
                                <Globe className="w-8 h-8 text-gray-300" />
                            </div>
                            <p className="text-gray-500 font-medium">Belum ada aplikasi yang terdaftar.</p>
                            <p className="text-sm text-gray-400">Gunakan form di samping untuk mulai.</p>
                        </div>
                    ) : (
                        apps.map((app: any) => (
                            <div key={app.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-green-50/30 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-green-100/30 transition-colors"></div>
                                
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative">
                                    <div className="flex items-start gap-5">
                                        <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-green-600 border border-gray-100">
                                            <ShieldCheck className="w-7 h-7" />
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <h3 className="text-xl font-bold text-gray-800">{app.name}</h3>
                                                <span className="px-2.5 py-1 bg-green-50 text-green-700 text-[10px] font-bold rounded-full uppercase tracking-tighter border border-green-100">Active</span>
                                            </div>
                                            <div className="flex items-center gap-4 mt-2 text-sm text-gray-400 font-medium tracking-tight">
                                                <div className="flex items-center gap-1.5 rounded-lg">
                                                    <Globe className="w-3.5 h-3.5" />
                                                    {app.baseUrl}
                                                </div>
                                                <div className="flex items-center gap-1.5 bg-gray-50 px-2 py-0.5 rounded-lg border border-gray-100">
                                                    <Plus className="w-3.5 h-3.5" />
                                                    {app._count.availableRoles} Roles
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <div className="text-right mr-4 hidden sm:block">
                                            <p className="text-xs font-bold text-gray-400 uppercase mb-1">Client ID</p>
                                            <code className="text-sm bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-100 font-mono text-green-700 font-bold">{app.clientId}</code>
                                        </div>
                                        <form action={async () => { "use server"; await deleteAppClient(app.id); }}>
                                            <button className="p-3.5 bg-red-50 text-red-500 rounded-2xl hover:bg-red-100 transition-colors">
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
