import { getUsers, assignUserRole, removeUserRole } from "@/app/actions/user-actions";
import { getRolesByApp } from "@/app/actions/role-actions";
import { UserPlus, UserCheck, Shield, Trash2, Mail, BadgeCheck, AppWindow } from "lucide-react";

export default async function UsersPage() {
    const users = await getUsers();
    const appsWithRoles = await getRolesByApp();

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-bold text-gray-900 tracking-tight">User Assignment</h2>
                <p className="text-gray-500 mt-2">Hubungkan Pengurus (User) dengan Jabatan (Role) di aplikasi tertentu.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Quick Assignment Form */}
                <div className="lg:col-span-4">
                    <div className="bg-green-600 p-8 rounded-[2rem] text-white shadow-xl shadow-green-100 flex flex-col items-center text-center relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-110 transition-transform"></div>
                        
                        <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md">
                            <UserPlus className="w-8 h-8" />
                        </div>
                        
                        <h3 className="text-xl font-bold mb-2">Penugasan Jabatan</h3>
                        <p className="text-green-50/80 text-sm mb-8 leading-relaxed">
                            Pilih user dan role yang ingin ditugaskan. Otoritas akan langsung aktif.
                        </p>

                        <form action={async (formData) => { "use server"; await assignUserRole(formData.get("userId") as string, formData.get("appRoleId") as string); }} className="w-full space-y-4 text-left">
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-green-100 ml-1">Pilih Pengurus</label>
                                <select name="userId" required className="w-full bg-white/10 border border-white/20 p-3.5 rounded-2xl outline-none focus:bg-white focus:text-gray-900 transition-all">
                                    <option value="" className="text-gray-900">-- Pilih User --</option>
                                    {users.map((u: any) => (
                                        <option key={u.id} value={u.id} className="text-gray-900">{u.name} ({u.email})</option>
                                    ))}
                                </select>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-green-100 ml-1">Pilih Jabatan (Role)</label>
                                <select name="appRoleId" required className="w-full bg-white/10 border border-white/20 p-3.5 rounded-2xl outline-none focus:bg-white focus:text-gray-900 transition-all">
                                    <option value="" className="text-gray-900">-- Pilih Role --</option>
                                    {appsWithRoles.map((app: any) => (
                                        <optgroup key={app.id} label={app.name} className="text-gray-500 italic font-bold">
                                            {app.availableRoles.map((role: any) => (
                                                <option key={role.id} value={role.id} className="text-gray-900 not-italic font-medium">{role.roleName}</option>
                                            ))}
                                        </optgroup>
                                    ))}
                                </select>
                            </div>

                            <button className="w-full py-4 bg-white text-green-700 font-bold rounded-2xl shadow-lg hover:bg-green-50 transition-colors active:scale-[0.98] mt-4">
                                Tugaskan Sekarang
                            </button>
                        </form>
                    </div>
                </div>

                {/* Assignment List */}
                <div className="lg:col-span-8">
                    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                        <table className="w-full text-left border-collapse">
                             <thead>
                                <tr className="bg-gray-50/50 border-b border-gray-100">
                                    <th className="px-6 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Pengurus</th>
                                    <th className="px-6 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Aplikasi</th>
                                    <th className="px-6 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Jabatan / Role</th>
                                    <th className="px-6 py-5"></th>
                                </tr>
                             </thead>
                             <tbody className="divide-y divide-gray-50">
                                {users.flatMap((user: any) => user.appRoles.map((assignment: any) => (
                                    <tr key={assignment.id} className="hover:bg-gray-50/30 transition-colors group">
                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-green-600 font-bold text-sm">
                                                    {user.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-gray-800 text-sm">{user.name}</p>
                                                    <p className="text-xs text-gray-400">{user.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-2">
                                                <AppWindow className="w-4 h-4 text-gray-400" />
                                                <span className="text-sm font-semibold text-gray-600">{assignment.appRole.appClient.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 text-green-700 rounded-lg border border-green-100 w-fit">
                                                <Shield className="w-3.5 h-3.5" />
                                                <span className="text-xs font-bold uppercase tracking-tight">{assignment.appRole.roleName}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 text-right">
                                            <form action={async () => { "use server"; await removeUserRole(assignment.id); }}>
                                                <button className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100">
                                                    <Trash2 className="w-4.5 h-4.5" />
                                                </button>
                                            </form>
                                        </td>
                                    </tr>
                                ))).length === 0 && (
                                    <tr>
                                        <td colSpan={4} className="px-6 py-12 text-center text-gray-400 italic text-sm">
                                            Belum ada penugasan jabatan untuk pengurus manapun.
                                        </td>
                                    </tr>
                                )}
                             </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
