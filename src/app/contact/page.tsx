'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    })
    
    setTimeout(() => setIsSubmitted(false), 5000)
  }

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Telepon",
      details: ["082382466172"],
      action: "tel:082382466172"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      details: ["info@cvpelangiindah.co.id", "admin@cvpelangiindah.co.id"],
      action: "mailto:info@cvpelangiindah.co.id"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Alamat Kantor",
      details: [
        "JALAN DADARAMO SUGONDO",
        "Desa/Kelurahan Baturaja Lama",
        "Kec. Baturaja Timur",
        "Kab. Ogan Komering Ulu",
        "Provinsi Sumatera Selatan"
      ],
      action: "#"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Jam Operasional",
      details: [
        "Senin - Jumat: 08:00 - 17:00",
        "Sabtu: 08:00 - 15:00",
        "Minggu: Tutup"
      ],
      action: "#"
    }
  ]

  const services = [
    "Konsultasi Irigasi",
    "Survey Lokasi",
    "Perencanaan Proyek",
    "Konstruksi Drainase",
    "Maintenance Sistem",
    "Pelatihan Teknis"
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">
              Hubungi <span className="text-yellow-300">CV PELANGI INDAH</span>
            </h1>
            <p className="text-xl opacity-95">
              Siap Membantu Kebutuhan Konstruksi Irigasi dan Drainase Anda
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="text-teal-600 mb-4 flex justify-center">
                    {info.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-slate-900">{info.title}</h3>
                  <div className="space-y-2">
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-slate-600">{detail}</p>
                    ))}
                  </div>
                  {info.action !== "#" && (
                    <Button 
                      variant="link" 
                      className="text-teal-600 hover:text-teal-700 mt-4 p-0"
                      onClick={() => window.open(info.action, '_blank')}
                    >
                      Hubungi Sekarang
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-3xl font-bold text-slate-900">
                Kirim Pesan kepada Kami
                  </CardTitle>
                  <p className="text-slate-600">
                    Tim profesional kami siap membantu kebutuhan proyek Anda
                  </p>
                </CardHeader>
                <CardContent>
                  {isSubmitted ? (
                    <div className="text-center py-12">
                      <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                      <h3 className="text-2xl font-semibold text-slate-900 mb-2">
                        Pesan Terkirim!
                      </h3>
                      <p className="text-slate-600">
                        Terima kasih telah menghubungi kami. Kami akan segera merespons pesan Anda.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">
                            Nama Lengkap *
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                            placeholder="Masukkan nama lengkap"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">
                            Email *
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                            placeholder="email@example.com"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">
                            Nomor Telepon *
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                            placeholder="08xx-xxxx-xxxx"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">
                            Subjek *
                          </label>
                          <select
                            name="subject"
                            value={formData.subject}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                          >
                            <option value="">Pilih Subjek</option>
                            {services.map((service) => (
                              <option key={service} value={service}>
                                {service}
                              </option>
                            ))}
                            <option value="Lainnya">Lainnya</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Pesan *
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          required
                          rows={6}
                          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                          placeholder="Jelaskan kebutuhan proyek Anda secara detail..."
                        />
                      </div>

                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-4 text-lg"
                      >
                        {isSubmitting ? (
                          <div className="flex items-center justify-center">
                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                            Mengirim...
                          </div>
                        ) : (
                          <div className="flex items-center justify-center">
                            <Send className="w-5 h-5 mr-2" />
                            Kirim Pesan
                          </div>
                        )}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Map & Office Info */}
            <div className="space-y-8">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-slate-900">
                    Lokasi Kantor Kami
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-slate-200 rounded-lg h-64 flex items-center justify-center mb-6">
                    <div className="text-center text-slate-600">
                      <MapPin className="w-12 h-12 mx-auto mb-2" />
                      <p>Peta Lokasi</p>
                      <p className="text-sm">Baturaja Lama, Ogan Komering Ulu</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-2">Alamat Lengkap:</h4>
                      <p className="text-slate-600">
                        JALAN DADARAMO SUGONDO<br />
                        Desa/Kelurahan Baturaja Lama<br />
                        Kecamatan Baturaja Timur<br />
                        Kabupaten Ogan Komering Ulu<br />
                        Provinsi Sumatera Selatan
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-slate-900">
                    Informasi Penting
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-2">Response Time:</h4>
                    <p className="text-slate-600">
                      Email: 1-2 hari kerja<br />
                      Telepon: Segera saat jam operasional
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-2">Layanan Darurat:</h4>
                    <p className="text-slate-600">
                      Untuk keadaan darurat terkait sistem irigasi/drainase, 
                      silakan hubungi nomor telepon kami langsung.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Pertanyaan yang Sering Diajukan
            </h2>
            <p className="text-xl text-slate-600">
              Informasi penting tentang layanan <span className="text-teal-600">CV PELANGI INDAH</span>
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {[
              {
                question: "Berapa lama waktu pengerjaan proyek irigasi?",
                answer: "Waktu pengerjaan tergantung pada skala dan kompleksitas proyek. Proyek kecil membutuhkan 2-4 minggu, sedangkan proyek besar dapat memakan waktu 2-6 bulan."
              },
              {
                question: "Apakah CV PELANGI INDAH melayani proyek di luar Sumatera Selatan?",
                answer: "Ya, kami melayani proyek di seluruh Indonesia dengan prioritas wilayah Sumatera Selatan dan sekitarnya."
              },
              {
                question: "Bagaimana sistem pembayaran untuk proyek?",
                answer: "Kami menggunakan sistem termin pembayaran sesuai progres pekerjaan, dengan DP 30% dan pelunasan setelah serah terima proyek."
              },
              {
                question: "Apakah ada garansi untuk pekerjaan?",
                answer: "Ya, kami memberikan garansi konstruksi selama 1 tahun untuk seluruh pekerjaan dan garansi material sesuai dengan ketentuan produsen."
              }
            ].map((faq, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-slate-900 mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-slate-600">
                    {faq.answer}
                  </p>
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
            Siap Memulai Proyek Anda?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Tim ahli <span className="font-bold text-yellow-300">CV PELANGI INDAH</span> siap 
            memberikan solusi terbaik untuk kebutuhan irigasi dan drainase Anda.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-semibold px-8 py-4 text-lg">
              <Phone className="w-5 h-5 mr-2" />
              Hubungi Sekarang
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-teal-600 font-semibold px-8 py-4 text-lg">
              <Mail className="w-5 h-5 mr-2" />
              Kirim Email
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}