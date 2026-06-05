import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Layout/Header";
import Arrow from "@/public/arrow.svg"
import Gap from "@/public/gap.jpg"

export default function Card() {
    return(
        <div className="flex bg-[#8302FD] rounded-4xl  flex-col p-10 gap-8">

            <div className=" flex flex-row gap-32">

                <h2 className=" text-[38px] font-bold text-[#ffffff]"> ОТРАСЛЕВЫЕ <br />
                КОРПОРАТИВНЫЕ <br />
                ЧЕМПИОНАТЫ
                </h2>

                <div>
                    <Image className="rounded-full bg-[#ffffff]"
                    src={Arrow}
                    width={64}
                    height={64}
                    alt="asdasd"
                    /> 
                </div>
                
            </div>

            <div>
                <h2 className=" text-[16px] text-[#ffffff] font-medium"> Оценка квалификации сотрудников, <br />
                    актуализация <br />
                    механизмов кадрового обеспечения <br />
                    предприятия <br />
                </h2>
            </div>

        </div>
    )
}