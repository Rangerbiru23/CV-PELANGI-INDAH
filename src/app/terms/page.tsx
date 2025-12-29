'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FileText, Shield, AlertCircle, CheckCircle, Clock, Users } from 'lucide-react'

export default function TermsPage() {
  const sections = [
    {
      icon: <FileText className="w-8 h-8" />,
      title: "Syarat & Ketentuan",
      description: "CV PELANGI INDAH",
      lastUpdated: "1 Januari 2024"
    }
  ]

  const termsContent = [
    {
      title: "1. Penerimaan Syarat",
      icon: <CheckCircle className="w-6 h-6" />,
      content: [
        {
          subtitle: "Ketentuan Umum:",
          text: "Dengan mengakses website dan menggunakan layanan CV PELANGI INDAH, Anda setuju untuk terikat oleh syarat dan ketentuan ini. Jika Anda tidak setuju dengan bagian mana pun dari syarat ini, Anda tidak boleh menggunakan layanan kami."
        },
        {
          subtitle: "Perubahan Syarat:",
          text: "CV PELANGI INDAH berhak mengubah syarat dan ketentuan ini kapan saja. Perubahan akan berlaku efektif segera setelah dipublikasikan di website ini."
        },
        {
          subtitle: "Pembaruan Berkala:",
          text: "Pengguna disarankan untuk meninjau syarat dan ketentuan ini secara berkala untuk mengetahui perubahan terbaru."
        }
      ]
    },
    {
      title: "2. Layanan Kami",
      icon: <Users className="w-6 h-6" />,
      content: [
        {
          subtitle: "Ruang Lingkup:",
          text: "CV PELANGI INDAH menyediakan layanan konstruksi jaringan irigasi dan drainase meliputi perencanaan, desain, konstruksi, dan maintenance sistem."
        },
        {
          subtitle: "Standar Kualitas:",
          text: "Semua layanan dilaksanakan sesuai dengan standar nasional Indonesia (SNI) dan praktik terbaik industri konstruksi."
        },
        {
          subtitle: "Jaminan Layanan:",
          text: "Kami berkomitmen untuk menyediakan layanan yang profesional, tepat waktu, dan sesuai dengan spifikasi yang disepakati."
        }
      ]
    },
    {
      title: "3. Kewajiban Klien",
      icon: <AlertCircle className="w-6 h-6" />,
      content: [
        {
          subtitle: "Informasi Akurat:",
          text: "Klien wajib memberikan informasi yang akurat dan lengkap mengenai kebutuhan proyek, kondisi lokasi, dan persyaratan teknis."
        },
        {
          subtitle: "Akses Lokasi:",
          text: "Klien harus memastikan tim CV PELANGI INDAH memiliki akses yang memadai ke lokasi proyek selama periode kerja."
        },
        {
          subtitle: "Pembayaran Tepat Waktu:",
          text: "Klien berkewajiban melakukan pembayaran sesuai dengan jadwal dan ketentuan yang telah disepakati dalam kontrak."
        },
        {
          subtitle: "Kerjasama:",
          text: "Klien diharapkan untuk bekerja sama dalam proses perencanaan dan pelaksanaan proyek."
        }
      ]
    },
    {
      title: "4. Harga dan Pembayaran",
      icon: <FileText className="w-6 h-6" />,
      content: [
        {
          subtitle: "Penawaran Harga:",
          text: "Semua penawaran harga berlaku selama 30 hari kecuali ditentukan lain dalam penawaran. Harga dapat berubah sesuai dengan kondisi pasar dan material."
        },
        {
          subtitle: "Struktur Pembayaran:",
          text: "Pembayaran umumnya dilakukan dengan sistem termin: DP 30% saat kontrak, 40% saat progres 50%, dan 30% saat serah terima."
        },
        {
          subtitle: "Biaya Tambahan:",
          text: "Biaya tambahan akibat perubahan desain atau kondisi tak terduga akan dibicarakan dan disepakati bersama sebelum pelaksanaan."
        },
        {
          subtitle: "Keterlambatan Pembayaran:",
          text: "Keterlambatan pembayaran dapat dikenakan bunga 2% per bulan dari jumlah yang terhutang."
        }
      ]
    },
    {
      title: "5. Garansi dan Jaminan",
      icon: <Shield className="w-6 h-6" />,
      content: [
        {
          subtitle: "Garansi Konstruksi:",
          text: "CV PELANGI INDAH memberikan garansi konstruksi selama 12 bulan sejak tanggal serah terima proyek untuk cacat material dan kerja."
        },
        {
          subtitle: "Garansi Peralatan:",
          text: "Peralatan dan mesin yang dipasang memiliki garansi sesuai dengan ketentuan produsen, umumnya 1-2 tahun."
        },
        {
          subtitle: "Klaim Garansi:",
          text: "Klaim garansi harus diajukan secara tertulis dengan dokumentasi yang mendukung dan akan diproses dalam 14 hari kerja."
        },
        {
          subtitle: "Batas Garansi:",
          text: "Garansi tidak berlaku untuk kerusakan akibat penggunaan yang salah, bencana alam, atau modifikasi tidak resmi."
        }
      ]
    },
    {
      title: "6. Kekayaan Intelektual",
      icon: <FileText className="w-6 h-6" />,
      content: [
        {
          subtitle: "Hak Cipta Desain:",
          text: "Semua desain, gambar teknis, dan dokumen rekayasa yang dibuat oleh CV PELANGI INDAH merupakan hak kekayaan intelektual perusahaan."
        },
        {
          subtitle: "Penggunaan Terbatas:",
          text: "Klien diperbolehkan menggunakan dokumen tersebut hanya untuk tujuan proyek yang disepakati dan tidak boleh disebarkan kepada pihak ketiga tanpa izin tertulis."
        },
        {
          subtitle: "Kerahasiaan:",
          text: "Informasi teknis dan metode konstruksi yang digunakan merupakan rahasia dagang dan harus dilindungi kerahasiaannya."
        }
      ]
    },
    {
      title: "7. Pembatalan dan Penghentian",
      icon: <AlertCircle className="w-6 h-6" />,
      content: [
        {
          subtitle: "Pembatalan oleh Klien:",
          text: "Klien dapat membatalkan proyek dengan pemberitahuan tertulis 30 hari sebelumnya. Biaya yang telah dikeluarkan untuk material dan pekerjaan yang sudah dilakukan akan dibebankan."
        },
        {
          subtitle: "Pembatalan oleh Perusahaan:",
          text: "CV PELANGI INDAH berhak menghentikan proyek jika klien melanggar ketentuan kontrak atau tidak melakukan pembayaran sesuai kesepakatan."
        },
        {
          subtitle: "Force Majeure:",
          text: "Kedua belah pihak dibebaskan dari kewajiban jika terjadi kejadian force majeure seperti bencana alam, perang, atau kondisi di luar kendali."
        }
      ]
    },
    {
      title: "8. Penyelesaian Sengketa",
      icon: <Users className="w-6 h-6" />,
      content: [
        {
          subtitle: "Negosiasi Awal:",
          text: "Sengketa akan diselesaikan terlebih dahulu melalui negosiasi baik hati antara kedua belah pihak."
        },
        {
          subtitle: "Mediasi:",
          text: "Jika negosiasi gagal, sengketa dapat diselesaikan melalui mediasi dengan mediator independen yang disepakati bersama."
        },
        {
          subtitle: "Yurisdiksi Hukum:",
          text: "Untuk sengketa yang tidak dapat diselesaikan secara damai, kedua belah pihak setuju untuk tunduk pada yurisdiksi pengadilan di Kabupaten Ogan Komering Ulu, Sumatera Selatan."
        }
      ]
    }
  ]

  const limitations = [
    {
      title: "Batas Tanggung Jawab",
      description: "CV PELANGI INDAH tidak bertanggung jawab atas kerugian tidak langsung, konsekuensial, atau hukuman yang timbul dari penggunaan layanan kami."
    },
    {
      title: "Keterlambatan Proyek",
      description: "Keterlambatan akibat cuaca buruk, masalah perizinan, atau faktor di luar kendali kami tidak menjadi tanggung jawab perusahaan."
    },
    {
      title: "Perubahan Spesifikasi",
      description: "Perubahan spesifikasi material atau desain oleh klien dapat mempengaruhi jadwal dan biaya proyek."
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">
              Syarat & Ketentuan <span className="text-yellow-300">CV PELANGI INDAH</span>
            </h1>
            <p className="text-xl opacity-95">
              Ketentuan Penggunaan Layanan Konstruksi Kami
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
                    Selamat datang di <span className="font-semibold text-teal-600">CV PELANGI INDAH</span>. 
                    Syarat dan ketentuan ini mengatur penggunaan website dan layanan konstruksi 
                    jaringan irigasi dan drainase yang kami sediakan. Dengan menggunakan layanan kami, 
                    Anda menyetujui semua ketentuan yang tercantum di bawah ini.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Terms Sections */}
            {termsContent.map((section, index) => (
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

            {/* Limitations Section */}
            <Card className="border-0 shadow-lg mb-8">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-slate-900">
                  9. Pembatasan Tanggung Jawab
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {limitations.map((limitation, index) => (
                    <div key={index} className="border-l-4 border-teal-600 pl-4">
                      <h4 className="font-semibold text-slate-900 mb-2">
                        {limitation.title}
                      </h4>
                      <p className="text-slate-700">
                        {limitation.description}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card className="border-0 shadow-lg mb-8">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-slate-900">
                  10. Informasi Kontak
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700 mb-6">
                  Untuk pertanyaan atau klarifikasi mengenai syarat dan ketentuan ini, 
                  silakan hubungi kami:
                </p>
                <div className="bg-slate-50 rounded-lg p-6 space-y-3">
                  <div>
                    <span className="font-semibold text-slate-900">Email:</span>
                    <span className="text-slate-700 ml-2">legal@cvpelangiindah.co.id</span>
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

            {/* Agreement Statement */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="bg-teal-50 border border-teal-200 rounded-lg p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-4">
                    Pernyataan Persetujuan
                  </h3>
                  <p className="text-slate-700 leading-relaxed">
                    Dengan menggunakan layanan <span className="font-semibold text-teal-600">CV PELANGI INDAH</span>, 
                    Anda menyatakan bahwa telah membaca, memahami, dan menyetujui untuk terikat oleh 
                    syarat dan ketentuan ini. Jika Anda tidak menyetujui syarat ini, harap tidak 
                    menggunakan layanan kami.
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
            Butuh Klarifikasi?
          </h2>
          <p className="text-xl text-slate-600 mb-8">
            Tim hukum <span className="text-teal-600 font-semibold">CV PELANGI INDAH</span> siap 
            membantu menjelaskan setiap ketentuan yang Anda butuhkan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-lg transition-colors"
            >
              Hubungi Kami
            </a>
            <a 
              href="/privacy"
              className="inline-flex items-center justify-center px-8 py-3 border border-slate-300 text-slate-700 hover:bg-slate-100 font-semibold rounded-lg transition-colors"
            >
              Kebijakan Privasi
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}