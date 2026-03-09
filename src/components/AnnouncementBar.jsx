import { useNavigate } from "react-router-dom";

const AnnouncementBar = () => {
  const navigate = useNavigate();
  const text = " BIG DREAMERS ! READY FOR THE THRILL ! 🧡 ";

  return (
    <div
      onClick={() => navigate("/synergy")}
      className="announcement-glow bg-gradient-to-r from-[#ff6a00] via-[#ffb347] to-[#ff6a00] 
                 text-black text-sm font-bold overflow-hidden py-1 
                 cursor-pointer relative group"
    >

      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">

        {[...Array(2)].map((_, idx) => (
          <span key={idx} className="flex whitespace-nowrap">
            {[...Array(6)].map((_, i) => (
              <span
                key={i}
                className="mx-10 tracking-widest uppercase"
              >
                {text}
              </span>
            ))}
          </span>
        ))}

      </div>

    </div>
  );
};

export default AnnouncementBar;