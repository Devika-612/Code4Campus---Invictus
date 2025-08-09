import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Link } from 'react-router-dom';

const societies = [
  { name: 'IEEE',path: '/ieee', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQANHG2SP1nXU9azqLYwNnZLnOUSiL4rco-CA&s' },
  { name: 'GDSC', image: 'data:image/png;base64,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' },
  { name: 'MUlearn', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvOU97VsoNZ6CkA5eePQdfPI8DmnlW30U9Rg&s' },
  { name: 'NSS', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhp8MQX4Nzd3io5m7oCRRGmYRCForYxcyL8A&s' },
  { name: 'HSG', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLaE8all-VlL4n_bdBIGARQgg4NnZfVn4aSQ&s' },
  { name: 'Tinkerhub', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeKktXCN_hh091ZQFJ0HiXkVil8ke7bEZEwQ&s' },
  { name: 'Hackclub', image: 'data:image/jpeg;base64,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' },
  { name: 'CSI', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHlGKSsaSjOCPAhAmAUX9uA-1xqUsozxW_FQ&s' },
  { name: 'Codersclub', image: 'https://media.licdn.com/dms/image/v2/C4D0BAQHNlMbf8bZodw/company-logo_200_200/company-logo_200_200/0/1671218461437?e=2147483647&v=beta&t=fEcXDgjJJpZW0k7zt1RShMCsXmLTXxqfu8VLstiCd7Q' },
  { name: 'IEDC', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8vSWouHvb40Z7smT0mrs2MaZxVgbyj9v7cQ&s' },
  { name: 'ACM (Coming Soon)', image: 'data:image/png;base64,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', comingSoon: true }
];

const Society = () => {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  return (
    <div
      className="absolute inset-0 min-h-screen bg-cover bg-center relative"
      style={{
        backgroundImage: `url('data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/...')`
      }}
    >
      {/* Animated intense blue waves and bubbles */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Main wave */}
        <svg className="absolute bottom-0 left-0 w-full h-48" viewBox="0 0 1440 320">
          <path
            fill="#2563eb"
            fillOpacity="0.85"
            d="M0,224L48,218.7C96,213,192,203,288,186.7C384,171,480,149,576,154.7C672,160,768,192,864,186.7C960,181,1056,139,1152,122.7C1248,107,1344,117,1392,122.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          >
            <animate attributeName="d" dur="10s" repeatCount="indefinite"
              values="
                M0,224L48,218.7C96,213,192,203,288,186.7C384,171,480,149,576,154.7C672,160,768,192,864,186.7C960,181,1056,139,1152,122.7C1248,107,1344,117,1392,122.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z;
                M0,256L48,250.7C96,245,192,235,288,218.7C384,203,480,181,576,186.7C672,192,768,224,864,218.7C960,213,1056,171,1152,154.7C1248,139,1344,149,1392,154.7L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z;
                M0,224L48,218.7C96,213,192,203,288,186.7C384,171,480,149,576,154.7C672,160,768,192,864,186.7C960,181,1056,139,1152,122.7C1248,107,1344,117,1392,122.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z
              "
            />
          </path>
        </svg>
        {/* Secondary wave */}
        <svg className="absolute bottom-0 left-0 w-full h-32" viewBox="0 0 1440 320">
          <path
            fill="#1e3a8a"
            fillOpacity="0.7"
            d="M0,288L48,272C96,256,192,224,288,218.7C384,213,480,235,576,229.3C672,224,768,192,864,186.7C960,181,1056,213,1152,229.3C1248,245,1344,235,1392,229.3L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          >
            <animate attributeName="d" dur="12s" repeatCount="indefinite"
              values="
                M0,288L48,272C96,256,192,224,288,218.7C384,213,480,235,576,229.3C672,224,768,192,864,186.7C960,181,1056,213,1152,229.3C1248,245,1344,235,1392,229.3L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z;
                M0,320L48,304C96,288,192,256,288,250.7C384,245,480,267,576,261.3C672,256,768,224,864,218.7C960,213,1056,245,1152,261.3C1248,277,1344,267,1392,261.3L1440,256L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z;
                M0,288L48,272C96,256,192,224,288,218.7C384,213,480,235,576,229.3C672,224,768,192,864,186.7C960,181,1056,213,1152,229.3C1248,245,1344,235,1392,229.3L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z
              "
            />
          </path>
        </svg>
        {/* Intense bubbles */}
        <div className="absolute top-10 left-10 w-16 h-16 bg-[#2563eb] rounded-full opacity-70 animate-float"></div>
        <div className="absolute bottom-24 right-24 w-20 h-20 bg-[#1e3a8a] rounded-full opacity-70 animate-float-reverse"></div>
        <div className="absolute top-1/2 left-1/4 w-10 h-10 bg-[#3b82f6] rounded-full opacity-60 animate-float"></div>
        <div className="absolute bottom-10 left-1/3 w-8 h-8 bg-[#2563eb] rounded-full opacity-60 animate-float-small"></div>
        <div className="absolute top-32 right-1/3 w-12 h-12 bg-[#1e40af] rounded-full opacity-60 animate-float-small-reverse"></div>
      </div>

      {/* Lighter blue gradient overlay for elegance */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-white/60 to-blue-200 opacity-80" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto py-16 px-6">
        <h2
          className="text-5xl font-extrabold text-[#1e3a8a] text-center mb-12 drop-shadow-lg animated-gradient-text"
          data-aos="zoom-in"
        >
          Campus Societies & Clubs Directory
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {societies.map((society, index) => (
            <Link key={index} to={society.path}>
              <button
                disabled={society.comingSoon}
                className={`group relative rounded-2xl overflow-hidden shadow-2xl h-44 w-full transform hover:scale-105 transition duration-300 ${
                  society.comingSoon ? 'opacity-50 cursor-not-allowed' : ''
                }`}
                data-aos="fade-up"
                data-aos-delay={index * 150}
              >
                {/* Background Image */}
                <img
                  src={society.image}
                  alt={society.name}
                  className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity duration-300"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-all group-hover:from-black/60" />

                {/* Text */}
                <div className="relative z-10 flex items-center justify-center h-full">
                  <span className="text-white text-3xl font-bold tracking-wide drop-shadow-lg text-center px-4">
                    {society.name}
                  </span>
                </div>

                {/* Glow border on hover */}
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-white/30 transition-all duration-300" />
              </button>
            </Link>
          ))}
        </div>
      </div>

      {/* Custom Animations */}
      <style>{`
        .animated-gradient-text {
          background: linear-gradient(90deg, #2563eb, #1e3a8a, #3b82f6, #2563eb);
          background-size: 300% 300%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer 3s linear infinite;
        }
        @keyframes shimmer {
          0% {background-position:0% 50%;}
          50% {background-position:100% 50%;}
          100% {background-position:0% 50%;}
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-reverse {
          animation: floatReverse 7s ease-in-out infinite;
        }
        .animate-float-small {
          animation: floatSmall 5s ease-in-out infinite;
        }
        .animate-float-small-reverse {
          animation: floatSmallReverse 6s ease-in-out infinite;
        }
        @keyframes float {
          0% { transform: translateY(0);}
          50% { transform: translateY(-30px);}
          100% { transform: translateY(0);}
        }
        @keyframes floatReverse {
          0% { transform: translateY(0);}
          50% { transform: translateY(30px);}
          100% { transform: translateY(0);}
        }
        @keyframes floatSmall {
          0% { transform: translateY(0);}
          50% { transform: translateY(-15px);}
          100% { transform: translateY(0);}
        }
        @keyframes floatSmallReverse {
          0% { transform: translateY(0);}
          50% { transform: translateY(15px);}
          100% { transform: translateY(0);}
        }
      `}</style>
    </div>
  );
};

export default Society;
