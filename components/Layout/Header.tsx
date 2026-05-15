import Image from "next/image";
import Link from "next/link";
import Logo from "@/public/logo.svg"

export default function Header() {
    return(
        <div className=" pt-4 px-[128px] flex flex-row justify-between bg-[#000000]">
            <Image
                src={Logo}
                width={300}
                height={36}
                alt="cool image"
            />
            <Link href="!" className=" flex bg-[#ffffffff] rounded-full w-[130] h-[50] items-center justify-center text-[#000000] font-bold">Связаться</Link>
        </div>
    );
}