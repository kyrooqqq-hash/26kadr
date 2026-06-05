import Image from "next/image";
import Link from "next/link";
import Logo from "@/public/logo.svg"
import Logo2 from "@/public/Logo2.png"

export default function Header() {
    return(
        <div className=" pt-4 px-[128px] flex flex-row justify-between bg-[#000000]">
            <div className="gap-8 flex flex-col">
                <Image
                    src={Logo2}
                    width={64}
                    height={42}
                    alt="cool image"
                />
                <p className="text-[16px]">ГБПОУ «26 КАДР» — крупнейший колледж Москвы, объединяющий <br /> четырнадцать подразделений в сфере архитектуры, дизайна, строительства, <br /> IT, логистики, реставрации и химических технологий.</p>
            </div>

            <div className="">
                <div>
                    <p className=" font-bold">Навигация</p>
                    <p>О проекте</p>
                    <p>Кейсы</p>
                    <p>Контакты</p>
                </div>

                <div>

                </div>
            </div>
        </div>
    );
}