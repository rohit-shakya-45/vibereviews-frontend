import { useNavigate } from "react-router-dom";

const ImportReviews = () => {
  const navigate = useNavigate();

  const sources = [
    { name: "Judge.me", logo: "/logos/judgeme.png", route: "/import/JudgeUpload" },
    { name: "AliExpress", logo: "/logos/aliexpress.png", route: "/import/aliexpress" },
    { name: "Reviews.io", logo: "/logos/reviewsio.png", route: "/import/reviewsio" },
    { name: "Yotpo", logo: "/logos/judgeme.png", route: "/import/JudgeUpload" },
    { name: "Okendo", logo: "/logos/aliexpress.png", route: "/import/aliexpress" },
    { name: "Reviews.io", logo: "/logos/reviewsio.png", route: "/import/reviewsio" },
    { name: "Judge.me", logo: "/logos/judgeme.png", route: "/import/JudgeUpload" },
    { name: "AliExpress", logo: "/logos/aliexpress.png", route: "/import/aliexpress" },
    { name: "Reviews.io", logo: "/logos/reviewsio.png", route: "/import/reviewsio" },
    // Add more...
  ];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-6">Import reviews from</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {sources.map((src) => (
          <div
            key={src.name}
            className="flex items-center gap-4 p-4 border rounded-xl bg-white hover:shadow-md cursor-pointer"
            onClick={() => navigate(src.route)}
          >
            <img src={src.logo} alt={src.name} className="w-10 h-10" />
            <span className="text-lg font-medium text-gray-700">{src.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
export default ImportReviews;
