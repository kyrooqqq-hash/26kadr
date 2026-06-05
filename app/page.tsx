import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Layout/Header";
import Arrow from "@/public/arrow.svg"
import Gap from "@/public/gap.jpg"
import Card from "@/components/UI/card";
import Gap2 from "@/public/gap2.svg"
import Footer from "@/components/Layout/footer"

export default function Home() {
  return (

    <div className="flex flex-col min-h-screen bg-[#ffffff]">

      <Header/>

      <div className=" bg-[#000000] items-center flex flex-col pt-100 gap-8 min-h-screen relative">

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

          <Image className="pt-80 w-full absolute bottom-0"
            src={Gap}
            width={2600}
            height={86}
            alt="cool"
          />
        
      </div>

      <div className="  bg-[#ffffff] flex flex-col px-[256px] py-25 w-full items-center">
      
        <h2 className="text-[#000000] text-[48px] pb-[36px] font-bold pr-[1800px]">КЕЙСЫ</h2>
        <div className=" flex flex-col gap-8">

          <div className=" flex flex-row gap-16">
            <Card/>
            <Card/>
            <Card/>
          </div>

          <div className=" flex flex-row gap-16">
            <Card/>
            <Card/>
            <Card/>
          </div>

          <div className=" flex flex-row gap-16">
            <Card/>
            <Card/>
            <Card/>
          </div>

        </div>

      </div>

      <div className="flex flex-row pt-50 px-[256px] pb-25 gap-[460px] justify-center">

        <div className="flex flex-col gap-4">
          <h2 className="text-[#000000] text-[48px] font-bold">СТАНЬТЕ ПАРТНЁРОМ 26 КАДР</h2>
          <p className="text-[#000000] text-[30px]">Обсудим совместные проекты, <br /> 
          подготовку специалистов и форматы <br />
          сотрудничества для вашего бизнеса
          </p>
        </div>

        <div className="flex flex-col gap-4">

          <p className=" bg-[#F2F2F2] rounded-2xl w-[800px] h-[60px] text-[#000000] items-center flex p-8 text-[20px]">ФИО</p>
          <p className=" bg-[#F2F2F2] rounded-2xl w-[800px] h-[60px] text-[#000000] items-center flex p-8 text-[20px]">Email или телефон</p>
          <p className=" bg-[#F2F2F2] rounded-2xl w-[800px] h-[60px] text-[#000000] items-center flex p-8 text-[20px]">Компания</p>
          <p className=" bg-[#7FF70C] rounded-2xl w-[800px] h-[60px] text-[#000000] items-center flex p-8 text-[20px] justify-center font-bold">Отправить</p>
          <div className="flex flex-row items-center gap-2">
            <p className="bg-[#ffffff] border w-[24px] h-[24px] rounded-2xl border-[#000000]"></p>
            <p className="text-[#000000] text-[20px]">Согласен на обработку</p><Link href="!" className="text-[#8302FD] text-[20px] underline">персональных данных</Link>
          </div>
          
        </div>

      </div>

      <div className=" bg-[#000000] items-center flex flex-col">
        <div className="flex w-full">
          <Image className="flex w-full"
            src={Gap2}
            width={2600}
            height={86}
            alt="z"
          />
        </div>
        

        <Footer/>

      </div>

    </div>

  );
}
