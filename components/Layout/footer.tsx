import Image from "next/image";
import Link from "next/link";
import Logo from "@/public/logo.svg"
import Logo2 from "@/public/Logo2.png"

export default function Header() {
    return(
        <div className="flex flex-row justify-between bg-[#000000] gap-[1000px] py-[128px]">
            <div className="gap-8 flex flex-col">
                <Image
                    src={Logo2}
                    width={64}
                    height={42}
                    alt="cool image"
                />
                <p className="text-[16px]">ГБПОУ «26 КАДР» — крупнейший колледж Москвы, объединяющий <br /> четырнадцать подразделений в сфере архитектуры, дизайна, строительства, <br /> IT, логистики, реставрации и химических технологий.</p>
            </div>

            <div className="flex flex-row gap-8">
                <div className=" flex flex-col gap-4">
                    <p className=" font-bold">Навигация</p>
                    <p>О проекте</p>
                    <p>Кейсы</p>
                    <p>Контакты</p>
                </div>

                <div className=" flex flex-col gap-4">
                    <p className=" font-bold">Контакты</p>
                    <p>www.26kadr.ru</p>
                    <p>+7 (964) 706-49-88</p>
                    <p>samarskayaaa@26kadr.ru</p>
                </div>
            </div>
        </div>
    );
}