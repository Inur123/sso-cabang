import { getRolesByApp, createRoleDefinition, deleteRoleDefinition } from "@/app/actions/role-actions";
import { Shield, Plus, Trash2, Info, AppWindow } from "lucide-react";

export default async function RolesPage() {
    const appsWithRoles = await getRolesByApp();

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Role Builder</h2>
                    <p className="text-gray-500 mt-2">Definisikan hierarki jabatan untuk setiap aplikasi klien secara mandiri.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Form Section */}
                <div className="lg:col-span-4">
                    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm sticky top-28">
                        <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
                            <Plus className="w-5 h-5 text-green-600" /> 
                            Buat Role Baru
                        </h3>
                        
                        <form action={createRoleDefinition} className="space-y-5">
                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-1.5 ml-1">Pilih Aplikasi</label>
                                <select 
                                    name="appClientId" 
                                    required
                                    className="w-full px-4 py-3.5 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-green-500/20 outline-none transition-all appearance-none"
                                >
                                    <option value="">-- Pilih --</option>
                                    {appsWithRoles.map((app: any) => (
                                        <option key={app.id} value={app.id}>{app.name}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-1.5 ml-1">Nama Role (System Key)</label>
                                <input 
                                    name="roleName" 
                                    required 
                                    placeholder="Contoh: SEKRETARIS_PAC" 
                                    className="w-full px-4 py-3.5 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-green-500/20 outline-none transition-all"
                                />
                                <p className="text-[10px] text-gray-400 mt-1.5 ml-1">Gunakan UPPERCASE dan underscore.</p>
                            </div>

                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-1.5 ml-1">Deskripsi Deskriptif</label>
                                <textarea 
                                    name="description" 
                                    rows={3} 
                                    placeholder="Tuliskan wewenang role ini..." 
                                    className="w-full px-4 py-3.5 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-green-500/20 outline-none transition-all resize-none"
                                />
                            </div>

                            <button className="w-full py-4 bg-gray-900 hover:bg-black text-white font-bold rounded-2xl shadow-lg transition-all active:scale-[0.98] mt-2">
                                Simpan Definisi Role
                            </button>
                        </form>
                    </div>
                </div>

                {/* List Section */}
                <div className="lg:col-span-8 space-y-6">
                    {appsWithRoles.map((app: any) => (
                        <div key={app.id} className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm">
                            <div className="p-6 bg-gray-50/50 border-b border-gray-100 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-white rounded-xl border border-gray-100 shadow-sm">
                                        <AppWindow className="w-5 h-5 text-gray-600" />
                                    </div>
                                    <h3 className="font-bold text-gray-800">{app.name}</h3>
                                </div>
                                <span className="px-3 py-1 bg-white border border-gray-100 rounded-full text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                    {app.availableRoles.length} Roles Defined
                                </span>
                            </div>

                            <div className="p-6">
                                {app.availableRoles.length === 0 ? (
                                    <p className="text-sm text-gray-400 italic py-4">Belum ada role yang didefinisikan untuk aplikasi ini.</p>
                                ) : (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {app.availableRoles.map((role: any) => (
                                            <div key={role.id} className="group p-4 bg-gray-50 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-md hover:border-green-100 transition-all relative">
                                                <div className="flex items-start justify-between">
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <Shield className="w-4 h-4 text-green-600" />
                                                        <span className="text-sm font-bold text-gray-800">{role.roleName}</span>
                                                    </div>
                                                    <form action={async () => { "use server"; await deleteRoleDefinition(role.id); }}>
                                                        <button className="p-1.5 text-gray-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100">
                                                            <Trash2 className="w-4 h-4" />
                                                        </button>
                                                    </form>
                                                </div>
                                                <p className="text-xs text-gray-500 leading-relaxed font-medium">
                                                    {role.description || "Tidak ada deskripsi."}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
