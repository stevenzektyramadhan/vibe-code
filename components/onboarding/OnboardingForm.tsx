'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';

import { updateProfile } from '@/app/lib/actions';

export function OnboardingForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    age: '',
    gender: '',
    region: '',
    education: '',
    occupation: '',
    monthlyIncome: '',
    numberOfStocks: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelect = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleNext = () => setStep((prev) => prev + 1);
  const handleBack = () => setStep((prev) => prev - 1);

  const isStepValid = () => {
    switch (step) {
      case 1:
        return !!formData.age && !!formData.gender && !!formData.region;
      case 2:
        return !!formData.education && !!formData.occupation && !!formData.monthlyIncome;
      case 3:
        return !!formData.numberOfStocks;
      default:
        return false;
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const result = await updateProfile({
        age: parseInt(formData.age, 10),
        gender: formData.gender,
        region: formData.region,
        education: formData.education,
        occupation: formData.occupation,
        monthlyIncome: formData.monthlyIncome,
        numberOfStocks: parseInt(formData.numberOfStocks, 10) || 0,
      });

      if (result?.error) {
        alert(result.error);
        return;
      }

      router.push('/recommendation');
    } catch (error) {
      console.error(error);
      alert('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-gray-400 mb-2">
          <span>Langkah {step} dari 3</span>
          <span>{Math.round((step / 3) * 100)}% Selesai</span>
        </div>
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-emerald-500 transition-all duration-500 ease-out"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>

      <div className="glass-panel p-8 md:p-12 rounded-3xl relative overflow-hidden">
        {/* Background Decor */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

        <h1 className="text-3xl font-bold text-white mb-2 text-center relative z-10">
          {step === 1 && 'Profil Dasar'}
          {step === 2 && 'Profil Finansial'}
          {step === 3 && 'Pengalaman Investasi'}
        </h1>
        <p className="text-gray-400 text-center mb-8 relative z-10">
          {step === 1 && 'Bantu kami mengenal Anda lebih baik.'}
          {step === 2 && 'Agar kami dapat memberikan rekomendasi yang sesuai.'}
          {step === 3 && 'Seberapa jauh pengalaman Anda di pasar modal?'}
        </p>

        <div className="space-y-6 relative z-10">
          {/* Step 1: Basic Info */}
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Usia</label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                  placeholder="Contoh: 25"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Jenis Kelamin</label>
                <div className="grid grid-cols-2 gap-4">
                  {['Laki-laki', 'Perempuan'].map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => handleSelect('gender', g)}
                      className={`px-4 py-3 rounded-xl border transition-all ${
                        formData.gender === g
                          ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400 font-bold shadow-sm shadow-emerald-500/10'
                          : 'bg-black/40 border-white/10 text-gray-400 hover:bg-white/5'
                      }`}
                    >
                      {g}
                      {formData.gender === g && (
                        <span className="ml-2 inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Domisili (Provinsi)</label>
                <select
                  name="region"
                  value={formData.region}
                  onChange={handleChange}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                >
                  <option value="">Pilih Provinsi</option>
                  <option value="DKI Jakarta">DKI Jakarta</option>
                  <option value="Jawa Barat">Jawa Barat</option>
                  <option value="Jawa Tengah">Jawa Tengah</option>
                  <option value="Jawa Timur">Jawa Timur</option>
                  <option value="Luar Jawa">Luar Jawa</option>
                </select>
              </div>
            </div>
          )}

          {/* Step 2: Financials */}
          {step === 2 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Pendidikan Terakhir</label>
                <select
                  name="education"
                  value={formData.education}
                  onChange={handleChange}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                >
                  <option value="">Pilih Pendidikan</option>
                  <option value="SMA/SMK">SMA/SMK</option>
                  <option value="Diploma">Diploma (D3)</option>
                  <option value="Sarjana">Sarjana (S1)</option>
                  <option value="Pascasarjana">Pascasarjana (S2/S3)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Pekerjaan</label>
                <input
                  type="text"
                  name="occupation"
                  value={formData.occupation}
                  onChange={handleChange}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                  placeholder="Contoh: Karyawan Swasta"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Penghasilan Bulanan</label>
                <select
                  name="monthlyIncome"
                  value={formData.monthlyIncome}
                  onChange={handleChange}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                >
                  <option value="">Pilih Range Penghasilan</option>
                  <option value="< 5jt">&lt; 5 Juta</option>
                  <option value="5jt - 10jt">5 Juta - 10 Juta</option>
                  <option value="10jt - 20jt">10 Juta - 20 Juta</option>
                  <option value="> 20jt">&gt; 20 Juta</option>
                </select>
              </div>
            </div>
          )}

          {/* Step 3: Experience */}
          {step === 3 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Jumlah Saham yang Dimiliki Saat Ini
                </label>
                <input
                  type="number"
                  name="numberOfStocks"
                  value={formData.numberOfStocks}
                  onChange={handleChange}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                  placeholder="0"
                />
                <p className="text-xs text-gray-500 mt-2">Isi 0 jika belum memiliki saham.</p>
              </div>

              <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-200 text-sm">
                <p>
                  <strong>Info:</strong> Data ini akan digunakan oleh AI Advisor kami untuk menentukan profil risiko dan
                  memberikan rekomendasi saham yang cocok untuk Anda.
                </p>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-6 mt-6 border-t border-white/10">
            {step > 1 ? (
              <button
                onClick={handleBack}
                className="px-6 py-3 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 transition-colors flex items-center gap-2"
              >
                <ChevronLeft className="w-5 h-5" />
                Kembali
              </button>
            ) : (
              <div /> // Spacer
            )}

            {step < 3 ? (
              <button
                onClick={handleNext}
                disabled={!isStepValid()}
                className="px-6 py-3 rounded-xl bg-emerald-600 text-white font-medium hover:bg-emerald-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                Lanjut
                <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={loading || !formData.numberOfStocks}
                className="px-8 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-emerald-600 text-white font-bold shadow-lg shadow-emerald-500/20 hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Memproses...
                  </>
                ) : (
                  <>
                    Simpan & Lanjut
                    <Check className="w-5 h-5" />
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
