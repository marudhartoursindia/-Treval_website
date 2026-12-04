"use client";

import * as React from "react";
import Image from "next/image";
import { Download, Compass, Calendar, MapPin, Route, ShieldAlert, Award, FileText } from "lucide-react";
import { motion } from "framer-motion";

export default function TravelGuidePage() {
  const [isDownloading, setIsDownloading] = React.useState(false);

  const handleDownloadPDF = async () => {
    setIsDownloading(true);
    try {
      const { jsPDF } = await import("jspdf");
      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      // Colors
      const primaryColor = [10, 34, 64]; // #0A2240
      const accentColor = [98, 2, 28]; // #62021c
      const textColor = [51, 51, 51]; // #333333

      let y = 25;
      const margin = 20;
      const contentWidth = 170; // 210 - 20*2
      const pageHeight = 297;

      const checkPageOverflow = (heightNeeded: number) => {
        if (y + heightNeeded > pageHeight - margin) {
          doc.addPage();
          y = margin + 5;
        }
      };

      const addHeading1 = (text: string) => {
        checkPageOverflow(15);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(24);
        doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
        doc.text(text, margin, y);
        y += 12;
      };

      const addHeading2 = (text: string) => {
        checkPageOverflow(12);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(16);
        doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
        doc.text(text, margin, y);
        y += 8;
      };

      const addHeading3 = (text: string) => {
        checkPageOverflow(10);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(12);
        doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
        doc.text(text, margin, y);
        y += 6;
      };

      const addParagraph = (text: string) => {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(10.5);
        doc.setTextColor(textColor[0], textColor[1], textColor[2]);
        const lines = doc.splitTextToSize(text, contentWidth);
        const heightNeeded = lines.length * 5;
        checkPageOverflow(heightNeeded + 4);
        doc.text(lines, margin, y, { align: "justify", maxWidth: contentWidth });
        y += heightNeeded + 4;
      };

      const addBullet = (boldPrefix: string, text: string) => {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(10.5);
        doc.setTextColor(textColor[0], textColor[1], textColor[2]);
        
        const fullText = boldPrefix ? `•  ${boldPrefix}: ${text}` : `•  ${text}`;
        const lines = doc.splitTextToSize(fullText, contentWidth - 8);
        const heightNeeded = lines.length * 5;
        checkPageOverflow(heightNeeded + 3);

        if (boldPrefix) {
          doc.setFont("helvetica", "bold");
          doc.text(`•  ${boldPrefix}:`, margin, y);
          doc.setFont("helvetica", "normal");
          // Calculate width of prefix to offset the rest of the text
          const prefixWidth = doc.getTextWidth(`•  ${boldPrefix}: `);
          const remainingTextLines = doc.splitTextToSize(text, contentWidth - 8 - prefixWidth);
          doc.text(remainingTextLines, margin + prefixWidth, y, { maxWidth: contentWidth - 8 - prefixWidth });
        } else {
          doc.text(lines, margin, y, { maxWidth: contentWidth - 8 });
        }
        
        y += heightNeeded + 3;
      };

      // Document Generation
      addHeading1("Rajasthan Travel Guide");
      addParagraph("Rajasthan is one of India’s most beautiful travel destinations, known for royal forts, palaces, desert safaris, colorful markets, heritage hotels, traditional food, folk music, and warm hospitality.");
      
      y += 4;
      addHeading2("Best Time To Visit");
      addParagraph("October to March is the best time to visit Rajasthan because the weather is comfortable for sightseeing, road trips, desert activities, and photography.");

      y += 4;
      addHeading2("Top Places To Visit");
      
      addHeading3("Jaipur");
      addParagraph("Known as the Pink City. Visit Amber Fort, Hawa Mahal, City Palace, Jantar Mantar, Jal Mahal, Nahargarh Fort, and local bazaars.");

      addHeading3("Jodhpur");
      addParagraph("Known as the Blue City. Visit Mehrangarh Fort, Jaswant Thada, Umaid Bhawan Palace, Clock Tower Market, and old blue streets.");

      addHeading3("Udaipur");
      addParagraph("Known as the City of Lakes. Visit City Palace, Lake Pichola, Fateh Sagar Lake, Jag Mandir, Saheliyon Ki Bari, and Monsoon Palace.");

      addHeading3("Jaisalmer");
      addParagraph("Known as the Golden City. Visit Jaisalmer Fort, Patwon Ki Haveli, Gadisar Lake, Sam Sand Dunes, desert camp, camel safari, and folk dance shows.");

      addHeading3("Bikaner");
      addParagraph("Known as Camel Country. Visit Junagarh Fort, Karni Mata Temple, Camel Research Centre, Rampuria Havelis, and local markets.");

      y += 4;
      addHeading2("Popular Tour Routes");
      addBullet("Golden Triangle", "Delhi – Agra – Jaipur");
      addBullet("Rajasthan Heritage Tour", "Jaipur – Jodhpur – Udaipur");
      addBullet("Desert Tour", "Jaipur – Bikaner – Jaisalmer – Jodhpur");
      addBullet("Culture Tour", "Delhi – Agra – Jaipur – Khajuraho – Varanasi");

      y += 4;
      addHeading2("Services");
      addParagraph("Private car, hotel booking, guide service, desert safari, airport pickup, customized itinerary, family tours, honeymoon tours, group tours, and heritage tours.");

      y += 4;
      addHeading2("Important Note");
      addParagraph("All services are chargeable and will be provided only as per the confirmed package. No service is complimentary unless clearly mentioned in the inclusions.");

      y += 4;
      addHeading2("Travel Tips");
      addParagraph("Carry comfortable shoes, sunscreen, sunglasses, light clothes for day, warm clothes for winter nights, and book hotels/desert camps in advance during peak season.");

      y += 4;
      addHeading2("Plan Your Trip");
      addParagraph("Rajasthan is perfect for travelers who want heritage, culture, desert, luxury, photography, shopping, and royal Indian experiences in one journey.");

      // Save Document
      doc.save("Rajasthan_Travel_Guide.pdf");
    } catch (error) {
      console.error("Failed to generate PDF:", error);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="flex flex-col">
      {/* Hero Banner Section */}
      <section className="relative min-h-[40vh] md:min-h-[50vh] flex items-center justify-center bg-stone-950 py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/30 to-black/50 z-10" />
        <div className="absolute inset-0 z-0">
          <Image
            src="/jaipur_fort.jpg"
            alt="Rajasthan Desert and Palace"
            fill
            className="object-cover object-center opacity-65"
            priority
          />
        </div>

        <div className="relative z-20 max-w-5xl mx-auto text-center space-y-6 pt-10">
          <span className="text-[10px] md:text-xs tracking-[0.6em] uppercase text-accent font-semibold block">
            Royal India Explorations
          </span>
          <h1 className="font-playfair text-3xl md:text-6xl font-bold !text-accent tracking-wide leading-tight">
            Rajasthan Travel Guide
          </h1>
          <p className="text-sm md:text-base text-white/85 max-w-2xl mx-auto font-light leading-relaxed">
            Discover the land of Maharajas, spectacular forts, golden deserts, and timeless cultural heritage.
          </p>
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="py-16 px-6 max-w-[1200px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left / Central Column: Main Guide Details */}
          <div className="lg:col-span-2 space-y-12">
            {/* Overview */}
            <section className="space-y-4">
              <h2 className="font-playfair text-2xl md:text-3xl font-bold text-foreground border-b border-stone-200 pb-3">
                Overview
              </h2>
              <p className="text-sm text-foreground/80 leading-relaxed font-light">
                Rajasthan is one of India’s most beautiful travel destinations, known for royal forts, palaces, desert safaris, colorful markets, heritage hotels, traditional food, folk music, and warm hospitality.
              </p>
            </section>

            {/* Best Time to Visit */}
            <section className="space-y-4">
              <div className="flex items-center space-x-2">
                <Calendar className="text-accent w-6 h-6" />
                <h2 className="font-playfair text-2xl font-bold text-foreground">
                  Best Time To Visit
                </h2>
              </div>
              <div className="p-5 bg-stone-50 border border-stone-100 rounded-xl">
                <p className="text-sm text-foreground/80 leading-relaxed font-light">
                  <strong>October to March</strong> is the best time to visit Rajasthan because the weather is comfortable for sightseeing, road trips, desert activities, and photography.
                </p>
              </div>
            </section>

            {/* Places to Visit */}
            <section className="space-y-6">
              <div className="flex items-center space-x-2">
                <MapPin className="text-accent w-6 h-6" />
                <h2 className="font-playfair text-2xl font-bold text-foreground">
                  Top Places To Visit
                </h2>
              </div>
              <div className="space-y-6">
                {[
                  {
                    name: "Jaipur",
                    meta: "Known as the Pink City.",
                    desc: "Visit Amber Fort, Hawa Mahal, City Palace, Jantar Mantar, Jal Mahal, Nahargarh Fort, and local bazaars.",
                  },
                  {
                    name: "Jodhpur",
                    meta: "Known as the Blue City.",
                    desc: "Visit Mehrangarh Fort, Jaswant Thada, Umaid Bhawan Palace, Clock Tower Market, and old blue streets.",
                  },
                  {
                    name: "Udaipur",
                    meta: "Known as the City of Lakes.",
                    desc: "Visit City Palace, Lake Pichola, Fateh Sagar Lake, Jag Mandir, Saheliyon Ki Bari, and Monsoon Palace.",
                  },
                  {
                    name: "Jaisalmer",
                    meta: "Known as the Golden City.",
                    desc: "Visit Jaisalmer Fort, Patwon Ki Haveli, Gadisar Lake, Sam Sand Dunes, desert camp, camel safari, and folk dance shows.",
                  },
                  {
                    name: "Bikaner",
                    meta: "Known as Camel Country.",
                    desc: "Visit Junagarh Fort, Karni Mata Temple, Camel Research Centre, Rampuria Havelis, and local markets.",
                  },
                ].map((place) => (
                  <div key={place.name} className="border-l-2 border-accent pl-5 py-1 space-y-1">
                    <h3 className="font-playfair text-lg font-bold text-foreground">{place.name}</h3>
                    <p className="text-xs text-accent uppercase tracking-wider font-semibold">{place.meta}</p>
                    <p className="text-sm text-foreground/80 font-light leading-relaxed">{place.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Tour Routes */}
            <section className="space-y-4">
              <div className="flex items-center space-x-2">
                <Route className="text-accent w-6 h-6" />
                <h2 className="font-playfair text-2xl font-bold text-foreground">
                  Popular Tour Routes
                </h2>
              </div>
              <ul className="space-y-3 font-light text-sm">
                {[
                  { name: "Golden Triangle", route: "Delhi – Agra – Jaipur" },
                  { name: "Rajasthan Heritage Tour", route: "Jaipur – Jodhpur – Udaipur" },
                  { name: "Desert Tour", route: "Jaipur – Bikaner – Jaisalmer – Jodhpur" },
                  { name: "Culture Tour", route: "Delhi – Agra – Jaipur – Khajuraho – Varanasi" },
                ].map((item) => (
                  <li key={item.name} className="flex items-start">
                    <span className="text-accent mr-3 font-bold">•</span>
                    <span>
                      <strong className="font-semibold text-foreground">{item.name}: </strong>
                      <span className="text-foreground/80">{item.route}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Services */}
            <section className="space-y-4">
              <div className="flex items-center space-x-2">
                <Compass className="text-accent w-6 h-6" />
                <h2 className="font-playfair text-2xl font-bold text-foreground">
                  Services
                </h2>
              </div>
              <p className="text-sm text-foreground/80 leading-relaxed font-light">
                Private car, hotel booking, guide service, desert safari, airport pickup, customized itinerary, family tours, honeymoon tours, group tours, and heritage tours.
              </p>
            </section>

            {/* Notes & Tips */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
              <div className="space-y-3 p-5 border border-stone-200 rounded-xl bg-white shadow-sm">
                <h3 className="font-playfair text-lg font-bold flex items-center text-foreground">
                  <ShieldAlert size={18} className="text-accent mr-2 shrink-0" />
                  Important Note
                </h3>
                <p className="text-xs text-foreground/75 leading-relaxed font-light">
                  All services are chargeable and will be provided only as per the confirmed package. No service is complimentary unless clearly mentioned in the inclusions.
                </p>
              </div>

              <div className="space-y-3 p-5 border border-stone-200 rounded-xl bg-white shadow-sm">
                <h3 className="font-playfair text-lg font-bold flex items-center text-foreground">
                  <Award size={18} className="text-accent mr-2 shrink-0" />
                  Travel Tips
                </h3>
                <p className="text-xs text-foreground/75 leading-relaxed font-light">
                  Carry comfortable shoes, sunscreen, sunglasses, light clothes for day, warm clothes for winter nights, and book hotels/desert camps in advance during peak season.
                </p>
              </div>
            </div>

            {/* Plan Your Trip */}
            <section className="space-y-4">
              <h2 className="font-playfair text-2xl font-bold text-foreground border-b border-stone-200 pb-3">
                Plan Your Trip
              </h2>
              <p className="text-sm text-foreground/80 leading-relaxed font-light">
                Rajasthan is perfect for travelers who want heritage, culture, desert, luxury, photography, shopping, and royal Indian experiences in one journey.
              </p>
            </section>
          </div>

          {/* Right Column: Sticky PDF Download Panel */}
          <div className="lg:col-span-1">
            <div className="sticky top-[100px] border border-stone-200 bg-white p-6 rounded-2xl shadow-md text-center space-y-6">
              <div className="mx-auto w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent">
                <FileText className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="font-playfair text-xl font-bold text-foreground">Offline Travel Guide</h3>
                <p className="text-xs text-foreground/60 font-light">
                  Download a print-friendly offline version of the Rajasthan travel guide directly to your device.
                </p>
              </div>

              <button
                onClick={handleDownloadPDF}
                disabled={isDownloading}
                className="w-full inline-flex items-center justify-center space-x-2 bg-accent hover:bg-accent-hover text-white font-semibold py-3.5 px-6 uppercase tracking-wider text-xs shadow-md transition-colors cursor-pointer rounded-full disabled:bg-stone-300 disabled:cursor-not-allowed"
              >
                <Download size={14} className={isDownloading ? "animate-pulse" : ""} />
                <span>{isDownloading ? "Generating PDF..." : "Download PDF"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
