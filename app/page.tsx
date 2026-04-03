'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';
import WhatsAppButton from '@/components/ui/WhatsAppButton';

export default function HomePage() {
  const [showModal, setShowModal] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const [modalDesc, setModalDesc] = useState('');

  useEffect(() => {
    // কোর্স কার্ডের জন্য ইভেন্ট লিসেনার
    const items = document.querySelectorAll('.course-item');
    const handleClick = (e: any) => {
      const item = e.currentTarget;
      const title = item.getAttribute('data-title');
      const desc = item.getAttribute('data-desc');
      setModalTitle(title);
      setModalDesc(desc);
      setShowModal(true);
    };
    items.forEach(item => item.addEventListener('click', handleClick));
    return () => items.forEach(item => item.removeEventListener('click', handleClick));
  }, []);

  return (
    <>
      <Navbar />
      <main className="container mx-auto px-4">
        {/* Hero Section */}
        <section className="hero py-12 text-center">
          <h1 className="text-3xl md:text-5xl font-bold">WELCOME TO NETEXPRESSJOB</h1>
          <div className="video-container my-6">
            <iframe
              width="100%"
              height="420"
              src="https://www.youtube.com/embed/tt2mvij4uak?autoplay=1&mute=1&loop=1&playlist=tt2mvij4uak"
              title="YouTube Short Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
              className="rounded-xl shadow-lg"
            ></iframe>
          </div>
          <p className="text-gray-700 max-w-3xl mx-auto">
            It is a Bangladeshi trusted online platform. It is a learning and earning process by using your valuable free time at home through your smart phone only. Learn in your mother tongue and earn from community courses & services.
          </p>
          <div className="btns flex gap-4 justify-center mt-6">
            <Link href="/login" className="btn bg-purple-600 text-white px-6 py-2 rounded-full">Login</Link>
            <Link href="/register" className="btn bg-gray-200 text-gray-800 px-6 py-2 rounded-full">Sign Up</Link>
            <a href="#" className="btn bg-green-600 text-white px-6 py-2 rounded-full">Apps Download</a>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="services py-12">
          <h2 className="text-2xl font-bold text-center mb-8">OUR SERVICES</h2>
          <div className="service-grid grid md:grid-cols-3 gap-6">
            <div className="service-card bg-white p-6 rounded-xl shadow text-center"><b>10+</b> Courses</div>
            <div className="service-card bg-white p-6 rounded-xl shadow text-center">Expert Trainer</div>
            <div className="service-card bg-white p-6 rounded-xl shadow text-center">Lifetime Access</div>
          </div>
        </section>

        {/* Popular Courses */}
        <section className="popular-courses py-12">
          <h2 className="text-2xl font-bold text-center mb-8">Popular Courses</h2>
          <div className="courses-container grid md:grid-cols-4 gap-6">
            {[1,2,3,4,5,6,7,8].map(i => (
              <div key={i} className="course-item bg-white rounded-xl shadow cursor-pointer" data-title={`Course ${i}`} data-desc={`Details of course ${i}`}>
                <img src={`https://i.postimg.cc/${i === 1 ? '3J2vsXnD' : i === 2 ? '6p0G39sW' : i === 3 ? 'gcChtSqW' : i === 4 ? 'FHmLNYBC' : i === 5 ? 'Pq5vvBhm' : i === 6 ? 'nLSj40cN' : i === 7 ? '50HHnLXy' : 'HxfrKnM2'}/course${i}.jpg`} alt="course" className="w-full h-40 object-cover rounded-t-xl" />
                <div className="course-info p-4">
                  <h3 className="font-bold">Course {i}</h3>
                  <a href="#" className="text-purple-600 text-sm">View Details</a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Impact Stats */}
        <section className="impact grid md:grid-cols-3 gap-6 py-12 text-center">
          <div className="ibox bg-purple-100 p-4 rounded-xl">Total Withdrawals: (3,184,681.256)$</div>
          <div className="ibox bg-purple-100 p-4 rounded-xl">Active Students: (7,886)$</div>
          <div className="ibox bg-purple-100 p-4 rounded-xl">Monthly Withdrawals: (6,370.23)$</div>
        </section>

        {/* FAQ */}
        <section id="faq" className="faq py-12 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">FREQUENTLY ASKED QUESTIONS</h2>
          <details className="faq-item border-b py-2"><summary className="cursor-pointer font-semibold">What is NetExpressJob?</summary><p className="mt-2 text-gray-600">NetExpressJob is a comprehensive online platform offering diverse educational resources and courses for learners of all ages.</p></details>
          <details className="faq-item border-b py-2"><summary className="cursor-pointer font-semibold">Do we need to pay any admission fee?</summary><p className="mt-2 text-gray-600">After your ID activation we may require small service charges for certain services. This is not an admission fee.</p></details>
          <details className="faq-item border-b py-2"><summary className="cursor-pointer font-semibold">Can we do this from the comfort of home?</summary><p className="mt-2 text-gray-600">Yes, all facilities are provided to learn from home via mobile or computer.</p></details>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />

      {/* Course Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-xl max-w-md w-full p-6" onClick={e => e.stopPropagation()}>
            <span className="float-right text-2xl cursor-pointer" onClick={() => setShowModal(false)}>&times;</span>
            <h3 className="text-xl font-bold mb-2">{modalTitle}</h3>
            <p>{modalDesc}</p>
          </div>
        </div>
      )}
    </>
  );
}
