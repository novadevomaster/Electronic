
import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <h1 className="text-5xl font-black text-slate-900 mb-8 leading-tight">We're here to help you <span className="text-blue-600">navigate</span> tech.</h1>
          <p className="text-gray-500 text-lg mb-12 leading-relaxed">
            Have questions about a specific product? Need help with your purchase or just want to give us feedback? Reach out to our team of tech enthusiasts.
          </p>

          <div className="space-y-8">
            <div className="flex items-start space-x-6">
              <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl"><Mail className="w-6 h-6" /></div>
              <div>
                <h4 className="font-bold text-slate-900 text-lg">Email Us</h4>
                <p className="text-gray-500">support@electronic.com</p>
                <p className="text-xs text-blue-600 mt-1 font-semibold uppercase tracking-widest">Replies within 24h</p>
              </div>
            </div>
            <div className="flex items-start space-x-6">
              <div className="p-4 bg-purple-50 text-purple-600 rounded-2xl"><Phone className="w-6 h-6" /></div>
              <div>
                <h4 className="font-bold text-slate-900 text-lg">Call Tech Support</h4>
                <p className="text-gray-500">+1 (888) 123-4567</p>
                <p className="text-xs text-purple-600 mt-1 font-semibold uppercase tracking-widest">Mon - Fri, 9am - 6pm EST</p>
              </div>
            </div>
            <div className="flex items-start space-x-6">
              <div className="p-4 bg-orange-50 text-orange-600 rounded-2xl"><MapPin className="w-6 h-6" /></div>
              <div>
                <h4 className="font-bold text-slate-900 text-lg">Headquarters</h4>
                <p className="text-gray-500">Silicon Valley, CA, USA</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-10 rounded-[3rem] shadow-2xl shadow-blue-900/5 border border-gray-100">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Full Name</label>
                <input type="text" placeholder="John Doe" className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 transition-all outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Email Address</label>
                <input type="email" placeholder="john@example.com" className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 transition-all outline-none" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Subject</label>
              <select className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 transition-all outline-none appearance-none">
                <option>Product Inquiry</option>
                <option>Affiliate Partnership</option>
                <option>Tech Support</option>
                <option>Other</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Message</label>
              <textarea rows={5} placeholder="How can we help?" className="w-full p-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 transition-all outline-none resize-none"></textarea>
            </div>
            <button className="w-full py-5 bg-slate-900 text-white rounded-2xl font-bold text-lg hover:bg-blue-600 transition-all flex items-center justify-center group shadow-xl shadow-slate-900/10">
              Send Message
              <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
