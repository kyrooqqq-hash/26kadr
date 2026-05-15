import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Layout/Header";
import Arrow from "@/public/arrow.svg"
import Gap from "@/public/gap.svg"

export default function Home() {
  return (

    <div className="flex flex-col min-h-screen bg-[#ffffff]">

      <Header/>

      <div className=" bg-[#000000] items-center flex flex-col pt-100 gap-8">

        <h1 className="text-[#ffffff] text-8xl flex">ПАРТНЁРСКИЕ ПРОЕКТЫ 26 КАДР</h1>
        <p className="text-2xl text-center">
          Практико-ориентированное обучение, <br />
          подготовка специалистов и совместные <br />
          проекты с индустрией
        </p>

          <div className="flex bg-[#ffffff] rounded-full items-center">
            <Link href="!" className="text-[#000000] w-40 h-10 flex items-center justify-center">Смотреть кейсы</Link>

            <div>
              <Image className="rounded-full bg-[#7FF70C]"
              src={Arrow}
              width={48}
              height={48}
              alt="cool img"
            />
            </div>
            
          </div>

          <Image className="pt-80"
            src={Gap}
            width={2600}
            height={86}
            alt="cool"
          />
        
      </div>

    </div>

  );
}
