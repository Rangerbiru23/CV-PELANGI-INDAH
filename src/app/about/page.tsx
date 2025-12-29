'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Award, Users, Target, Clock, CheckCircle, MapPin } from 'lucide-react'

export default function AboutPage() {
  const milestones = [
    {
      year: "2014",
      title: "Didirikan",
      description: "CV PELANGI INDAH didirikan dengan visi menjadi mitra terpercaya dalam pengembangan infrastruktur air"
    },
    {
      year: "2016",
      title: "Ekspansi Layanan",
      description: "Memperluas jangkauan layanan ke seluruh Sumatera Selatan dengan tim profesional"
    },
    {
      year: "2018",
      title: "Sertifikasi ISO",
      description: "Mendapatkan sertifikasi standar mutu untuk manajemen konstruksi"
    },
    {
      year: "2020",
      title: "Inovasi Teknologi",
      description: "Mengadopsi teknologi irigasi modern dan sistem drainase berkelanjutan"
    },
    {
      year: "2024",
      title: "10 Tahun Pengalaman",
      description: "Menjadi pemimpin pasar dalam konstruksi jaringan irigasi dan drainase"
    }
  ]

  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Visi",
      description: "Menjadi perusahaan konstruksi terdepan yang menyediakan solusi infrastruktur air berkualitas tinggi dan berkelanjutan untuk mendukung pembangunan nasional"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Misi",
      description: "Menyediakan layanan konstruksi jaringan irigasi dan drainase yang profesional, inovatif, dan ramah lingkungan dengan standar kualitas tertinggi"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Nilai Inti",
      description: "Integritas, Profesionalisme, Inovasi, Keberlanjutan, dan Kepuasan Pelanggan adalah fondasi dari setiap layanan yang kami berikan"
    }
  ]

  const team = [
    {
      name: "Direktur Utama",
      role: "Pimpinan Perusahaan",
      description: "Memiliki pengalaman lebih dari 15 tahun dalam industri konstruksi dan manajemen proyek infrastruktur air"
    },
    {
      name: "Manajer Teknik",
      role: "Kepala Divisi Teknik",
      description: "Ahli dalam perencanaan dan implementasi sistem irigasi modern dengan sertifikasi internasional"
    },
    {
      name: "Manajer Proyek",
      role: "Koordinator Lapangan",
      description: "Berpengalaman dalam manajemen proyek skala besar dengan fokus pada efisiensi dan kualitas"
    }
  ]

  const achievements = [
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "50+ Proyek Selesai",
      description: "Berhasil menyelesaikan lebih dari 50 proyek irigasi dan drainase"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "30+ Tim Profesional",
      description: "Didukung oleh tim ahli berpengalaman di bidang konstruksi sipil"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Cakupan Wilayah Luas",
      description: "Melayani proyek di seluruh Sumatera Selatan dan sekitarnya"
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Sertifikasi Terstandar",
      description: "Memenuhi standar nasional dan internasional dalam konstruksi"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">
              Tentang <span className="text-yellow-300">CV PELANGI INDAH</span>
            </h1>
            <p className="text-xl opacity-95">
              Mitra Terpercaya dalam Pengembangan Infrastruktur Air Indonesia
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
              <div>
                <h2 className="text-4xl font-bold text-slate-900 mb-6">
                  Konstruksi Jaringan Irigasi dan Drainase Terpercaya
                </h2>
                <p className="text-lg text-slate-600 mb-6">
                  <span className="font-semibold text-teal-600">CV PELANGI INDAH</span> adalah perusahaan konstruksi 
                  yang berdedikasi untuk menyediakan solusi infrastruktur air berkualitas tinggi. 
                  Dengan pengalaman lebih dari satu dekade, kami telah menjadi mitra terpercaya 
                  untuk pemerintah daerah, swasta, dan komunitas pertanian.
                </p>
                <p className="text-lg text-slate-600 mb-6">
                  Spesialisasi kami dalam jaringan irigasi dan drainase didukung oleh tim profesional 
                  yang berpengalaman, teknologi modern, dan komitmen terhadap keberlanjutan lingkungan.
                </p>
                <p className="text-lg text-slate-600">
                  Kami percaya bahwa infrastruktur air yang baik adalah kunci untuk ketahanan pangan, 
                  pengendalian banjir, dan peningkatan kualitas hidup masyarakat.
                </p>
              </div>
              <div className="bg-slate-100 rounded-2xl p-8">
                <img 
                  src="/logo.png" 
                  alt="CV PELANGI INDAH" 
                  className="w-full h-auto rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Visi, Misi & Nilai</h2>
            <p className="text-xl text-slate-600">Fondasi yang memandu setiap langkah kami</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="text-teal-600 mb-4 flex justify-center">
                    {value.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-slate-900">{value.title}</h3>
                  <p className="text-slate-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Perjalanan Kami</h2>
            <p className="text-xl text-slate-600">Milestone penting dalam sejarah <span className="text-teal-600">CV PELANGI INDAH</span></p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-teal-200"></div>
              {milestones.map((milestone, index) => (
                <div key={index} className={`relative flex items-center mb-12 ${
                  index % 2 === 0 ? 'justify-start' : 'justify-end'
                }`}>
                  <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                    <div className="bg-white p-6 rounded-lg shadow-lg border border-slate-200">
                      <span className="text-teal-600 font-bold text-lg">{milestone.year}</span>
                      <h3 className="text-xl font-semibold mt-2 mb-2">{milestone.title}</h3>
                      <p className="text-slate-600">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-teal-600 rounded-full border-4 border-white"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Tim Profesional Kami</h2>
            <p className="text-xl text-slate-600">Ahli berpengalaman yang siap melayani Anda</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="w-24 h-24 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-12 h-12 text-teal-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-slate-900">{member.name}</h3>
                  <p className="text-teal-600 font-medium mb-4">{member.role}</p>
                  <p className="text-slate-600">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Pencapaian Kami</h2>
            <p className="text-xl text-slate-600">Bukti komitmen dan dedikasi <span className="text-teal-600">CV PELANGI INDAH</span></p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow text-center">
                <CardContent className="p-8">
                  <div className="text-teal-600 mb-4 flex justify-center">
                    {achievement.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-slate-900">{achievement.title}</h3>
                  <p className="text-slate-600">{achievement.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-teal-600 to-cyan-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Bergabunglah dengan Ratusan Klien Puas
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Percayakan proyek infrastruktur air Anda kepada <span className="font-bold text-yellow-300">CV PELANGI INDAH</span> 
            dan rasakan perbedaan kualitas dan profesionalisme.
          </p>
        </div>
      </section>
    </div>
  )
}