'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Shield, Eye, Lock, User, Database, Globe } from 'lucide-react'

export default function PrivacyPage() {
  const sections = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Kebijakan Privasi",
      description: "CV PELANGI INDAH",
      lastUpdated: "1 Januari 2024"
    }
  ]

  const privacyContent = [
    {
      title: "1. Informasi yang Kami Kumpulkan",
      icon: <Database className="w-6 h-6" />,
      content: [
        {
          subtitle: "Informasi Pribadi:",
          text: "Kami dapat mengumpulkan informasi identifikasi pribadi seperti nama, alamat email, nomor telepon, dan alamat fisik ketika Anda menghubungi kami melalui formulir kontak, email, atau telepon."
        },
        {
          subtitle: "Informasi Proyek:",
          text: "Detail tentang proyek irigasi dan drainase yang Anda perlukan, termasuk lokasi, skala, dan persyaratan teknis yang diperlukan untuk penawaran dan perencanaan."
        },
        {
          subtitle: "Informasi Teknis:",
          text: "Data teknis tentang lahan, sumber air, dan kondisi topografi yang diperlukan untuk perencanaan sistem irigasi dan drainase yang optimal."
        }
      ]
    },
    {
      title: "2. Penggunaan Informasi",
      icon: <Eye className="w-6 h-6" />,
      content: [
        {
          subtitle: "Untuk Layanan:",
          text: "Informasi Anda digunakan untuk menyediakan layanan konsultasi, perencanaan, dan konstruksi jaringan irigasi dan drainase sesuai kebutuhan Anda."
        },
        {
          subtitle: "Untuk Komunikasi:",
          text: "Menghubungi Anda mengenai penawaran, update proyek, dan informasi terkait layanan CV PELANGI INDAH."
        },
        {
          subtitle: "Untuk Penawaran:",
          text: "Membuat penawaran harga yang akurat dan sesuai dengan kebutuhan spesifik proyek Anda."
        }
      ]
    },
    {
      title: "3. Perlindungan Data",
      icon: <Lock className="w-6 h-6" />,
      content: [
        {
          subtitle: "Keamanan Data:",
          text: "Kami menerapkan langkah-langkah keamanan yang wajar untuk melindungi informasi pribadi Anda dari akses tidak sah, perubahan, penghancuran, atau pengungkapan."
        },
        {
          subtitle: "Penyimpanan:",
          text: "Informasi Anda disimpan dengan aman dalam sistem internal kami dan hanya dapat diakses oleh personel yang berwenang."
        },
        {
          subtitle: "Enkripsi:",
          text: "Data sensitif dienkripsi menggunakan standar industri untuk memastikan kerahasiaan dan integritas informasi."
        }
      ]
    },
    {
      title: "4. Berbagi Informasi",
      icon: <Globe className="w-6 h-6" />,
      content: [
        {
          subtitle: "Pihak Ketiga:",
          text: "Kami tidak menjual, menyewakan, atau membagikan informasi pribadi Anda kepada pihak ketiga tanpa persetujuan Anda, kecuali jika diwajibkan oleh hukum."
        },
        {
          subtitle: "Partner Kerja:",
          text: "Informasi dapat dibagikan dengan partner konstruksi dan supplier yang terpercaya hanya sebatas yang diperlukan untuk pelaksanaan proyek."
        },
        {
          subtitle: "Otoritas Hukum:",
          text: "Kami dapat mengungkapkan informasi jika diwajibkan oleh hukum atau untuk melindungi hak, properti, atau keselamatan CV PELANGI INDAH atau pelanggan kami."
        }
      ]
    },
    {
      title: "5. Hak Anda",
      icon: <User className="w-6 h-6" />,
      content: [
        {
          subtitle: "Akses Data:",
          text: "Anda berhak mengakses informasi pribadi yang kami simpan tentang Anda dan meminta koreksi jika terdapat ketidakakuratan."
        },
        {
          subtitle: "Penghapusan Data:",
          text: "Anda dapat meminta penghapusan informasi pribadi Anda dari sistem kami, kecuali jika data tersebut diperlukan untuk tujuan hukum atau kontraktual."
        },
        {
          subtitle: "Opt-out:",
          text: "Anda dapat berhenti menerima komunikasi pemasaran dari kami kapan saja dengan menghubungi kami langsung."
        }
      ]
    }
  ]

  const cookies = [
    {
      title: "Cookies Penting",
      description: "Cookies yang diperlukan untuk operasi dasar website.",
      required: true
    },
    {
      title: "Cookies Analitik",
      description: "Cookies yang membantu kami memahami bagaimana pengguna berinteraksi dengan website.",
      required: false
    },
    {
      title: "Cookies Fungsional",
      description: "Cookies yang meningkatkan fungsionalitas dan personalisasi website.",
      required: false
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">
              Kebijakan Privasi <span className="text-yellow-300">CV PELANGI INDAH</span>
            </h1>
            <p className="text-xl opacity-95">
              Perlindungan Data dan Privasi Anda Adalah Prioritas Kami
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Introduction */}
            <Card className="border-0 shadow-lg mb-12">
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className="text-teal-600 mt-1">
                    {sections[0].icon}
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-slate-900 mb-2">
                      {sections[0].title}
                    </h2>
                    <p className="text-slate-600 mb-4">
                      {sections[0].description}
                    </p>
                    <p className="text-sm text-slate-500">
                      Terakhir diperbarui: {sections[0].lastUpdated}
                    </p>
                  </div>
                </div>
                
                <div className="prose prose-slate max-w-none">
                  <p className="text-lg text-slate-700 leading-relaxed">
                    Di <span className="font-semibold text-teal-600">CV PELANGI INDAH</span>, kami 
                    berkomitmen untuk melindungi privasi dan keamanan data pribadi Anda. Kebijakan 
                    privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, dan 
                    melindungi informasi yang Anda berikan kepada kami melalui website dan layanan 
                    konstruksi jaringan irigasi dan drainase.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Privacy Sections */}
            {privacyContent.map((section, index) => (
              <Card key={index} className="border-0 shadow-lg mb-8">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="text-teal-600">
                      {section.icon}
                    </div>
                    <CardTitle className="text-2xl font-bold text-slate-900">
                      {section.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {section.content.map((item, idx) => (
                    <div key={idx}>
                      <h4 className="text-lg font-semibold text-slate-900 mb-2">
                        {item.subtitle}
                      </h4>
                      <p className="text-slate-700 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}

            {/* Cookies Section */}
            <Card className="border-0 shadow-lg mb-8">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-slate-900">
                  6. Kebijakan Cookies
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700 mb-6">
                  Website kami menggunakan cookies untuk meningkatkan pengalaman pengguna dan 
                  menganalisis traffic. Cookies adalah file teks kecil yang disimpan di browser Anda.
                </p>
                <div className="grid md:grid-cols-1 gap-4">
                  {cookies.map((cookie, index) => (
                    <div key={index} className="border border-slate-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-slate-900">{cookie.title}</h4>
                        {cookie.required && (
                          <span className="px-2 py-1 bg-teal-100 text-teal-700 text-xs font-medium rounded-full">
                            Wajib
                          </span>
                        )}
                      </div>
                      <p className="text-slate-600 text-sm">{cookie.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Contact for Privacy */}
            <Card className="border-0 shadow-lg mb-8">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-slate-900">
                  7. Hubungi Kami Mengenai Privasi
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700 mb-6">
                  Jika Anda memiliki pertanyaan, kekhawatiran, atau permintaan terkait 
                  kebijakan privasi kami, silakan hubungi kami:
                </p>
                <div className="bg-slate-50 rounded-lg p-6 space-y-3">
                  <div>
                    <span className="font-semibold text-slate-900">Email:</span>
                    <span className="text-slate-700 ml-2">privacy@cvpelangiindah.co.id</span>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-900">Telepon:</span>
                    <span className="text-slate-700 ml-2">082382466172</span>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-900">Alamat:</span>
                    <span className="text-slate-700 ml-2">
                      JALAN DADARAMO SUGONDO, Baturaja Lama, Baturaja Timur, 
                      Ogan Komering Ulu, Sumatera Selatan
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Updates Section */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-slate-900">
                  8. Pembaruan Kebijakan
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700 mb-4">
                  Kami dapat memperbarui kebijakan privasi ini dari waktu ke waktu untuk 
                  mencerminkan perubahan dalam praktik kami atau perubahan hukum yang berlaku. 
                  Versi terbaru akan selalu tersedia di website ini.
                </p>
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-slate-700">
                    <span className="font-semibold">Catatan:</span> Penggunaan lanjutan 
                    website dan layanan kami setelah perubahan kebijakan menunjukkan 
                    persetujuan Anda terhadap ketentuan yang diperbarui.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Privasi Anda Adalah Prioritas Kami
          </h2>
          <p className="text-xl text-slate-600 mb-8">
            <span className="text-teal-600 font-semibold">CV PELANGI INDAH</span> berkomitmen 
            untuk melindungi data Anda dengan standar tertinggi.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-lg transition-colors"
            >
              Hubungi Kami
            </a>
            <a 
              href="/terms"
              className="inline-flex items-center justify-center px-8 py-3 border border-slate-300 text-slate-700 hover:bg-slate-100 font-semibold rounded-lg transition-colors"
            >
              Syarat & Ketentuan
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}