import profile from "./assets/profile.jpg";

import gallery1 from "./assets/gallery1.jpeg";
import gallery2 from "./assets/gallery2.jpeg";
import gallery3 from "./assets/gallery3.jpeg";
import gallery4 from "./assets/gallery4.jpeg";
import gallery5 from "./assets/gallery5.jpeg";
import gallery6 from "./assets/gallery6.jpeg";
import { useState } from "react";

function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const galleries = [
    {
      image: gallery1,
      title: "PKKMB Universitas Harkat Negeri 2025",
      description:
        "Kegiatan penyambutan mahasiswa baru Universitas Harkat Negeri 2025.",
    },
    {
      image: gallery2,
      title:
        "Sambutan Ketua Pelaksana Pemira Politeknik Harapan Bersama 2024",
      description:
        "Memberikan sambutan dalam pelaksanaan pesta demokrasi mahasiswa.",
    },
    {
      image: gallery3,
      title:
        "Presentasi Project pada acara Invofest Universitas Harkat Negeri 2025",
      description:
        "Memperkenalkan project teknologi kepada siswa SMA/SMK.",
    },
    {
      image: gallery4,
      title:
        "Pemimpin Sidang (Presidium 1) Musyawarah Besar Ormawa 2024",
      description:
        "Memimpin jalannya sidang dan koordinasi forum organisasi mahasiswa.",
    },
    {
      image: gallery5,
      title:
        "Narasumber Workshop Penguatan Kelembagaan ITB Adias Pemalang",
      description:
        "Menjadi pemateri dalam workshop penguatan kelembagaan mahasiswa.",
    },
    {
      image: gallery6,
      title:
        "Sidang Istimewa Transformasi Politeknik Harapan Bersama",
      description:
        "Dokumentasi sidang istimewa transformasi menuju Universitas Harkat Negeri.",
    },
  ];

  const technicalSkills = [
  "Web Development",
  "Mobile Development",
  "Artificial Intelligence",
  "UI/UX Design",
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Python",
  "Java",
  "Flutter",
  "Flask",
  "REST API",
  "MySQL",
  "MongoDB",
  "Git & GitHub",
  "Figma",
];

const professionalSkills = [
  "Leadership",
  "Public Speaking",
  "Project Management",
  "Team Collaboration",
  "Problem Solving",
  "Critical Thinking",
  "Time Management",
  "Event Management",
  "Decision Making",
];

  const projects = [
  {
    title: "AI Konsultan Hukum",
    year: "2025",
    description: `
AI Konsultan Hukum merupakan proyek pengembangan website berbasis Artificial Intelligence yang dibuat sebagai tugas mini project pada mata kuliah Pengantar Kecerdasan Buatan. Proyek ini dirancang untuk membantu masyarakat memperoleh informasi hukum Indonesia secara lebih mudah dan interaktif melalui teknologi AI.

Sistem dibangun menggunakan Flask sebagai backend framework dan memanfaatkan kombinasi dataset Undang-Undang KUHP yang dikonversi ke format JSON serta integrasi Gemini API untuk menghasilkan jawaban yang lebih kontekstual.

Untuk meningkatkan pengalaman pengguna, aplikasi dilengkapi karakter virtual 2D interaktif yang mampu memberikan respon suara secara real-time. Pengguna dapat mengajukan pertanyaan melalui suara maupun teks, kemudian sistem akan memberikan jawaban dalam bentuk teks dan suara sehingga interaksi terasa seperti sedang berbicara langsung dengan seorang konsultan hukum virtual.

Fitur Utama:
• Konsultasi Hukum Berbasis AI
• Voice Input (Speech Recognition)
• Text-to-Speech Response
• Karakter Virtual 2D Interaktif
• Integrasi Gemini API
    `,
    technologies: [
      "Flask",
      "Python",
      "Gemini API",
      "Speech Recognition",
      "gTTS",
      "JavaScript",
      "Live2D Character",
    ],
    youtube: "https://www.youtube.com/embed/YXMsRBXekpQ",
    images: [
      "/projects/legal1.png",
      "/projects/legal2.png",
      "/projects/legal3.png",
      "/projects/legal4.png",
    ],
  },

  {
    title: "SmartWaste Kids",
    year: "2025",
    description: `
SmartWaste Kids merupakan aplikasi mobile edukasi lingkungan yang dikembangkan sebagai proyek capstone semester 5 oleh tim yang terdiri dari empat anggota. Proyek ini mengintegrasikan tujuh mata kuliah utama ke dalam satu solusi digital yang berfokus pada peningkatan kesadaran lingkungan bagi anak-anak dan remaja.

Aplikasi ini menghadirkan pengalaman belajar yang interaktif melalui fitur pemindaian sampah berbasis AI, chatbot edukasi lingkungan, sistem gamifikasi, serta materi pembelajaran dalam bentuk video animasi.

Melalui fitur klasifikasi sampah, pengguna dapat memindai objek sampah menggunakan kamera dan memperoleh informasi kategori sampah secara otomatis. Selain itu, sistem poin, level, dan leaderboard dirancang untuk meningkatkan motivasi pengguna dalam menerapkan kebiasaan menjaga lingkungan secara berkelanjutan.

Fitur Utama:
• Smart Waste Scanner
• Klasifikasi Sampah Otomatis
• Chatbot Edukasi Lingkungan
• Sistem Poin dan Level
• Leaderboard
• Video Pembelajaran Interaktif
    `,
    technologies: [
      "Flutter",
      "Machine Learning",
      "Firebase",
      "REST API",
    ],
    youtube: "https://www.youtube.com/embed/pz3rFLyrY7E",
    images: [],
  },

  {
    title: "MindTrack",
    year: "2026",
    description: `
MindTrack merupakan aplikasi mobile yang dikembangkan sebagai proyek capstone semester 6 dengan fokus pada deteksi dini dan pemantauan kondisi kesehatan mental pengguna melalui analisis aktivitas harian dan konsultasi berbasis Artificial Intelligence.

Proyek ini dikembangkan oleh tim yang terdiri dari dua orang dan mengintegrasikan enam mata kuliah utama semester 6, yaitu Mobile Development, Keamanan Data dan Jaringan, Web Service, Penjaminan Mutu Perangkat Lunak, Big Data, serta Pemrograman Sistem Cerdas 2.

Aplikasi ini dirancang untuk membantu pengguna memahami kondisi kesehatan mental mereka secara lebih terukur melalui kombinasi teknologi Artificial Intelligence, Speech Recognition, Big Data, dan layanan berbasis cloud.

Pengguna dapat melakukan konsultasi menggunakan suara maupun teks. Sistem akan mengumpulkan informasi yang diperlukan, melakukan analisis kondisi kesehatan mental, menghasilkan skor kesehatan mental, serta memberikan rekomendasi aktivitas yang sesuai dengan kebutuhan pengguna.

Selain itu, MindTrack menyediakan dashboard analitik yang menampilkan tren kesehatan mental, artikel edukatif, rekomendasi aktivitas, chatbot AI, serta riwayat perkembangan pengguna sehingga proses monitoring dapat dilakukan secara berkelanjutan.

Fitur Utama:
• Voice-Based Mental Health Consultation
• Speech-to-Text Processing
• Mental Health Scoring
• AI Chatbot
• Activity Recommendation System
• Mental Health Dashboard
• Google Trends Integration
• Mental Health History Tracking
    `,
    technologies: [
      "Flutter",
      "Big Data",
      "Machine Learning",
      "REST API",
      "Speech Recognition",
      "Cloud Computing",
    ],
    youtube: "",
    images: [],
    status: "In Development",
  },
];

  return (
    <main className="bg-[#f4f1ea] text-[#111] overflow-x-hidden scroll-smooth">
      {/* Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-[-10%] w-[500px] h-[500px] bg-[#ddd6ca] rounded-full blur-3xl opacity-30" />

        <div className="absolute bottom-0 right-[-10%] w-[500px] h-[500px] bg-[#e6ddd1] rounded-full blur-3xl opacity-40" />
      </div>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-[#f4f1ea]/70 border-b border-black/5">
        <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">
          <h1 className="font-medium tracking-tight">
            Abdullah Robithul Hasan
          </h1>

          <div className="hidden md:flex gap-8 text-sm text-black/50">
            <a href="#about" className="hover:text-black transition">
              About
            </a>

            <a href="#experience" className="hover:text-black transition">
              Experience
            </a>

            <a href="#projects" className="hover:text-black transition">
              Projects
            </a>

            <a href="#gallery" className="hover:text-black transition">
              Gallery
            </a>

            <a href="#skills" className="hover:text-black transition">
              Skills
            </a>

            <a href="#certificates" className="hover:text-black transition">
              Certificates
            </a>

            <a href="#contact" className="hover:text-black transition">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-20 md:pt-28 pb-24">
        <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
          {/* Left */}
          <div>
            <p className="uppercase tracking-[0.25em] text-xs text-black/35 mb-8">
              D4 Informatics Engineering Student
            </p>

            <h1 className="text-6xl md:text-8xl leading-[0.9] tracking-tight">
              <span className="serif italic">
                Abdullah
              </span>
              <br />
              Robithul Hasan
            </h1>

            <p className="mt-10 text-xl leading-relaxed text-black/65 max-w-xl">
              Mahasiswa D4 Teknik Informatika yang aktif dalam pengembangan
              organisasi, kepemimpinan mahasiswa, serta inovasi teknologi
              berbasis Web Development, Mobile Development, Artificial
              Intelligence, dan UI/UX Design.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="bg-black text-white px-7 py-3 rounded-full hover:opacity-90 transition"
              >
                Contact Me
              </a>

              <a
                href="https://drive.google.com/file/d/1CzrUaqGOY2OuLMIMbwEQ6bmtE6BndZiV/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-black/10 px-7 py-3 rounded-full hover:bg-black hover:text-white transition"
              >
                View CV
              </a>
            </div>

            <p className="mt-14 text-black/35 italic text-sm">
              “Technology, leadership, and design should create meaningful
              impact.”
            </p>
          </div>

          {/* Right */}
          <div className="flex justify-center md:justify-end">
            <div className="relative w-[280px] md:w-[340px]">
              <div className="absolute inset-0 bg-black/10 rounded-[32px] blur-2xl scale-95" />

              <img
                src={profile}
                alt="Profile"
                className="relative w-full rounded-[32px] object-cover shadow-[0_20px_80px_rgba(0,0,0,0.08)] hover:scale-[1.02] transition duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="max-w-5xl mx-auto px-6 py-28 border-t border-black/5"
      >
        <div className="mb-16">
          <p className="uppercase tracking-[0.25em] text-xs text-black/35 mb-4">
            About
          </p>

          <h2 className="text-4xl md:text-5xl serif leading-[1.1] tracking-tight">
            Building technology,
            <br />
            leading communities,
            <br />
            and creating impact.
          </h2>
        </div>

        <div className="max-w-3xl">
          <p className="text-xl leading-relaxed text-black/65">
            Saya adalah mahasiswa D4 Teknik Informatika yang memiliki minat
            pada Web Development, Mobile Development, Artificial Intelligence,
            serta UI/UX Design. Selain aktif membangun project digital, saya
            juga terlibat dalam berbagai kegiatan organisasi dan kepemimpinan
            kampus.
          </p>

          <p className="mt-8 text-xl leading-relaxed text-black/65">
            Bagi saya, teknologi bukan hanya tentang membangun sistem, tetapi
            juga tentang bagaimana solusi digital dapat memberikan pengalaman
            yang lebih baik dan berdampak bagi banyak orang.
          </p>
        </div>
      </section>

      {/* Experience */}
      <section
        id="experience"
        className="max-w-5xl mx-auto px-6 py-28 border-t border-black/5"
      >
        <div className="mb-20">
          <p className="uppercase tracking-[0.25em] text-xs text-black/35 mb-4">
            Experience
          </p>

          <h2 className="text-4xl md:text-5xl serif leading-[1.1] tracking-tight">
            Leadership,
            <br />
            innovation,
            <br />
            and collaboration.
          </h2>
        </div>

        <div className="space-y-14">
          {[
            {
              title: "Ketua Umum Badan Perwakilan Mahasiswa",
              year: "2025 — 2026",
              desc: "Memimpin lembaga legislatif mahasiswa dalam mengoordinasikan program kerja dan kolaborasi antar organisasi kampus.",
            },
            {
              title: "Ketua Pelaksana Pemilihan Raya Mahasiswa",
              year: "2024",
              desc: "Mengelola pelaksanaan pesta demokrasi kampus dengan koordinasi lintas divisi dan ribuan mahasiswa.",
            },
            {
              title: "2nd Place — International Innovation Technology Expo",
              year: "2024",
              desc: "Meraih penghargaan internasional kategori ICT melalui inovasi AI-based Interactive Digital Assistant.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="pb-10 border-b border-black/5"
            >
              <div className="flex justify-between flex-wrap gap-4">
                <h3 className="text-2xl font-medium">
                  {item.title}
                </h3>

                <span className="text-black/35">
                  {item.year}
                </span>
              </div>

              <p className="mt-5 text-black/60 leading-relaxed text-lg max-w-3xl">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="projects"
        className="max-w-6xl mx-auto px-6 py-28 border-t border-black/5"
      >
        <div className="mb-16">
          <p className="uppercase tracking-[0.25em] text-xs text-black/35 mb-4">
            Projects
          </p>

          <h2 className="text-4xl md:text-5xl serif leading-[1.1] tracking-tight">
            Building ideas
            <br />
            into impactful
            <br />
            digital solutions.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              onClick={() => setSelectedProject(project)}
              className="bg-white rounded-[28px] p-8 border border-black/5 cursor-pointer hover:-translate-y-2 transition"
            >
              <p className="text-black/35 text-sm">{project.year}</p>

              <h3 className="text-2xl mt-3">
                {project.title}
              </h3>

              <p className="mt-4 text-black/60 text-sm leading-relaxed">
                {project.description.substring(0, 120)}...
              </p>

              <button className="mt-6 text-black font-medium">
                View Details →
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section
        id="gallery"
        className="max-w-6xl mx-auto px-6 py-28 border-t border-black/5"
      >
        <div className="mb-16">
          <p className="uppercase tracking-[0.25em] text-xs text-black/35 mb-4">
            Gallery
          </p>

          <h2 className="text-4xl md:text-5xl serif leading-[1.1] tracking-tight">
            Moments,
            <br />
            experiences,
            <br />
            and stories.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {galleries.map((item, index) => (
            <div key={index} className="group">
              <div className="overflow-hidden rounded-[24px] bg-[#ebe7df]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-[300px] object-cover group-hover:scale-[1.03] transition duration-700"
                />
              </div>

              <div className="mt-4">
                <p className="text-base leading-relaxed text-black/75">
                  {item.title}
                </p>

                <p className="mt-2 text-sm text-black/40 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Certificates */}
      <section
        id="certificates"
        className="max-w-5xl mx-auto px-6 py-28 border-t border-black/5"
      >
        <div className="mb-14">
          <p className="uppercase tracking-[0.25em] text-xs text-black/35 mb-4">
            Certificates
          </p>

          <h2 className="text-4xl md:text-5xl serif leading-[1.1] tracking-tight">
            Learning,
            <br />
            certifications,
            <br />
            and achievements.
          </h2>
        </div>

        <div className="bg-white rounded-[32px] p-10 border border-black/5">
          <p className="text-lg leading-relaxed text-black/65 max-w-2xl">
            Kumpulan sertifikat pelatihan, workshop, seminar, kompetisi,
            dan kegiatan pengembangan diri yang telah saya ikuti selama
            perkuliahan dan pengembangan karier.
          </p>

          <a
            href="https://drive.google.com/drive/folders/13G3OeM1glrJO9RCEcvUtqbkEekqxp6kR?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 mt-10 bg-black text-white px-7 py-3 rounded-full hover:opacity-90 transition"
          >
            View Certificates →
          </a>
        </div>
      </section>

      {/* Skills */}
      <section
        id="skills"
        className="max-w-5xl mx-auto px-6 py-28 border-t border-black/5"
      >
        <div className="mb-14">
          <p className="uppercase tracking-[0.25em] text-xs text-black/35 mb-4">
            Skills
          </p>

          <h2 className="text-4xl md:text-5xl serif leading-[1.1] tracking-tight">
            Technical
            <br />
            and professional skills.
          </h2>
        </div>

        {/* Technical Skills */}
        <div className="mb-12">
          <h3 className="text-2xl font-medium mb-6">
            Technical Skills
          </h3>

          <div className="flex flex-wrap gap-3">
            {technicalSkills.map((skill, index) => (
              <div
                key={index}
                className="px-5 py-2 rounded-full bg-white border border-black/5 text-sm hover:-translate-y-1 transition"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>

        {/* Professional Skills */}
        <div>
          <h3 className="text-2xl font-medium mb-6">
            Professional Skills
          </h3>

          <div className="flex flex-wrap gap-3">
            {professionalSkills.map((skill, index) => (
              <div
                key={index}
                className="px-5 py-2 rounded-full bg-white border border-black/5 text-sm hover:-translate-y-1 transition"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="max-w-5xl mx-auto px-6 py-28 border-t border-black/5"
      >
        <h2 className="text-5xl md:text-6xl serif leading-[1.05] tracking-tight max-w-4xl">
          Let’s create meaningful digital experiences together.
        </h2>

        <div className="mt-14 grid md:grid-cols-2 gap-6">
          {/* Email */}
          <a
            href="mailto:abdullahrobith5@gmail.com"
            className="group bg-white rounded-[28px] p-7 border border-black/5 hover:-translate-y-1 transition"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#f4f1ea] flex items-center justify-center text-xl">
              ✉
            </div>

            <p className="mt-6 text-sm text-black/35 uppercase tracking-[0.2em]">
              Email
            </p>

            <h3 className="mt-2 text-xl">
              abdullahrobith5@gmail.com
            </h3>

            <p className="mt-3 text-black/45 text-sm">
              Contact me for collaboration or internship opportunities.
            </p>
          </a>

          {/* Instagram */}
          <a
            href="https://instagram.com/abdlrh._"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white rounded-[28px] p-7 border border-black/5 hover:-translate-y-1 transition"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#f4f1ea] flex items-center justify-center text-xl">
              ◎
            </div>

            <p className="mt-6 text-sm text-black/35 uppercase tracking-[0.2em]">
              Instagram
            </p>

            <h3 className="mt-2 text-xl">
              @abdlrh._
            </h3>

            <p className="mt-3 text-black/45 text-sm">
              Daily activities, projects, and campus experiences.
            </p>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/abdullahrobith"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white rounded-[28px] p-7 border border-black/5 hover:-translate-y-1 transition"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#f4f1ea] flex items-center justify-center text-xl">
              ◉
            </div>

            <p className="mt-6 text-sm text-black/35 uppercase tracking-[0.2em]">
              GitHub
            </p>

            <h3 className="mt-2 text-xl">
              github.com/abdullahrobith
            </h3>

            <p className="mt-3 text-black/45 text-sm">
              Explore my coding projects and repositories.
            </p>
          </a>

          {/* Location */}
          <div className="bg-white rounded-[28px] p-7 border border-black/5">
            <div className="w-12 h-12 rounded-2xl bg-[#f4f1ea] flex items-center justify-center text-xl">
              ⌂
            </div>

            <p className="mt-6 text-sm text-black/35 uppercase tracking-[0.2em]">
              Location
            </p>

            <h3 className="mt-2 text-xl">
              Tegal, Jawa Tengah
            </h3>

            <p className="mt-3 text-black/45 text-sm">
              Available for internship and collaboration opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-6 py-10 border-t border-black/5 text-sm text-black/35">
        ©Abdullah Robithul Hasan
      </footer>
      {selectedProject && (
        <div className="fixed inset-0 bg-black/60 z-[999] flex items-center justify-center p-4">
          <div className="bg-white max-w-5xl w-full max-h-[90vh] overflow-y-auto rounded-[32px] p-8 relative">

            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 text-2xl"
            >
              ✕
            </button>

            <h2 className="text-4xl mb-4">
              {selectedProject.title}
            </h2>

            {selectedProject.status && (
              <div className="inline-block px-4 py-2 bg-yellow-100 rounded-full mb-6">
                {selectedProject.status}
              </div>
            )}

            {selectedProject.youtube && (
              <div className="aspect-video mb-8">
                <iframe
                  className="w-full h-full rounded-2xl"
                  src={selectedProject.youtube}
                  title={selectedProject.title}
                  allowFullScreen
                />
              </div>
            )}

            <p className="text-lg text-black/70 leading-relaxed whitespace-pre-line">
              {selectedProject.description}
            </p>

            <div className="mt-8">
              <h3 className="text-2xl mb-4">
                Technologies
              </h3>

              <div className="flex flex-wrap gap-3">
                {selectedProject.technologies.map((tech, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 rounded-full bg-[#f4f1ea]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {selectedProject.images.length > 0 && (
              <div className="mt-10">
                <h3 className="text-2xl mb-4">
                  Screenshots
                </h3>

                <div className="grid md:grid-cols-2 gap-4">
                  {selectedProject.images.map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      alt=""
                      className="rounded-2xl"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

export default App;