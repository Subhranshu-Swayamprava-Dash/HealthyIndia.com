const Findus = () => {
  return (
    <div
      id="findus"
      className="mt-20 px-6 flex flex-col items-center"
    >
      {/* Heading */}
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 bg-clip-text text-transparent">
          Find Us Here 📍
        </h2>
        <p className="text-gray-400 mt-2">
          Visit us at our location anytime
        </p>
      </div>

      {/* Map Container */}
      <div
        className="
          w-full max-w-6xl
          bg-white/5
          backdrop-blur-xl
          border border-white/20
          rounded-[40px]
          shadow-[0_20px_50px_rgba(0,0,0,0.4)]
          p-4
          transition-all duration-300
        "
      >
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3743.2159707637284!2d85.79765577469409!3d20.24987591407535!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a19a7a3b9692fff%3A0x87cd0a356bbc39ce!2sITER%2C%20Siksha%20&#39;O&#39;%20Anusandhan!5e0!3m2!1sen!2sin!4v1769008995519!5m2!1sen!2sin"
          width="100%"
          height="450"
          style={{
            border: 0,
            borderRadius: "30px",
          }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
};

export default Findus;
