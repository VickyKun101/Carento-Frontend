import Link from "next/link";
import { MdOutlineArrowRightAlt } from "react-icons/md";

interface SectionProps{
     title: string,
     subtitle:string,
     url?:string,
     actionText?: string

}

export default function SectionHead({title, url, subtitle, actionText}:SectionProps){
     return (
       <div>
         <h1 className="text-2xl sm:text-3xl mt-5 font-bold text-black dark:text-gray-100">
           {title}
         </h1>

         <div className="flex items-center justify-between gap-3">
           <p className="text-sm sm:text-base font-light dark:text-gray-400 text-gray-500">
             {subtitle}
           </p>
           {actionText && (
             <Link
               href={url || "/"}
               className="inline-flex shrink-0 items-center space-x-1 sm:space-x-2 text-sm sm:text-base hover:text-green-400 dark:hover:text-green-400 transition-all ease-in-out duration-200">
               <span>{actionText}</span>
               <MdOutlineArrowRightAlt size={25} />
             </Link>
           )}
         </div>
       </div>
     )
}