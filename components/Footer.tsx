import { FaLocationArrow } from "react-icons/fa6";
import { socialMedia } from "@/data";
import MagicButton from "@/components/ui/MagicButton";

const Footer = () => {
  return (
    <footer className="w-full pt-20 pb-10 relative" id="contact">

      <div className="flex flex-col items-center relative">
        <h1 className="heading lg:max-w-[45vw] text-center">
          Let&apos;s build <span className="text-cyan-300">intelligent</span> and
          scalable systems together
        </h1>
        <p className="text-slate-400 md:mt-8 my-5 text-center max-w-xl">
          Open to Software Engineering &amp; AI Systems roles — reach out to
          connect or collaborate.
        </p>
        <a href="mailto:abhayshaji7@gmail.com">
          <MagicButton
            title="Let's get in touch"
            icon={<FaLocationArrow />}
            position="right"
            otherClasses="!bg-[#0D1117]"
          />
        </a>
      </div>
      <div className="flex mt-16 pt-6 border-t border-[#1B2230] md:flex-row flex-col justify-between items-center relative gap-4">
        <p className="font-mono text-xs text-slate-500">
          &copy; {new Date().getFullYear()} Abhay Valiyaparambil • abhayshaji7@gmail.com
        </p>

        <div className="flex items-center md:gap-3 gap-5">
          {socialMedia.map((info) => (
            <a
              key={info.id}
              href={info.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={info.name}
              className="w-10 h-10 cursor-pointer flex justify-center items-center bg-[#0D1117] hover:border-cyan-400/50 transition rounded-lg border border-[#1B2230]"
            >
              <img src={info.img} alt={info.name} width={20} height={20} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
