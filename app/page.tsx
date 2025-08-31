
"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, Star, ShieldCheck, HeartPulse, Phone, Send } from "lucide-react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Doctors", href: "#doctors" },
  { label: "Specialists", href: "#specialists" },
  { label: "About", href: "#about" },
  { label: "Hours", href: "#hours" },
  { label: "Insurance", href: "#insurance" },
  { label: "Contact", href: "#contact" },
];

const features = [
  { icon: <ShieldCheck className="w-6 h-6" />, title: "Accredited clinicians", desc: "Experienced doctors and nurses delivering safe, evidence‑based care." },
  { icon: <HeartPulse className="w-6 h-6" />, title: "On‑site laboratory", desc: "Rapid diagnostics for common conditions to guide timely treatment." },
  { icon: <Star className="w-6 h-6" />, title: "Patient‑centred", desc: "Clear explanations, respectful care, and follow‑up after your visit." },
  { icon: <HeartPulse className="w-6 h-6" />, title: "Radiological services", desc: "Ultrasound, echocardiography, transvaginal ultrasound, and ECG for accurate, non‑invasive diagnostics." },
  { icon: <ShieldCheck className="w-6 h-6" />, title: "In‑patient services", desc: "Admissions for medical and surgical care with 24/7 nursing support, allowing patients to stay as long as needed." },
];

const labCategories = [
  { title: "Clinical Biochemistry", items: ["Liver function test","Renal function test","Lipid profile","Creatine kinase‑MB","Uric acid","Electrolytes (Na, K, Ca, Cl)","Amylase","D‑Dimer","PSA","HbA1c","Cardiac Troponin (T/I)","C‑Reactive Protein","Thyroid tests (TSH, T3, T4)","Hormone assays (Progesterone, LH, FSH, Testosterone, Prolactin, Vit D, Vit B12)","C‑Peptide"] },
  { title: "Microbiology & Parasitology", items: ["Blood slide (MPS)","Urinalysis","Urine M.C.S","Stool M.C.S","Swab (Ear, Throat, Urethral)","Pap smear (cytology)","Semen analysis"] },
  { title: "Serology", items: ["Typhoid test","RPR (Syphilis) test","Hepatitis B","Sugar test","Pregnancy test","HIV (VCT) test","Blood grouping","Helicobacter pylori test","Gonorrhoea","TB‑LAM (urine)"] },
  { title: "Haematology", items: ["Full blood count","ESR","Hb","Sickling test (Sickle Cell)","TAT"] },
];

function LabAccordion(){
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">Laboratory tests</h3>
      <p className="mt-1 text-slate-600 text-sm">Comprehensive diagnostics with same‑day results for most tests.</p>
      <div className="mt-4 divide-y divide-slate-200">
        {labCategories.map(cat => (
          <div key={cat.title}>
            <button className="w-full text-left py-3 font-medium hover:bg-slate-50 rounded-xl px-2"
              onClick={()=>setOpen(open===cat.title?null:cat.title)}>
              {open===cat.title?"▼ ":"▶ "} {cat.title}
            </button>
            {open===cat.title && (
              <ul className="pl-6 pb-3 list-disc text-slate-700">
                {cat.items.map(item=>(<li key={item} className="py-0.5">{item}</li>))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function DentalAccordion(){
  const [open, setOpen] = useState(false);
  const items = ["Permanent filling","Temporal filling","Scaling and polishing","Denture cleaning","Simple extraction","Molar extraction","Surgical extraction","Crown recementation","Deciduous tooth extraction","Consultation in general dentistry","Operculectomy","Frenulectomy"];
  return (
    <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
      <button className="w-full text-left py-3 font-semibold hover:bg-slate-50 rounded-xl px-2" onClick={()=>setOpen(!open)}>
        {open?"▼ ":"▶ "} Dental Services
      </button>
      {open && (<ul className="pl-6 pb-3 list-disc text-slate-700 mt-2">{items.map(it=> <li key={it} className="py-0.5">{it}</li>)}</ul>)}
    </div>
  );
}

const specialists = [
  { name: "Obstetrics & Gynaecology", notes: "Antenatal care, deliveries, family planning" },
  { name: "Surgery", notes: "Minor and major procedures; safe referrals for complex operations" },
  { name: "Orthopaedics", notes: "Bone, joint and musculoskeletal care; fractures and sprains" },
  { name: "Ophthalmology", notes: "Eye exams, infection treatment and surgical referrals" },
  { name: "Paediatrics", notes: "Care for infants, children and adolescents; immunisations" },
  { name: "Internal Medicine (Physician)", notes: "Adult medicine and chronic disease management; complex cases" },
  { name: "Urology", notes: "Urinary tract, bladder, kidney and male health" },
  { name: "Endoscopy & Colonoscopy", notes: "Diagnostic procedures for stomach, intestines and bowel health" },
  { name: "Radiological Services", notes: "Ultrasound, echocardiography, transvaginal ultrasound and ECG" },
  { name: "ENT (Ear, Nose & Throat)", notes: "Consultations and treatments for ear, nose, and throat conditions" }
];

export default function Page(){
  const [mounted, setMounted] = useState(false);
  useEffect(()=>{ setMounted(true); },[]);
  const [open, setOpen] = useState(false);
  const go = (e:any, id:string)=>{ e.preventDefault(); document.querySelector(id)?.scrollIntoView({behavior:"smooth"}); setOpen(false); };

  return (
  <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
    {/* Header */}
    <header className="sticky top-0 z-50 bg-white/70 backdrop-blur border-b border-slate-200">
      <nav className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <a href="#home" onClick={(e)=>go(e,"#home")} className="flex items-center gap-2 font-bold text-xl">
          <img src="/logo.png" alt="Royal Medical Centre logo" className="h-10 w-10 rounded-full object-contain"/>
          Royal Medical Centre
        </a>
        <div className="hidden md:flex gap-6 items-center">
          {navItems.map(item=>(<a key={item.href} href={item.href} onClick={(e)=>go(e,item.href)} className="text-sm font-medium text-slate-600 hover:text-slate-900">{item.label}</a>))}
          <a href="https://wa.me/260974276568" target="_blank" className="inline-flex items-center rounded-2xl bg-green-600 px-4 py-2 text-white text-sm shadow-sm hover:shadow"><Phone className="w-4 h-4 mr-2"/>Contact</a>
        </div>
        <button className="md:hidden p-2 rounded-lg hover:bg-slate-100" onClick={()=>setOpen(true)}><Menu className="w-6 h-6"/></button>
      </nav>
      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-4 flex flex-col gap-2">
            {navItems.map(item=>(<a key={item.href} href={item.href} onClick={(e)=>go(e,item.href)} className="py-2 text-slate-700">{item.label}</a>))}
            <button className="mt-2 inline-flex items-center rounded-2xl bg-slate-900 px-4 py-2 text-white" onClick={()=>setOpen(false)}><X className="w-4 h-4 mr-2"/>Close</button>
          </div>
        </div>
      )}
    </header>

    {/* Hero */}
    <section id="home" className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-10 items-center">
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.6}}>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">Quality family healthcare in Kitwe</h1>
          <p className="mt-4 text-lg text-slate-600">Compassionate, evidence‑based care with same‑day attention for most visits. Book online, walk in, or call us—your health comes first.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="https://wa.me/260974276568" className="inline-flex items-center rounded-2xl bg-green-600 px-5 py-3 text-white shadow-sm hover:shadow-md"><Phone className="w-4 h-4 mr-2"/> WhatsApp 0974 276 568</a>
            <a href="https://wa.me/260966192272" className="inline-flex items-center rounded-2xl bg-green-600 px-5 py-3 text-white shadow-sm hover:shadow-md"><Phone className="w-4 h-4 mr-2"/> WhatsApp 0966 192 272</a>
          </div>
        </motion.div>
        <motion.div initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}} transition={{duration:0.6,delay:0.1}}>
          <img src="/logo.png" alt="Royal Medical Centre logo" className="mx-auto h-48 w-auto"/>
        </motion.div>
      </div>
    </section>

    {/* Services */}
    <section id="services" className="py-16 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">Our Services</h2>
        <p className="mt-2 text-slate-600">Comprehensive outpatient care supported by experienced clinicians and on‑site diagnostics.</p>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f,i)=>(
            <div key={i} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="w-10 h-10 rounded-2xl bg-slate-900/90 text-white grid place-items-center">{f.icon}</div>
              <h3 className="mt-4 font-semibold text-lg text-slate-900">{f.title}</h3>
              <p className="mt-1 text-slate-600">{f.desc}</p>
            </div>
          ))}
        </div>
        <LabAccordion/>
        <DentalAccordion/>
      </div>
    </section>

    {/* Doctors */}
    <section id="doctors" className="py-16 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-900">Our Doctors</h2>
        <p className="mt-2 text-slate-600">Experienced general practitioners with a patient‑first approach.</p>
        <div className="mt-8 grid sm:grid-cols-2 gap-6">
          {[
            { name: "Dr. Shovkat Boltaboev", degree: "MBBS — General Medical Officer (General Practitioner)" },
            { name: "Dr. Nsampu Dondy", degree: "MBBS — General Medical Officer (General Practitioner)" }
          ].map(doc=>(
            <div key={doc.name} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="aspect-video rounded-2xl bg-slate-100"/>
              <h3 className="mt-4 font-semibold text-slate-900">{doc.name}</h3>
              <p className="text-slate-600 text-sm">{doc.degree}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Specialists */}
    <section id="specialists" className="py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-900">Specialist Services</h2>
        <p className="mt-2 text-slate-600 max-w-2xl">Our resident and visiting specialists provide advanced care with smooth on‑site coordination and referrals. Consultations are available with each specialist.</p>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {specialists.map(s=>(
            <div key={s.name} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="font-semibold text-slate-900">{s.name}</h3>
              <p className="mt-2 text-slate-600 text-sm">{s.notes}</p>
              <a href="https://wa.me/260966192272" target="_blank" className="mt-4 inline-flex items-center rounded-2xl bg-green-700 px-3 py-2 text-white text-sm shadow-sm hover:shadow">Book via WhatsApp</a>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* About */}
    <section id="about" className="py-16 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">About Royal Medical Centre</h2>
          <p className="mt-3 text-slate-600">
            We are a community-focused Hospital in Kitwe offering general practice, minor and major procedures,
            preventive care, women’s and men’s health, and chronic disease management.
            We also provide in‑patient services for medical and surgical care with round‑the‑clock support,
            for as long as required.
          </p>
        </div>
        <img src="/logo.png" alt="Royal Medical Centre" className="mx-auto h-40 w-auto" />
      </div>
    </section>

    {/* Hours */}
    <section id="hours" className="py-16 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-900">Opening Hours</h2>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="font-semibold">Open 24/7</h3>
            <p className="text-slate-600">Mon – Sun · Walk-ins welcome</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="font-semibold">Insurance Accepted</h3>
            <p className="text-slate-600">NHIMA · Yellow Stripe · Liberty · Tauro · Medlink · MSO · and more</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="font-semibold">Call / WhatsApp</h3>
            <p className="text-slate-600">+260 974 276 568 · +260 966 192 272</p>
          </div>
        </div>
      </div>
    </section>

    {/* Insurance */}
    <section id="insurance" className="py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-900">Insurance & Payment</h2>
        <p className="mt-2 text-slate-600">We partner with major insurers for your convenience.</p>
        <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-3 text-slate-700 list-disc list-inside">
          <li>NHIMA</li>
          <li>Yellow Stripe</li>
          <li>Liberty Insurance</li>
          <li>Tauro</li>
          <li>Medlink</li>
          <li>Medical Services Organisation (MSO)</li>
          <li>Solar EXPLOCHEM</li>
          <li>Opermin</li>
          <li>Pangaea ADD Capital</li>
          <li>SKT Mining</li>
        </ul>
      </div>
    </section>

    {/* Map */}
    <section id="map" className="py-16 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-900">Find us</h2>
        <p className="mt-2 text-slate-600">Plot No. 13500 A, Freedom Avenue, Parklands, Kitwe, Zambia</p>
        <div className="mt-6 rounded-3xl overflow-hidden border border-slate-200 shadow-sm">
          <iframe title="Royal Medical Centre Map" className="w-full h-96" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Plot%20No.%2013500%20A%20Freedom%20Avenue%20Parklands%20Kitwe%20Zambia&output=embed"></iframe>
        </div>
      </div>
    </section>

    {/* Contact */}
    <section id="contact" className="py-16 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-900">Contact Royal Medical Centre</h2>
        <p className="mt-2 text-slate-600">Call, WhatsApp, or leave a message—we’ll confirm your appointment shortly.</p>
        <div className="mt-8 grid lg:grid-cols-2 gap-8">
          <form className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <label className="block text-sm font-medium text-slate-700">Name
              <input className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" placeholder="Your name" />
            </label>
            <label className="block text-sm font-medium text-slate-700 mt-4">Email
              <input type="email" className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" placeholder="royalmedicalcentre1@gmail.com" />
            </label>
            <label className="block text-sm font-medium text-slate-700 mt-4">Message
              <textarea rows={4} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" placeholder="Preferred date/time or reason for visit" />
            </label>
            <button type="button" className="mt-4 inline-flex items-center rounded-2xl bg-slate-900 px-4 py-2 text-white"><Send className="w-4 h-4 mr-2"/> Send message</button>
          </form>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold">Visit</h3>
            <p className="mt-1 text-slate-600">Plot No. 13500 A, Freedom Avenue, Parklands, Kitwe, Zambia</p>
            <h3 className="mt-6 text-lg font-semibold">Call / WhatsApp</h3>
            <p className="mt-1 text-slate-600">+260 974 276 568 · +260 966 192 272</p>
            <h3 className="mt-6 text-lg font-semibold">Email</h3>
            <p className="mt-1 text-slate-600">royalmedicalcentre1@gmail.com</p>
          </div>
        </div>
      </div>
    </section>

    {/* Footer */}
    <footer className="py-10 bg-slate-50 border-t border-slate-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between">
        <p className="text-sm text-slate-500">© {new Date().getFullYear()} Royal Medical Centre. All rights reserved.</p>
        <div className="flex gap-4 text-sm text-slate-500">
          <a href="#" className="hover:text-slate-700">Privacy</a>
          <a href="#" className="hover:text-slate-700">Terms</a>
        </div>
      </div>
    </footer>
  </div>
  );
}
