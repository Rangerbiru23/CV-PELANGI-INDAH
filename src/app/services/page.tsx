'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Droplets, Shield, Wrench, CheckCircle, Clock, Users, Award, ArrowRight } from 'lucide-react'

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState('all')

  const services = [
    {
      id: 1,
      category: 'irigasi',
      icon: <Droplets className="w-12 h-12" />,
      title: "Sistem Irigasi Tetes",
      description: "Solusi irigasi efisien untuk pertanian modern dengan penghematan air hingga 70%",
      features: [
        "Penghematan air maksimal",
        "Puput tepat sasaran",
        "Sistem otomasi",
        "Monitoring real-time",
        "Ramah lingkungan"
      ],
      benefits: [
        "Meningkatkan hasil panen",
        "Mengurangi biaya operasional",
        "Penggunaan pupuk efisien",
        "Kontrol yang mudah"
      ],
      process: ["Survey lokasi", "Perencanaan sistem", "Instalasi", "Testing", "Training"]
    },
    {
      id: 2,
      category: 'irigasi',
      icon: <Droplets className="w-12 h-12" />,
      title: "Irigasi Sprinkler",
      description: "Sistem sprinkler modern untuk penyiraman area luas dengan distribusi air merata",
      features: [
        "Cakupan area luas",
        "Distribusi air merata",
        "Sistem kontrol otomatis",
        "Weather-based control",
        "Durable materials"
      ],
      benefits: [
        "Cocok untuk tanaman padi",
        "Penghematan tenaga kerja",
        "Hasil maksimal",
        "Mudah perawatan"
      ],
      process: ["Analisis tanah", "Desain layout", "Instalasi pipa", "Setup sprinkler", "Commissioning"]
    },
    {
      id: 3,
      category: 'drainase',
      icon: <Shield className="w-12 h-12" />,
      title: "Drainase Perkotaan",
      description: "Sistem drainase komprehensif untuk mencegah banjir di area perkotaan",
      features: [
        "Sistem saluran primer",
        "Drainase sekunder",
        "Box culvert",
        "Retention pond",
        "Pompa drainase"
      ],
      benefits: [
        "Mencegah banjir",
        "Meningkatkan kualitas air",
        "Infrastruktur berkelanjutan",
        "Nilai properti meningkat"
      ],
      process: ["Studi hidrologi", "Desain sistem", "Konstruksi", "Instalasi pompa", "Monitoring"]
    },
    {
      id: 4,
      category: 'drainase',
      icon: <Shield className="w-12 h-12" />,
      title: "Drainase Pertanian",
      description: "Solusi drainase khusus untuk lahan pertanian yang optimal",
      features: [
        "Subsurface drainage",
        "Surface drainage",
        "Water table control",
        "Saluran pembuangan",
        "Flood control"
      ],
      benefits: [
        "Mencegah waterlogging",
        "Meningkatkan produktivitas",
        "Tanah lebih sehat",
        "Panen lebih baik"
      ],
      process: ["Survey topografi", "Analisis tanah", "Desain drainase", "Konstruksi", "Maintenance"]
    },
    {
      id: 5,
      category: 'konstruksi',
      icon: <Wrench className="w-12 h-12" />,
      title: "Bendungan Kecil",
      description: "Konstruksi bendungan kecil untuk konservasi air dan irigasi",
      features: [
        "Desain bendungan",
        "Konstruksi inti",
        "Spillway design",
        "Instrumentasi",
        "Safety monitoring"
      ],
      benefits: [
        "Konservasi air",
        "Pengendalian banjir",
        "Irigasi berkelanjutan",
        "Multi-purpose use"
      ],
      process: ["Feasibility study", "Detailed design", "Construction", "Quality control", "Handover"]
    },
    {
      id: 6,
      category: 'konstruksi',
      icon: <Wrench className="w-12 h-12" />,
      title: "Saluran Irigasi",
      description: "Pembangunan saluran irigasi primer, sekunder, dan tersier",
      features: [
        "Saluran beton",
        "Lining system",
        "Gate control",
        "Flow measurement",
        "Maintenance access"
      ],
      benefits: [
        "Distribusi air efisien",
        "Minimal losses",
        "Durabilitas tinggi",
        "Mudah dioperasikan"
      ],
      process: ["Route survey", "Hydraulic design", "Construction", "Installation", "Testing"]
    }
  ]

  const categories = [
    { id: 'all', name: 'Semua Layanan', icon: <Wrench className="w-5 h-5" /> },
    { id: 'irigasi', name: 'Irigasi', icon: <Droplets className="w-5 h-5" /> },
    { id: 'drainase', name: 'Drainase', icon: <Shield className="w-5 h-5" /> },
    { id: 'konstruksi', name: 'Konstruksi', icon: <Wrench className="w-5 h-5" /> }
  ]

  const filteredServices = activeCategory === 'all' 
    ? services 
    : services.filter(service => service.category === activeCategory)

  const whyChooseUs = [
    {
      icon: <Award className="w-8 h-8" />,
      title: "Sertifikasi Profesional",
      description: "Tim kami memiliki sertifikasi nasional dan internasional dalam konstruksi irigasi dan drainase"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Tim Ahli Berpengalaman",
      description: "Didukung oleh insinyur dan teknisi dengan pengalaman lebih dari 10 tahun di bidangnya"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Pengerjaan Tepat Waktu",
      description: "Komitmen pada deadline dengan manajemen proyek yang efisien dan transparan"
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Kualitas Terjamin",
      description: "Standar kualitas tertinggi dengan material terbaik dan quality control ketat"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">
              Layanan <span className="text-yellow-300">CV PELANGI INDAH</span>
            </h1>
            <p className="text-xl opacity-95">
              Solusi Komprehensif untuk Konstruksi Jaringan Irigasi dan Drainase
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-white sticky top-0 z-10 border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? "default" : "outline"}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center gap-2 px-6 py-3 ${
                  activeCategory === category.id 
                    ? 'bg-teal-600 hover:bg-teal-700' 
                    : 'border-teal-200 text-teal-700 hover:bg-teal-50'
                }`}
              >
                {category.icon}
                {category.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {filteredServices.map((service) => (
              <Card key={service.id} className="border-0 shadow-lg hover:shadow-xl transition-all">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="text-teal-600 bg-teal-50 p-3 rounded-lg">
                      {service.icon}
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-2xl font-bold text-slate-900 mb-3">
                        {service.title}
                      </CardTitle>
                      <p className="text-slate-600 text-lg">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Features */}
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-3">Fitur Utama:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {service.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-teal-600 flex-shrink-0" />
                          <span className="text-slate-700 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Benefits */}
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-3">Manfaat:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {service.benefits.map((benefit, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <ArrowRight className="w-4 h-4 text-cyan-600 flex-shrink-0" />
                          <span className="text-slate-700 text-sm">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Process */}
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-3">Proses Pengerjaan:</h4>
                    <div className="flex flex-wrap gap-2">
                      {service.process.map((step, index) => (
                        <span 
                          key={index}
                          className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm"
                        >
                          {index + 1}. {step}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Mengapa Memilih <span className="text-teal-600">CV PELANGI INDAH</span>?
            </h2>
            <p className="text-xl text-slate-600">
              Keunggulan yang membuat kami menjadi pilihan terbaik untuk proyek Anda
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow text-center">
                <CardContent className="p-8">
                  <div className="text-teal-600 mb-4 flex justify-center">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-slate-900">{item.title}</h3>
                  <p className="text-slate-600">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service Process */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Proses Kerja Kami</h2>
            <p className="text-xl text-slate-600">
              Metodologi sistematis untuk hasil terbaik
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-5 gap-8">
              {[
                { step: 1, title: "Konsultasi", desc: "Diskusi kebutuhan dan tujuan proyek" },
                { step: 2, title: "Survey & Analisis", desc: "Investigasi lapangan dan studi kelayakan" },
                { step: 3, title: "Perencanaan", desc: "Desain detail dan perhitungan teknis" },
                { step: 4, title: "Implementasi", desc: "Konstruksi dan instalasi sistem" },
                { step: 5, title: "Handover", desc: "Serah terima dan training penggunaan" }
              ].map((phase) => (
                <div key={phase.step} className="text-center">
                  <div className="w-16 h-16 bg-teal-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                    {phase.step}
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">{phase.title}</h3>
                  <p className="text-slate-600 text-sm">{phase.desc}</p>
                </div>
              ))}
            </div>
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
            Konsultasikan kebutuhan irigasi dan drainase Anda dengan tim ahli 
            <span className="font-bold text-yellow-300"> CV PELANGI INDAH</span> sekarang juga!
          </p>
          <Button size="lg" className="bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-semibold px-8 py-4 text-lg">
            Dapatkan Penawaran Gratis
          </Button>
        </div>
      </section>
    </div>
  )
}