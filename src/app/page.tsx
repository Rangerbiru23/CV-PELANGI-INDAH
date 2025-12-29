'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Phone, Mail, MapPin, CheckCircle, Droplets, Shield, Wrench } from 'lucide-react'

export default function HomePage() {
  const [activeService, setActiveService] = useState(0)

  const services = [
    {
      icon: <Droplets className="w-8 h-8" />,
      title: "Jaringan Irigasi",
      description: "Perencanaan dan pembangunan sistem irigasi modern untuk pertanian yang berkelanjutan",
      features: ["Irigasi Tetes", "Irigasi Sprinkler", "Sistem Pompa", "Manajemen Air"]
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Drainase",
      description: "Solusi drainase komprehensif untuk mencegah banjir dan mengelola air permukaan",
      features: ["Drainase Perkotaan", "Drainase Pertanian", "Sistem Pengendalian Banjir", "Perbaikan Tanah"]
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: "Konstruksi Sipil",
      description: "Pekerjaan konstruksi sipil berkualitas dengan standar tertinggi",
      features: ["Bendungan Kecil", "Saluran Irigasi", "Konstruksi Beton", "Pekerjaan Tanah"]
    }
  ]

  const projects = [
    {
      title: "Sistem Irigasi Pertanian Modern",
      location: "Kabupaten Ogan Komering Ulu",
      description: "Pembangunan sistem irigasi tetes untuk 500 hektar lahan pertanian",
      status: "Selesai"
    },
    {
      title: "Drainase Perkotaan",
      location: "Baturaja Timur",
      description: "Perbaikan dan pembangunan sistem drainase kota seluas 10 km",
      status: "Selesai"
    },
    {
      title: "Bendungan Kecil",
      location: "Desa Baturaja Lama",
      description: "Konstruksi bendungan kecil untuk konservasi air",
      status: "Dalam Progres"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-teal-600 to-cyan-600 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-4 py-24 lg:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-8">
              <img 
                src="/logo.png" 
                alt="CV PELANGI INDAH Logo" 
                className="w-32 h-32 mx-auto mb-6 rounded-full bg-white p-2 shadow-2xl"
              />
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-yellow-300 to-yellow-400 text-transparent bg-clip-text">
                CV PELANGI INDAH
              </span>
            </h1>
            <p className="text-2xl lg:text-3xl mb-8 font-light">
              Konstruksi Jaringan Irigasi dan Drainase Terpercaya
            </p>
            <p className="text-lg lg:text-xl mb-12 max-w-2xl mx-auto opacity-95">
              Solusi terintegrasi untuk infrastruktur air yang mendukung ketahanan pangan dan pengelolaan sumber daya air berkelanjutan
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-semibold px-8 py-4 text-lg">
                Hubungi Kami
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-teal-600 font-semibold px-8 py-4 text-lg">
                Lihat Portfolio
              </Button>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-slate-50 to-transparent"></div>
      </section>

      {/* Company Highlight */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Mengapa Memilih <span className="text-teal-600">CV PELANGI INDAH</span>?
            </h2>
            <p className="text-xl text-slate-600">
              Perusahaan konstruksi terkemuka dengan pengalaman lebih dari 10 tahun dalam bidang irigasi dan drainase
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-teal-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Berkualitas Tinggi</h3>
                <p className="text-slate-600">Standar konstruksi terbaik dengan material berkualitas dan tenaga ahli berpengalaman</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Droplets className="w-8 h-8 text-cyan-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Ahli di Bidangnya</h3>
                <p className="text-slate-600">Spesialisasi dalam jaringan irigasi dan drainase dengan pemahaman mendalam akan kebutuhan lokal</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-yellow-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Terpercaya</h3>
                <p className="text-slate-600">Reputasi terbaik dengan track record proyek yang berhasil di seluruh Sumatera Selatan</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Layanan Unggulan Kami</h2>
            <p className="text-xl text-slate-600">Solusi komprehensif untuk kebutuhan infrastruktur air Anda</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card 
                key={index}
                className={`border-2 cursor-pointer transition-all ${
                  activeService === index 
                    ? 'border-teal-600 shadow-xl scale-105' 
                    : 'border-slate-200 hover:border-teal-300'
                }`}
                onClick={() => setActiveService(index)}
              >
                <CardContent className="p-8">
                  <div className="text-teal-600 mb-4">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-slate-900">{service.title}</h3>
                  <p className="text-slate-600 mb-6">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-slate-700">
                        <CheckCircle className="w-4 h-4 text-teal-600 mr-2 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Proyek Terbaru</h2>
            <p className="text-xl text-slate-600">Hasil karya terbaik dari <span className="text-teal-600 font-semibold">CV PELANGI INDAH</span></p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-semibold text-slate-900">{project.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      project.status === 'Selesai' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  <div className="flex items-center text-slate-600 mb-3">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span className="text-sm">{project.location}</span>
                  </div>
                  <p className="text-slate-600">{project.description}</p>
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
            Siap Mewujudkan Proyek Infrastruktur Air Anda?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Percayakan kebutuhan irigasi dan drainase Anda kepada ahlinya. 
            <span className="font-bold text-yellow-300"> CV PELANGI INDAH</span> siap membantu!
          </p>
          <Button size="lg" className="bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-semibold px-8 py-4 text-lg">
            Konsultasi Gratis
          </Button>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <Phone className="w-8 h-8 text-teal-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Telepon</h3>
              <p className="text-slate-300">082382466172</p>
            </div>
            <div>
              <MapPin className="w-8 h-8 text-teal-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Alamat</h3>
              <p className="text-slate-300">
                JALAN DADARAMO SUGONDO, Desa/Kelurahan Baturaja Lama<br />
                Kec. Baturaja Timur, Kab. Ogan Komering Ulu<br />
                Provinsi Sumatera Selatan
              </p>
            </div>
            <div>
              <Mail className="w-8 h-8 text-teal-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Email</h3>
              <p className="text-slate-300">info@cvpelangiindah.co.id</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}