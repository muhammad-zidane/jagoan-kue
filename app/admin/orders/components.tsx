'use client';

export function StatusFilter({ defaultValue }: { defaultValue: string }) {
  return (
    <select 
      name="status" 
      defaultValue={defaultValue} 
      onChange={(e) => e.target.form?.submit()}
      className="bg-white border-[1.5px] border-[#F5E6CD] rounded-lg py-2.5 px-3.5 text-[13px] text-text-dark outline-none focus:border-pink cursor-pointer min-w-[160px] w-full md:w-auto"
    >
      <option value="">Semua Status</option>
      <option value="pending">Menunggu</option>
      <option value="processing">Diproses</option>
      <option value="completed">Selesai</option>
      <option value="cancelled">Dibatalkan</option>
    </select>
  );
}
