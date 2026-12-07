import { Share2, Link } from "lucide-react";

export default function DetailsShare() {
  const shareButtons = [
    {
      id: 1,
      color: "hover:bg-[#1da1f2]",
      action: "twitter",
    },
    {
      id: 2,
      color: "hover:bg-[#0077b5]",
      action: "linkedin",
    },
    {
      id: 3,
      color: "hover:bg-[#25d366]",
      action: "whatsapp",
    },
    {
      id: 4,
      color: "hover:bg-orange-500",
      action: "copy",
    },
  ];

  return (
    <>
      <div className="mt-6 p-6 bg-[#111111] rounded-2xl border border-[#262626]">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500/10 rounded-xl flex items-center justify-center border border-orange-500/30">
              <Share2 className="text-orange-500 fill-orange-500" />
            </div>

            <h3 className="font-bold text-white">شارك المقال</h3>
          </div>

          <div className="flex gap-2">
            {shareButtons.map((button) => (
              <button
                key={button.id}
                className={`w-11 h-11 bg-[#1a1a1a] border border-[#262626] rounded-xl flex items-center justify-center text-neutral-400 hover:text-white hover:border-transparent transition-all duration-300 ${button.color}`}
              >
                {button.action === "twitter" && (
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                    <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-5-7.1L5.7 22H2.5l7.3-8.4L1.8 2h6.5l4.5 6.6L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z" />
                  </svg>
                )}

                {button.action === "linkedin" && (
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                    <path d="M20.45 2H3.55C2.69 2 2 2.69 2 3.55v16.9c0 .86.69 1.55 1.55 1.55h16.9c.86 0 1.55-.69 1.55-1.55V3.55c0-.86-.69-1.55-1.55-1.55ZM8 19H5V9h3v10ZM6.5 7.7a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-4.9c0-1.17-.02-2.67-1.63-2.67-1.63 0-1.88 1.27-1.88 2.58V19h-3V9h2.88v1.37h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.75 2 3.75 4.6V19Z" />
                  </svg>
                )}

                {button.action === "whatsapp" && (
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                    <path d="M20.52 3.48A11.86 11.86 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.96L.05 24l6.3-1.65a11.9 11.9 0 0 0 5.7 1.45h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.44-8.42ZM12.06 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.88 9.88 0 1 1 8.39 4.63Zm5.42-7.4c-.3-.15-1.77-.88-2.05-.98-.28-.1-.47-.15-.67.15-.2.3-.77.98-.94 1.18-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.48-1.75-1.65-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.28.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.24 5.14 4.54.72.31 1.28.5 1.72.64.72.23 1.37.2 1.89.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.08-.12-.28-.2-.58-.35Z" />
                  </svg>
                )}

                {button.action === "copy" && (
                  <Link className="w-5 h-5" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}