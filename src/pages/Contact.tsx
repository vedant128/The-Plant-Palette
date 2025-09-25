import React from "react";
import { Header } from "../components/Header";

const Contact = () => {
  return (
    
    <div className="min-h-screen bg-background flex flex-col">
        <Header />
      <section className="relative flex-1 flex flex-col justify-center items-center bg-[url('/src/assets/about-us.jpg')] bg-cover bg-center py-20">
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center text-white">
          <h2 className="text-sm font-semibold tracking-widest mb-2">CONTACT US</h2>
          <h1 className="text-4xl font-bold mb-6">Let's Connect</h1>
        </div>
      </section>
      <section className="bg-white py-12">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-6 text-foreground">Send us Message</h3>
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <span className="bg-accent/30 rounded-full p-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </span>
                <div>
                  <div className="font-semibold text-lg text-foreground">Phone</div>
                  <div className="text-muted-foreground">555-1234-678</div>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <span className="bg-accent/30 rounded-full p-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12v1m0 4v1m-4-5v1m0 4v1m-4-5v1m0 4v1m-4-5v1m0 4v1" /></svg>
                </span>
                <div>
                  <div className="font-semibold text-lg text-foreground">Email</div>
                  <div className="text-muted-foreground">mail@example.com</div>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <span className="bg-accent/30 rounded-full p-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 12.414a2 2 0 00-2.828 0l-4.243 4.243M15 11V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2h6a2 2 0 002-2v-4" /></svg>
                </span>
                <div>
                  <div className="font-semibold text-lg text-foreground">Address</div>
                  <div className="text-muted-foreground">2972 Westheimer Rd. Santa Ana, Illinois 85486</div>
                </div>
              </div>
            </div>
          </div>
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Name *</label>
              <input type="text" className="w-full border border-border rounded px-3 py-2" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Email *</label>
              <input type="email" className="w-full border border-border rounded px-3 py-2" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Phone *</label>
              <input type="text" className="w-full border border-border rounded px-3 py-2" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Message</label>
              <textarea className="w-full border border-border rounded px-3 py-2" rows={4} />
            </div>
            <button type="submit" className="bg-accent text-accent-foreground px-6 py-2 rounded font-semibold">Submit</button>
          </form>
        </div>
      </section>
      <footer className="bg-accent/20 py-8 mt-auto">
        <div className="text-center text-foreground font-medium mb-4">Follow us @The Plant Palette</div>
        <div className="flex justify-center space-x-6 text-2xl text-foreground">
          <span><i className="fab fa-facebook" /></span>
          <span><i className="fab fa-instagram" /></span>
          <span><i className="fab fa-twitter" /></span>
          <span><i className="fab fa-youtube" /></span>
          <span><i className="fab fa-pinterest" /></span>
        </div>
      </footer>
    </div>
  );
};

export default Contact;
